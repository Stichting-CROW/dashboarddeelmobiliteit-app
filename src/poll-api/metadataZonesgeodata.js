import {isLoggedIn, shouldTreatMunicipalitiesAsNlWide} from '../helpers/authentication.js';
import {
  BELEIDSZONES_MDS_PHASES_PARAM_WITH_ARCHIVED,
  isBeleidszoneWithStats,
} from '../api/beleidszones';

export const getEmptyZonesGeodataPayload = () => {
  return {
    "data": {
      "type":"FeatureCollection",
      "features":[]
    },
    "filter": ""
  }
}

/** Cache for MDS public/zones responses by municipality code. Avoids refetch when only filter.zones changes. */
const mdsZonesCache = new Map();

/**
 * Bumped on every geodata update that may publish a polygon. Responses from
 * older calls are dropped so a slow fetch for the previously selected zone
 * cannot overwrite the shape of the zone the user just picked.
 */
let zonesGeodataRequest = 0;

const parseSelectedZoneIds = (zonesValue) => {
  if (!zonesValue) return null;
  const ids = String(zonesValue)
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);
  return ids.length > 0 ? ids : null;
};

/**
 * Area selection (`gebied|zones`) the map was last zoomed to. Zone geodata gets
 * rebuilt for several reasons (login, zone reload, switching data source), but the
 * map may only be re-fitted when the user actually picked another place or zone.
 * Otherwise a refresh of the same selection would throw away the current viewport.
 */
let lastZoomedSelection = null;

const getSelectionKey = (state) => `${state.filter.gebied}|${state.filter.zones}`;

/** True when the URL pins an explicit viewport, which must win over the area extent. */
const hasViewportInUrl = () => {
  if (typeof window === 'undefined') return false;
  const queryParams = new URLSearchParams(window.location.search);
  return Boolean(queryParams.get('lat') && queryParams.get('lng') && queryParams.get('zoom'));
};

/**
 * Decides whether this geodata update should also move the map, and records the
 * selection so subsequent updates for the same selection leave the viewport alone.
 */
const claimZoomForSelection = (state) => {
  const selectionKey = getSelectionKey(state);
  const isFirstUpdate = lastZoomedSelection === null;
  const shouldZoom = selectionKey !== lastZoomedSelection && !(isFirstUpdate && hasViewportInUrl());

  lastZoomedSelection = selectionKey;

  return shouldZoom;
};

const buildGeodataFromMdsZones = (zones, selectedZoneIds, store, state, shouldZoom) => {
  const st = require('geojson-bounds');
  const geojson = { type: 'FeatureCollection', features: [] };
  let fullextent = undefined;

  const zonesToUse = selectedZoneIds && selectedZoneIds.length > 0
    ? zones.filter((z) => selectedZoneIds.includes(String(z.zone_id)))
    : zones.filter(isBeleidszoneWithStats);

  zonesToUse.forEach((zonedata) => {
    const geom = zonedata.area?.geometry;
    if (!geom || (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon')) return;

    const feature = { type: 'Feature', geometry: geom };
    geojson.features.push(feature);

    const extent = st.extent(feature);
    if (fullextent === undefined) {
      fullextent = extent;
    } else {
      fullextent[0] = Math.min(extent[0], fullextent[0]);
      fullextent[1] = Math.min(extent[1], fullextent[1]);
      fullextent[2] = Math.max(extent[2], fullextent[2]);
      fullextent[3] = Math.max(extent[3], fullextent[3]);
    }
  });

  const payload = { data: geojson, filter: state.filter.zones, bounds: fullextent };
  store.dispatch({ type: 'SET_ZONES_GEODATA', payload });
  if (shouldZoom) {
    store.dispatch({ type: 'LAYER_SET_ZONES_EXTENT', payload: fullextent });
  }
};

const buildGeodataFromDashboardZones = (metadata, store, state, shouldZoom) => {
  const st = require('geojson-bounds');
  const geojson = { type: 'FeatureCollection', features: [] };
  let fullextent = undefined;

  metadata.zones.forEach((zonedata) => {
    const geom = zonedata.geojson;
    if (!geom || (geom.type !== 'Polygon' && geom.type !== 'MultiPolygon')) return;

    const feature = { type: 'Feature', geometry: geom };
    geojson.features.push(feature);

    const extent = st.extent(feature);
    if (fullextent === undefined) {
      fullextent = extent;
    } else {
      fullextent[0] = Math.min(extent[0], fullextent[0]);
      fullextent[1] = Math.min(extent[1], fullextent[1]);
      fullextent[2] = Math.max(extent[2], fullextent[2]);
      fullextent[3] = Math.max(extent[3], fullextent[3]);
    }
  });

  const payload = { data: geojson, filter: state.filter.zones, bounds: fullextent };
  store.dispatch({ type: 'SET_ZONES_GEODATA', payload });
  if (shouldZoom) {
    store.dispatch({ type: 'LAYER_SET_ZONES_EXTENT', payload: fullextent });
  }
};

export const updateZonesgeodata = (store) => {
  try {
    if (store === undefined) return false;

    const state = store.getState();
    const pathName = typeof window !== 'undefined' ? window.location?.pathname ?? '' : '';
    const useMds = pathName.includes('/stats/beleidszones');

    // Choosing a zone reloads the beleidszones list and sets zones_loaded to
    // false before that reload finishes. The stats preview polygon comes from
    // MDS, not from that list, so the reload must not skip the new shape.
    // Other pages still wait until their zone list is available.
    if (state.metadata.zones_loaded === false && !useMds) return false;

    const requestId = ++zonesGeodataRequest;
    const isCurrentRequest = () => requestId === zonesGeodataRequest;

    const shouldZoom = claimZoomForSelection(state);

    let zone_ids = '';
    if (!state) {
      zone_ids = '';
    } else if (state.filter.gebied === '' && shouldTreatMunicipalitiesAsNlWide(state)) {
      // Don't show all zone boundaries. For admins and large non-admin orgs this
      // would enumerate every municipality zone_id into the request, which the
      // upstream server rejects with a 502 (and NL-wide boundaries aren't useful).
    } else if (state.filter.gebied === '') {
      zone_ids = state.metadata.zones
        .filter((zone) => zone.zone_type === 'municipality')
        .map((zone) => zone.zone_id)
        .join(',');
    } else if (state.filter.zones.length === 0) {
      const list_g = state.metadata.gebieden
        .filter((gebied) => gebied.gm_code === state.filter.gebied)
        .map((gebied) => gebied.gm_code);
      const list_z = state.metadata.zones.filter(
        (zone) => zone.zone_type === 'municipality' && list_g.includes(zone.municipality)
      );
      zone_ids = list_z.map((zone) => zone.zone_id).join(',');
    } else {
      zone_ids = state.filter.zones;
    }

    if (zone_ids === '' && !useMds) {
      store.dispatch({ type: 'SET_ZONES_GEODATA', payload: getEmptyZonesGeodataPayload() });
      return;
    }

    if (useMds) {
      if (!state.filter.gebied) {
        store.dispatch({ type: 'SET_ZONES_GEODATA', payload: getEmptyZonesGeodataPayload() });
        return;
      }

      const gmCode = state.filter.gebied;
      const cachedZones = mdsZonesCache.get(gmCode);

      if (cachedZones) {
        const selectedZoneIds = parseSelectedZoneIds(state.filter.zones);
        buildGeodataFromMdsZones(cachedZones, selectedZoneIds, store, state, shouldZoom);
        return;
      }

      store.dispatch({ type: 'SHOW_LOADING', payload: true });

      const url = `${process.env.REACT_APP_MDS_URL}/public/zones?municipality=${encodeURIComponent(gmCode)}&geography_types=no_parking&geography_types=stop&geography_types=monitoring&${BELEIDSZONES_MDS_PHASES_PARAM_WITH_ARCHIVED}`;

      fetch(url)
        .then((response) => {
          if (!response.ok) {
            console.error('unable to fetch MDS zones:', response.status);
            return [];
          }
          return response.json();
        })
        .then((raw) => {
          // A newer selection has already taken over this update.
          if (!isCurrentRequest()) return;
          const zones = Array.isArray(raw) ? raw : raw?.zones ?? raw?.data ?? [];
          mdsZonesCache.set(gmCode, zones);
          const liveState = store.getState();
          const selectedZoneIds = parseSelectedZoneIds(liveState.filter?.zones);
          buildGeodataFromMdsZones(
            zones,
            selectedZoneIds,
            store,
            liveState,
            shouldZoom
          );
        })
        .catch((ex) => console.error('unable to fetch MDS zone geodata', ex))
        .finally(() => {
          if (!isCurrentRequest()) return;
          store.dispatch({ type: 'SHOW_LOADING', payload: false });
        });

      return;
    }

    store.dispatch({ type: 'SHOW_LOADING', payload: true });

    const url_zonesgeodata = isLoggedIn(state)
      ? `${process.env.REACT_APP_MAIN_API_URL}/dashboard-api/zones?zone_ids=${zone_ids}&include_geojson=true`
      : `${process.env.REACT_APP_MAIN_API_URL}/dashboard-api/public/zones?zone_ids=${zone_ids}&include_geojson=true`;

    const fetchOptions = isLoggedIn(state)
      ? { headers: { authorization: 'Bearer ' + state.authentication.user_data.token } }
      : {};

    fetch(url_zonesgeodata, fetchOptions)
      .then((response) => {
        if (!response.ok) {
          console.error('unable to fetch:', response);
          return;
        }
        return response.json();
      })
      .then((metadata) => {
        if (!isCurrentRequest()) return;
        if (!metadata?.zones) return;
        buildGeodataFromDashboardZones(metadata, store, store.getState(), shouldZoom);
      })
      .catch((ex) => console.error('unable to fetch zone geodata', ex))
      .finally(() => {
        if (!isCurrentRequest()) return;
        store.dispatch({ type: 'SHOW_LOADING', payload: false });
      });
  } catch (ex) {
    console.error('Unable to update zones', ex);
  }
};
