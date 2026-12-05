// Tunables and moves for the Foreign Affairs panel: regional diplomacy, port leases, the diplomatic tone,
// bloc building, the Russia choice, the United Nations and the "axis of upheaval" (Russia, Iran, North Korea).
// Text for every id lives in src/i18n/en/diplomacy.ts.
import type { BlocKey, Outcome, RegionKey } from '../engine/types';

export const PARTNERS = ['russia', 'iran', 'dprk'] as const;
export type PartnerKey = (typeof PARTNERS)[number];

export const RUSSIA_STANCES = ['distance', 'balanced', 'nolimits'] as const;
export type RussiaStance = (typeof RUSSIA_STANCES)[number];

export const DIPLO = {
  /** Regional moves per quarter (pick an instrument and a region). */
  regionMoves: 1,
  /** Gains above this standing shrink: friends are easy to make and hard to keep making. */
  softCap: 60,
  /** Wolf warrior (100) to charm offensive (0). */
  toneStart: 50,
  toneStep: 25,
  /** Per-quarter effects at the extreme of the tone dial (scaled by (tone - 50) / 50). */
  tone: { power: 0.3, mood: 0.15, international: -0.35, regions: -0.25, nationalists: 1 },
  /** Changing the Russia line costs capital and can only be done this often (quarters). */
  russiaCost: 6,
  russiaCooldown: 4,
  /** The plan screen's focus region gains this much per quarter, for this much Economy. */
  planFocus: { region: 0.6, economy: -0.12 },
  /** Standing at or above this pays off; Europe and the Americas below `weak` cost you. */
  strong: 70,
  weak: 30,
  /** Chance per quarter that a port lease turns into a backlash story, before tone. */
  leaseBacklash: 0.035,
};

export const PARTNER_START: Record<PartnerKey, number> = { russia: 55, iran: 40, dprk: 45 };

/** Where relations with Russia settle under each line. Iran and North Korea settle at 45. */
export const RUSSIA_TARGET: Record<RussiaStance, number> = { distance: 30, balanced: 55, nolimits: 85 };

/** Standing effects of the Russia line, per quarter. */
export const RUSSIA_QUARTER: Record<RussiaStance, Partial<Record<RegionKey | 'economy' | 'power', number>>> = {
  distance: { europe: 0.15, americas: 0.1, centralasia: -0.15, economy: -0.1 },
  balanced: {},
  nolimits: { economy: 0.3, power: 0.1, centralasia: 0.2, europe: -0.35, americas: -0.25 },
};

// ------------------------------------------------------------------ regional moves

export const REGION_MOVES = ['loan', 'arms', 'aid', 'visit', 'confucius'] as const;
export type RegionMove = (typeof REGION_MOVES)[number];

export interface RegionMoveDef {
  /** Base gain in the chosen region, before the regional multiplier and the soft cap. */
  gain: number;
  /** How well this instrument works in each region. */
  fit: Record<RegionKey, number>;
  cost: Outcome;
  /** Chance the move backfires in this region (Confucius Institutes closed over spying fears). */
  risk?: Partial<Record<RegionKey, number>>;
}

export const REGION_MOVE_DEFS: Record<RegionMove, RegionMoveDef> = {
  loan: {
    gain: 5,
    fit: { seasia: 1.2, centralasia: 1.2, africa: 1.3, europe: 0.5, americas: 0.9 },
    cost: { effects: { economy: -2 }, blocs: { jiang: 1 } },
  },
  arms: {
    gain: 3,
    fit: { seasia: 0.8, centralasia: 1.1, africa: 1.2, europe: 0.2, americas: 0.6 },
    cost: { effects: { economy: 1 }, blocs: { pla: 2 }, axes: { foreign: 1 } },
  },
  aid: {
    gain: 4,
    fit: { seasia: 1, centralasia: 0.9, africa: 1.2, europe: 0.7, americas: 1 },
    cost: { effects: { economy: -1.5 }, blocs: { tuanpai: 1 } },
  },
  visit: {
    gain: 4,
    fit: { seasia: 1, centralasia: 1, africa: 1, europe: 1.1, americas: 1 },
    cost: { capital: -6, effects: { power: 0.5 } },
  },
  confucius: {
    gain: 3,
    fit: { seasia: 1, centralasia: 1, africa: 1.2, europe: 0.9, americas: 0.9 },
    cost: { capital: -3, blocs: { jiang: 1 } },
    risk: { europe: 0.3, americas: 0.35 },
  },
};

/** Bigger multiplier for loans once the BRICS bank is lending alongside you. */
export const BRICS_LOAN_BONUS = 0.25;

// ------------------------------------------------------------------ port leases (debt traps)

export interface LeaseDef {
  region: RegionKey;
  /** Year the real deal was signed, shown on the card. */
  year: number;
  cost: Outcome;
  /** Immediate standing gain in the region. */
  gain: number;
  /** Per-quarter standing and Economy while the lease stands. */
  perQuarter: number;
  economy: number;
  /** Standing lost when the lease turns into a debt-trap story. */
  backlash: number;
}

export const LEASES: Record<string, LeaseDef> = {
  hambantota: { region: 'seasia', year: 2017, cost: { capital: -8, effects: { economy: -3 } }, gain: 7, perQuarter: 0.35, economy: 0.12, backlash: 12 },
  gwadar: { region: 'centralasia', year: 2015, cost: { capital: -8, effects: { economy: -3 } }, gain: 7, perQuarter: 0.35, economy: 0.12, backlash: 9 },
  djibouti: { region: 'africa', year: 2017, cost: { capital: -10, effects: { economy: -2, military: 1 } }, gain: 6, perQuarter: 0.3, economy: 0.08, backlash: 8 },
  piraeus: { region: 'europe', year: 2016, cost: { capital: -10, effects: { economy: -3 } }, gain: 6, perQuarter: 0.3, economy: 0.15, backlash: 10 },
  chancay: { region: 'americas', year: 2024, cost: { capital: -10, effects: { economy: -3 } }, gain: 6, perQuarter: 0.3, economy: 0.12, backlash: 10 },
};

// ------------------------------------------------------------------ one-off and repeatable moves

export type DiploSection = 'blocs' | 'un' | 'russia' | 'iran' | 'dprk';

export interface DiploMoveDef {
  id: string;
  section: DiploSection;
  /** Applied when the move is taken. */
  outcome: Outcome;
  /** Relations with a partner. */
  partners?: Partial<Record<PartnerKey, number>>;
  /** Quarters before it can be used again. Omit for one-off moves. */
  cooldown?: number;
  /** One-off: once it succeeds, it is gone. */
  once?: boolean;
  /** A roll. `odds` names how the chance is worked out. */
  gamble?: { odds: 'un' | 'mediation' | 'sanctions'; success: Outcome & { partners?: Partial<Record<PartnerKey, number>> }; failure: Outcome & { partners?: Partial<Record<PartnerKey, number>> } };
  /** Sets a flag that unlocks a lasting bonus (see BLOC_BONUS and PARTNER_BONUS). */
  unlock?: string;
  /** Not before this year. */
  fromYear?: number;
}

const nationalists = (n: number): Partial<Record<BlocKey, number>> => ({ pla: n, security: n });

export const MOVES: DiploMoveDef[] = [
  // Bloc building
  { id: 'sco', section: 'blocs', once: true, outcome: { capital: -8, regions: { centralasia: 6 }, blocs: { security: 4 } }, partners: { russia: 4, iran: 3 }, unlock: 'bloc_sco' },
  { id: 'brics', section: 'blocs', once: true, outcome: { capital: -12, regions: { africa: 5, americas: 3, centralasia: 2 }, effects: { international: 1 } }, partners: { russia: 4 }, unlock: 'bloc_brics' },
  {
    id: 'mediate',
    section: 'blocs',
    once: true,
    cooldown: 8,
    outcome: { capital: -10 },
    gamble: {
      odds: 'mediation',
      success: { effects: { international: 4, power: 1 }, regions: { all: 2 }, partners: { iran: 6 }, setFlags: ['bloc_mediator'] },
      failure: { effects: { international: -1 } },
    },
  },
  // United Nations
  { id: 'peacekeepers', section: 'un', cooldown: 4, outcome: { capital: -4, effects: { military: 1, international: 1.5 }, regions: { africa: 4 } } },
  { id: 'veto', section: 'un', cooldown: 4, outcome: { effects: { power: 1.5 }, blocs: nationalists(2), regions: { europe: -3, americas: -3 }, axes: { foreign: 2 } }, partners: { russia: 5, iran: 2 } },
  {
    id: 'hrc_letter',
    section: 'un',
    cooldown: 6,
    outcome: { capital: -3 },
    gamble: {
      odds: 'un',
      success: { effects: { international: 2, power: 1 }, regions: { africa: 2 } },
      failure: { effects: { international: -2 }, regions: { europe: -3 } },
    },
  },
  {
    id: 'agency_head',
    section: 'un',
    cooldown: 8,
    outcome: { capital: -10 },
    gamble: {
      odds: 'un',
      success: { effects: { international: 3, power: 1 }, setFlags: ['un_agency'] },
      failure: { effects: { international: -1 } },
    },
  },
  { id: 'gdi', section: 'un', once: true, fromYear: 2015, outcome: { capital: -8, effects: { economy: -1.5, international: 2 }, regions: { africa: 3, seasia: 2, centralasia: 2 } } },
  { id: 'who_fund', section: 'un', cooldown: 6, outcome: { effects: { economy: -2, international: 2.5 }, regions: { europe: 2 } } },
  { id: 'climate', section: 'un', once: true, outcome: { effects: { economy: -2, international: 2 }, regions: { europe: 5, americas: 2 }, blocs: { tuanpai: 2, jiang: -1 } } },
  // Russia
  { id: 'discount_oil', section: 'russia', cooldown: 2, outcome: { effects: { economy: 2.5 }, regions: { europe: -2, americas: -1 } }, partners: { russia: 6 } },
  {
    id: 'dual_use',
    section: 'russia',
    cooldown: 4,
    outcome: { effects: { economy: 1.5 } },
    partners: { russia: 12 },
    gamble: {
      odds: 'sanctions',
      success: {},
      failure: { effects: { economy: -3, international: -1.5 }, regions: { europe: -5, americas: -4 } },
    },
  },
  { id: 'joint_patrol', section: 'russia', cooldown: 4, outcome: { effects: { military: 1.5 }, blocs: { pla: 3 }, regions: { seasia: -2, americas: -2 }, axes: { foreign: 2 } }, partners: { russia: 6 } },
  { id: 'power_siberia', section: 'russia', once: true, outcome: { capital: -10, effects: { economy: -2 } }, partners: { russia: 10 }, unlock: 'pipeline' },
  // Iran
  { id: 'iran_oil', section: 'iran', cooldown: 2, outcome: { effects: { economy: 2 }, regions: { americas: -3 } }, partners: { iran: 8 } },
  { id: 'iran_pact', section: 'iran', once: true, fromYear: 2016, outcome: { capital: -6, regions: { centralasia: 2, americas: -3, europe: -1 } }, partners: { iran: 15 } },
  { id: 'restrain_iran', section: 'iran', cooldown: 4, outcome: { capital: -6, effects: { international: 1.5 }, regions: { europe: 3, americas: 2 } }, partners: { iran: -8 } },
  // North Korea
  { id: 'dprk_lifeline', section: 'dprk', cooldown: 2, outcome: { effects: { economy: -1, military: 0.5 } }, partners: { dprk: 10 } },
  { id: 'dprk_sanctions', section: 'dprk', cooldown: 4, outcome: { effects: { international: 2 }, regions: { americas: 4, seasia: 2 }, blocs: { pla: -2 } }, partners: { dprk: -15 } },
  { id: 'dprk_summit', section: 'dprk', cooldown: 6, outcome: { capital: -5, effects: { power: 1 }, regions: { americas: -1, seasia: 1 } }, partners: { dprk: 12 } },
];

/** Lasting effects of bloc building, per quarter. */
export const BLOC_BONUS: Record<string, Partial<Record<RegionKey, number>>> = {
  bloc_sco: { centralasia: 0.25 },
  bloc_brics: { africa: 0.2, americas: 0.15 },
  bloc_mediator: { centralasia: 0.1, europe: 0.1 },
};

/** Friendly UN votes (of 193). Africa counts most. */
export const UN_VOTES = {
  base: 75,
  weight: { africa: 0.9, seasia: 0.3, centralasia: 0.3, americas: 0.3, europe: 0.2 } satisfies Record<RegionKey, number>,
  strongAfrica: 10,
  brics: 5,
  mediator: 6,
  agency: 3,
};

/** Partner relations at or above these levels pay off each quarter; North Korea below `dprkUnruly` acts up. */
export const PARTNER_PAYOFF = {
  russia: { at: 70, effects: { economy: 0.15, military: 0.1 } },
  iran: { at: 65, effects: { economy: 0.1 } },
  dprk: { at: 60, effects: { military: 0.1 } },
  pipeline: { economy: 0.2 },
  dprkUnruly: 25,
  dprkProvocation: 0.08,
  /** When the average of the three passes this, Europe and the Americas grow wary. */
  suspicionAt: 60,
  suspicion: 0.2,
};

/** What strong (and, for the West, weak) standing in each region does each quarter.
 * Strong Africa also adds UN votes (UN_VOTES.strongAfrica); strong Southeast Asia also lowers Taiwan Strait tension (SEA_CALM). */
export const SEA_CALM = 0.3;

export const REGION_PAYOFF: Record<RegionKey, { strong: Outcome['effects']; weak?: Outcome['effects'] }> = {
  africa: { strong: {} },
  seasia: { strong: { economy: 0.05 } },
  europe: { strong: { economy: 0.2 }, weak: { economy: -0.2 } },
  centralasia: { strong: { economy: 0.08, military: 0.06 } },
  americas: { strong: { economy: 0.15 }, weak: { economy: -0.15 } },
};
