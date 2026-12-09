import { updateZonesgeodata } from './metadataZonesgeodata';

const polygonAt = (origin) => ({
  type: 'Polygon',
  coordinates: [[
    [origin, 52],
    [origin + 0.01, 52],
    [origin + 0.01, 52.01],
    [origin, 52.01],
    [origin, 52],
  ]],
});

const mdsZone = (zoneId) => ({
  zone_id: zoneId,
  geography_type: 'monitoring',
  phase: 'active',
  area: { geometry: polygonAt(4 + zoneId / 100) },
});

const okJson = (body) => ({
  ok: true,
  json: () => Promise.resolve(body),
});

const flush = () => new Promise((resolve) => {
  setTimeout(resolve, 0);
});

const createStore = (state) => ({
  dispatched: [],
  getState: () => state,
  dispatch(action) {
    this.dispatched.push(action);
    if (action.type === 'SET_ZONES_GEODATA') {
      state.zones_geodata = action.payload;
    }
  },
});

const publishedGeodata = (store) => store.dispatched
  .filter((action) => action.type === 'SET_ZONES_GEODATA')
  .map((action) => action.payload);

const originOf = (payload) => payload.data.features[0].geometry.coordinates[0][0][0];

describe('updateZonesgeodata on /stats/beleidszones', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    window.history.pushState({}, '', '/stats/beleidszones');
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('rebuilds the selected polygon while the zone list is reloading', async () => {
    const pending = [];
    global.fetch = jest.fn(() => new Promise((resolve) => {
      pending.push(resolve);
    }));

    const state = {
      metadata: { zones_loaded: true, zones: [], gebieden: [] },
      filter: { gebied: 'GM1001', zones: '11' },
      authentication: {},
    };
    const store = createStore(state);

    updateZonesgeodata(store);
    pending[0](okJson([mdsZone(11), mdsZone(22)]));
    await flush();

    state.metadata.zones_loaded = false;
    state.filter.zones = '22';
    updateZonesgeodata(store);

    const last = publishedGeodata(store).pop();
    expect(pending).toHaveLength(1);
    expect(last.filter).toBe('22');
    expect(last.data.features).toHaveLength(1);
    expect(originOf(last)).toBeCloseTo(4.22);
  });

  it('ignores a slower response for the previously selected zone', async () => {
    const pending = [];
    global.fetch = jest.fn(() => new Promise((resolve) => {
      pending.push(resolve);
    }));

    const state = {
      metadata: { zones_loaded: true, zones: [], gebieden: [] },
      filter: { gebied: 'GM1002', zones: '11' },
      authentication: {},
    };
    const store = createStore(state);

    updateZonesgeodata(store);
    state.metadata.zones_loaded = false;
    state.filter.zones = '22';
    updateZonesgeodata(store);

    pending[1](okJson([mdsZone(11), mdsZone(22)]));
    await flush();
    pending[0](okJson([mdsZone(11), mdsZone(22)]));
    await flush();

    const last = publishedGeodata(store).pop();
    expect(last.filter).toBe('22');
    expect(last.data.features).toHaveLength(1);
    expect(originOf(last)).toBeCloseTo(4.22);
  });
});
