import type { Effects, PlanDef, PolicyDef, ShockDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// Standing policies. Each level applies its effects every quarter.
// Meters also drift back toward 50, so a policy's long-run effect is roughly 50 + 16 x (its per-quarter push).
export const POLICIES: PolicyDef[] = [
  {
    id: 'anticorruption',
    defaultLevel: 1,
    levels: [
      { loyalty: 0.8, mood: -0.6, power: -0.6, economy: 0.2 },
      { mood: 0.2, power: 0.2 },
      { loyalty: -1.0, mood: 0.8, power: 1.0, economy: -0.4 },
    ],
  },
  {
    id: 'internet',
    defaultLevel: 1,
    levels: [
      { mood: 0.6, economy: 0.4, international: 0.4, power: -1.0, loyalty: -0.4 },
      { power: 0.1 },
      { mood: -0.6, economy: -0.3, international: -0.4, power: 0.8, loyalty: 0.4 },
    ],
  },
  {
    id: 'economy',
    defaultLevel: 1,
    levels: [
      { economy: 0.8, loyalty: -0.6, mood: -0.4, international: 0.4 },
      { economy: 0.2 },
      { economy: -0.3, loyalty: 0.6, mood: 0.6, international: -0.3 },
    ],
  },
  {
    id: 'military',
    defaultLevel: 1,
    levels: [
      { military: -1.0, economy: 0.4, international: 0.4 },
      { military: 0.2, economy: -0.1 },
      { military: 1.0, economy: -0.5, international: -0.5, power: 0.2 },
    ],
  },
  {
    id: 'diplomacy',
    defaultLevel: 1,
    levels: [
      { international: 0.7, mood: -0.3, military: -0.3 },
      { international: 0.2 },
      { international: -1.0, mood: 0.6, power: 0.4, military: 0.2 },
    ],
  },
  {
    id: 'propaganda',
    defaultLevel: 1,
    levels: [
      { power: -0.8, loyalty: 0.6, international: 0.2 },
      { power: 0.1 },
      { power: 1.0, loyalty: -0.5, mood: 0.2, international: -0.4 },
    ],
  },
];

/** Background pressure every quarter: growth slows on its own ("the new normal"). */
export const BASE_DRIFT: Effects = { economy: -0.2 };

/** Players may change this many policies per quarter during the event phase. */
export const POLICY_CHANGES_PER_TURN = 2;

/** After the hand-written content ends, the game proceeds in Five-Year Plans. */
export const PLANS: PlanDef[] = [
  { id: 'plan13', from: dateToTurn(2018, 1), to: dateToTurn(2020, 4) },
  { id: 'plan14', from: dateToTurn(2021, 1), to: dateToTurn(2025, 4) },
  { id: 'plan15', from: dateToTurn(2026, 1), to: dateToTurn(2030, 4) },
  { id: 'plan16', from: dateToTurn(2031, 1), to: dateToTurn(2035, 4) },
];

/** Chance per simulated quarter that a shock happens during a Five-Year Plan. */
export const SHOCK_CHANCE = 0.22;

export const SHOCKS: ShockDef[] = [
  { id: 'trade_war', effects: { economy: -8, international: -5, mood: 3 }, weight: 2 },
  { id: 'pandemic', effects: { economy: -10, mood: -8, international: -6, power: 3 }, weight: 1 },
  { id: 'property_default', effects: { economy: -10, mood: -5 }, weight: 2 },
  { id: 'harvest', effects: { mood: 4, economy: 3 }, weight: 2 },
  { id: 'chip_breakthrough', effects: { economy: 6, international: 3, military: 2 }, weight: 2 },
  { id: 'border_clash', effects: { military: 3, international: -5, mood: 2 }, weight: 1 },
  { id: 'youth_jobs', effects: { mood: -8, economy: -2 }, weight: 2 },
  { id: 'olympics', effects: { mood: 6, international: 3 }, weight: 1 },
  { id: 'procurement_scandal', effects: { military: -8, power: 3, loyalty: -2 }, weight: 1 },
  { id: 'demographics', effects: { economy: -5, mood: -3 }, weight: 2 },
  { id: 'space_station', effects: { international: 4, mood: 5, military: 2 }, weight: 1 },
  { id: 'floods', effects: { mood: -5, economy: -4 }, weight: 2 },
  { id: 'ev_boom', effects: { economy: 7, international: 2 }, weight: 1 },
  { id: 'old_guard', effects: { loyalty: -7, power: -4 }, weight: 1 },
  { id: 'sanctions', effects: { economy: -5, international: -6, mood: 2 }, weight: 1 },
  { id: 'ai_race', effects: { economy: 5, military: 3, international: -2 }, weight: 1 },
];
