import {mergePreviousPeriodTotals} from './previousPeriod';
import {PREVIOUS_TOTAAL_KEY, TOTAAL_KEY} from './chartConstants';

describe('mergePreviousPeriodTotals', () => {
  it('sums the providers of the previous period', () => {
    const merged = mergePreviousPeriodTotals([{time: 'a'}], [{time: 'p', check: 27, lime: 8}]);
    expect(merged[0][PREVIOUS_TOTAAL_KEY]).toBe(35);
  });

  it('uses the Totaal of the previous period when it has one', () => {
    const previous = [{time: 'p', check: 27, lime: 8, [TOTAAL_KEY]: 29}];
    const merged = mergePreviousPeriodTotals([{time: 'a'}], previous);
    expect(merged[0][PREVIOUS_TOTAAL_KEY]).toBe(29);
  });

  it('gives rows without a previous counterpart null', () => {
    const merged = mergePreviousPeriodTotals([{time: 'a'}, {time: 'b'}], [{time: 'p', check: 1}]);
    expect(merged[1][PREVIOUS_TOTAAL_KEY]).toBeNull();
  });
});
