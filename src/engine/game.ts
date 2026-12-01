// Pure game-state transitions. Each function takes a state and returns a new one.
import { Rng, seedFrom } from './rng';
import { CONTENT_END_TURN, FINAL_TURN } from './calendar';
import { METERS } from './types';
import type { Choice, Effects, EventDef, GameState, Meters, NewsItem } from './types';
import type { ContentPack } from './content';
import { defaultContent } from './content';
import { chineseDreamScore, pickWinEnding } from './scoring';

export const START_METERS: Meters = {
  loyalty: 45,
  mood: 55,
  economy: 65,
  military: 50,
  international: 55,
  power: 35,
};

/** Meters drift back toward this value each quarter. */
export const EQUILIBRIUM = 50;
export const REVERSION = 0.05;
/** Per-quarter random noise amplitude. */
export const NOISE = 1;

const clamp = (v: number) => Math.max(0, Math.min(100, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

function clone(state: GameState): GameState {
  return structuredClone(state);
}

export function applyEffects(meters: Meters, effects: Effects): Meters {
  const out = { ...meters };
  for (const k of METERS) {
    if (effects[k] !== undefined) out[k] = round1(clamp(out[k] + (effects[k] as number)));
  }
  return out;
}

export function addEffects(a: Effects, b: Effects): Effects {
  const out: Effects = { ...a };
  for (const k of METERS) {
    if (b[k] !== undefined) out[k] = (out[k] ?? 0) + (b[k] as number);
  }
  return out;
}

export function diffMeters(before: Meters, after: Meters): Effects {
  const out: Effects = {};
  for (const k of METERS) {
    const d = round1(after[k] - before[k]);
    if (d !== 0) out[k] = d;
  }
  return out;
}

export function lossMeter(meters: Meters) {
  return METERS.find((k) => meters[k] <= 0);
}

// ------------------------------------------------------------------ creation

export function newGame(seedInput: string | number = Date.now(), content: ContentPack = defaultContent): GameState {
  const seed = typeof seedInput === 'number' ? seedInput >>> 0 : seedFrom(seedInput);
  const policies: Record<string, number> = {};
  for (const p of content.policies) policies[p.id] = p.defaultLevel;
  const base: GameState = {
    version: 1,
    seed,
    rng: seed,
    turn: 0,
    phase: 'turn',
    meters: { ...START_METERS },
    policies,
    policyChanges: 0,
    flags: [],
    hand: [],
    resolved: {},
    outcomes: {},
    seen: {},
    pending: [],
    report: null,
    history: [{ turn: 0, meters: { ...START_METERS } }],
    planIndex: 0,
    choicesMade: 0,
    ending: null,
  };
  return dealHand(base, content);
}

// ------------------------------------------------------------------ events

export function isEligible(ev: EventDef, state: GameState, turn = state.turn): boolean {
  if (turn < ev.from || turn > ev.to) return false;
  if (ev.requires && !ev.requires.every((f) => state.flags.includes(f))) return false;
  if (ev.excludes && ev.excludes.some((f) => state.flags.includes(f))) return false;
  const last = state.seen[ev.id];
  if (last !== undefined) {
    if (!ev.repeatable) return false;
    if (turn - last < ev.repeatable.cooldown) return false;
  }
  return true;
}

/** Deal 2–4 cards for the current turn. 'must' events in their window come first, most urgent first. */
export function dealHand(state: GameState, content: ContentPack = defaultContent): GameState {
  const s = clone(state);
  const rng = new Rng(s.rng);
  const pool = content.events.filter((e) => isEligible(e, s));
  const must = pool.filter((e) => e.priority === 'must').sort((a, b) => a.to - b.to);
  const optional = pool.filter((e) => e.priority !== 'must');

  let target = 2 + (rng.chance(0.55) ? 1 : 0) + (rng.chance(0.15) ? 1 : 0);
  // Must-fire events at the end of their window always fit.
  const urgent = must.filter((e) => e.to === s.turn).length;
  target = Math.min(4, Math.max(target, urgent));

  const hand: EventDef[] = must.slice(0, target);
  // Optional events: one-off events are preferred over recurring filler.
  const bag = [...optional];
  while (hand.length < target && bag.length > 0) {
    const pick = rng.weighted(bag, (e) => (e.weight ?? 1) * (e.repeatable ? 0.5 : 1));
    if (!pick) break;
    hand.push(pick);
    bag.splice(bag.indexOf(pick), 1);
  }

  s.rng = rng.state;
  s.hand = hand.map((e) => e.id);
  s.resolved = {};
  s.outcomes = {};
  s.pending = [];
  s.policyChanges = 0;
  for (const e of hand) s.seen[e.id] = s.turn;
  return s;
}

export function availableChoices(ev: EventDef, state: GameState): Choice[] {
  return ev.choices.filter((c) => !c.requires || c.requires.every((f) => state.flags.includes(f)));
}

export function findEvent(id: string, content: ContentPack = defaultContent): EventDef | undefined {
  return content.events.find((e) => e.id === id);
}

/** Resolve one card in the current hand. Applies effects immediately; a meter at 0 ends the game. */
export function chooseOption(state: GameState, eventId: string, choiceId: string, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'turn') throw new Error('Not in event phase');
  if (!state.hand.includes(eventId)) throw new Error(`Event ${eventId} not in hand`);
  if (state.resolved[eventId]) throw new Error(`Event ${eventId} already resolved`);
  const ev = findEvent(eventId, content);
  if (!ev) throw new Error(`Unknown event ${eventId}`);
  const choice = availableChoices(ev, state).find((c) => c.id === choiceId);
  if (!choice) throw new Error(`Unknown choice ${choiceId} for ${eventId}`);

  const s = clone(state);
  let effects = choice.effects;
  let flags = [...(choice.setFlags ?? [])];
  let outcome: 'success' | 'failure' | undefined;
  if (choice.gamble) {
    const rng = new Rng(s.rng);
    const win = rng.chance(choice.gamble.chance);
    s.rng = rng.state;
    outcome = win ? 'success' : 'failure';
    effects = addEffects(effects, win ? choice.gamble.success : choice.gamble.failure);
    flags = flags.concat((win ? choice.gamble.successFlags : choice.gamble.failureFlags) ?? []);
    s.outcomes[eventId] = outcome;
  }

  const before = s.meters;
  s.meters = applyEffects(s.meters, effects);
  s.flags = s.flags.filter((f) => !(choice.clearFlags ?? []).includes(f));
  for (const f of flags) if (!s.flags.includes(f)) s.flags.push(f);
  s.resolved[eventId] = choiceId;
  s.choicesMade += 1;
  s.pending.push({
    kind: 'event',
    key: eventId,
    turn: s.turn,
    deltas: diffMeters(before, s.meters),
    data: { choice: choiceId, ...(outcome ? { outcome } : {}) },
  });

  return checkLoss(s, content);
}

export function handComplete(state: GameState): boolean {
  return state.hand.every((id) => state.resolved[id]);
}

// ------------------------------------------------------------------ policies

export function canChangePolicy(state: GameState, content: ContentPack = defaultContent): boolean {
  if (state.phase === 'plan') return true;
  return state.phase === 'turn' && state.policyChanges < content.policyChangesPerTurn;
}

export function setPolicy(state: GameState, policyId: string, level: number, content: ContentPack = defaultContent): GameState {
  const def = content.policies.find((p) => p.id === policyId);
  if (!def) throw new Error(`Unknown policy ${policyId}`);
  if (level < 0 || level >= def.levels.length) throw new Error(`Bad level ${level}`);
  if (state.policies[policyId] === level) return state;
  if (!canChangePolicy(state, content)) return state;
  const s = clone(state);
  s.policies[policyId] = level;
  if (s.phase === 'turn') s.policyChanges += 1;
  return s;
}

/** The combined per-quarter push from all standing policies plus base drift. */
export function policyPush(state: GameState, content: ContentPack = defaultContent): Effects {
  let total: Effects = { ...content.baseDrift };
  for (const p of content.policies) total = addEffects(total, p.levels[state.policies[p.id] ?? p.defaultLevel]);
  return total;
}

/** Where each meter settles without policies: 50, shifted by the legacy of past decisions (flags). */
export function equilibrium(state: GameState, content: ContentPack = defaultContent): Meters {
  let shift: Effects = {};
  for (const f of state.flags) if (content.legacy[f]) shift = addEffects(shift, content.legacy[f]);
  const out = {} as Meters;
  for (const k of METERS) out[k] = Math.max(15, Math.min(85, EQUILIBRIUM + (shift[k] ?? 0)));
  return out;
}

/** Long-run forecast for a meter under current policies: equilibrium + push / reversion. */
export function forecast(state: GameState, content: ContentPack = defaultContent): Meters {
  const eq = equilibrium(state, content);
  const push = policyPush(state, content);
  const out = {} as Meters;
  for (const k of METERS) out[k] = Math.round(clamp(eq[k] + (push[k] ?? 0) / REVERSION));
  return out;
}

/** One quarter of background dynamics: policies, drift toward equilibrium, noise. */
function simulateQuarter(state: GameState, rng: Rng, content: ContentPack): Meters {
  const push = policyPush(state, content);
  const eq = equilibrium(state, content);
  const out = { ...state.meters };
  for (const k of METERS) {
    const noise = (rng.next() * 2 - 1) * NOISE;
    const v = out[k] + (push[k] ?? 0) + (eq[k] - out[k]) * REVERSION + noise;
    out[k] = round1(clamp(v));
  }
  return out;
}

// ------------------------------------------------------------------ turns

/** Close the quarter: apply policies, record history, produce a report, deal the next hand. */
export function endTurn(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'turn') throw new Error('Not in event phase');
  if (!handComplete(state)) throw new Error('Resolve all events first');
  const s = clone(state);
  const rng = new Rng(s.rng);
  const startOfTurn = s.history[s.history.length - 1].meters;
  const beforePolicy = s.meters;
  s.meters = simulateQuarter(s, rng, content);
  s.rng = rng.state;

  const news: NewsItem[] = [
    ...s.pending,
    { kind: 'policy', key: 'policy_summary', turn: s.turn, deltas: diffMeters(beforePolicy, s.meters) },
  ];
  const fromTurn = s.turn;
  s.turn += 1;
  s.history.push({ turn: s.turn, meters: { ...s.meters } });
  s.report = { fromTurn, toTurn: s.turn, before: startOfTurn, after: { ...s.meters }, news };
  s.pending = [];
  s.hand = [];

  const lost = checkLoss(s, content);
  if (lost.phase === 'ended') return lost;

  if (s.turn > CONTENT_END_TURN) {
    s.phase = 'plan';
    s.planIndex = content.plans.findIndex((p) => s.turn >= p.from && s.turn <= p.to);
    if (s.planIndex < 0) s.planIndex = 0;
    s.report.news.push({ kind: 'milestone', key: 'content_end', turn: s.turn });
    return s;
  }
  return dealHand(s, content);
}

/** Dismiss the report overlay. */
export function acknowledgeReport(state: GameState): GameState {
  if (!state.report) return state;
  return { ...state, report: null };
}

/** Run the current Five-Year Plan quarter by quarter, with random shocks. */
export function runPlan(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'plan') throw new Error('Not in plan phase');
  const plan = content.plans[state.planIndex];
  let s = clone(state);
  const rng = new Rng(s.rng);
  const before = { ...s.meters };
  const news: NewsItem[] = [];
  const fromTurn = s.turn;

  while (s.turn <= plan.to) {
    s.meters = simulateQuarter(s, rng, content);
    if (rng.chance(content.shockChance)) {
      const options = content.shocks.filter((sh) => (sh.from ?? 0) <= s.turn);
      const shock = rng.weighted(options, (sh) => sh.weight ?? 1);
      if (shock) {
        const pre = s.meters;
        s.meters = applyEffects(s.meters, shock.effects);
        news.push({ kind: 'shock', key: shock.id, turn: s.turn, deltas: diffMeters(pre, s.meters) });
      }
    }
    s.turn += 1;
    s.history.push({ turn: s.turn, meters: { ...s.meters } });
    if (lossMeter(s.meters)) break;
  }
  s.rng = rng.state;
  s.report = { fromTurn, toTurn: s.turn, before, after: { ...s.meters }, news };

  s = checkLoss(s, content);
  if (s.phase === 'ended') return s;

  if (s.turn > FINAL_TURN || s.planIndex >= content.plans.length - 1) {
    return finishGame(s, content);
  }
  s.planIndex += 1;
  return s;
}

function checkLoss(state: GameState, content: ContentPack): GameState {
  const meter = lossMeter(state.meters);
  if (!meter) return state;
  const ending = content.endings.find((e) => e.kind === 'loss' && e.meter === meter);
  const s = { ...state };
  s.phase = 'ended';
  s.hand = s.hand.filter((id) => s.resolved[id]);
  s.ending = { id: ending?.id ?? 'sidelined', score: chineseDreamScore(s, content), turn: s.turn };
  return s;
}

function finishGame(state: GameState, content: ContentPack): GameState {
  const s = { ...state, phase: 'ended' as const };
  const score = chineseDreamScore(s, content);
  s.ending = { id: pickWinEnding(score, s, content).id, score, turn: s.turn };
  return s;
}
