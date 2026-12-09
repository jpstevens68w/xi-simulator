import type { Effects, ShockDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// v2 replaces v1's standing policies with the three ideology axes (content/politics.ts).
// The Five-Year Plan screens are gone: 2018–2035 is played in quarters with event cards (content/events4.ts).

/** Background pressure every quarter: growth slows on its own ("the new normal"). */
export const BASE_DRIFT: Effects = { economy: -0.2 };

/**
 * From 2018 the headwinds pile up: an aging population, debt, a rival superpower. This also offsets the
 * cards that 2018–2035 now deals each quarter (before, those years ran as Five-Year Plans with no cards).
 * Tuned with `npm run balance`.
 */
export const LATE_DRIFT: Effects = { economy: -0.8, mood: -0.7, international: -0.1, military: -0.5, power: -0.5 };

/**
 * From 2023, the years only the full game reaches, agendas are shorter: one or two items (plus any that must be
 * settled now, a whisper from the rumor mill, and Beidaihe in summer) instead of two to four. Without this a
 * full game ran to about 300 decisions.
 */
export const LATE_HAND = { from: dateToTurn(2023, 1), base: 1, second: 0.6, third: 0 };

/** Party Congress turns after 2017: bloc strength shifts toward you in proportion to your power. */
export const CONGRESS_TURNS = [dateToTurn(2022, 4), dateToTurn(2027, 4), dateToTurn(2032, 4)];

/** Chance per quarter, from 2018, of an unscheduled shock between the event cards. */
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
