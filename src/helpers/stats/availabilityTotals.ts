import moment from 'moment-timezone';
import {getAclOperatorSystemIds} from '../../poll-api/pollTools.js';
import {archivedProviders} from '../providers.js';

/**
 * Operators shown in the vehicle charts: the active operators minus the ones
 * excluded in the filter or archived. Operator accounts are limited to their
 * own operator, like in createFilterparameters.
 */
export const getShownOperatorIds = (
  filter: {aanbiedersexclude?: string},
  metadata: {aanbieders?: {system_id?: string}[]; aclOperators?: {system_id?: string}[]}
): string[] => {
  const excluded = new Set([
    ...(filter?.aanbiedersexclude ? filter.aanbiedersexclude.split(',') : []),
    ...archivedProviders
  ]);
  const aclOperatorIds = getAclOperatorSystemIds(metadata);
  return (metadata?.aanbieders || [])
    .map((aanbieder) => aanbieder.system_id)
    .filter((id): id is string => Boolean(id) && !excluded.has(id))
    .filter((id) => aclOperatorIds.length !== 1 || aclOperatorIds.includes(id));
};

/**
 * Totals per time bucket from a stats_v2 availability response, keyed by the
 * same 'YYYY-MM-DD HH:mm:ss' time as the rows of getAggregatedChartData.
 * Returns null if the response has no totals (older API, or a response whose
 * totals do not match the shown operators); callers then sum the operators.
 */
export const getAvailabilityTotalsByTime = (vehiclesData): Map<string, number> | null => {
  const totals = vehiclesData?.availability_stats?.totals;
  if (!Array.isArray(totals)) return null;
  const byTime = new Map<string, number>();
  totals.forEach(({time, total}) => {
    const key = moment.tz(time, 'YYYY-MM-DDTHH:mm:ss', true, 'Europe/Amsterdam')
      .format('YYYY-MM-DD HH:mm:ss');
    byTime.set(key, Number(total) || 0);
  });
  return byTime;
};

/**
 * Totals per time bucket from a stats_v2 availability response, with the raw
 * API time (same shape as getTotalsPerHour). Null if the response has no totals.
 */
export const getAvailabilityTotals = (vehiclesData): {time: string; total: number}[] | null => {
  const totals = vehiclesData?.availability_stats?.totals;
  if (!Array.isArray(totals)) return null;
  return totals.map(({time, total}) => ({time, total: Math.round(Number(total) || 0)}));
};

/** Totals are only valid for the operators they were requested for */
export const withoutTotals = (vehicleData) => {
  if (!vehicleData?.availability_stats?.totals) return vehicleData;
  const {totals, ...availabilityStats} = vehicleData.availability_stats;
  return {...vehicleData, availability_stats: availabilityStats};
};
