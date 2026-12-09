import type { Effects, MeterKey, ShockDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// v2 replaces v1's standing policies with the three ideology axes (content/politics.ts).
// The Five-Year Plan screens are gone: 2018–2035 is played in quarters with event cards (content/events4.ts).

/** Background pressure every quarter: growth slows on its own ("the new normal"). */
export const BASE_DRIFT: Effects = { economy: -0.2 };

/**
 * A flat push from 2018 that offsets the cards 2018–2035 deals each quarter. Most late pressure now comes from
 * HEADWINDS below, which grows over time; this was cut from economy -0.8 / mood -0.7 when they were added.
 */
export const LATE_DRIFT: Effects = { economy: -0.5, mood: -0.4, international: -0.1, military: -0.5, power: -0.5 };

/**
 * From 2023, the years only the full game reaches, agendas are shorter: one or two items (plus any that must be
 * settled now, a whisper from the rumor mill, and Beidaihe in summer) instead of two to four. Without this a
 * full game ran to about 300 decisions.
 */
export const LATE_HAND = { from: dateToTurn(2023, 1), base: 1, second: 0.6, third: 0 };

/** Party Congress turns after 2017: bloc strength shifts toward you in proportion to your power. */
export const CONGRESS_TURNS = [dateToTurn(2022, 4), dateToTurn(2027, 4), dateToTurn(2032, 4)];

/** Chance per quarter, from 2016, of an unscheduled shock between the event cards (HEADWINDS.shockChance adds to it). */
export const SHOCK_CHANCE = 0.22;

/**
 * Unscheduled shocks. The big real ones (trade war, COVID, Evergrande, the population peak, the space
 * station, the EV boom, the Winter Olympics) are event cards now, so they are not here.
 */
export const SHOCKS: ShockDef[] = [
  { id: 'harvest', effects: { mood: 4, economy: 3 }, weight: 2 },
  { id: 'chip_breakthrough', effects: { economy: 6, international: 3, military: 2 }, from: dateToTurn(2023, 1), weight: 2 },
  { id: 'border_clash', effects: { military: 3, international: -5, mood: 2 }, blocs: { pla: 4 }, from: dateToTurn(2021, 1), weight: 1 },
  { id: 'youth_jobs', effects: { mood: -8, economy: -2 }, weight: 2 },
  { id: 'procurement_scandal', effects: { military: -8, power: 3 }, blocs: { pla: -8 }, weight: 1 },
  { id: 'floods', effects: { mood: -5, economy: -4 }, weight: 2 },
  { id: 'old_guard', effects: { power: -4 }, blocs: { elders: -12, tuanpai: -4 }, weight: 1 },
  { id: 'sanctions', effects: { economy: -5, international: -6, mood: 2 }, from: dateToTurn(2019, 1), weight: 1 },
  { id: 'ai_race', effects: { economy: 5, military: 3, international: -2 }, from: dateToTurn(2025, 1), weight: 1 },
  { id: 'pandemic', effects: { economy: -10, mood: -8, international: -6, power: 3 }, from: dateToTurn(2029, 1), weight: 0.5 },
  { id: 'property_default', effects: { economy: -10, mood: -5 }, blocs: { jiang: -4 }, from: dateToTurn(2023, 1), weight: 1 },
];

/**
 * Headwinds from 2016 (engine/headwinds.ts). Every value is reached in full by Q4 2035, following `ramp`.
 * Tuned with `npm run balance`, `tests/short.sim.test.ts` and `tests/danger.sim.test.ts` so careful play is in real danger
 * after 2016 instead of coasting, while a hole can still be climbed out of. Strongest 2020–2022 (trade war, COVID years).
 */
export const HEADWINDS: {
  /** [year, quarter, strength] knots, 0 → 1; straight lines between them. */
  ramp: [number, number, number][];
  /** How far each meter's resting level falls by 2035. */
  sag: Effects;
  /** Added to the base 0.05 pull back toward the resting level. */
  reversion: number;
  /** Late choice costs are multiplied by (1 + costs × headwind). */
  costs: number;
  /** Shock losses are multiplied by (1 + shockCosts × headwind). */
  shockCosts: number;
  /** Added to SHOCK_CHANCE by 2035. */
  shockChance: number;
  /** A meter below this line starts dragging the others down. */
  dangerLine: number;
  /** Overall strength of the spread below (tuning knob). */
  spreadScale: number;
  /** Per point below the danger line, how much each other meter loses per quarter. */
  spread: Partial<Record<MeterKey, Effects>>;
} = {
  ramp: [[2015, 4, 0], [2019, 4, 1.15], [2022, 4, 1.15], [2023, 4, 1], [2035, 4, 1]],
  reversion: 0.065,
  sag: { economy: 10, mood: 10, power: 9, international: 7, military: 4 },
  costs: 0.2,
  shockCosts: 1.15,
  shockChance: 0.18,
  dangerLine: 25,
  spreadScale: 0.5,
  spread: {
    economy: { mood: 0.12, power: 0.05, military: 0.04 },
    mood: { power: 0.1, economy: 0.05 },
    international: { economy: 0.08 },
    military: { power: 0.06, international: 0.03 },
    power: { mood: 0.04 },
  },
};
