import {
  getAvailabilityTotals,
  getAvailabilityTotalsByTime,
  getShownOperatorIds,
  withoutTotals
} from './availabilityTotals';

describe('getAvailabilityTotals', () => {
  it('returns the totals with the raw API time', () => {
    const data = {availability_stats: {values: [], totals: [{time: '2026-08-31T08:00:00', total: 29}]}};
    expect(getAvailabilityTotals(data)).toEqual([{time: '2026-08-31T08:00:00', total: 29}]);
  });

  it('returns null when the response has no totals', () => {
    expect(getAvailabilityTotals({availability_stats: {values: []}})).toBeNull();
  });
});

describe('withoutTotals', () => {
  it('removes totals and keeps the values', () => {
    const data = {availability_stats: {values: [{check: 1}], totals: [{time: 'x', total: 1}]}};
    expect(withoutTotals(data)).toEqual({availability_stats: {values: [{check: 1}]}});
  });

  it('returns data without totals unchanged', () => {
    const data = {availability_stats: {values: []}};
    expect(withoutTotals(data)).toBe(data);
    expect(withoutTotals(null)).toBeNull();
  });
});

const aanbieders = [{system_id: 'check'}, {system_id: 'lime'}, {system_id: 'felyx'}];

describe('getShownOperatorIds', () => {
  it('returns all active operators without exclusions', () => {
    expect(getShownOperatorIds({aanbiedersexclude: ''}, {aanbieders})).toEqual(['check', 'lime', 'felyx']);
  });

  it('leaves out operators excluded in the filter', () => {
    expect(getShownOperatorIds({aanbiedersexclude: 'lime'}, {aanbieders})).toEqual(['check', 'felyx']);
  });

  it('limits operator accounts to their own operator', () => {
    const metadata = {aanbieders, aclOperators: [{system_id: 'felyx'}]};
    expect(getShownOperatorIds({aanbiedersexclude: ''}, metadata)).toEqual(['felyx']);
  });

  it('returns nothing without metadata', () => {
    expect(getShownOperatorIds({}, {})).toEqual([]);
  });
});

describe('getAvailabilityTotalsByTime', () => {
  it('keys totals by the same time format as the chart rows', () => {
    const data = {
      availability_stats: {
        values: [{time: '2026-08-31T00:00:00', check: 27, lime: 8}],
        totals: [{time: '2026-08-31T00:00:00', total: 29}]
      }
    };
    const totals = getAvailabilityTotalsByTime(data);
    expect(totals?.get('2026-08-31 00:00:00')).toBe(29);
  });

  it('returns null when the response has no totals', () => {
    expect(getAvailabilityTotalsByTime({availability_stats: {values: []}})).toBeNull();
    expect(getAvailabilityTotalsByTime(null)).toBeNull();
  });
});
