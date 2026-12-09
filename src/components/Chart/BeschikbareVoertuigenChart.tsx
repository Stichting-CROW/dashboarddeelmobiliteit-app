import React from 'react';

import { getOperatorStatsForChart, transformZerosToNullForChart } from './chartTools.js';

import {StateType} from '../../types/StateType.js';

import {
  useDispatch,
  useSelector
} from 'react-redux';

import moment from 'moment';

import {
  LineChart,
  Line,
  XAxis,
  Legend,
  YAxis,
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import {
  getProviderColor,
  getPrettyProviderName,
  getUniqueProviderNames
} from '../../helpers/providers.js';
import {
  prepareAggregatedStatsData,
  prepareAggregatedStatsData_timescaleDB,
  sumAggregatedStats,
  doShowDetailledAggregatedData,
  didSelectAtLeastOneCustomZone,
  aggregationFunctionButtonsToRender,
  getDateFormat,
  prepareDataForCsv,
  downloadCsv,
  getAggregatedVehicleData,
  getAggregatedChartData
} from '../../helpers/stats/index';
import {getAvailabilityTotalsByTime} from '../../helpers/stats/availabilityTotals';

import {CustomizedXAxisTick, CustomizedYAxisTick} from './CustomizedAxisTick.jsx';
import {CustomizedTooltip} from './CustomizedTooltip.jsx';
import InfoTooltip from '../InfoTooltip/InfoTooltip';
import ChartSkeleton from './ChartSkeleton';
import {ChartEmptyState, ChartErrorState, ChartRefreshingOverlay} from './ChartStates';
import {useAggregatedChartData} from './useAggregatedChartData';
import {useLegendToggle} from './useLegendToggle';
import {
  CHART_SYNC_ID,
  TOTAAL_KEY,
  TOTAAL_STROKE,
  TOTAAL_DASH,
  PREVIOUS_TOTAAL_KEY,
  PREVIOUS_TOTAAL_STROKE,
  PREVIOUS_TOTAAL_DASH,
  CAPACITY_KEY,
  CAPACITY_STROKE,
  CAPACITY_DASH,
  CAPACITY_FILL_OPACITY
} from './chartConstants';
import {mergePreviousPeriodTotals} from './previousPeriod';
import {getWeekendRanges, renderWeekendShading} from './WeekendShading';
import {getPreviousPeriodFilter} from '../../helpers/stats/kpi';

/** Fetches the same data for the previous period of equal length */
const getPreviousPeriodVehicleData = (token, filter, zones, metadata) =>
  getAggregatedVehicleData(token, getPreviousPeriodFilter(filter), zones, metadata);

function BeschikbareVoertuigenChart({
  filter,
  config,
  title,
  compareWithPreviousPeriod = false,
  capacity
}: {
  filter: any,
  config: any,
  title?: string,
  /** Show the total of the previous period as a ghost line */
  compareWithPreviousPeriod?: boolean,
  /** Maximum capacity of the selected hub, shown as a horizontal line */
  capacity?: number
}) {
  const dispatch = useDispatch()

  // Get metadata
  const metadata = useSelector((state: StateType) => state.metadata)
  
  const aanbieders = useSelector((state: StateType) => {
    return (state.metadata && state.metadata.aanbieders) ? state.metadata.aanbieders : [];
  });
  
  // Get all zones
  const zones = useSelector((state: StateType) => {
    return (state.metadata && state.metadata.zones) ? state.metadata.zones : [];
  });

  // Load the aggregated vehicle data for the current filter. The hook handles
  // waiting for zones, stale responses, and loading/error state.
  const {
    data: vehiclesData,
    isLoading,
    isRefreshing,
    error,
    refetch
  } = useAggregatedChartData<any>(
    getAggregatedVehicleData,
    (aggregatedVehicleData) => {
      // Sum amount of vehicles per operator, used in FilteritemAanbieders component
      let operators;
      if(aggregatedVehicleData.available_vehicles_aggregated_stats) {
        operators = getOperatorStatsForChart(aggregatedVehicleData.available_vehicles_aggregated_stats.values, metadata.aanbieders);
      }
      else {
        operators = getOperatorStatsForChart(aggregatedVehicleData.availability_stats.values, metadata.aanbieders);
      }
      dispatch({type: 'SET_OPERATORSTATS_BESCHIKBAREVOERTUIGENCHART', payload: operators });
    }
  );

  // Optional: the previous period, only fetched when comparing
  const {data: previousVehiclesData} = useAggregatedChartData<any>(
    getPreviousPeriodVehicleData,
    undefined,
    {enabled: compareWithPreviousPeriod}
  );

  // Clickable legend: hide/show individual providers
  const legend = useLegendToggle();

  // Populate chart data
  let chartData = getAggregatedChartData(vehiclesData || [], filter, zones, aanbieders);
  const previousChartData = compareWithPreviousPeriod && previousVehiclesData
    ? getAggregatedChartData(previousVehiclesData, getPreviousPeriodFilter(filter), zones, aanbieders)
    : null;

  // Highest number of vehicles parked at the same moment, per interval (from
  // the API). Null for data without totals; then the providers are summed.
  const totalsByTime = getAvailabilityTotalsByTime(vehiclesData);
  const previousTotalsByTime = getAvailabilityTotalsByTime(previousVehiclesData);
  const hasPeakTotals = totalsByTime !== null;

  const getRowTotal = (row, totals: Map<string, number> | null) => {
    if (totals) return totals.get(row.time) ?? 0;
    return Object.keys(row)
      .filter(k => k !== 'time' && k !== 'name')
      .reduce((sum, k) => sum + (Number(row[k]) || 0), 0);
  };

  const getChartDataWithNiceDates = (data) => {
    if (!data?.length) return [];
    const aggregationLevel = filter.ontwikkelingaggregatie;
    const dateFormat = getDateFormat(aggregationLevel);
    const providerKeys = Object.keys(data[0]).filter(k => k !== 'time' && k !== 'name');
    const showTotaal = providerKeys.length > 1;
    return data.map(x => {
      const timeFormatted = moment(x.time ? x.time : x.name).format(dateFormat);
      const row = { ...x, time: timeFormatted };
      if (showTotaal) {
        row[TOTAAL_KEY] = getRowTotal(x, totalsByTime);
      }
      return row;
    });
  };
  const previousChartDataWithTotals = previousChartData && previousTotalsByTime
    ? previousChartData.map(row => ({ ...row, [TOTAAL_KEY]: getRowTotal(row, previousTotalsByTime) }))
    : previousChartData;
  const chartDataWithNiceDatesRaw = mergePreviousPeriodTotals(
    getChartDataWithNiceDates(chartData),
    previousChartDataWithTotals
  );
  const valueKeys = chartDataWithNiceDatesRaw?.[0]
    ? Object.keys(chartDataWithNiceDatesRaw[0]).filter((k) => k !== 'time' && k !== 'name')
    : [];
  const chartDataWithoutCapacity = transformZerosToNullForChart(chartDataWithNiceDatesRaw, valueKeys);
  const chartDataWithNiceDates = capacity
    ? chartDataWithoutCapacity.map((row) => ({ ...row, [CAPACITY_KEY]: capacity }))
    : chartDataWithoutCapacity;

  // Weekend bands, based on the original timestamps (before date formatting)
  const weekendRanges = getWeekendRanges(chartData, filter.ontwikkelingaggregatie);

  const setAggregationFunction = (value) => {
    dispatch({
      type: 'SET_FILTER_ONTWIKKELING_AGGREGATIE_FUNCTION',
      payload: value
    })
  }

  const renderAggregationFunctionButton = (name, title) => {
    return (
      <div key={`agg-level-`+name} className={"agg-button " + (filter.ontwikkelingaggregatie_function === name ? " agg-button-active":"")} onClick={() => { setAggregationFunction(name) }}>
        {title}
      </div>
    )
  }

  const getSeriesKeys = () => {
    const allKeys = getUniqueProviderNames(chartDataWithNiceDates);
    const providerKeys = allKeys.filter(k =>
      k !== 'time' && k !== 'name' && k !== PREVIOUS_TOTAAL_KEY && k !== CAPACITY_KEY
    );
    const totaalIndex = providerKeys.indexOf(TOTAAL_KEY);
    const providersOnly = providerKeys.filter(k => k !== TOTAAL_KEY);
    const hasPrevious = allKeys.indexOf(PREVIOUS_TOTAAL_KEY) >= 0;
    return { providersOnly, hasTotaal: totaalIndex >= 0, hasPrevious };
  };

  const renderLineSeries = () => {
    const { providersOnly, hasTotaal, hasPrevious } = getSeriesKeys();
    const series: React.ReactNode[] = [];
    providersOnly.forEach(x => {
      series.push(
        <Line
          key={x}
          type="monotone"
          dataKey={x}
          name={getPrettyProviderName(x)}
          stroke={getProviderColor(metadata.aanbieders, x)}
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          dot={false}
          isAnimationActive={false}
          connectNulls
          hide={legend.isHidden(x)}
        />
      );
    });
    if (hasTotaal && providersOnly.length > 1) {
      series.push(
        <Line
          key={TOTAAL_KEY}
          type="monotone"
          dataKey={TOTAAL_KEY}
          name={TOTAAL_KEY}
          stroke={TOTAAL_STROKE}
          strokeWidth={2}
          strokeDasharray={TOTAAL_DASH}
          strokeLinejoin="round"
          strokeLinecap="round"
          dot={false}
          isAnimationActive={false}
          connectNulls
          hide={legend.isHidden(TOTAAL_KEY)}
        />
      );
    }
    // Ghost line of the previous period, last so it is last in the legend too
    if (hasPrevious) {
      series.push(
        <Line
          key={PREVIOUS_TOTAAL_KEY}
          type="monotone"
          dataKey={PREVIOUS_TOTAAL_KEY}
          name={PREVIOUS_TOTAAL_KEY}
          stroke={PREVIOUS_TOTAAL_STROKE}
          strokeWidth={2}
          strokeDasharray={PREVIOUS_TOTAAL_DASH}
          strokeLinejoin="round"
          strokeLinecap="round"
          dot={false}
          isAnimationActive={false}
          connectNulls
          hide={legend.isHidden(PREVIOUS_TOTAAL_KEY)}
        />
      );
    }
    if (capacity) {
      series.push(
        <Line
          key={CAPACITY_KEY}
          type="linear"
          dataKey={CAPACITY_KEY}
          name={CAPACITY_KEY}
          stroke={CAPACITY_STROKE}
          strokeWidth={2}
          strokeDasharray={CAPACITY_DASH}
          dot={false}
          activeDot={false}
          isAnimationActive={false}
          hide={legend.isHidden(CAPACITY_KEY)}
        />
      );
    }
    return series;
  };

  const showCapacity = Boolean(capacity) && !legend.isHidden(CAPACITY_KEY);

  const renderChart = () => (
    <LineChart
      data={chartDataWithNiceDates}
      syncId={CHART_SYNC_ID}
      margin={{
        top: 10,
        right: 30,
        left: 0,
        bottom: 0,
      }}
    >
      {renderWeekendShading(weekendRanges)}
      <CartesianGrid strokeDasharray="3 0" vertical={false} />
      <XAxis dataKey="time" tick={<CustomizedXAxisTick />} />
      <YAxis
        tick={<CustomizedYAxisTick />}
        domain={showCapacity ? [0, (dataMax: number) => Math.ceil(dataMax * 1.15)] : undefined}
        allowDecimals={false}
      />
      {showCapacity && (
        <ReferenceArea
          y1={capacity}
          fill={CAPACITY_STROKE}
          fillOpacity={CAPACITY_FILL_OPACITY}
          stroke="none"
          ifOverflow="hidden"
        />
      )}
      {showCapacity && (
        <ReferenceLine
          y={capacity}
          stroke="none"
          label={{
            value: `huidige capaciteit: ${capacity}`,
            position: 'insideBottomLeft',
            fill: CAPACITY_STROKE,
            fontSize: 12
          }}
        />
      )}
      <Tooltip content={<CustomizedTooltip />} contentStyle={{ color: '#333333' }} />
      {config?.sumTotal !== true && <Legend {...legend.legendProps} />}
      {renderLineSeries()}
    </LineChart>
  );

  return (
    <div className="relative">
      
      <div className="flex justify-between my-2">
        <div className="flex flex-start">

          {title && <h2 className="text-4xl my-2">
            {title}
          </h2>}

          {chartData && chartData.length > 0 && <div className="flex justify-center flex-col ml-2">
            <button onClick={() => {
              const csvRows = hasPeakTotals
                ? chartData.map(row => ({ ...row, [TOTAAL_KEY]: getRowTotal(row, totalsByTime) }))
                : chartData;
              const preparedData = prepareDataForCsv(csvRows);
              const filename = `${moment(filter.ontwikkelingvan).format('YYYY-MM-DD')}_to_${moment(filter.ontwikkelingtot).format('YYYY-MM-DD')}_beschikbare_voertuigen`;
              downloadCsv(preparedData, filename);
            }} className="opacity-50 cursor-pointer">
              <img src="/components/StatsPage/icon-download-to-csv.svg" width="30" alt="Download to CSV" title="Download to CSV" />
            </button>
          </div>}

        </div>

        {doShowDetailledAggregatedData(filter, zones) && <div className={"text-sm flex flex-col justify-center"}>
          <div className="flex">
            {doShowDetailledAggregatedData(filter, zones) && (
              <InfoTooltip className="mx-2 inline-block">
                <span className="block">
                  Het aantal geparkeerde voertuigen in de zone wordt ongeveer elke 5 minuten geteld.
                </span>
                <span className="block mt-2">
                  <b>Max per aanbieder:</b> de hoogste telling van die aanbieder binnen het
                  tijdsinterval (bijvoorbeeld de dag).
                </span>
                <span className="block mt-2">
                  {hasPeakTotals ? (
                    <>
                      <b>Totaal:</b> het hoogste aantal voertuigen dat binnen het tijdsinterval
                      tegelijk in de zone stond, van alle getoonde aanbieders samen. Dit is meestal
                      lager dan de optelsom van de lijnen per aanbieder, omdat aanbieders hun
                      maximum vaak op verschillende momenten bereiken.
                    </>
                  ) : (
                    <>
                      <b>Totaal:</b> de optelsom van de maxima per aanbieder. Omdat aanbieders hun
                      maximum vaak op verschillende momenten bereiken, kan dit hoger zijn dan het
                      aantal voertuigen dat er ooit tegelijk stond.
                    </>
                  )}
                </span>
              </InfoTooltip>
            )}

            {/* As long as min doesn't count 0 values, only show 'max' */}
            {aggregationFunctionButtonsToRender.map(x => renderAggregationFunctionButton(x.name, x.title))}
          </div>
        </div>}

      </div>

      <div className="relative" style={{ width: '100%', height: config?.height || '400px' }}>
        {isLoading ? (
          <ChartSkeleton height="100%" />
        ) : error ? (
          <ChartErrorState onRetry={refetch} />
        ) : !chartData || chartData.length === 0 ? (
          <ChartEmptyState />
        ) : (
          <>
            {isRefreshing && <ChartRefreshingOverlay />}
            <ResponsiveContainer>
              {renderChart()}
            </ResponsiveContainer>
          </>
        )}
      </div>

    </div>
  )
}

export default BeschikbareVoertuigenChart;
