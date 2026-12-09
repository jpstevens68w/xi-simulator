// The quarter sidebar: a row of icons, each opening one panel. Keeps the screen readable.
import { useState } from 'react';
import { BLOCS, ORGANS } from '../engine/types';
import type { BlocKey, GameState, OrganKey, Posture } from '../engine/types';
import { canAppoint, canPurge } from '../engine/game';
import { strikeRisks } from '../engine/statecraft';
import { t } from '../i18n';
import { OrgansPanel, PowerPanel } from './components';
import type { PhoneAct } from './phone';
import { ForeignPanel } from './diplomacy';
import type { ForeignOp } from '../engine/diplomacy';
import { DossierPanel, InfoControl, IntrigueReadout, SuccessionControl } from './statecraft';
import { TaiwanUsPanel } from './taiwan';
import { NdrcPanel } from './economy';
import { econ } from '../engine/economy';
import { ProvincesPanel, provincesAlert } from './provinces';

export const SIDEBAR_TABS = ['networks', 'dossiers', 'security', 'provinces', 'foreign', 'strait', 'ndrc'] as const;
export type SidebarTab = (typeof SIDEBAR_TABS)[number];

const GLYPH: Record<SidebarTab, string> = {
  networks: '派',
  provinces: '省',
  foreign: '外',
  strait: '台',
  security: '安',
  dossiers: '档',
  ndrc: '发',
};

const LABEL: Record<SidebarTab, Parameters<typeof t>[0]> = {
  networks: 'tabNetworks',
  provinces: 'tabProvinces',
  foreign: 'tabForeign',
  strait: 'tabStrait',
  security: 'tabSecurity',
  dossiers: 'dossiers',
  ndrc: 'tabNdrc',
};

/** 'warn' when something is going wrong, 'ready' when there is a useful move to make. */
export function tabAlert(state: GameState, tab: SidebarTab): 'warn' | 'ready' | null {
  switch (tab) {
    case 'networks':
      return BLOCS.some((b) => b !== 'xi' && state.blocs[b].attitude <= -30) ? 'warn' : null;
    case 'strait':
      return state.strait.tension >= 60 || state.taiwan.exposure >= 35 ? 'warn' : null;
    case 'security': {
      const heirTrouble = state.succession.status === 'named' ? state.succession.heirPower >= 50 : state.succession.anxiety >= 40;
      if (state.hidden >= 35 || heirTrouble) return 'warn';
      return ORGANS.some((o) => canAppoint(state, o)) ? 'ready' : null;
    }
    case 'ndrc': {
      const e = econ(state);
      return e.localDebt >= 50 || e.leverage >= 80 || (e.youth >= 20 && !e.youthHidden) ? 'warn' : null;
    }
    case 'provinces':
      return provincesAlert(state);
    case 'dossiers':
      return BLOCS.some((b) => canPurge(state, b) && !strikeRisks(state, b).premature && !strikeRisks(state, b).tooSoon) ? 'ready' : null;
    default:
      return null;
  }
}

const STORE_KEY = 'xi-sim/sidebar-tab';
function initialTab(): SidebarTab {
  try {
    const v = localStorage.getItem(STORE_KEY);
    if (v && (SIDEBAR_TABS as readonly string[]).includes(v)) return v as SidebarTab;
  } catch {
    /* storage blocked */
  }
  return 'networks';
}

export function Sidebar({
  state,
  onCall,
  onTap,
  onCensorship,
  onPosture,
  onName,
  onRemove,
  onFocus,
  onStrike,
  onAppoint,
  onForeign,
  onStrait,
  onNdrc,
  onProvince,
}: {
  state: GameState;
  onCall: (b: BlocKey, act: PhoneAct) => void;
  onTap: () => void;
  onCensorship: (v: number) => void;
  onPosture: (p: Posture) => void;
  onName: (id: string) => void;
  onRemove: () => void;
  onFocus: (b: BlocKey | null) => void;
  onStrike: (b: BlocKey) => void;
  onAppoint: (o: OrganKey) => void;
  onForeign: (op: ForeignOp) => void;
  onStrait: (id: string) => void;
  onNdrc: (next: GameState, announce?: boolean) => void;
  onProvince: (next: GameState, quiet?: boolean) => void;
}) {
  const [tab, setTab] = useState<SidebarTab | null>(initialTab);
  const choose = (next: SidebarTab) => {
    const v = tab === next ? null : next;
    setTab(v);
    try {
      if (v) localStorage.setItem(STORE_KEY, v);
    } catch {
      /* storage blocked */
    }
  };
  return (
    <div className="sidebar-tabs">
      <div className="tab-rail" role="tablist" aria-label={t('tabsLabel')}>
        {SIDEBAR_TABS.map((k) => {
          const alert = tabAlert(state, k);
          return (
            <button
              key={k}
              role="tab"
              id={`tab-${k}`}
              aria-selected={tab === k}
              aria-controls={`tabpanel-${k}`}
              className={`tab-icon ${tab === k ? 'on' : ''}`}
              title={t(LABEL[k])}
              onClick={() => choose(k)}
            >
              <span className="tab-glyph" lang="zh" aria-hidden>
                {GLYPH[k]}
              </span>
              <span className="tab-label">{t(LABEL[k])}</span>
              {alert && <i className={`tab-alert ${alert}`} aria-label={alert === 'warn' ? t('tabWarn') : t('tabReady')} />}
            </button>
          );
        })}
      </div>
      {tab && (
        <div className="tab-panel" role="tabpanel" id={`tabpanel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'networks' && <PowerPanel state={state} onCall={onCall} onTap={onTap} />}
          {tab === 'foreign' && <ForeignPanel state={state} onAct={onForeign} />}
          {tab === 'strait' && <TaiwanUsPanel state={state} onPosture={onPosture} onAct={onStrait} />}
          {tab === 'security' && (
            <section className="panel statecraft">
              <h3>
                {t('tabSecurity')} <span lang="zh">安全</span>
              </h3>
              <SuccessionControl state={state} onName={onName} onRemove={onRemove} />
              <OrgansPanel state={state} onAppoint={onAppoint} embedded />
              <IntrigueReadout state={state} />
              <InfoControl state={state} onChange={onCensorship} foldId="security:censorship" />
            </section>
          )}
          {tab === 'provinces' && <ProvincesPanel state={state} onAct={(s) => onProvince(s)} onSet={(s) => onProvince(s, true)} />}
          {tab === 'dossiers' && <DossierPanel state={state} onFocus={onFocus} onStrike={onStrike} />}
          {tab === 'ndrc' && <NdrcPanel state={state} onUpdate={onNdrc} />}
        </div>
      )}
    </div>
  );
}
