// Tunables for the National Development and Reform Commission (NDRC) panel: growth targets, stimulus,
// property, big projects and the slow pressures underneath. The engine lives in src/engine/economy.ts.
import { dateToTurn } from '../engine/calendar';
import type { AxisEffects, BlocEffects, Effects, RegionEffects } from '../engine/types';

export const GROWTH_TARGETS = ['high', 'mid', 'around5'] as const;
export type GrowthTarget = (typeof GROWTH_TARGETS)[number];

export const PROPERTY_LINES = ['prop', 'neutral', 'redlines'] as const;
export type PropertyLine = (typeof PROPERTY_LINES)[number];

/**
 * Which elite bloc stands in for each economic interest group.
 * Provincial bosses: many provincial chiefs rose through the Youth League. Shanghai technocrats: the Jiang network.
 * State-owned enterprise chiefs: the oil and security network built around the energy SOEs.
 */
export const INTEREST_GROUPS = { provinces: 'tuanpai', technocrats: 'jiang', soes: 'security' } as const;
export type InterestGroup = keyof typeof INTEREST_GROUPS;

export const GROWTH = {
  /** Annual target in percent, and how close counts as a hit. */
  target: { high: 8, mid: 7, around5: 5 } satisfies Record<GrowthTarget, number>,
  tolerance: { high: 0.2, mid: 0.2, around5: 0.5 } satisfies Record<GrowthTarget, number>,
  /** Power for hitting each target at the year's end. Missing any target costs face. */
  hitPower: { high: 3, mid: 2, around5: 1 } satisfies Record<GrowthTarget, number>,
  missPower: -1.5,
  missMood: -1,
  /** Trend growth at the default settings: starts here in 2012 and falls each year, to a floor. */
  trendStart: 7.7,
  trendFall: 0.15,
  trendFloor: 3,
  /** Growth from the Economy meter (per point away from 50). */
  meterWeight: 0.015,
  /** When true growth falls short, local officials borrow to close up to this much of the gap. */
  fudgeMax: 1.2,
  /** Local debt added per point of growth that was borrowed into existence. */
  fudgeDebt: 1.6,
};

export const STIMULUS = {
  start: 40,
  step: 20,
  /** Growth added per 100 points of stimulus above (or below) the default level, in percentage points. */
  growth: 2.5,
  /** Economy meter push per quarter at full stimulus, measured from the default level (so the default is neutral). */
  economy: 1.2,
  /** Local debt added per quarter at full stimulus. */
  debt: 2.4,
  /** Below this level, local governments pay down debt. */
  disciplineBelow: 30,
  paydown: 1.2,
  /** Steel and cement build up at full stimulus. */
  overcapacity: 1.2,
};

export const PROPERTY = {
  /** Property leverage (0..100) at the start of 2013. */
  start: 45,
  /** Growth relative to propping the market up, the 2012 default. */
  growth: { prop: 0, neutral: -0.3, redlines: -0.9 } satisfies Record<PropertyLine, number>,
  leverage: { prop: 0.7, neutral: 0.15, redlines: -2.5 } satisfies Record<PropertyLine, number>,
  /** Above this leverage, enforcing the red lines can bring a developer down. */
  crashFloor: 40,
  crashSpread: 140,
  /** A bubble this big can burst even if you keep propping it up. */
  bubbleFloor: 85,
  /** Chance per quarter above bubbleFloor = (leverage - bubbleFloor) / bubbleSpread. */
  bubbleSpread: 60,
  crash: { economy: -4, mood: -3, debt: 8, leverage: -30 },
};

export const LOCAL_DEBT = {
  /** Local government financing vehicle (LGFV) debt at the start, 0..100. */
  start: 22,
  /** Above `interestFloor`, debt grows by this factor each quarter. */
  interest: 1.01,
  /** Central transfers quietly write off this much each quarter. */
  writeOff: 0.5,
  interestFloor: 30,
  /** Above this, a crisis can break out. Certain at `forced`. */
  burstFloor: 45,
  burstSpread: 180,
  forced: 85,
  /** What a crisis costs, per point of debt. */
  burst: { economy: 0.08, mood: 0.04, power: 0.02 },
  /**
   * How much of each change in the national pile reaches the provinces' own debt (provinces.ts). The provinces
   * start higher and have their own drift and defaults, so they take a share rather than the whole change.
   */
  provincialShare: 0.3,
  /** Share of the pile left after a crisis. */
  remains: 0.4,
};

export const YOUTH = {
  /** Youth unemployment = base + (7 - growth) x slope, plus a graduate glut after 2020. */
  base: 10,
  slope: 2.5,
  glutFrom: dateToTurn(2020, 3),
  glut: 2,
  /** Above this level, the public mood suffers. */
  painFloor: 17,
  pain: 0.03,
  max: 26,
  /** Share of the pain that goes out of view when the figure stops being published. */
  hideShare: 0.7,
};

export const OVERCAPACITY = {
  start: 40,
  /** Natural absorption per quarter. */
  absorb: 0.6,
  /** Above this, gluts drag on growth. */
  dragFloor: 55,
  drag: 0.03,
  /** Dumping abroad: per quarter. */
  dumpRelief: 2.5,
  dumpEconomy: 0.4,
  /** Chance per quarter of a tariff response while dumping, scaled by the glut. */
  tariffChance: 0.18,
  tariff: { economy: -1.5, europe: -4, americas: -3 },
};

export const DEMOGRAPHICS = {
  from: 2022,
  perYear: 0.12,
  max: 0.8,
  /** The three-child policy offsets this share of the drag. */
  threeChildOffset: 0.25,
};

/** Private-sector chill after a crackdown: growth lost per point, and decay per quarter. */
export const CHILL = { growth: 0.015, decay: 0.08 };

/** Share of trade-war damage absorbed at full self-reliance plus full dual circulation. */
export const RESILIENCE = { selfReliance: 0.45, dualCirculation: 0.35 };

/** Faction reaction per step of the stimulus dial (up; down is the reverse). */
export const STIMULUS_STEP_REACTION = { blocs: { tuanpai: 2, jiang: -1 } as BlocEffects, axes: { economics: 2 } as AxisEffects };
/** Cutting stimulus squeezes credit to state firms. */
export const STIMULUS_CUT_SOES = -2;

export const PROPERTY_REACTION: Record<PropertyLine, { blocs: BlocEffects; axes: AxisEffects }> = {
  prop: { blocs: { tuanpai: 3, jiang: 2 }, axes: { economics: -3 } },
  neutral: { blocs: {}, axes: {} },
  redlines: { blocs: { tuanpai: -4, jiang: -3, xi: 2 }, axes: { economics: 5 } },
};

export const TARGET_REACTION: Record<GrowthTarget, { blocs: BlocEffects }> = {
  high: { blocs: { tuanpai: 2, jiang: -2 } },
  mid: { blocs: {} },
  around5: { blocs: { jiang: 3, tuanpai: -2 } },
};

export interface ProjectDef {
  id: string;
  /** First turn it can be launched. */
  from: number;
  capital: number;
  /** Immediate effects on launch. */
  launch: {
    effects?: Effects;
    blocs?: BlocEffects;
    axes?: AxisEffects;
    regions?: RegionEffects;
    debt?: number;
    chill?: number;
    commonProsperity?: number;
    youth?: number;
  };
  /** Quarters until it pays off. 0 means it is done at once. */
  build: number;
  /** Per-quarter progress while building. */
  perQuarter?: { selfReliance?: number; dualCirculation?: number; overcapacity?: number };
  /** Payoff when finished. */
  payoff?: { effects?: Effects; debt?: number };
  /** Chance it turns out a white elephant instead, and what that costs. */
  whiteElephant?: { chance: number; effects?: Effects; debt?: number };
  /** Repeatable after this many quarters. */
  cooldown?: number;
}

export const PROJECTS: ProjectDef[] = [
  {
    id: 'mic2025',
    from: dateToTurn(2015, 2),
    capital: 12,
    launch: { effects: { economy: -3 }, blocs: { security: 4, jiang: -2 }, axes: { economics: 5, foreign: 3 }, regions: { europe: -5, americas: -6 } },
    build: 12,
    perQuarter: { selfReliance: 2.5, overcapacity: 0.4 },
    payoff: { effects: { economy: 5, military: 2 } },
  },
  {
    id: 'xiongan',
    from: dateToTurn(2017, 2),
    capital: 10,
    launch: { effects: { economy: -4, power: 3 }, blocs: { xi: 3, tuanpai: 2 }, axes: { economics: 4 }, debt: 4, youth: -0.5 },
    build: 16,
    payoff: { effects: { economy: 4, mood: 2 } },
    whiteElephant: { chance: 0.4, effects: { economy: -2 }, debt: 8 },
  },
  {
    id: 'hsr',
    from: 0,
    capital: 8,
    launch: { effects: { economy: -2, mood: 1 }, blocs: { tuanpai: 3 }, debt: 5, youth: -0.5 },
    build: 8,
    payoff: { effects: { economy: 4, mood: 2 } },
    whiteElephant: { chance: 0.2, effects: { economy: 1 }, debt: 6 },
  },
  {
    id: 'dams',
    from: 0,
    capital: 10,
    launch: { effects: { economy: -3, power: 2 }, blocs: { security: 2, tuanpai: 2 }, regions: { seasia: -4 }, debt: 3, youth: -0.5 },
    build: 16,
    payoff: { effects: { economy: 3, military: 1, mood: 1 } },
    whiteElephant: { chance: 0.25, effects: { economy: -1 }, debt: 6 },
  },
  {
    id: 'common_prosperity',
    from: dateToTurn(2020, 4),
    capital: 10,
    launch: {
      effects: { mood: 5, economy: -4 },
      blocs: { jiang: -10, tuanpai: -2, xi: 4 },
      axes: { economics: 12 },
      regions: { europe: -2, americas: -3 },
      chill: 45,
      commonProsperity: 30,
    },
    build: 0,
  },
  {
    id: 'dual_circulation',
    from: dateToTurn(2020, 2),
    capital: 8,
    launch: { effects: { economy: -2 }, axes: { economics: 4, foreign: 2 } },
    build: 16,
    perQuarter: { dualCirculation: 6 },
    payoff: { effects: { mood: 2 } },
  },
  {
    id: 'debt_swap',
    from: dateToTurn(2015, 1),
    capital: 10,
    launch: { effects: { economy: -2 }, blocs: { tuanpai: 3 }, debt: -20 },
    build: 0,
    cooldown: 12,
  },
  {
    id: 'three_child',
    from: dateToTurn(2021, 2),
    capital: 5,
    launch: { effects: { mood: 1 } },
    build: 0,
  },
];

export function projectDef(id: string): ProjectDef | undefined {
  return PROJECTS.find((p) => p.id === id);
}

/** Projects shown under "Hidden pressures" or beside the debt pile instead of in the big-projects list. */
export const SIDE_PROJECTS = ['debt_swap', 'three_child'];
