// Pure game-state transitions. Each function takes a state and returns a new one.
import { Rng, seedFrom } from './rng';
import { CONTENT_END_TURN, FINAL_TURN, finalTurn, turnToDate } from './calendar';
import type { EndYear } from './calendar';
import { AXES, BLOCS, METERS, ORGANS, REGIONS } from './types';
import type {
  Axes, BlocKey, Choice, Effects, EventDef, GameState, Meters, NewsItem, OrganKey, Outcome, PendingVote, PromiseKind,
} from './types';
import {
  applyHeir, dossierQuarter, newNotesNews, notesOpen, infoQuarter, statecraftDefaults, straitQuarter, strikeRisks, successionCoupTerm, successionQuarter,
} from './statecraft';
import { cushionShock, taiwanQuarter } from './taiwan';
import { cushionShock as economyCushion, economyDefaults, economyQuarter } from './economy';
import { newProvinces, postsByBloc, provincesCoupTerm, provincesQuarter } from './provinces';
import { applyIntrigue, inNormalPool, intrigueCoupTerm, intrigueDefaults, intrigueQuarter, pickIntrigue, resolveIntrigue, ripenChains, rollTruth } from './intrigue';
import { DOSSIER } from '../content/statecraft';
import { HEADWINDS } from '../content/policies';
import { contagion, equilibriumSag, harden, headwind, reversion, shockChance } from './headwinds';
import {
  askIntel, breakWord, canWiretap, spendPledges, intelBlock, intelTargets, isPledged, makeDeal, offerBlock, phoneDefaults, phoneQuarter, pickIncoming, resolvePlot, wiretap as tapLines,
} from './phone';
import type { IntelTarget } from './phone';
import { diplomacyDefaults, diplomacyQuarter, resetDiplomacyQuarter } from './diplomacy';
import type { ContentPack } from './content';
import { defaultContent } from './content';
import { chineseDreamScore, pickWinEnding } from './scoring';
import {
  APPOINTMENTS_PER_TURN, AXIS_PUSH, BEIDAIHE_QUARTER, BLOC_DEFS, CALLS_PER_TURN, CAPITAL, COUP, PURGES_PER_TURN,
  START_AXES, START_BLOCS, START_ORGANS, START_REGIONS,
} from '../content/politics';
import { LATE_HAND } from '../content/policies';

export const START_METERS: Meters = { mood: 55, economy: 65, military: 50, international: 55, power: 35 };

/** Meters drift back toward this value each quarter (shifted by legacies). */
export const EQUILIBRIUM = 50;
export const REVERSION = 0.05;
export const NOISE = 1;
export const PROLOGUE_TURN = -1;

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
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
  for (const k of METERS) if (b[k] !== undefined) out[k] = (out[k] ?? 0) + (b[k] as number);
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

// ------------------------------------------------------------------ elite politics helpers

export function organsControlled(state: GameState): number {
  return ORGANS.filter((o) => state.organs[o]).length;
}

/** Coup risk 0–100: hostile bloc strength plus purge backlash, minus control of the security organs and your own power. */
export function coupRisk(state: GameState): number {
  const hostile = BLOCS.reduce((s, b) => (b === 'xi' ? s : s + (state.blocs[b].strength * Math.max(0, -state.blocs[b].attitude)) / 100), 0);
  const risk =
    10 +
    hostile * COUP.hostile +
    state.backlash * COUP.backlash -
    organsControlled(state) * COUP.perOrgan -
    (state.meters.power - 50) * COUP.power +
    successionCoupTerm(state) +
    provincesCoupTerm(state) +
    intrigueCoupTerm(state);
  return Math.round(clamp(risk));
}

/** What the bloc's attitude looks like to you. The more power you hold, the more flattering and vague your reports. */
export function perceivedAttitude(state: GameState, bloc: BlocKey): { low: number; high: number } {
  const real = state.blocs[bloc].attitude;
  const fog = Math.max(0, state.meters.power - 60);
  const bias = fog * 0.4;
  const spread = fog * 0.5;
  return { low: Math.round(clamp(real + bias - spread, -100, 100)), high: Math.round(clamp(real + bias + spread, -100, 100)) };
}

function axisDistance(a: Axes, b: Axes): number {
  return Math.sqrt(AXES.reduce((s, k) => s + (a[k] - b[k]) ** 2, 0));
}

function shiftAxes(axes: Axes, d: Partial<Axes> = {}): Axes {
  const out = { ...axes };
  for (const k of AXES) if (d[k] !== undefined) out[k] = Math.round(clamp(out[k] + (d[k] as number), -100, 100));
  return out;
}

function blocDelta(o: Outcome, b: BlocKey): number {
  const e = o.blocs ?? {};
  return (e[b] ?? 0) + (b !== 'xi' ? e.others ?? 0 : 0) + (e.all ?? 0);
}

/** How a bloc feels about an outcome: its explicit reaction plus whether the ideology shift moves toward what it wants. */
export function blocStance(state: GameState, o: Outcome, b: BlocKey): number {
  const pref = BLOC_DEFS[b].prefers;
  const axisGain = (axisDistance(state.axes, pref) - axisDistance(shiftAxes(state.axes, o.axes), pref)) * 0.3;
  return blocDelta(o, b) + axisGain;
}

/** Blocs that would object to this choice but hold their tongue because of a red-phone deal. */
export function quietedBy(state: GameState, choice: Choice): BlocKey[] {
  return BLOCS.filter((b) => b !== 'elders' && isPledged(state, b) && blocStance(state, choice, b) <= -3);
}

export function analyzeChoice(state: GameState, eventId: string, choice: Choice): PendingVote {
  const supporters: BlocKey[] = [];
  const opponents: BlocKey[] = [];
  for (const b of BLOCS) {
    if (b === 'elders') continue; // elders are not in the room; they judge at Beidaihe
    const s = blocStance(state, choice, b);
    if (s >= 3) supporters.push(b);
    // A bloc that took a deal on the red phone keeps quiet this quarter.
    else if (s <= -3 && !isPledged(state, b)) opponents.push(b);
  }
  const opposing = opponents.reduce((s, b) => s + state.blocs[b].strength, 0);
  return { eventId, choiceId: choice.id, supporters, opponents, consensusCost: Math.ceil(opposing * CAPITAL.consensusPerStrength) };
}

function normalizeStrength(state: GameState) {
  const total = BLOCS.reduce((s, b) => s + Math.max(1, state.blocs[b].strength), 0);
  for (const b of BLOCS) state.blocs[b].strength = round1((Math.max(1, state.blocs[b].strength) / total) * 100);
}

/** Apply an outcome in place on a cloned state. */
export function applyOutcome(s: GameState, o: Outcome) {
  if (o.effects) s.meters = applyEffects(s.meters, o.effects);
  if (o.axes) s.axes = shiftAxes(s.axes, o.axes);
  for (const b of BLOCS) {
    const d = blocDelta(o, b);
    if (d) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + d, -100, 100));
    const ds = o.strength?.[b];
    if (ds) s.blocs[b].strength = Math.max(1, s.blocs[b].strength + ds);
    const dd = o.dirt?.[b];
    if (dd) s.blocs[b].dirt = Math.round(clamp(s.blocs[b].dirt + dd));
  }
  if (o.strength) normalizeStrength(s);
  if (o.regions) {
    for (const r of REGIONS) {
      const d = (o.regions[r] ?? 0) + (o.regions.all ?? 0);
      if (d) s.regions[r] = Math.round(clamp(s.regions[r] + d));
    }
  }
  if (o.capital) s.capital = Math.round(clamp(s.capital + o.capital, 0, CAPITAL.max));
  if (o.backlash) s.backlash = Math.max(0, s.backlash + o.backlash);
  if (o.organs) for (const k of ORGANS) if (o.organs[k] !== undefined) s.organs[k] = o.organs[k] as boolean;
  if (o.strait) {
    if (o.strait.tension) s.strait.tension = round1(clamp(s.strait.tension + o.strait.tension));
    if (o.strait.deterrence) s.strait.deterrence = round1(clamp(s.strait.deterrence + o.strait.deterrence));
  }
  if (o.posture) s.strait.posture = o.posture;
  if (o.heir) applyHeir(s, o.heir);
  if (o.censorship) s.censorship = Math.round(clamp(s.censorship + o.censorship));
  if (o.hidden) s.hidden = round1(clamp(s.hidden + o.hidden));
  applyIntrigue(s, o);
  s.flags = s.flags.filter((f) => !(o.clearFlags ?? []).includes(f));
  for (const f of o.setFlags ?? []) if (!s.flags.includes(f)) s.flags.push(f);
}

// ------------------------------------------------------------------ creation

export function newGame(seedInput: string | number = Date.now(), content: ContentPack = defaultContent, endYear: EndYear = 2035): GameState {
  const seed = typeof seedInput === 'number' ? seedInput >>> 0 : seedFrom(seedInput);
  const base: GameState = {
    version: 2,
    seed,
    endYear,
    rng: seed,
    turn: PROLOGUE_TURN,
    phase: 'prologue',
    meters: { ...START_METERS },
    axes: { ...START_AXES },
    blocs: structuredClone(START_BLOCS),
    organs: { ...START_ORGANS },
    regions: { ...START_REGIONS },
    capital: CAPITAL.start,
    backlash: 0,
    flags: [],
    hand: [],
    resolved: {},
    outcomes: {},
    passage: {},
    vote: null,
    seen: {},
    pending: [],
    report: null,
    history: [],
    choicesMade: 0,
    calls: CALLS_PER_TURN,
    appointments: APPOINTMENTS_PER_TURN,
    purges: PURGES_PER_TURN,
    purgeCount: 0,
    ending: null,
    ...statecraftDefaults(),
    diplomacy: diplomacyDefaults(),
    economy: economyDefaults(),
    provinces: newProvinces(),
    intrigue: intrigueDefaults(seed),
    phone: phoneDefaults(),
  };
  return dealHand(base, content);
}

/** Close the 2012 prologue and start the first quarter (Q4 2012). */
export function finishPrologue(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'prologue') throw new Error('Not in prologue');
  if (!handComplete(state)) throw new Error('Resolve all prologue cards first');
  const s = clone(state);
  s.phase = 'turn';
  s.turn = 0;
  s.history = [{ turn: 0, meters: { ...s.meters }, coup: coupRisk(s) }];
  return dealHand(s, content);
}

/**
 * What happened in 2012, used when the player skips the prologue: Bo Xilai expelled in public,
 * the family's holdings sold off, the Ling Jihua affair left to Hu, and thanks for Hu's full handover.
 */
export const PROLOGUE_DEFAULTS: Record<string, string> = {
  pro_bo: 'public',
  pro_family: 'divest',
  pro_ling: 'leave_to_hu',
  pro_handover: 'thank',
};

/** Skip the 2012 cards: answer any still open with the historical choice, then take office. */
export function skipPrologue(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'prologue') throw new Error('Not in prologue');
  let s = state;
  for (const id of s.hand) {
    if (s.resolved[id]) continue;
    const ev = findEvent(id, content);
    if (!ev) continue;
    const options = availableChoices(ev, s);
    const pick = options.find((c) => c.id === PROLOGUE_DEFAULTS[id]) ?? options[0];
    s = chooseOption(s, id, pick.id, content);
  }
  return finishPrologue(s, content);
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

/** Deal 2–4 cards for the current turn (1–2 from 2023, see LATE_HAND). 'must' events in their window come first, most urgent first. */
export function dealHand(state: GameState, content: ContentPack = defaultContent): GameState {
  const s = clone(state);
  const rng = new Rng(s.rng);
  ripenChains(s);
  const eligible = content.events.filter((e) => isEligible(e, s));
  const pool = eligible.filter((e) => inNormalPool(e) && !e.phone);
  // Intrigue follow-ups (comebacks, ultimatums, the rival's next move) have open-ended windows, but they are overdue
  // the moment they ripen: rank them just behind items that must be settled this quarter.
  const due = (e: EventDef) => (e.intrigue && e.to > s.turn ? s.turn + 0.5 : e.to);
  const must = pool.filter((e) => e.priority === 'must').sort((a, b) => due(a) - due(b));
  const optional = pool.filter((e) => e.priority !== 'must');

  const late = s.turn >= LATE_HAND.from;
  let target = late
    ? LATE_HAND.base + (rng.chance(LATE_HAND.second) ? 1 : 0) + (rng.chance(LATE_HAND.third) ? 1 : 0)
    : 2 + (rng.chance(0.55) ? 1 : 0) + (rng.chance(0.15) ? 1 : 0);
  const urgent = must.filter((e) => e.to === s.turn).length;
  target = Math.min(4, Math.max(target, urgent));

  const hand: EventDef[] = must.slice(0, target);
  const bag = [...optional];
  while (hand.length < target && bag.length > 0) {
    const pick = rng.weighted(bag, (e) => (e.weight ?? 1) * (e.repeatable ? 0.5 : 1));
    if (!pick) break;
    hand.push(pick);
    bag.splice(bag.indexOf(pick), 1);
  }
  // The rumor mill: sometimes one item of intrigue joins the agenda, taking an optional card's place in a full hand.
  const whisper = pickIntrigue(s, rng, eligible);
  if (whisper) {
    if (hand.length < 4) hand.push(whisper);
    else {
      const i = hand.map((e) => e.priority !== 'must').lastIndexOf(true);
      if (i >= 0) hand[i] = whisper;
    }
  }
  // An incoming call on the red phone takes an optional card's place, so it never lengthens the quarter.
  const incoming = pickIncoming(s, rng, eligible);
  if (incoming) {
    const i = hand.map((e) => e.priority !== 'must' && !e.intrigue).lastIndexOf(true);
    if (i >= 0) hand[i] = incoming;
  }
  // The Beidaihe retreat sits on top of the quarter's agenda every summer.
  hand.push(...eligible.filter((e) => e.intrigue?.kind === 'beidaihe'));
  for (const e of hand) rollTruth(s, e, rng);
  // Red-phone calls interrupt: they go first.
  hand.sort((a, b) => Number(b.meeting === 'red_phone') - Number(a.meeting === 'red_phone'));

  s.rng = rng.state;
  s.hand = hand.map((e) => e.id);
  s.resolved = {};
  s.outcomes = {};
  s.passage = {};
  s.vote = null;
  s.pending = [];
  s.calls = CALLS_PER_TURN;
  s.appointments = APPOINTMENTS_PER_TURN;
  s.purges = PURGES_PER_TURN;
  s.censorshipSet = false;
  resetDiplomacyQuarter(s);
  for (const e of hand) s.seen[e.id] = s.turn;
  return s;
}

export function availableChoices(ev: EventDef, state: GameState): Choice[] {
  return ev.choices.filter((c) => !c.requires || c.requires.every((f) => state.flags.includes(f)));
}

export function findEvent(id: string, content: ContentPack = defaultContent): EventDef | undefined {
  return content.events.find((e) => e.id === id);
}

function getChoice(state: GameState, eventId: string, choiceId: string, content: ContentPack): { ev: EventDef; choice: Choice } {
  if (state.phase !== 'turn' && state.phase !== 'prologue') throw new Error('Not in event phase');
  if (!state.hand.includes(eventId)) throw new Error(`Event ${eventId} not in hand`);
  if (state.resolved[eventId]) throw new Error(`Event ${eventId} already resolved`);
  const ev = findEvent(eventId, content);
  if (!ev) throw new Error(`Unknown event ${eventId}`);
  const choice = availableChoices(ev, state).find((c) => c.id === choiceId);
  if (!choice) throw new Error(`Unknown choice ${choiceId} for ${eventId}`);
  return { ev, choice };
}

/**
 * Pick an option on a card. Unopposed options pass at once. If blocs in the room oppose it,
 * the state gets a pending `vote` and the player must call `resolveVote` with consensus or force.
 */
export function chooseOption(state: GameState, eventId: string, choiceId: string, content: ContentPack = defaultContent): GameState {
  const { choice } = getChoice(state, eventId, choiceId, content);
  if (state.phase === 'prologue') return enact(state, eventId, choice, 'unopposed', content);
  const vote = analyzeChoice(state, eventId, choice);
  if (vote.opponents.length === 0) return enact(state, eventId, choice, 'unopposed', content);
  return { ...state, vote };
}

/** Settle a contested item: buy consensus with political capital, or force it through and anger the opponents. */
export function resolveVote(state: GameState, mode: 'consensus' | 'force', content: ContentPack = defaultContent): GameState {
  const vote = state.vote;
  if (!vote) throw new Error('No vote pending');
  const { choice } = getChoice(state, vote.eventId, vote.choiceId, content);
  if (mode === 'consensus') {
    if (state.capital < vote.consensusCost) throw new Error('Not enough political capital');
    const s = { ...state, capital: state.capital - vote.consensusCost };
    return enact(s, vote.eventId, choice, 'consensus', content);
  }
  const s = clone(state);
  for (const b of vote.opponents) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude - 8, -100, 100));
  s.meters = applyEffects(s.meters, { power: 2 });
  return enact(s, vote.eventId, choice, 'forced', content);
}

export function cancelVote(state: GameState): GameState {
  return { ...state, vote: null };
}

function enact(state: GameState, eventId: string, choice: Choice, passage: 'consensus' | 'forced' | 'unopposed', content: ContentPack): GameState {
  const s = clone(state);
  s.vote = null;
  // A bloc that promised on the red phone to stay quiet does so once; then the deal is spent.
  if (s.phase === 'turn') spendPledges(s, quietedBy(state, choice));
  const before = s.meters;
  applyOutcome(s, { ...choice, effects: harden(choice.effects, s.turn) });
  if (choice.gamble) {
    const rng = new Rng(s.rng);
    const win = rng.chance(choice.gamble.chance);
    s.rng = rng.state;
    s.outcomes[eventId] = win ? 'success' : 'failure';
    const branch = win ? choice.gamble.success : choice.gamble.failure;
    applyOutcome(s, { ...branch, effects: harden(branch.effects, s.turn) });
  }
  const ev = findEvent(eventId, content);
  if (ev?.intrigue || choice.chain) {
    const rng = new Rng(s.rng);
    resolveIntrigue(s, ev!, choice, rng, applyOutcome);
    s.rng = rng.state;
    // Striking at a bloc you promised to go easy on breaks your word.
    if (choice.play === 'strike' && ev?.intrigue?.subject) breakWord(s, 'leniency', ev.intrigue.subject);
  }
  const plot = ev?.phone?.kind === 'plot' ? s.phone.plot : null;
  if (plot && choice.plot) {
    const rng = new Rng(s.rng);
    resolvePlot(s, ev!, choice, rng, applyOutcome);
    s.rng = rng.state;
    if (choice.plot !== 'report') breakWord(s, 'leniency', choice.plot === 'join' ? plot.against : plot.by);
  }
  s.resolved[eventId] = choice.id;
  if (eventId.startsWith('speech_')) s.speeches[eventId] = choice.id;
  s.passage[eventId] = passage;
  s.choicesMade += 1;
  s.pending.push({
    kind: 'event',
    key: eventId,
    turn: s.turn,
    deltas: diffMeters(before, s.meters),
    data: {
      choice: choice.id,
      passage,
      ...(s.outcomes[eventId] ? { outcome: s.outcomes[eventId] } : {}),
      ...(plot ? { plotter: plot.by, target: plot.against } : {}),
    },
  });
  return checkLoss(s, content);
}

export function handComplete(state: GameState): boolean {
  return state.hand.every((id) => state.resolved[id]);
}

// ------------------------------------------------------------------ actions: red phone, appointments, purges

export type CallKind = 'deal' | 'warn' | 'intel';

export function canCall(state: GameState, kind: CallKind, bloc?: BlocKey, offer: PromiseKind = 'ministry'): boolean {
  if (state.phase !== 'turn' || state.calls <= 0) return false;
  if (!bloc) return kind !== 'deal' || state.capital >= CAPITAL.callCost;
  if (bloc === 'xi') return false;
  if (kind === 'deal') return offerBlock(state, bloc, offer, postsByBloc(state)[bloc] ?? 0) === null;
  if (kind === 'intel') return intelBlock(state, bloc) === null && intelTargets(state, bloc).length > 0;
  return answersBloc(state, bloc);
}

const answersBloc = (state: GameState, bloc: BlocKey) => offerBlock(state, bloc, 'leniency') !== 'silent';

/**
 * A call on the red phone. A deal: offer a bloc a provincial post kept, a ministry, or leniency, and it stays quiet on
 * this quarter's votes (keep your word, or it remembers). Intel: ask a friendly chief about a whisper or another bloc's
 * aim (they may lie). A warning works only if you hold something on them. A bloc that has stopped trusting you lets it ring.
 */
export function phoneCall(
  state: GameState,
  bloc: BlocKey,
  kind: CallKind,
  arg?: PromiseKind | IntelTarget,
  content: ContentPack = defaultContent,
): GameState {
  const offer = kind === 'deal' ? ((arg as PromiseKind | undefined) ?? 'ministry') : undefined;
  if (!canCall(state, kind, bloc, offer)) return state;
  const s = clone(state);
  s.phone ??= phoneDefaults();
  s.calls -= 1;
  if (kind === 'deal') {
    makeDeal(s, bloc, offer!);
    return s;
  }
  if (kind === 'intel') {
    const targets = intelTargets(s, bloc);
    const want = arg as IntelTarget | undefined;
    const target = targets.find((t) => JSON.stringify(t) === JSON.stringify(want)) ?? targets[0];
    const rng = new Rng(s.rng);
    askIntel(s, bloc, target, rng, (id) => findEvent(id, content)?.intrigue?.subject);
    s.rng = rng.state;
    return s;
  }
  const b = s.blocs[bloc];
  let result: string;
  if (b.dirt >= 50) {
    b.attitude = Math.round(clamp(b.attitude + 10, -100, 100));
    s.backlash += 2;
    result = 'warn_folds';
  } else {
    b.attitude = Math.round(clamp(b.attitude - 12, -100, 100));
    s.backlash += 4;
    result = 'warn_backfires';
  }
  s.pending.push({ kind: 'action', key: `call_${result}`, turn: s.turn, data: { bloc } });
  return s;
}

/** Tap the lines between the two least friendly blocs. Uses one of the quarter's calls. */
export function wiretap(state: GameState): GameState {
  if (!canWiretap(state)) return state;
  const s = clone(state);
  s.phone ??= phoneDefaults();
  s.calls -= 1;
  const rng = new Rng(s.rng);
  tapLines(s, rng);
  s.rng = rng.state;
  return s;
}

/** Which bloc loses out when you install a loyalist in each organ. */
export const ORGAN_OWNER: Record<OrganKey, BlocKey> = {
  cmc: 'pla',
  pap: 'security',
  polileg: 'security',
  mss: 'security',
  guard: 'elders',
  garrison: 'pla',
  ccdi: 'princelings',
  propaganda: 'jiang',
};

export function canAppoint(state: GameState, organ: OrganKey): boolean {
  return state.phase === 'turn' && state.appointments > 0 && !state.organs[organ] && state.capital >= CAPITAL.appointCost && state.meters.power >= 40;
}

export function appoint(state: GameState, organ: OrganKey): GameState {
  if (!canAppoint(state, organ)) return state;
  const s = clone(state);
  s.appointments -= 1;
  s.capital -= CAPITAL.appointCost;
  s.organs[organ] = true;
  s.backlash += 4;
  breakWord(s, 'ministry', ORGAN_OWNER[organ]);
  const owner = s.blocs[ORGAN_OWNER[organ]];
  owner.attitude = Math.round(clamp(owner.attitude - 8, -100, 100));
  s.pending.push({ kind: 'action', key: 'appoint', turn: s.turn, data: { organ } });
  return s;
}

export function purgeChance(state: GameState, bloc: BlocKey): number {
  return Math.min(0.9, 0.25 + (state.blocs[bloc].dirt / 100) * 0.6);
}

export function canPurge(state: GameState, bloc: BlocKey): boolean {
  return (state.phase === 'turn' || state.phase === 'plan') && bloc !== 'xi' && state.purges > 0 && state.organs.ccdi && state.capital >= CAPITAL.purgeCost;
}

/** Open a discipline investigation into a senior figure in a bloc. Success depends on the dirt you hold. */
export function purge(state: GameState, bloc: BlocKey, content: ContentPack = defaultContent): GameState {
  if (!canPurge(state, bloc)) return state;
  const s = clone(state);
  const risks = strikeRisks(state, bloc);
  s.purges -= 1;
  s.capital -= CAPITAL.purgeCost;
  s.strikeTurns = [...s.strikeTurns.filter((t) => s.turn - t < DOSSIER.window), s.turn];
  const notesBefore = notesOpen(s, bloc);
  s.investigations = { ...s.investigations, [bloc]: (s.investigations[bloc] ?? 0) + 1 };
  breakWord(s, 'leniency', bloc);
  // A strike on thin evidence looks like a vendetta; strikes in quick succession make everyone feel next.
  if (risks.premature || risks.tooSoon) {
    const loss = DOSSIER.closeRanks * (Number(risks.premature) + Number(risks.tooSoon));
    for (const other of BLOCS) if (other !== 'xi' && other !== bloc) s.blocs[other].attitude = Math.round(clamp(s.blocs[other].attitude - loss, -100, 100));
    s.backlash += 3 * (Number(risks.premature) + Number(risks.tooSoon));
    if (risks.premature) s.chronicle.prematureStrikes += 1;
    s.pending.push({ kind: 'action', key: risks.premature ? 'strike_premature' : 'strike_too_soon', turn: s.turn, data: { bloc } });
  }
  const rng = new Rng(s.rng);
  const success = rng.chance(purgeChance(s, bloc));
  s.rng = rng.state;
  const b = s.blocs[bloc];
  const before = s.meters;
  if (success) {
    b.strength = Math.max(1, b.strength - 6);
    s.blocs.xi.strength += 3;
    normalizeStrength(s);
    b.attitude = Math.round(clamp(b.attitude - 25, -100, 100));
    b.dirt = Math.round(clamp(b.dirt - 20));
    for (const other of BLOCS) if (other !== 'xi' && other !== bloc) s.blocs[other].attitude = Math.round(clamp(s.blocs[other].attitude - 3, -100, 100));
    s.backlash += 12;
    s.meters = applyEffects(s.meters, { power: 5, mood: 3 });
    s.purgeCount += 1;
  } else {
    b.attitude = Math.round(clamp(b.attitude - 15, -100, 100));
    s.backlash += 6;
    s.meters = applyEffects(s.meters, { power: -4 });
  }
  s.pending.push({ kind: 'action', key: success ? 'purge_success' : 'purge_failure', turn: s.turn, deltas: diffMeters(before, s.meters), data: { bloc } });
  const notes = newNotesNews(s, bloc, notesBefore);
  if (notes) s.pending.push(notes);
  return checkLoss(s, content);
}

// ------------------------------------------------------------------ dynamics

/** Where each meter settles: 50, shifted by the legacy of past decisions (flags). */
export function equilibrium(state: GameState, content: ContentPack = defaultContent): Meters {
  let shift: Effects = {};
  for (const f of state.flags) if (content.legacy[f]) shift = addEffects(shift, content.legacy[f]);
  shift = addEffects(shift, equilibriumSag(state.turn));
  const out = {} as Meters;
  for (const k of METERS) out[k] = Math.max(15, Math.min(85, EQUILIBRIUM + (shift[k] ?? 0)));
  return out;
}

/** Per-quarter push from the ideology axes, base drift and world alignment. */
export function axisPush(state: GameState, content: ContentPack = defaultContent): Effects {
  let total: Effects = state.turn > CONTENT_END_TURN ? addEffects(content.baseDrift, content.lateDrift) : { ...content.baseDrift };
  for (const a of AXES) {
    const scaled: Effects = {};
    for (const k of METERS) {
      const v = AXIS_PUSH[a][k];
      if (v) scaled[k] = (v * state.axes[a]) / 100;
    }
    total = addEffects(total, scaled);
  }
  const avgRegion = REGIONS.reduce((s, r) => s + state.regions[r], 0) / REGIONS.length;
  total = addEffects(total, { international: (avgRegion - 50) * 0.03 });
  return total;
}

/** Long-run forecast for each meter at the current axes. */
export function forecast(state: GameState, content: ContentPack = defaultContent): Meters {
  const eq = equilibrium(state, content);
  const push = axisPush(state, content);
  const out = {} as Meters;
  for (const k of METERS) out[k] = Math.round(clamp(eq[k] + (push[k] ?? 0) / reversion(state.turn)));
  return out;
}

function simulateQuarter(s: GameState, rng: Rng, content: ContentPack): NewsItem[] {
  const moodBefore = s.meters.mood;
  const push = axisPush(s, content);
  const eq = equilibrium(s, content);
  const pull = reversion(s.turn);
  for (const k of METERS) {
    const noise = (rng.next() * 2 - 1) * NOISE;
    s.meters[k] = round1(clamp(s.meters[k] + (push[k] ?? 0) + (eq[k] - s.meters[k]) * pull + noise));
  }
  // From 2018 a meter in the red drags the others down (engine/headwinds.ts).
  s.meters = applyEffects(s.meters, contagion(s.meters, s.turn));
  // Blocs drift toward approval when your line matches what they want; grudges slowly fade.
  // Rival networks also fear your rise: the more power you hold, the more they resent you.
  for (const b of BLOCS) {
    const bloc = s.blocs[b];
    const closeness = 1 - axisDistance(s.axes, BLOC_DEFS[b].prefers) / 346;
    const target = b === 'xi' ? 60 : 0;
    const rivalry = BLOC_DEFS[b].rivalry * Math.max(0, s.meters.power - BLOC_DEFS[b].tolerance);
    bloc.attitude = Math.round(clamp(bloc.attitude + (closeness - 0.65) * 10 - rivalry + (target - bloc.attitude) * 0.04, -100, 100));
  }
  const income = CAPITAL.base + BLOCS.reduce((sum, b) => sum + (s.blocs[b].strength * Math.max(0, s.blocs[b].attitude)) / 100, 0) * CAPITAL.perLoyalStrength;
  s.capital = Math.round(clamp(s.capital + income, 0, CAPITAL.max));
  s.backlash = round1(s.backlash * (1 - COUP.backlashDecay));

  const news: NewsItem[] = dossierQuarter(s);
  const heir = successionQuarter(s);
  if (heir) news.push(heir);
  news.push(...taiwanQuarter(s));
  news.push(...straitQuarter(s, rng));
  news.push(...diplomacyQuarter(s, rng));
  news.push(...economyQuarter(s, rng));
  news.push(...provincesQuarter(s, rng));
  news.push(...intrigueQuarter(s));
  news.push(...phoneQuarter(s));
  const burst = infoQuarter(s, moodBefore, rng);
  if (burst) news.push(burst);
  return news;
}

function beidaihe(s: GameState): NewsItem {
  const att = s.blocs.elders.attitude;
  const capital = Math.round(att / 8);
  s.capital = Math.round(clamp(s.capital + capital, 0, CAPITAL.max));
  s.meters = applyEffects(s.meters, { power: Math.round(att / 20) });
  return { kind: 'beidaihe', key: att >= 20 ? 'beidaihe_good' : att <= -20 ? 'beidaihe_bad' : 'beidaihe_mixed', turn: s.turn, data: { capital } };
}

/** Close the quarter: axes and drift, blocs, capital, Beidaihe; report; next hand. */
export function endTurn(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'turn') throw new Error('Not in event phase');
  if (!handComplete(state)) throw new Error('Resolve all events first');
  const s = clone(state);
  const rng = new Rng(s.rng);
  const startOfTurn = s.history[s.history.length - 1].meters;
  const beforeDrift = s.meters;
  const quarterNews = simulateQuarter(s, rng, content);
  // Unscheduled shocks start with the headwinds, in 2016 (engine/headwinds.ts).
  if (headwind(s.turn) > 0) {
    const shock = lateShock(s, rng, content);
    if (shock) quarterNews.push(shock);
  }
  if (content.congressTurns.includes(s.turn)) quarterNews.push(congressReshuffle(s));
  s.rng = rng.state;

  const news: NewsItem[] = [...s.pending, { kind: 'axes', key: 'axes_summary', turn: s.turn, deltas: diffMeters(beforeDrift, s.meters) }, ...quarterNews];
  if (turnToDate(s.turn).quarter === BEIDAIHE_QUARTER) news.push(beidaihe(s));
  const fromTurn = s.turn;
  s.turn += 1;
  s.history.push({ turn: s.turn, meters: { ...s.meters }, coup: coupRisk(s) });
  s.report = { fromTurn, toTurn: s.turn, before: startOfTurn, after: { ...s.meters }, news };
  s.pending = [];
  s.hand = [];

  const lost = checkLoss(s, content);
  if (lost.phase === 'ended') return lost;

  if (s.turn > finalTurn(s)) return finishGame(s, content);
  return dealHand(s, content);
}

export function acknowledgeReport(state: GameState): GameState {
  if (!state.report) return state;
  return { ...state, report: null };
}

/** A random shock from 2016 on, between the scheduled events: harvests, floods, sanctions and the like. */
function lateShock(s: GameState, rng: Rng, content: ContentPack): NewsItem | null {
  if (!rng.chance(shockChance(content.shockChance, s.turn))) return null;
  const options = content.shocks.filter((sh) => (sh.from ?? 0) <= s.turn && (sh.to ?? FINAL_TURN) >= s.turn);
  const shock = rng.weighted(options, (sh) => sh.weight ?? 1);
  if (!shock) return null;
  const pre = s.meters;
  const effects = cushionShock(s, shock.id, harden(shock.effects, s.turn, HEADWINDS.shockCosts)!);
  applyOutcome(s, { effects, blocs: shock.blocs });
  economyCushion(s, shock.id, effects);
  return { kind: 'shock', key: shock.id, turn: s.turn, deltas: diffMeters(pre, s.meters) };
}

/** Party Congress reshuffle: your network gains seats in proportion to your power. */
function congressReshuffle(s: GameState): NewsItem {
  const gain = Math.max(-4, Math.round((s.meters.power - 50) / 8));
  s.blocs.xi.strength = Math.max(1, s.blocs.xi.strength + gain);
  normalizeStrength(s);
  return { kind: 'milestone', key: 'congress', turn: s.turn, data: { gain } };
}

// ------------------------------------------------------------------ endings

export function lossCause(state: GameState): string | undefined {
  if (coupRisk(state) >= 100) return 'coup';
  return METERS.find((k) => state.meters[k] <= 0);
}

export function checkLoss(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase === 'prologue') return state;
  const cause = lossCause(state);
  if (!cause) return state;
  const ending = content.endings.find((e) => e.kind === 'loss' && e.cause === cause);
  const s = { ...state };
  s.phase = 'ended';
  s.vote = null;
  s.hand = s.hand.filter((id) => s.resolved[id]);
  s.ending = { id: ending?.id ?? 'sidelined', score: chineseDreamScore(s, content), turn: s.turn };
  return s;
}

/**
 * After winning the short game at the 20th Party Congress, play on to 2035 with the same state.
 * The win already counted; the game simply continues from Q1 2023.
 */
export function continueTo2035(state: GameState, content: ContentPack = defaultContent): GameState {
  if (state.phase !== 'ended' || state.endYear !== 2022 || state.turn <= finalTurn(state)) return state;
  return dealHand({ ...state, endYear: 2035, phase: 'turn', ending: null, report: null }, content);
}

function finishGame(state: GameState, content: ContentPack): GameState {
  const s = { ...state, phase: 'ended' as const };
  const score = chineseDreamScore(s, content);
  s.ending = { id: pickWinEnding(score, s, content).id, score, turn: s.turn };
  return s;
}
