import type { Effects, PlanDef, ShockDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// v2 replaces v1's standing policies with the three ideology axes (content/politics.ts).

/** Background pressure every quarter: growth slows on its own ("the new normal"). */
export const BASE_DRIFT: Effects = { economy: -0.2 };

/** After the hand-written content ends, the game proceeds in Five-Year Plans (Phase 3 will replace these with meetings). */
export const PLANS: PlanDef[] = [
  { id: 'plan13', from: dateToTurn(2018, 1), to: dateToTurn(2020, 4) },
  { id: 'plan14', from: dateToTurn(2021, 1), to: dateToTurn(2025, 4) },
  { id: 'plan15', from: dateToTurn(2026, 1), to: dateToTurn(2030, 4) },
  { id: 'plan16', from: dateToTurn(2031, 1), to: dateToTurn(2035, 4) },
];

/** Party Congress turns after 2017: bloc strength shifts toward you in proportion to your power. */
export const CONGRESS_TURNS = [dateToTurn(2022, 4), dateToTurn(2027, 4), dateToTurn(2032, 4)];

/** Chance per simulated quarter that a shock happens during a Five-Year Plan. */
export const SHOCK_CHANCE = 0.22;

export const SHOCKS: ShockDef[] = [
  { id: 'trade_war', effects: { economy: -8, international: -5, mood: 3 }, weight: 2 },
  { id: 'pandemic', effects: { economy: -10, mood: -8, international: -6, power: 3 }, weight: 1 },
  { id: 'property_default', effects: { economy: -10, mood: -5 }, blocs: { jiang: -4 }, weight: 2 },
  { id: 'harvest', effects: { mood: 4, economy: 3 }, weight: 2 },
  { id: 'chip_breakthrough', effects: { economy: 6, international: 3, military: 2 }, weight: 2 },
  { id: 'border_clash', effects: { military: 3, international: -5, mood: 2 }, blocs: { pla: 4 }, weight: 1 },
  { id: 'youth_jobs', effects: { mood: -8, economy: -2 }, weight: 2 },
  { id: 'olympics', effects: { mood: 6, international: 3 }, weight: 1 },
  { id: 'procurement_scandal', effects: { military: -8, power: 3 }, blocs: { pla: -8 }, weight: 1 },
  { id: 'demographics', effects: { economy: -5, mood: -3 }, weight: 2 },
  { id: 'space_station', effects: { international: 4, mood: 5, military: 2 }, weight: 1 },
  { id: 'floods', effects: { mood: -5, economy: -4 }, weight: 2 },
  { id: 'ev_boom', effects: { economy: 7, international: 2 }, weight: 1 },
  { id: 'old_guard', effects: { power: -4 }, blocs: { elders: -12, tuanpai: -4 }, weight: 1 },
  { id: 'sanctions', effects: { economy: -5, international: -6, mood: 2 }, weight: 1 },
  { id: 'ai_race', effects: { economy: 5, military: 3, international: -2 }, weight: 1 },
];
