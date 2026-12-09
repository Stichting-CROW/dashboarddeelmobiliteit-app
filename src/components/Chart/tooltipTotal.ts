import {CAPACITY_KEY, PREVIOUS_TOTAAL_KEY, TOTAAL_KEY} from './chartConstants';

/** Subset of a recharts tooltip payload entry that is relevant for the total */
export interface TooltipPayloadEntry {
  name?: string;
  dataKey?: string | number;
  value?: unknown;
}

/**
 * Reference series: they are shown in the tooltip, but are not vehicles or
 * rentals of the hovered interval, so they must never be part of a total.
 */
const REFERENCE_SERIES_KEYS: readonly string[] = [CAPACITY_KEY, PREVIOUS_TOTAAL_KEY];

const getSeriesKey = (entry: TooltipPayloadEntry): string =>
  String(entry.dataKey ?? entry.name ?? '');

const isReferenceSeries = (entry: TooltipPayloadEntry): boolean =>
  REFERENCE_SERIES_KEYS.includes(getSeriesKey(entry)) ||
  REFERENCE_SERIES_KEYS.includes(String(entry.name ?? ''));

const isTotaalSeries = (entry: TooltipPayloadEntry): boolean =>
  getSeriesKey(entry) === TOTAAL_KEY || entry.name === TOTAAL_KEY;

/**
 * Returns the total to show below the tooltip items, or null if no total
 * should be shown:
 * - the chart already has its own "Totaal" series, or
 * - fewer than two series can be summed (a total of one value adds nothing).
 *
 * The capacity line and the previous-period line are never summed.
 */
export const getTooltipTotal = (payload: TooltipPayloadEntry[] | undefined): number | null => {
  if (!payload || payload.length === 0) return null;
  if (payload.some(isTotaalSeries)) return null;

  const summable = payload.filter((entry) => !isReferenceSeries(entry));
  if (summable.length < 2) return null;

  return summable.reduce((sum, entry) => sum + (Number(entry.value) || 0), 0);
};
