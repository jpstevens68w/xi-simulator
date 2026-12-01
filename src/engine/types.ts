// Core game types. Everything in src/engine is pure: no DOM, no React, no globals.

export const METERS = ['loyalty', 'mood', 'economy', 'military', 'international', 'power'] as const;
export type MeterKey = (typeof METERS)[number];
export type Meters = Record<MeterKey, number>;
export type Effects = Partial<Record<MeterKey, number>>;

/** Text for an event. Authored events read it from the locale file; generated events may carry it inline. */
export interface EventText {
  title: string;
  text: string;
  choices: Record<string, { label: string; result: string; failResult?: string }>;
}

export interface Gamble {
  /** Probability (0..1) that the success branch happens. Rolled with the seeded RNG. */
  chance: number;
  success: Effects;
  failure: Effects;
  successFlags?: string[];
  failureFlags?: string[];
}

export interface Choice {
  /** Key into the event's locale `choices` map. */
  id: string;
  effects: Effects;
  setFlags?: string[];
  clearFlags?: string[];
  /** Only offer this choice when all these flags are set. */
  requires?: string[];
  gamble?: Gamble;
}

export interface EventDef {
  id: string;
  /** Character presenting the card (key into content/characters). */
  character: string;
  /** Turn window, inclusive. Turn 0 = Q4 2012. */
  from: number;
  to: number;
  /** 'must' events are guaranteed to appear inside their window. */
  priority?: 'must' | 'normal';
  weight?: number;
  requires?: string[];
  excludes?: string[];
  /** Repeatable events can re-fire after `cooldown` turns. Others fire once. */
  repeatable?: { cooldown: number };
  choices: Choice[];
  /** Where this event came from. Leaves room for AI-generated events later. */
  source?: 'authored' | 'generated';
  /** Inline text, used instead of the locale file (e.g. for generated events). */
  inlineText?: EventText;
}

export interface PolicyDef {
  id: string;
  /** Per-quarter meter effect for each level. */
  levels: Effects[];
  defaultLevel: number;
}

export interface ShockDef {
  id: string;
  effects: Effects;
  /** Earliest turn this shock can happen. */
  from?: number;
  weight?: number;
}

export interface PlanDef {
  id: string;
  from: number;
  to: number;
}

export type EndingKind = 'loss' | 'win';

export interface EndingDef {
  id: string;
  kind: EndingKind;
  /** For losses: the meter that hit zero. */
  meter?: MeterKey;
  /** For wins: minimum Chinese Dream score (endings are checked from highest minScore down). */
  minScore?: number;
  /** Optional extra condition for special endings. */
  requiresFlags?: string[];
}

export interface NewsItem {
  kind: 'event' | 'policy' | 'shock' | 'milestone' | 'plan';
  /** Locale key or literal text, depending on kind (see ui/news.ts). */
  key: string;
  turn: number;
  deltas?: Effects;
  /** Extra data for formatting (e.g. choice id, gamble outcome). */
  data?: Record<string, string | number | boolean>;
}

export interface Report {
  fromTurn: number;
  toTurn: number;
  before: Meters;
  after: Meters;
  news: NewsItem[];
}

export type Phase = 'turn' | 'plan' | 'ended';

export interface HistoryPoint {
  turn: number;
  meters: Meters;
}

export interface GameState {
  version: 1;
  seed: number;
  /** Current RNG state. Advancing it is part of every pure transition. */
  rng: number;
  turn: number;
  phase: Phase;
  meters: Meters;
  policies: Record<string, number>;
  policyChanges: number;
  flags: string[];
  /** Event ids dealt this turn, in order. */
  hand: string[];
  /** eventId -> chosen choice id, for this turn. */
  resolved: Record<string, string>;
  /** eventId -> outcome of gamble ('success' | 'failure') for this turn. */
  outcomes: Record<string, 'success' | 'failure'>;
  /** eventId -> turn last seen. */
  seen: Record<string, number>;
  /** News produced this turn so far (choices). */
  pending: NewsItem[];
  /** Report from the last resolved turn or plan; UI shows it then calls acknowledgeReport. */
  report: Report | null;
  history: HistoryPoint[];
  planIndex: number;
  choicesMade: number;
  ending: { id: string; score: number; turn: number } | null;
}
