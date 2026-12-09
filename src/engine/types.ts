import type { EndYear } from './calendar';
// Core game types. Everything in src/engine is pure: no DOM, no React, no globals.
import type { DiplomacyState } from './diplomacy';
import type { EconomyState } from './economy';
import type { ProvincesState } from './provinces';

/** National meters (0–100). If any reaches 0 the game ends. */
export const METERS = ['mood', 'economy', 'military', 'international', 'power'] as const;
export type MeterKey = (typeof METERS)[number];
export type Meters = Record<MeterKey, number>;
export type Effects = Partial<Record<MeterKey, number>>;

/**
 * Ideology axes (-100..100), after Kevin Rudd's reading of Xi's "Marxist-Leninist nationalism":
 *  politics:  -100 reform/consultative  ...  +100 Leninist (the Party leads everything)
 *  economics: -100 market               ...  +100 Marxist (state-led, common prosperity)
 *  foreign:   -100 accommodating        ...  +100 nationalist (assertive)
 */
export const AXES = ['politics', 'economics', 'foreign'] as const;
export type AxisKey = (typeof AXES)[number];
export type Axes = Record<AxisKey, number>;
export type AxisEffects = Partial<Record<AxisKey, number>>;

/** Elite blocs (informal networks, as analysts describe them). */
export const BLOCS = ['xi', 'tuanpai', 'jiang', 'princelings', 'security', 'pla', 'elders'] as const;
export type BlocKey = (typeof BLOCS)[number];
export interface BlocState {
  /** Share of seats and influence. Strengths sum to about 100. */
  strength: number;
  /** -100 hostile .. +100 loyal. */
  attitude: number;
  /** 0..100: compromising material the discipline commission could use. */
  dirt: number;
}
export type Blocs = Record<BlocKey, BlocState>;
/** Attitude change per bloc. `others` applies to every bloc except your own network. */
export type BlocEffects = Partial<Record<BlocKey | 'others' | 'all', number>>;

/** Organs of power ("the gun and the knife"). Controlling them lowers coup risk. */
export const ORGANS = ['cmc', 'pap', 'polileg', 'mss', 'guard', 'garrison', 'ccdi', 'propaganda'] as const;
export type OrganKey = (typeof ORGANS)[number];

export const REGIONS = ['seasia', 'centralasia', 'africa', 'europe', 'americas'] as const;
export type RegionKey = (typeof REGIONS)[number];
export type RegionEffects = Partial<Record<RegionKey | 'all', number>>;

/** Everything a choice, gamble branch or action can change. */
export interface Outcome {
  effects?: Effects;
  axes?: AxisEffects;
  blocs?: BlocEffects;
  /** Strength moved between blocs, e.g. { xi: 4, jiang: -4 }. */
  strength?: Partial<Record<BlocKey, number>>;
  dirt?: Partial<Record<BlocKey, number>>;
  regions?: RegionEffects;
  capital?: number;
  backlash?: number;
  organs?: Partial<Record<OrganKey, boolean>>;
  setFlags?: string[];
  clearFlags?: string[];
  /** Cross-strait tension and deterrence credibility. */
  strait?: { tension?: number; deterrence?: number };
  /** Name an heir (candidate id, or a bloc for its default candidate), or declare the question open. */
  heir?: string;
  censorship?: number;
  hidden?: number;
  posture?: Posture;
  /** Rumor mill: military whispers (unrest) and the rival in the provinces (engine/intrigue.ts). */
  intrigue?: { unrest?: number; rival?: number };
  /** Schedule a follow-up card: `event` comes back after `after` quarters with this chance. */
  chain?: { event: string; chance: number; after?: [number, number] };
}

/** Text for an event. Authored events read it from the locale file; generated events may carry it inline. */
export interface EventText {
  title: string;
  text: string;
  choices: Record<string, { label: string; result: string; failResult?: string }>;
}

export interface Gamble {
  /** Probability (0..1) that the success branch happens. Rolled with the seeded RNG. */
  chance: number;
  success: Outcome;
  failure: Outcome;
}

/**
 * How a choice plays a card with a hidden truth (rumors, vanished officials, whispers):
 * probe = have the inspectors dig; bury = deny or hush it up; ignore; strike = use it against the subject;
 * trust = stand by the subject. What happens next depends on whether the story was true or planted.
 */
export type IntriguePlay = 'probe' | 'bury' | 'ignore' | 'strike' | 'trust';

/** join the plot; pretend to join, then expose the plotter; or report it to the Politburo. */
export type PlotPlay = 'join' | 'feign' | 'report';

export interface Choice extends Outcome {
  /** Key into the event's locale `choices` map. */
  id: string;
  play?: IntriguePlay;
  /** How you answer a bloc that calls to propose a move against a third bloc (engine/phone.ts). */
  plot?: PlotPlay;
  /** Only offer this choice when all these flags are set. */
  requires?: string[];
  gamble?: Gamble;
}

export type MeetingKind =
  | 'politburo'
  | 'psc'
  | 'plenum'
  | 'congress'
  | 'two_sessions'
  | 'cewc'
  | 'cmc'
  | 'work_conference'
  | 'red_phone'
  | 'beidaihe'
  | 'prologue';

export type IntrigueKind = 'rumor' | 'vanish' | 'elders' | 'red_family' | 'rival' | 'military' | 'wild' | 'comeback' | 'beidaihe';

/** Rumor-mill data on an event (engine/intrigue.ts). */
export interface IntrigueDef {
  kind: IntrigueKind;
  /** Dealt in the quarter's one intrigue slot, from this run's deck, instead of the normal pool. */
  slot?: boolean;
  /** The bloc the story is about. With `truth`, the card has a hidden answer rolled when it is dealt. */
  subject?: BlocKey;
  /** Chance (0..1) the story is true. Otherwise a rival bloc planted it. */
  truth?: number;
  /** The card that returns, bigger, if a true story is buried or ignored. */
  comeback?: string;
  /** For comeback cards: the card this one follows up. */
  origin?: string;
  /** Show the 'unverified' stamp: gossip, not established fact. */
  unverified?: boolean;
}

export interface EventDef {
  id: string;
  /** Character presenting the card (key into content/characters). */
  character: string;
  /** Turn window, inclusive. Turn 0 = Q4 2012; turn -1 is the 2012 prologue. */
  from: number;
  to: number;
  /** Which meeting the item is tabled at. Defaults to the quarter's main meeting. */
  meeting?: MeetingKind;
  /** 'must' events are guaranteed to appear inside their window. */
  priority?: 'must' | 'normal';
  weight?: number;
  requires?: string[];
  excludes?: string[];
  /** Repeatable events can re-fire after `cooldown` turns. Others fire once. */
  repeatable?: { cooldown: number };
  choices: Choice[];
  /** Locale key, when several events share one text (e.g. yearly meetings). */
  textKey?: string;
  /** Key into content/sayings: a real quotation shown on the card. */
  saying?: string;
  /** Where this event came from. Leaves room for AI-generated events later. */
  source?: 'authored' | 'generated';
  /** Inline text, used instead of the locale file (e.g. for generated events). */
  inlineText?: EventText;
  intrigue?: IntrigueDef;
  /** An incoming red-phone call, dealt in the phone slot instead of the normal pool (engine/phone.ts). */
  phone?: { kind: 'plot' | 'military' };
}

export interface ShockDef {
  id: string;
  effects: Effects;
  blocs?: BlocEffects;
  from?: number;
  to?: number;
  weight?: number;
}

export type EndingKind = 'loss' | 'win';

export interface EndingDef {
  id: string;
  kind: EndingKind;
  /** For losses: the meter that hit zero, or 'coup'. */
  cause?: MeterKey | 'coup';
  /** For wins: minimum Chinese Dream score (checked from highest down). */
  minScore?: number;
  /** Highest score that still gets this ending (a special ending that a better score outranks). */
  maxScore?: number;
  requiresFlags?: string[];
  /** Only when the game ends on Xi's own hard line (Leninist, nationalist); see engine/hardline.ts. */
  requiresHardLine?: boolean;
}

export interface NewsItem {
  kind: 'event' | 'axes' | 'shock' | 'milestone' | 'action' | 'beidaihe';
  key: string;
  turn: number;
  deltas?: Effects;
  data?: Record<string, string | number | boolean>;
}

export interface Report {
  fromTurn: number;
  toTurn: number;
  before: Meters;
  after: Meters;
  news: NewsItem[];
}

/** 'plan' is no longer entered (the Five-Year Plan screens were replaced by event cards in 2018–2035); kept so old saves load. */
export type Phase = 'prologue' | 'turn' | 'plan' | 'ended';

export interface HistoryPoint {
  turn: number;
  meters: Meters;
  coup: number;
}

/** A contested choice waiting for the player to pick consensus or force. */
export interface PendingVote {
  eventId: string;
  choiceId: string;
  supporters: BlocKey[];
  opponents: BlocKey[];
  consensusCost: number;
}

/** Standing line on Taiwan and the United States. */
export const POSTURES = ['patience', 'deterrence', 'escalation'] as const;
export type Posture = (typeof POSTURES)[number];

export interface StraitState {
  /** 0..100. High tension costs trade and standing and raises the chance of a crisis. */
  tension: number;
  /** 0..100. How credible your threats are. Decides who blinks in a crisis. */
  deterrence: number;
  posture: Posture;
}

/** The Taiwan and US panel's own track (src/engine/taiwan.ts). */
export interface TaiwanTrack {
  /** -100..100: opinion on the island. Above zero tips elections toward a friendlier result. */
  lean: number;
  /** 0..100: the back channel to Washington. Makes crises rarer and less damaging. */
  channel: number;
  /** 0..100: stockpiles and payment systems that soften a lost crisis. */
  resilience: number;
  /** 0..100: how likely hidden united front work is to come out. */
  exposure: number;
  /** Turn each action was last taken. */
  lastUsed: Record<string, number>;
  /** Actions taken on `actedTurn`. */
  actedTurn: number;
  acted: number;
  /** Taiwan's presidential elections by year. */
  elections: Record<string, 'friendly' | 'hostile'>;
  /** Times influence operations were exposed. */
  exposures: number;
}

export interface Succession {
  /** open: nobody named. named: an heir is in place. removed: you removed the heir you named. */
  status: 'open' | 'named' | 'removed';
  heirBloc: BlocKey | null;
  /** The named candidate (content/heirs.ts). */
  heirId?: string | null;
  /** Candidates you named and then removed. They will not serve again. */
  removedIds?: string[];
  /** 0..100. A named heir builds a following of their own. */
  heirPower: number;
  /** 0..100. How nervous the Party is about what happens after you. */
  anxiety: number;
}

/** Running totals used for the historian's verdict. */
export interface Chronicle {
  quarters: number;
  censorshipSum: number;
  bursts: number;
  standoffsWon: number;
  standoffsLost: number;
  heirsRemoved: number;
  prematureStrikes: number;
}

export interface GameState {
  version: 2;
  seed: number;
  /** When the game ends: Q4 2022 (the short game) or Q4 2035 (the full game). Missing in old saves = 2035. */
  endYear: EndYear;
  rng: number;
  turn: number;
  phase: Phase;
  meters: Meters;
  axes: Axes;
  blocs: Blocs;
  organs: Record<OrganKey, boolean>;
  regions: Record<RegionKey, number>;
  /** Political capital: the currency for consensus, phone calls and purges. */
  capital: number;
  /** Fear and resentment from purges; decays each quarter and feeds coup risk. */
  backlash: number;
  flags: string[];
  hand: string[];
  resolved: Record<string, string>;
  outcomes: Record<string, 'success' | 'failure'>;
  /** How each item was passed: consensus, forced, or unopposed. */
  passage: Record<string, 'consensus' | 'forced' | 'unopposed'>;
  vote: PendingVote | null;
  seen: Record<string, number>;
  pending: NewsItem[];
  report: Report | null;
  history: HistoryPoint[];
  choicesMade: number;
  /** Red phone calls and appointments left this quarter. */
  calls: number;
  appointments: number;
  purges: number;
  /** Purges made, for achievements and history. */
  purgeCount: number;
  ending: { id: string; score: number; turn: number } | null;
  /** 0..100: how hard the censors work. Hides bad news now; problems grow out of sight. */
  censorship: number;
  /** 0..100: problems the censors kept out of view. They surface all at once. */
  hidden: number;
  /** Whether the censorship level was already changed this quarter. */
  censorshipSet: boolean;
  strait: StraitState;
  taiwan: TaiwanTrack;
  succession: Succession;
  /** The bloc the discipline inspectors are building a dossier on. */
  dossierFocus: BlocKey | null;
  /** Turns on which you struck (opened an investigation). Striking too often unites the factions. */
  strikeTurns: number[];
  /** Investigations opened into each bloc, successful or not. They fill out the dossier. */
  investigations: Partial<Record<BlocKey, number>>;
  /** Inspectors' accumulated work on each bloc's file. Only grows; opens inspectors' notes. */
  fileDepth: Partial<Record<BlocKey, number>>;
  /** Speech occasions already delivered: occasion id to formulation id. */
  speeches: Record<string, string>;
  chronicle: Chronicle;
  /** Foreign Affairs: tone, Russia line, leases, partners and moves used (engine/diplomacy.ts). */
  diplomacy: DiplomacyState;
  /** The NDRC panel: growth target, stimulus, property, local debt and big projects (src/engine/economy.ts). */
  economy: EconomyState;
  /** Provincial play: secretaries, local debt, flashpoints (engine/provinces.ts). */
  provinces: ProvincesState;
  /** Rumor mill, hidden agendas and chained consequences (engine/intrigue.ts). */
  intrigue: IntrigueState;
  /** The red phone: deals and promises, tips, wiretaps and who still answers (engine/phone.ts). */
  phone: PhoneState;
}

/** What you can offer a bloc for its support: a provincial post kept, a ministry, or going easy on one of theirs. */
export type PromiseKind = 'province' | 'ministry' | 'leniency';

export interface PhonePromise {
  bloc: BlocKey;
  kind: PromiseKind;
  made: number;
  /** Last turn the promise binds. Kept to the end, it earns a little trust. */
  until: number;
}

export interface PhoneState {
  /** Blocs that agreed by phone to stay quiet on this quarter's votes. */
  pledged: BlocKey[];
  promises: PhonePromise[];
  /** Broken promises each bloc remembers. Fades slowly. */
  grudges: Partial<Record<BlocKey, number>>;
  /** Promises broken this game. */
  broken: number;
  /** Blocs that let the phone ring. */
  silent: BlocKey[];
  /** What a source told you on the phone about a whisper on the agenda (event id). Sources can lie. */
  tips: Record<string, { from: BlocKey; says: 'true' | 'planted'; turn: number }>;
  /** What a source told you a bloc is really after (an agenda id, with grudge target). */
  agendaTips: Partial<Record<BlocKey, { from: BlocKey; says: string; turn: number }>>;
  /** Turns you tapped the lines. */
  taps: number[];
  /** What the last wiretap picked up. */
  heard: { turn: number; blocs: BlocKey[]; against: boolean; attitudes: number[] } | null;
  /** The plot on the line: who called, and against whom. */
  plot: { by: BlocKey; against: BlocKey } | null;
}

/** The hidden answer to one dealt card. */
export interface RumorState {
  truth: boolean;
  /** Who planted it, when it is not true. */
  planter: BlocKey | null;
  /** Whether you have learned the answer. */
  revealed: boolean;
}

export interface IntrigueState {
  /** Intrigue cards in play this run: a random share of them, so no two games get the same mix. */
  deck: string[];
  /** Each rival bloc's secret aim for this run (content/intrigue.ts AGENDAS). */
  agendas: Partial<Record<BlocKey, string>>;
  /** Blocs whose agenda the inspectors have uncovered. */
  known: BlocKey[];
  rumors: Record<string, RumorState>;
  /** Follow-up cards waiting to come back. */
  chains: { event: string; due: number; origin: string }[];
  /** 0..100 military whispers. Adds to coup risk and fades. */
  unrest: number;
  /** 0..100 following of the rival in the provinces. 0 = no rival. */
  rival: number;
}
