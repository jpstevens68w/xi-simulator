// The quarter sidebar: a row of icons, each opening one panel. Keeps the screen readable.
import { useState } from 'react';
import { BLOCS, ORGANS } from '../engine/types';
import type { BlocKey, GameState, OrganKey, Posture } from '../engine/types';
import { canAppoint, canPurge } from '../engine/game';
import { strikeRisks } from '../engine/statecraft';
import { dateLabel, t } from '../i18n';
import { turnToDate } from '../engine/calendar';
import { allPanelsChosen, chooseAllPanels, isUnlocked, UNLOCK_TURN, unlockTurn } from './unlocks';
import { CharacterFace } from './Portrait';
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
const UNLOCK_LAST = Math.max(...SIDEBAR_TABS.map((k) => UNLOCK_TURN[k]));

const seenKey = (seed: number) => `xi-sim/panels-seen/${seed}`;
function loadSeen(seed: number): SidebarTab[] {
  try {
    return JSON.parse(localStorage.getItem(seenKey(seed)) ?? '[]') as SidebarTab[];
  } catch {
    return [];
  }
}
function saveSeen(seed: number, tabs: SidebarTab[]) {
  try {
    localStorage.setItem(seenKey(seed), JSON.stringify(tabs));
  } catch {
    /* storage blocked */
  }
}
const isPhone = () => typeof window !== 'undefined' && !!window.matchMedia?.('(max-width: 720px)').matches;

function initialTab(state: GameState): SidebarTab | null {
  // On a phone the panels open as a sheet over the card, so start with none open.
  if (isPhone()) return null;
  try {
    const v = localStorage.getItem(STORE_KEY);
    if (v && (SIDEBAR_TABS as readonly string[]).includes(v) && isUnlocked(state, v as SidebarTab)) return v as SidebarTab;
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
  const [all, setAll] = useState(allPanelsChosen);
  const [seen, setSeen] = useState<SidebarTab[]>(() => loadSeen(state.seed));
  const open = (k: SidebarTab) => all || isUnlocked(state, k, false);
  const [tab, setTab] = useState<SidebarTab | null>(() => initialTab(state));
  const markSeen = (k: SidebarTab) => {
    if (seen.includes(k)) return;
    const next = [...seen, k];
    setSeen(next);
    saveSeen(state.seed, next);
  };
  const choose = (next: SidebarTab) => {
    if (!open(next)) return;
    const v = tab === next ? null : next;
    setTab(v);
    markSeen(next);
    try {
      if (v) localStorage.setItem(STORE_KEY, v);
    } catch {
      /* storage blocked */
    }
  };
  // A note from the chief of staff for each panel that opened in the last two quarters and has not been looked at yet.
  const fresh = all ? [] : SIDEBAR_TABS.filter((k) => k !== 'networks' && open(k) && !seen.includes(k) && state.turn - unlockTurn(state, k) <= 2);
  const note = fresh[fresh.length - 1];
  return (
    <div className="sidebar-tabs">
      <div className="tab-rail" role="tablist" aria-label={t('tabsLabel')}>
        {SIDEBAR_TABS.map((k) => {
          const unlocked = open(k);
          const alert = unlocked ? tabAlert(state, k) : null;
          const when = turnToDate(unlockTurn(state, k));
          return (
            <button
              key={k}
              role="tab"
              id={`tab-${k}`}
              aria-selected={tab === k}
              aria-controls={`tabpanel-${k}`}
              aria-disabled={!unlocked}
              className={`tab-icon ${tab === k ? 'on' : ''} ${unlocked ? '' : 'locked'} ${fresh.includes(k) ? 'fresh' : ''}`}
              title={unlocked ? t(LABEL[k]) : t('tabLocked', { panel: t(LABEL[k]), date: dateLabel(when.year, when.quarter) })}
              onClick={() => choose(k)}
            >
              <span className="tab-glyph" lang="zh" aria-hidden>
                {GLYPH[k]}
              </span>
              <span className="tab-label">{t(LABEL[k])}</span>
              {alert && <i className={`tab-alert ${alert}`} aria-label={alert === 'warn' ? t('tabWarn') : t('tabReady')} />}
              {fresh.includes(k) && <i className="tab-new">{t('tabNew')}</i>}
            </button>
          );
        })}
      </div>
      {note && (
        <div className="unlock-note panel" role="status">
          <CharacterFace id="chief_of_staff" size={44} label="" />
          <div>
            <span className="eyebrow">{t('unlockFrom')}</span>
            <p>{t(note === 'dossiers' && state.organs.ccdi ? 'unlock_dossiers_ccdi' : (`unlock_${note}` as Parameters<typeof t>[0]))}</p>
            <div className="row">
              <button className="btn small primary" onClick={() => choose(note)}>
                <span lang="zh">{GLYPH[note]}</span> {t(LABEL[note])}
              </button>
              <button className="btn small" onClick={() => markSeen(note)}>
                {t('unlockDismiss')}
              </button>
              {state.turn < UNLOCK_LAST && (
                <button
                  className="btn small link"
                  title={t('unlockAllHint')}
                  onClick={() => {
                    chooseAllPanels(true);
                    setAll(true);
                  }}
                >
                  {t('unlockAll')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {tab && (
        <div className="tab-panel" role="tabpanel" id={`tabpanel-${tab}`} aria-labelledby={`tab-${tab}`}>
          <div className="sheet-close">
            <button className="btn small" onClick={() => setTab(null)} aria-label={t('close')}>
              ✕ {t('close')}
            </button>
          </div>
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
