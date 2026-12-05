import type { Posture } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// Tunables for the v3 systems: information control, the Taiwan and US track, succession and dossiers.

export const INFO = {
  start: 35,
  /** Largest change to the censorship level in one quarter. */
  step: 20,
  /** Share of a quarter's fall in public mood that full censorship keeps out of view. */
  hideShare: 0.6,
  /** Problems out of view grow by this factor each quarter. */
  growth: 1.04,
  /** Censorship above this level adds unreported problems every quarter. */
  quietLevel: 30,
  /** Below quietLevel, hidden problems surface gently and get fixed. */
  thaw: 0.15,
  /** Hidden problems above this threshold can burst. */
  burstFloor: 20,
  /** Per-quarter effects of full censorship (scaled by level / 100). */
  power: 0.35,
  international: -0.35,
  economy: -0.15,
};

export const STRAIT = {
  start: { tension: 30, deterrence: 35 },
  /** Where tension settles under each standing posture. */
  target: { patience: 20, deterrence: 45, escalation: 65 } satisfies Record<Posture, number>,
  /** Deterrence credibility gained per quarter. Patience lets it erode. */
  credibility: { patience: -1, deterrence: 1.5, escalation: 2.5 } satisfies Record<Posture, number>,
  pull: 0.15,
  /** Above this tension, trade and standing suffer each quarter. */
  painFloor: 60,
  /** Chance of a crisis per quarter = (tension - crisisFloor) / crisisSpread. */
  crisisFloor: 50,
  crisisSpread: 160,
};

/** Fixed flashpoints in the Five-Year Plan years. Effects scale with your posture. */
export const FLASHPOINTS: { id: string; turn: number; tension: number }[] = [
  { id: 'tariffs_2018', turn: dateToTurn(2018, 3), tension: 12 },
  { id: 'pelosi_2022', turn: dateToTurn(2022, 3), tension: 18 },
  { id: 'lai_2024', turn: dateToTurn(2024, 2), tension: 12 },
  { id: 'vote_2028', turn: dateToTurn(2028, 1), tension: 15 },
  { id: 'chips_2031', turn: dateToTurn(2031, 2), tension: 14 },
];

export const SUCCESSION = {
  /** A named heir gains this much following each quarter, plus a share of their bloc's strength. */
  heirGrowth: 1.2,
  /** Your power meter loses this share of the heir's following each quarter. */
  heirDrain: 0.012,
  /** Coup risk falls by this much while an heir is in place. */
  heirCoupRelief: 10,
  /** Coup risk added per point of anxiety. */
  anxietyCoup: 0.2,
  /** Anxiety growth per quarter with nobody named, before and after 2022 and 2027. */
  anxiety: [0.3, 0.7, 1.2],
  anxietyFrom: [dateToTurn(2022, 4), dateToTurn(2027, 4)],
  nameCost: 10,
  removeCost: 16,
  removeBacklash: 18,
  /** A strong enough heir challenges you. */
  challengeAt: 65,
};

export const DOSSIER = {
  /** Evidence gathered on every rival bloc each quarter while you control the discipline commission. */
  sweep: 1.5,
  /** Extra evidence on the bloc you focus on. */
  focus: 5,
  /** Without the commission, a focus still gathers this much. */
  focusNoCcdi: 2,
  /** Striking below this much evidence looks like a vendetta. */
  premature: 40,
  /** Striking again within this many quarters unites the factions. */
  window: 4,
  /** Extra attitude lost by every other bloc for a premature or repeated strike. */
  closeRanks: 3,
};

/**
 * Inspectors' notes open one at a time as a file deepens. Depth is the inspectors' accumulated work on a bloc
 * (the sweep and focus gains each quarter, which never go down) plus a bonus for each investigation opened.
 * Note i opens at ladder[i]. A sweep alone reaches about two thirds of the ladder by 2035; focus and
 * investigations reach the end.
 */
export const NOTES = {
  ladder: [2, 8, 16, 26, 38, 52, 68, 85, 104, 125, 150, 180],
  perInvestigation: 25,
};
