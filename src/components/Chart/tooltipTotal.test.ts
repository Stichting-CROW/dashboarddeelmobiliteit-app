import {getTooltipTotal} from './tooltipTotal';
import {CAPACITY_KEY, PREVIOUS_TOTAAL_KEY, TOTAAL_KEY} from './chartConstants';

const entry = (key: string, value: unknown, name: string = key) => ({dataKey: key, name, value});

describe('getTooltipTotal', () => {
  it('does not add the hub capacity to a single provider', () => {
    // Feedback case HUB3201: capacity 5 + Check 4 was shown as "Totaal: 9"
    expect(getTooltipTotal([entry(CAPACITY_KEY, 5), entry('check', 4, 'Check')])).toBeNull();
  });

  it('sums providers only, leaving out capacity and previous period', () => {
    const payload = [
      entry(CAPACITY_KEY, 5),
      entry(PREVIOUS_TOTAAL_KEY, 30),
      entry('check', 4, 'Check'),
      entry('lime', 3, 'Lime')
    ];
    expect(getTooltipTotal(payload)).toBe(7);
  });

  it('does not add the previous period to a single provider', () => {
    expect(getTooltipTotal([entry(PREVIOUS_TOTAAL_KEY, 30), entry('check', 4, 'Check')])).toBeNull();
  });

  it('returns null when the chart has its own Totaal series', () => {
    const payload = [entry('check', 4, 'Check'), entry('lime', 3, 'Lime'), entry(TOTAAL_KEY, 7)];
    expect(getTooltipTotal(payload)).toBeNull();
  });

  it('treats missing and non-numeric values as 0', () => {
    expect(getTooltipTotal([entry('check', null), entry('lime', '3'), entry('felyx', 'x')])).toBe(3);
  });

  it('returns null for an empty or missing payload', () => {
    expect(getTooltipTotal([])).toBeNull();
    expect(getTooltipTotal(undefined)).toBeNull();
  });
});
