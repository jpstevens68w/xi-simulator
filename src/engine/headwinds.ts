// Headwinds: why the years after 2016 get harder, not easier.
// Before this, a careful player's meters sat at 60–90 from 2018 to 2035 and nothing could reach them.
// Five pressures grow from 2016 to 2035, all scaled by `headwind(turn)` (0 → 1):
//  1. The ground sinks: the level each meter drifts back to falls (an aging population, debt, a rival superpower).
//     High meters fall fastest, so a lead built before 2018 runs down instead of lasting forever.
//     The pull back to that level also grows stronger, so a big lead melts and a deep hole slowly fills.
//  2. No easy choices: the costs of late decisions bite harder, while their gains stay the same.
//  3. Gray rhinos: unscheduled shocks come more often and hit harder.
//  4. Crises spread: a meter in the red drags the others down with it, so one neglected meter can end the game.
import { dateToTurn } from './calendar';
import { METERS } from './types';
import type { Effects, Meters } from './types';
import { HEADWINDS } from '../content/policies';

/** Same as game.ts REVERSION; kept here so this module does not import game.ts. */
const BASE_REVERSION = 0.05;

const round1 = (v: number) => Math.round(v * 10) / 10;

/**
 * 0 until the end of 2015, then rising: fast through the first-term honeymoon's end to the 20th Congress years
 * (HEADWINDS.ramp), then slowly to 1 by Q4 2035. Always on the full 2035 calendar, so a short game that rules on
 * to 2035 carries on smoothly.
 */
export function headwind(turn: number): number {
  const knots = HEADWINDS.ramp.map(([y, q, v]) => [dateToTurn(y, q), v] as const);
  if (turn <= knots[0][0]) return 0;
  for (let i = 1; i < knots.length; i++) {
    const [t0, v0] = knots[i - 1];
    const [t1, v1] = knots[i];
    if (turn <= t1) return v0 + ((v1 - v0) * (turn - t0)) / (t1 - t0);
  }
  return knots[knots.length - 1][1];
}

/**
 * How hard meters are pulled back to their resting level each quarter. Stronger later: a lead built in the good
 * years runs down, and a deep hole slowly fills, so the late game is a fight near the middle, not a coast at the top.
 */
export function reversion(turn: number): number {
  return BASE_REVERSION + HEADWINDS.reversion * headwind(turn);
}

/** How far each meter's resting level has sunk by this turn. */
export function equilibriumSag(turn: number): Effects {
  const h = headwind(turn);
  const out: Effects = {};
  if (h > 0) for (const k of METERS) if (HEADWINDS.sag[k]) out[k] = round1(-(HEADWINDS.sag[k] as number) * h);
  return out;
}

/** Losses scaled up by the headwind; gains untouched. Used for late event choices and shocks. */
export function harden(effects: Effects | undefined, turn: number, extra = HEADWINDS.costs): Effects | undefined {
  const h = headwind(turn);
  if (!effects || h === 0) return effects;
  const out: Effects = { ...effects };
  for (const k of METERS) {
    const v = out[k];
    if (v !== undefined && v < 0) out[k] = round1(v * (1 + extra * h));
  }
  return out;
}

/** Shock chance for this quarter. */
export function shockChance(base: number, turn: number): number {
  return base + HEADWINDS.shockChance * headwind(turn);
}

/**
 * Contagion: each meter below the danger line drags every other meter down in proportion to how deep it is.
 * Applies only from 2016, so the opening years stay forgiving.
 */
export function contagion(meters: Meters, turn: number): Effects {
  if (headwind(turn) === 0) return {};
  const out: Effects = {};
  for (const k of METERS) {
    const depth = HEADWINDS.dangerLine - meters[k];
    if (depth <= 0) continue;
    for (const other of METERS) {
      if (other === k) continue;
      const w = HEADWINDS.spread[k]?.[other] ?? 0;
      if (w) out[other] = round1((out[other] ?? 0) - depth * w * HEADWINDS.spreadScale);
    }
  }
  return out;
}
