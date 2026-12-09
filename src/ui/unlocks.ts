// Panels open a few at a time, so a new player meets one system at a ruling, not seven on the first screen.
// Factions are there from the start; the rest open on the dates below (each with a note from your chief of staff),
// except dossiers, which open as soon as you take the Discipline Commission. A player can open everything at once.
import type { GameState } from '../engine/types';
import { dateToTurn } from '../engine/calendar';
import type { SidebarTab } from './sidebar';

/** The quarter each panel opens. Dossiers can open earlier, with the Discipline Commission. */
export const UNLOCK_TURN: Record<SidebarTab, number> = {
  networks: 0,
  security: dateToTurn(2013, 1),
  foreign: dateToTurn(2013, 2),
  dossiers: dateToTurn(2013, 4),
  ndrc: dateToTurn(2013, 4),
  provinces: dateToTurn(2014, 2),
  strait: dateToTurn(2015, 1),
};

const ALL_KEY = 'xi-sim/all-panels';

export function allPanelsChosen(): boolean {
  try {
    return localStorage.getItem(ALL_KEY) === '1';
  } catch {
    return false;
  }
}

export function chooseAllPanels(on: boolean) {
  try {
    if (on) localStorage.setItem(ALL_KEY, '1');
    else localStorage.removeItem(ALL_KEY);
  } catch {
    /* storage blocked */
  }
}

/** The turn a panel opened (or will open) in this game. */
export function unlockTurn(state: GameState, tab: SidebarTab): number {
  if (tab === 'dossiers' && state.organs.ccdi) return Math.min(UNLOCK_TURN.dossiers, state.turn);
  return UNLOCK_TURN[tab];
}

export function isUnlocked(state: GameState, tab: SidebarTab, all = allPanelsChosen()): boolean {
  return all || state.turn >= unlockTurn(state, tab);
}
