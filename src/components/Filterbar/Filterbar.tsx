import './css/Filterbar.css';
import './css/FilterbarPermits.css';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import moment from 'moment';
import FilteritemGebieden from './FilteritemGebieden.jsx';
import FilteritemDatum from './FilteritemDatum.jsx';
import FilteritemDatumVanTot from './FilteritemDatumVanTot.jsx';
import FilteritemDuur from './FilteritemDuur.jsx';
import FilteritemAanbieders from './FilteritemAanbieders';
import FilteritemZones from './FilteritemZones.jsx';
import {
  FilteritemMarkersAfstand,
  FilteritemMarkersParkeerduur
} from './FilteritemMarkers.jsx';
import FilteritemNonOperationalVehicles from './FilteritemNonOperationalVehicles';
import FilteritemShowAllNlVehicles from './FilteritemShowAllNlVehicles';
import FilteritemHerkomstBestemming from './FilteritemHerkomstBestemming';
import FilteritemVoertuigTypes from './FilteritemVoertuigTypes';
import LogoDashboardDeelmobiliteit from '../Logo/LogoDashboardDeelmobiliteit';
import Fieldset from '../Fieldset/Fieldset';
import { isRentalsLayerActive, selectActiveDataLayers } from '../../helpers/layerSelectors';
import { isAdmin } from '../../helpers/authentication.js';

import { StateType } from '../../types/StateType';

import FilterbarServiceAreas from './FilterbarServiceAreas';
import FilterbarZones from './FilterbarZones';
import FilterbarRentals from './FilterbarRentals';
import FilterbarHb from './FilterbarHb';
import FilterbarPolicyHubs from './FilterbarPolicyHubs';
import FilterbarPermits from './FilterbarPermits';
import FilterbarBeleidszones from './FilterbarBeleidszones';
import FilterbarDatakwaliteit from './FilterbarDatakwaliteit';
import FilterbarStart from './FilterbarStart';
import FilterbarStatistiek from './FilterbarStatistiek';

import {
  DISPLAYMODE_PARK,
  DISPLAYMODE_RENTALS,
  DISPLAYMODE_ZONES_ADMIN,
  DISPLAYMODE_ZONES_PUBLIC,
  DISPLAYMODE_SERVICE_AREAS,
  DISPLAYMODE_POLICY_HUBS,
  DISPLAYMODE_START,
  DISPLAYMODE_DASHBOARD,
  DISPLAYMODE_OTHER,
  DISPLAYMODE_VERHUURDATA_HB
} from '../../reducers/layers.js';

export interface FilterbarProps {
  displayMode: string;
  visible?: boolean;
  hideLogo?: boolean;
}

function Filterbar({
  displayMode,
  visible,
  hideLogo
}: FilterbarProps) {
  const location = useLocation();
  const pathname = location.pathname;
  const isBeleidsinfoBeta = pathname === '/stats/beleidsinfo-beta';
  const isBeleidsinfo = pathname === '/stats/beleidsinfo' || isBeleidsinfoBeta;

  const activeDataLayers = useSelector(selectActiveDataLayers);

  const isLoggedIn = useSelector((state: StateType) => {
    return state.authentication.user_data ? true : false;
  });

  // NL-wide accounts already see all vehicles with full details
  const isNlWideAccount = useSelector((state: StateType) => {
    return isAdmin(state) || state.metadata?.is_admin === true;
  });

  const filter = useSelector((state: StateType) => {
    return state.filter;
  });

  const filterDatum = useSelector((state: StateType) => {
    return state.filter && state.filter.datum ? state.filter.datum : new Date().toISOString();
  });

  const viewRentals = useSelector((state: StateType) => {
    return state.layers ? state.layers.view_rentals : null;
  });

  const checkRentalsLayerActive = (layerName: string): boolean => {
    return isRentalsLayerActive(activeDataLayers, layerName);
  };

  const ispark = displayMode === DISPLAYMODE_PARK;
  const isrentals = displayMode === DISPLAYMODE_RENTALS;
  const iszonesadmin = displayMode === DISPLAYMODE_ZONES_ADMIN;
  const iszonespublic = displayMode === DISPLAYMODE_ZONES_PUBLIC;
  const isservicegebieden = displayMode === DISPLAYMODE_SERVICE_AREAS;
  const isPolicyHubs = displayMode === DISPLAYMODE_POLICY_HUBS;
  const isStart = displayMode === DISPLAYMODE_START;
  const isPrestatiesAanbieders =
    displayMode === DISPLAYMODE_DASHBOARD && pathname === '/stats/prestaties-aanbieders';
  const isBeleidszones = pathname === '/stats/beleidszones';
  const isDatakwaliteit =
    displayMode === DISPLAYMODE_DASHBOARD && pathname === '/stats/datakwaliteit';
  const isontwikkeling = displayMode === DISPLAYMODE_OTHER;

  const showdatum = isrentals || ispark || !isLoggedIn;
  const showduur = isrentals;
  const showparkeerduur = ispark;
  const showafstand = isrentals;
  const showherkomstbestemming = isrentals;
  const showvantot = isontwikkeling;
  const showvervoerstype = isrentals || ispark || !isLoggedIn;
  const is_hb_view = checkRentalsLayerActive(DISPLAYMODE_VERHUURDATA_HB);

  const filterGebied = useSelector((state: StateType) => {
    return state.filter ? state.filter.gebied : null;
  });

  // Show custom zones if >= 2022-11
  // We have detailled aggregated stats from 2022-11
  const doShowCustomZones =
    moment(filter?.ontwikkelingvan).unix() >= moment('2022-11-01 00:00').unix();

  let zonesToShow: ('residential_area' | 'custom' | 'neighborhood')[];
  if (isontwikkeling) {
    zonesToShow = ['residential_area'];
    if (doShowCustomZones) {
      zonesToShow.push('custom');
    }
  } else {
    zonesToShow = ['residential_area', 'custom', 'neighborhood'];
  }

  return (
    <>
      {/* Zones */}
      {(iszonespublic || iszonesadmin) && (
        <FilterbarZones
          view={iszonespublic ? 'readonly' : 'adminView'}
          hideLogo={hideLogo}
        />
      )}

      {/* Servicegebieden */}
      {isservicegebieden && (
        <FilterbarServiceAreas hideLogo={hideLogo} />
      )}

      {/* Beleidshubs */}
      {isPolicyHubs && (
        <FilterbarPolicyHubs hideLogo={hideLogo} view="readonly" />
      )}

      {/* HB */}
      {isrentals && is_hb_view && (
        <FilterbarHb
          hideLogo={hideLogo}
          displayMode={displayMode}
          visible={visible}
        />
      )}

      {/* Verhuringen */}
      {isrentals && !is_hb_view && (
        <FilterbarRentals
          hideLogo={hideLogo}
          displayMode={displayMode}
          visible={visible}
        />
      )}

      {isStart && (
        <FilterbarStart hideLogo={hideLogo ?? false} hideDatumTijd={true} />
      )}

      {/* Prestaties aanbieders */}
      {isPrestatiesAanbieders && (
        <FilterbarPermits hideLogo={hideLogo ?? false} hideDatumTijd={true} />
      )}

      {/* Beleidszones */}
      {isBeleidszones && (
        <FilterbarBeleidszones hideLogo={hideLogo ?? false} />
      )}

      {/* Datakwaliteit */}
      {isDatakwaliteit && (
        <FilterbarDatakwaliteit hideLogo={hideLogo ?? false} />
      )}

      {/* Default */}
      {!(
        iszonespublic ||
        iszonesadmin ||
        isservicegebieden ||
        isPolicyHubs ||
        isrentals ||
        isPrestatiesAanbieders ||
        isBeleidszones ||
        isDatakwaliteit ||
        isStart
      ) && (
        <div className="filter-bar-inner">
          <div
            className="justify-between hidden sm:flex"
            style={{ paddingBottom: '48px' }}
          >
            <div style={{ minWidth: '82px' }}>
              {!hideLogo &&
                (ispark ? (
                  <LogoDashboardDeelmobiliteit />
                ) : (
                  <Link to="/">
                    <LogoDashboardDeelmobiliteit />
                  </Link>
                ))}
            </div>
            <div
              className="ml-4 text-sm flex justify-center flex-col"
              style={{ color: '#FD862E' }}
            >
              {/* INFO */}
            </div>
          </div>

          {isBeleidsinfo && <FilterbarStatistiek />}

          {isLoggedIn && showdatum && <FilteritemDatum disabled={false} />}

          {!isLoggedIn && showdatum && (
            <div>
              <div className="filter-datum-container">
                <div className="filter-datum-title">Tijd</div>
                <div className="filter-datum-box-row">
                  {moment(filterDatum).format('HH:mm')}
                </div>
              </div>
            </div>
          )}

          {isLoggedIn && showduur && <FilteritemDuur />}

          {showvantot && !isBeleidsinfoBeta && (
            <Fieldset title="Periode">
              <FilteritemDatumVanTot
                presetButtons={[
                  { key: 'fdvt-po1', view: 'vandaag', label: 'Vandaag' },
                  { key: 'fdvt-po2', view: 'laatste2dagen', label: 'Laatste 2 dagen' },
                  { key: 'fdvt-po3', view: 'laatste7dagen', label: 'Laatste 7 dagen' },
                  { key: 'fdvt-po4', view: 'laatste30dagen', label: 'Laatste 30 dagen' },
                  { key: 'fdvt-po5', view: 'laatste90dagen', label: 'Laatste 90 dagen' },
                  { key: 'fdvt-po6', view: 'laatste12maanden', label: 'Laatste 12 maanden' },
                  { key: 'fdvt-po7', view: 'ditjaar', label: 'Dit jaar' },
                  { key: 'fdvt-po8', view: 'vorigjaar', label: 'Vorig jaar' },
                ]}
                defaultStartDate={moment().subtract(30, 'days').toDate()}
                defaultEndDate={new Date()}
              />
            </Fieldset>
          )}

          {/* Beleidsinfo (beta) only has complete data up to and including yesterday */}
          {showvantot && isBeleidsinfoBeta && (
            <Fieldset title="Periode">
              <FilteritemDatumVanTot
                presetButtons={[
                  { key: 'fdvt-po3', view: 'laatste7dagen_yesterday', label: 'Laatste 7 dagen' },
                  { key: 'fdvt-po4', view: 'laatste30dagen_yesterday', label: 'Laatste 30 dagen' },
                  { key: 'fdvt-po5', view: 'laatste90dagen_yesterday', label: 'Laatste 90 dagen' },
                  { key: 'fdvt-po6', view: 'laatste12maanden', label: 'Laatste 12 maanden' },
                  { key: 'fdvt-po7', view: 'ditjaar', label: 'Dit jaar' },
                  { key: 'fdvt-po8', view: 'vorigjaar', label: 'Vorig jaar' },
                ]}
                defaultStartDate={moment().subtract(31, 'days').startOf('day').toDate()}
                defaultEndDate={moment().subtract(1, 'day').startOf('day').toDate()}
                maxDate={moment().subtract(1, 'day').startOf('day').toDate()}
              />
            </Fieldset>
          )}

          <Fieldset
            title="Plaats"
            titleAddon={isLoggedIn && ispark && !isNlWideAccount
              ? <FilteritemShowAllNlVehicles />
              : undefined}
          >
            <FilteritemGebieden />
          </Fieldset>

          {filterGebied && !isBeleidsinfoBeta && (
            <Fieldset title="Zones">
              <FilteritemZones
                zonesToShow={zonesToShow}
                beleidszonesRedirect={isBeleidsinfo}
              />
            </Fieldset>
          )}

          {isLoggedIn && showparkeerduur && (
            <Fieldset title="Parkeerduur">
              <FilteritemMarkersParkeerduur />
            </Fieldset>
          )}

          {isLoggedIn && showparkeerduur && (
            <Fieldset title="Toon alleen defecte voertuigen?">
              <FilteritemNonOperationalVehicles />
            </Fieldset>
          )}

          {isLoggedIn && showafstand && <FilteritemMarkersAfstand />}

          {isLoggedIn && showherkomstbestemming && (
            <FilteritemHerkomstBestemming />
          )}

          {showvervoerstype && (
            <Fieldset title="Voertuigtype">
              <FilteritemVoertuigTypes />
            </Fieldset>
          )}

          {/* Beleidsinfo (beta) charts are per modality, without an operator filter */}
          {!isBeleidsinfoBeta && <FilteritemAanbieders />}
        </div>
      )}

      <div
        className="filter-bar-version mt-auto pt-6 pb-6 tsext-right"
        style={{
          color: '#B2B2B2',
          fontSize: '10px',
        }}
      >
        Versie{' '}
        <a
          href="https://github.com/Stichting-CROW/dashboarddeelmobiliteit-app/blob/main/RELEASES.md#dashboard-deelmobiliteit-app-releases"
          target="_blank"
          rel="external noreferrer"
          className="underline"
        >
          2026-12-09
        </a>
      </div>
    </>
  );
}

export default Filterbar;
