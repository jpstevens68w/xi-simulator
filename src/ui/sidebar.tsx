// The quarter sidebar: a row of icons, each opening one panel. Keeps the screen readable.
import { useState } from 'react';
import { BLOCS, ORGANS } from '../engine/types';
import type { BlocKey, GameState, OrganKey, Posture } from '../engine/types';
import { canAppoint, canPurge } from '../engine/game';
import { strikeRisks } from '../engine/statecraft';
import { t } from '../i18n';
import { AxesPanel, OrgansPanel, PowerPanel } from './components';
import { DossierPanel, InfoControl, StraitControl, SuccessionControl } from './statecraft';

export const SIDEBAR_TABS = ['networks', 'censorship', 'strait', 'succession', 'dossiers', 'organs', 'line'] as const;
export type SidebarTab = (typeof SIDEBAR_TABS)[number];

const GLYPH: Record<SidebarTab, string> = {
  networks: '派',
  censorship: '言',
  strait: '台',
  succession: '承',
  dossiers: '档',
  organs: '刀',
  line: '路',
};

const LABEL: Record<SidebarTab, Parameters<typeof t>[0]> = {
  networks: 'tabNetworks',
  censorship: 'censorship',
  strait: 'tabStrait',
  succession: 'successionTitle',
  dossiers: 'dossiers',
  organs: 'tabOrgans',
  line: 'tabLine',
};

/** 'warn' when something is going wrong, 'ready' when there is a useful move to make. */
export function tabAlert(state: GameState, tab: SidebarTab): 'warn' | 'ready' | null {
  switch (tab) {
    case 'networks':
      return BLOCS.some((b) => b !== 'xi' && state.blocs[b].attitude <= -30) ? 'warn' : null;
    case 'censorship':
      return state.hidden >= 35 ? 'warn' : null;
    case 'strait':
      return state.strait.tension >= 60 ? 'warn' : null;
    case 'succession':
      return state.succession.status === 'named' ? (state.succession.heirPower >= 50 ? 'warn' : null) : state.succession.anxiety >= 40 ? 'warn' : null;
    case 'dossiers':
      return BLOCS.some((b) => canPurge(state, b) && !strikeRisks(state, b).premature && !strikeRisks(state, b).tooSoon) ? 'ready' : null;
    case 'organs':
      return ORGANS.some((o) => canAppoint(state, o)) ? 'ready' : null;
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
  onCensorship,
  onPosture,
  onName,
  onRemove,
  onFocus,
  onStrike,
  onAppoint,
}: {
  state: GameState;
  onCall: (b: BlocKey, kind: 'deal' | 'warn') => void;
  onCensorship: (v: number) => void;
  onPosture: (p: Posture) => void;
  onName: (b: BlocKey) => void;
  onRemove: () => void;
  onFocus: (b: BlocKey | null) => void;
  onStrike: (b: BlocKey) => void;
  onAppoint: (o: OrganKey) => void;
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
          {tab === 'networks' && <PowerPanel state={state} onCall={onCall} />}
          {tab === 'censorship' && (
            <section className="panel statecraft">
              <InfoControl state={state} onChange={onCensorship} />
            </section>
          )}
          {tab === 'strait' && (
            <section className="panel statecraft">
              <StraitControl state={state} onPosture={onPosture} />
            </section>
          )}
          {tab === 'succession' && (
            <section className="panel statecraft">
              <SuccessionControl state={state} onName={onName} onRemove={onRemove} />
            </section>
          )}
          {tab === 'dossiers' && <DossierPanel state={state} onFocus={onFocus} onStrike={onStrike} />}
          {tab === 'organs' && <OrgansPanel state={state} onAppoint={onAppoint} />}
          {tab === 'line' && <AxesPanel state={state} />}
        </div>
      )}
    </div>
  );
}
