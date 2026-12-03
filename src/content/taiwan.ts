// The Taiwan and United States panel: actions you can take each quarter (or once per Five-Year Plan),
// grouped the way the panel shows them. Numbers here are the tunables; text is in src/i18n/en/taiwan.ts.
import { dateToTurn } from '../engine/calendar';
import type { Outcome } from '../engine/types';

export const STRAIT_GROUPS = ['grayzone', 'carrots', 'channel', 'trade', 'readiness', 'front', 'proofing'] as const;
export type StraitGroup = (typeof STRAIT_GROUPS)[number];

export interface StraitActionDef extends Outcome {
  id: string;
  group: StraitGroup;
  /** Quarters before the same action can be used again. Ignored between Five-Year Plans. */
  cooldown: number;
  /** Political capital spent. Separate from `capital` so the cost is never confused with a gain. */
  cost: number;
  /** Taiwanese opinion: positive tips elections toward a friendlier result. */
  lean?: number;
  /** Back channel to Washington. */
  channel?: number;
  /** Stockpiles and payment systems that soften sanctions and lost crises. */
  resilience?: number;
  /** Risk that hidden influence work is exposed. */
  exposure?: number;
  /** Can only be done once per game. */
  once?: boolean;
  /** First year the action is available. */
  fromYear?: number;
}

export const STRAIT_ACTIONS: StraitActionDef[] = [
  // Gray-zone pressure: tension up a little, deterrence up a lot, the generals pleased.
  { id: 'air_incursions', group: 'grayzone', cooldown: 1, cost: 1, strait: { tension: 2, deterrence: 6 }, blocs: { pla: 3 }, axes: { foreign: 2 }, lean: -2, regions: { americas: -1 } },
  { id: 'kinmen_patrols', group: 'grayzone', cooldown: 2, cost: 2, strait: { tension: 2, deterrence: 5 }, blocs: { pla: 2, security: 2 }, axes: { foreign: 2 }, lean: -2 },
  { id: 'cut_cables', group: 'grayzone', cooldown: 3, cost: 2, strait: { tension: 3, deterrence: 8 }, blocs: { pla: 4 }, axes: { foreign: 2 }, lean: -3, exposure: 8, effects: { international: -1 } },

  // Carrots for Taiwan: tension down, opinion on the island softens.
  { id: 'trade_perks', group: 'carrots', cooldown: 2, cost: 3, effects: { economy: -2 }, strait: { tension: -4 }, lean: 8, blocs: { tuanpai: 2 }, axes: { foreign: -2 } },
  { id: 'kmt_forum', group: 'carrots', cooldown: 3, cost: 4, strait: { tension: -3 }, lean: 10, blocs: { pla: -2 }, axes: { foreign: -2 } },

  // A Washington back channel: costs capital, keeps a crisis from spiralling.
  { id: 'summit', group: 'channel', cooldown: 4, cost: 10, channel: 35, strait: { tension: -6 }, effects: { international: 3 }, regions: { americas: 5 }, axes: { foreign: -3 } },
  { id: 'fentanyl_deal', group: 'channel', cooldown: 4, cost: 6, channel: 15, strait: { tension: -2 }, regions: { americas: 6 }, blocs: { security: -2 }, fromYear: 2018 },
  { id: 'hotline', group: 'channel', cooldown: 4, cost: 5, channel: 25, strait: { tension: -2 }, blocs: { pla: -3 } },

  // Trade war levers: Economy against Deterrence.
  { id: 'tariffs', group: 'trade', cooldown: 2, cost: 1, effects: { economy: -3, power: 1 }, strait: { deterrence: 6 }, regions: { americas: -4 }, axes: { foreign: 2 } },
  { id: 'rare_earths', group: 'trade', cooldown: 3, cost: 2, effects: { economy: -2, international: -2 }, strait: { tension: 2, deterrence: 9 }, regions: { europe: -3, americas: -3 }, axes: { foreign: 2 } },
  { id: 'soybeans', group: 'trade', cooldown: 2, cost: 3, effects: { economy: 2 }, strait: { tension: -4, deterrence: -5 }, regions: { americas: 4 }, axes: { foreign: -2 } },

  // PLA readiness: deterrence and the generals' loyalty, at a cost in standing.
  { id: 'joint_sword', group: 'readiness', cooldown: 3, cost: 3, strait: { tension: 5, deterrence: 10 }, effects: { international: -3 }, backlash: -3, blocs: { pla: 6, security: 2 }, regions: { seasia: -3 }, axes: { foreign: 3 } },
  { id: 'amphibious', group: 'readiness', cooldown: 4, cost: 2, effects: { economy: -4, military: 4, international: -2 }, backlash: -2, strait: { tension: 2, deterrence: 7 }, blocs: { pla: 5 }, axes: { foreign: 2 } },

  // United front work: cheap and hidden, until it is not.
  { id: 'influence_ops', group: 'front', cooldown: 2, cost: 2, lean: 7, exposure: 15, blocs: { security: 2 } },
  { id: 'disinformation', group: 'front', cooldown: 2, cost: 1, lean: 5, exposure: 20, strait: { deterrence: 2 } },

  // Sanctions-proofing: expensive now, softens the blow if a crisis goes wrong.
  { id: 'stockpile_oil', group: 'proofing', cooldown: 4, cost: 0, effects: { economy: -3 }, resilience: 15 },
  { id: 'stockpile_chips', group: 'proofing', cooldown: 4, cost: 2, effects: { economy: -5 }, resilience: 15 },
  { id: 'cips', group: 'proofing', cooldown: 0, cost: 6, effects: { economy: -3 }, resilience: 20, once: true, fromYear: 2014 },
];

export const TAIWAN = {
  /** Actions per quarter in the meeting years, and per Five-Year Plan afterwards. */
  perQuarter: 2,
  perPlan: 4,
  /** Taiwanese opinion (-100 hostile .. +100 friendly) starts here and drifts back to it. */
  leanBase: -25,
  leanDrift: 0.05,
  /** Tension above this level pushes Taiwanese opinion away each quarter. */
  leanTensionFloor: 40,
  leanTension: 0.03,
  /** Presidential elections in Taiwan (January). A friendly result if lean + a roll of ±swing is above zero.
   *  2016 is history, played through hand-written events, so the first one you can tip is 2020. */
  elections: [2020, 2024, 2028, 2032].map((y) => ({ year: y, turn: dateToTurn(y, 1) })),
  electionSwing: 25,
  friendly: { tension: -12, international: 2, power: 3 },
  hostile: { tension: 4 },
  /** Flashpoints that do not happen if the election before them went your way. */
  suppressedBy: { lai_2024: 2024, vote_2028: 2028 } as Record<string, number>,
  /** The back channel fades this much each quarter, and eases tension while it lasts. */
  channelDecay: 0.06,
  channelCalm: 0.01,
  /** Economy gained per quarter per point of channel. */
  channelTrade: 0.008,
  /** Crisis chance is multiplied by 1 - channel / channelCrisis. */
  channelCrisis: 200,
  /** Share of a lost standoff's damage absorbed: channel / channelCushion + resilience / resilienceCushion, at most maxCushion. */
  channelCushion: 300,
  resilienceCushion: 200,
  maxCushion: 0.6,
  /** Stockpiles run down; CIPS halves the rate. */
  resilienceDecay: 0.02,
  /** Random shocks whose economic damage stockpiles soften. */
  cushionedShocks: ['trade_war', 'sanctions'],
  /** Exposure of united front work fades; above exposureFloor it can come out. */
  exposureDecay: 0.08,
  exposureFloor: 10,
  exposureSpread: 120,
  exposed: { international: -5, lean: -8, tension: 3, regions: { europe: -4, americas: -4 } },
};
