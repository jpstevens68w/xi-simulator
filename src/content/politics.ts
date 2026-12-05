import type { Axes, AxisKey, BlocKey, Blocs, Effects, MeterKey, OrganKey, RegionKey } from '../engine/types';

// Elite politics data. Bloc membership follows how scholars and journalists describe
// informal networks (see README sources). Factions are loose patronage networks, not parties.

export interface BlocDef {
  id: BlocKey;
  /** Preferred ideology position. Attitude drifts toward approval as you move closer. */
  prefers: Axes;
  /** Real members shown at the meeting table (keys into characters). */
  members: string[];
  /** How strongly the bloc resents your personal power above `tolerance` (attitude lost per point per quarter). */
  rivalry: number;
  tolerance: number;
}

export const BLOC_DEFS: Record<BlocKey, BlocDef> = {
  xi: { id: 'xi', prefers: { politics: 60, economics: 30, foreign: 50 }, members: ['li_zhanshu', 'zhao_leji'], rivalry: 0, tolerance: 100 },
  tuanpai: { id: 'tuanpai', prefers: { politics: -40, economics: -30, foreign: -20 }, members: ['li_keqiang', 'wang_yang'], rivalry: 0.07, tolerance: 40 },
  jiang: { id: 'jiang', prefers: { politics: -10, economics: -40, foreign: 0 }, members: ['zhang_dejiang', 'liu_yunshan', 'zhang_gaoli', 'han_zheng'], rivalry: 0.07, tolerance: 40 },
  princelings: { id: 'princelings', prefers: { politics: 40, economics: 10, foreign: 30 }, members: ['wang_qishan', 'yu_zhengsheng'], rivalry: 0.04, tolerance: 60 },
  security: { id: 'security', prefers: { politics: 50, economics: 0, foreign: 20 }, members: [], rivalry: 0.08, tolerance: 35 },
  pla: { id: 'pla', prefers: { politics: 20, economics: 10, foreign: 70 }, members: ['general_zhao'], rivalry: 0.04, tolerance: 60 },
  elders: { id: 'elders', prefers: { politics: 0, economics: 0, foreign: 0 }, members: [], rivalry: 0.05, tolerance: 55 },
};

/** Starting position in November 2012, before the prologue choices adjust it. */
export const START_BLOCS: Blocs = {
  xi: { strength: 12, attitude: 75, dirt: 35 },
  tuanpai: { strength: 22, attitude: 0, dirt: 30 },
  jiang: { strength: 26, attitude: 10, dirt: 60 },
  princelings: { strength: 14, attitude: 35, dirt: 45 },
  security: { strength: 10, attitude: -15, dirt: 75 },
  pla: { strength: 10, attitude: 5, dirt: 70 },
  elders: { strength: 6, attitude: 20, dirt: 50 },
};

export const START_AXES: Axes = { politics: 0, economics: -10, foreign: -25 };

/** Hu Jintao handed over the Military Commission chair at once in 2012, so the CMC starts under your control. */
export const START_ORGANS: Record<OrganKey, boolean> = {
  cmc: true,
  pap: false,
  polileg: false,
  mss: false,
  guard: false,
  garrison: false,
  ccdi: false,
  propaganda: false,
};

export const START_REGIONS: Record<RegionKey, number> = {
  seasia: 50,
  centralasia: 55,
  africa: 60,
  europe: 50,
  americas: 40,
};

/** Per-quarter meter push at the extreme (+100) of each axis. Scales linearly; -100 gives the opposite. */
export const AXIS_PUSH: Record<AxisKey, Effects> = {
  politics: { power: 1.2, mood: -0.6, international: -0.3, economy: -0.2 },
  economics: { economy: -0.8, mood: 0.5, international: -0.2, power: 0.2 },
  foreign: { military: 1.0, international: -1.1, mood: 0.5, economy: -0.3 },
};

/** Kevin Rudd's placement of Xi by the early 2020s, shown as a reference marker. Approximate. */
export const RUDD_MARKER: Axes = { politics: 75, economics: 55, foreign: 70 };

/** How many points an axis can move per Five-Year Plan in the plan phase. */
export const PLAN_AXIS_STEP = 30;

export const COUP = {
  /** Weight of hostile bloc strength. */
  hostile: 2.2,
  /** Each organ you control lowers coup risk by this much. */
  perOrgan: 6,
  /** Personal power above 50 lowers risk; below raises it. */
  power: 0.4,
  backlashDecay: 0.15,
  backlash: 1.5,
};

export const CAPITAL = {
  start: 30,
  max: 100,
  base: 4,
  /** Income per point of (strength x positive attitude / 100). */
  perLoyalStrength: 0.12,
  /** Consensus costs this much per point of opposing strength. */
  consensusPerStrength: 0.22,
  callCost: 8,
  appointCost: 14,
  purgeCost: 12,
};

export const CALLS_PER_TURN = 2;
export const APPOINTMENTS_PER_TURN = 1;
export const PURGES_PER_TURN = 1;

/** The Beidaihe verdict: elders' attitude moves capital each summer. */
export const BEIDAIHE_QUARTER = 3;

export const METER_FOR_REGIONS: MeterKey = 'international';
