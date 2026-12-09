import type { GameState } from './types';
import { dealHand } from './game';
import { statecraftDefaults } from './statecraft';
import { diplomacyDefaults } from './diplomacy';
import { economyDefaults } from './economy';
import { newProvinces } from './provinces';
import { intrigueDefaults } from './intrigue';
import { phoneDefaults } from './phone';

// Save/load is pure apart from the storage passed in, so tests can use an in-memory store.
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const SAVE_KEY = 'xi-sim/v2/save';
export const AUTOSAVE_KEY = 'xi-sim/v2/autosave';
export const ACHIEVEMENTS_KEY = 'xi-sim/achievements';

export function serialize(state: GameState): string {
  return JSON.stringify(state);
}

export function deserialize(raw: string): GameState | null {
  try {
    const data = JSON.parse(raw);
    if (!data || data.version !== 2 || !data.meters || !Array.isArray(data.history)) return null;
    // Saves from before the v3 systems get their starting values.
    const state = { ...statecraftDefaults(), provinces: newProvinces(), endYear: 2035, ...data, diplomacy: { ...diplomacyDefaults(), ...data.diplomacy } } as GameState;
    state.economy = { ...economyDefaults(), ...data.economy };
    state.intrigue = { ...intrigueDefaults(state.seed ?? 0), ...data.intrigue };
    state.phone = { ...phoneDefaults(), ...data.phone };
    // Saves made on a Five-Year Plan screen (removed): pick up in that quarter with a fresh hand.
    if (state.phase === 'plan') return dealHand({ ...state, phase: 'turn', report: null });
    return state;
  } catch {
    return null;
  }
}

export function saveGame(store: KeyValueStore, state: GameState, key = SAVE_KEY): boolean {
  try {
    store.setItem(key, serialize(state));
    return true;
  } catch {
    return false;
  }
}

export function loadGame(store: KeyValueStore, key = SAVE_KEY): GameState | null {
  try {
    const raw = store.getItem(key);
    return raw ? deserialize(raw) : null;
  } catch {
    return null;
  }
}

export function clearSave(store: KeyValueStore, key = SAVE_KEY) {
  try {
    store.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function loadAchievements(store: KeyValueStore): string[] {
  try {
    const raw = store.getItem(ACHIEVEMENTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function storeAchievements(store: KeyValueStore, ids: string[]): string[] {
  const merged = Array.from(new Set([...loadAchievements(store), ...ids]));
  try {
    store.setItem(ACHIEVEMENTS_KEY, JSON.stringify(merged));
  } catch {
    /* ignore */
  }
  return merged;
}

export function memoryStore(): KeyValueStore {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
  };
}
