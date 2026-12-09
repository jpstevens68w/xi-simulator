// The red phone (红机) as a tool. Outgoing calls: a deal before a vote (a promise you must keep), fishing for
// intel (your source may lie), a quiet warning, and, with the security organs, a wiretap. Incoming calls: a bloc
// proposing a plot, a general after midnight. And a bloc that stops trusting you lets the phone ring.
// Pure functions that act on a cloned state.
import type { Rng } from './rng';
import { BLOCS } from './types';
import type { BlocKey, Choice, EventDef, GameState, NewsItem, Outcome, PhoneState, PromiseKind } from './types';
import { PHONE } from '../content/phone';
import { AGENDAS, AGENDA_BLOCS } from '../content/intrigue';
import { agendaId, grudgeTarget } from './intrigue';

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round2 = (v: number) => Math.round(v * 100) / 100;

export function phoneDefaults(): PhoneState {
  return { pledged: [], promises: [], grudges: {}, broken: 0, silent: [], tips: {}, agendaTips: {}, taps: [], heard: null, plot: null };
}

/** Older saves have no phone state. */
export function ph(state: GameState): PhoneState {
  return state.phone ?? phoneDefaults();
}

function nudge(s: GameState, b: BlocKey, d: number) {
  s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + d, -100, 100));
}

export const grudgeOf = (state: GameState, b: BlocKey) => ph(state).grudges[b] ?? 0;

/** Whether the bloc picks up. A bloc that no longer trusts you lets it ring: an early warning, whatever your flattering reports say. */
export function answersPhone(state: GameState, b: BlocKey): boolean {
  if (b === 'xi') return true;
  return state.blocs[b].attitude > PHONE.ringOut && grudgeOf(state, b) < PHONE.grudgeRingOut;
}

// ------------------------------------------------------------------ deals before a vote

/** Why an offer is not on the table, or null if it is. `posts`: the provincial secretaries the bloc holds. */
export function offerBlock(state: GameState, b: BlocKey, kind: PromiseKind, posts = 1): 'silent' | 'grudge' | 'pledged' | 'capital' | 'no_posts' | null {
  if (!answersPhone(state, b)) return 'silent';
  if (grudgeOf(state, b) >= PHONE.grudgeRefuse) return 'grudge';
  if (ph(state).pledged.includes(b)) return 'pledged';
  if (kind === 'ministry' && state.capital < PHONE.ministryCost) return 'capital';
  if (kind === 'province' && posts === 0) return 'no_posts';
  return null;
}

/**
 * Phone a bloc before the votes and offer something. They stay quiet on this quarter's items, and you owe them:
 * province = none of their provincial secretaries is moved; ministry = no loyalist of yours goes into an organ they hold;
 * leniency = no investigation or strike against them. Each binds for a few quarters. Assumes a call is left.
 */
export function makeDeal(s: GameState, b: BlocKey, kind: PromiseKind) {
  const p = s.phone;
  p.pledged.push(b);
  p.promises.push({ bloc: b, kind, made: s.turn, until: s.turn + PHONE.promiseLength[kind] });
  nudge(s, b, grudgeOf(s, b) > 0 ? Math.round(PHONE.dealAttitude / 2) : PHONE.dealAttitude);
  if (kind === 'leniency') s.blocs[b].dirt = Math.round(clamp(s.blocs[b].dirt + PHONE.leniencyDirt));
  if (kind === 'ministry') {
    s.capital = Math.max(0, s.capital - PHONE.ministryCost);
    s.blocs[b].strength += PHONE.ministryStrength;
    const total = BLOCS.reduce((sum, x) => sum + Math.max(1, s.blocs[x].strength), 0);
    for (const x of BLOCS) s.blocs[x].strength = Math.round((Math.max(1, s.blocs[x].strength) / total) * 1000) / 10;
  }
  s.pending.push({ kind: 'action', key: 'phone_deal', turn: s.turn, data: { bloc: b, offer: kind } });
}

/** A pledged bloc holds its objection to the next item it would have opposed this quarter. */
export function isPledged(state: GameState, b: BlocKey): boolean {
  return !!state.phone?.pledged.includes(b);
}

/** The pledge is for one vote: once a bloc has held its tongue, the deal is spent (the promise still binds you). */
export function spendPledges(s: GameState, quiet: BlocKey[]) {
  if (!quiet.length || !s.phone) return;
  s.phone.pledged = s.phone.pledged.filter((b) => !quiet.includes(b));
}

/**
 * You did something a promise ruled out. Every live promise of that kind to that bloc breaks: the bloc is furious,
 * the others take note, and the bloc remembers.
 */
export function breakWord(s: GameState, kind: PromiseKind, b: BlocKey) {
  const p = s.phone;
  if (!p) return;
  const broken = p.promises.filter((x) => x.bloc === b && x.kind === kind && x.until >= s.turn);
  if (!broken.length) return;
  p.promises = p.promises.filter((x) => !broken.includes(x));
  p.broken += 1;
  p.grudges[b] = round2((p.grudges[b] ?? 0) + 1);
  nudge(s, b, PHONE.breakAttitude);
  for (const o of BLOCS) if (o !== 'xi' && o !== b) nudge(s, o, PHONE.breakOthers);
  s.backlash += PHONE.breakBacklash;
  s.pending.push({ kind: 'action', key: 'phone_broken', turn: s.turn, data: { bloc: b, offer: kind } });
}

// ------------------------------------------------------------------ fishing for intel

export type IntelTarget = { kind: 'rumor'; event: string } | { kind: 'agenda'; bloc: BlocKey };

/** What you can ask a source about: whispers on this quarter's agenda you have not settled, and agendas you do not know. */
export function intelTargets(state: GameState, source: BlocKey): IntelTarget[] {
  const out: IntelTarget[] = [];
  for (const id of state.hand) {
    const r = state.intrigue?.rumors[id];
    if (r && !r.revealed && !state.resolved[id] && !state.phone?.tips[id]) out.push({ kind: 'rumor', event: id });
  }
  for (const b of AGENDA_BLOCS) {
    if (b === source || state.intrigue?.known.includes(b) || state.phone?.agendaTips[b]) continue;
    out.push({ kind: 'agenda', bloc: b });
  }
  return out;
}

export function intelBlock(state: GameState, source: BlocKey): 'silent' | 'cold' | null {
  if (!answersPhone(state, source)) return 'silent';
  if (state.blocs[source].attitude < PHONE.intelFriendly) return 'cold';
  return null;
}

/** How likely this source is to lie about this question. */
export function lieChance(state: GameState, source: BlocKey, target: IntelTarget, subject?: BlocKey): number {
  const base = clamp(PHONE.lieBase - state.blocs[source].attitude / 300, PHONE.lieMin, PHONE.lieBase);
  if (target.kind === 'rumor') {
    const r = state.intrigue.rumors[target.event];
    if (r && !r.truth && r.planter === source) return PHONE.liePlanter;
    if (r && r.truth && subject === source) return PHONE.lieSubject;
    return base;
  }
  if (grudgeTarget(state.intrigue.agendas[source]) === target.bloc) return Math.max(base, PHONE.lieGrudge);
  return base;
}

/** Ask a friendly chief what they know. Cheaper than the inspectors, but the answer is only as good as the source. */
export function askIntel(s: GameState, source: BlocKey, target: IntelTarget, rng: Rng, subjectOf: (id: string) => BlocKey | undefined) {
  const lies = rng.chance(lieChance(s, source, target, target.kind === 'rumor' ? subjectOf(target.event) : undefined));
  if (target.kind === 'rumor') {
    const r = s.intrigue.rumors[target.event];
    const truth = r?.truth ?? true;
    const says = (truth !== lies ? 'true' : 'planted') as 'true' | 'planted';
    s.phone.tips[target.event] = { from: source, says, turn: s.turn };
    s.pending.push({ kind: 'action', key: `phone_tip_${says}`, turn: s.turn, data: { bloc: source, event: target.event } });
  } else {
    const real = s.intrigue.agendas[target.bloc] ?? 'patient';
    let says = real;
    if (lies) {
      const others = AGENDAS.filter((a) => a.blocs.includes(target.bloc) && a.id !== agendaId(real));
      const pick = others[Math.floor(rng.next() * others.length)] ?? AGENDAS[0];
      if (pick.id === 'grudge') {
        // A made-up feud, aimed at whoever suits the source.
        const victims = AGENDA_BLOCS.filter((x) => x !== target.bloc);
        says = `grudge:${victims[Math.floor(rng.next() * victims.length)]}`;
      } else says = pick.id;
    }
    s.phone.agendaTips[target.bloc] = { from: source, says, turn: s.turn };
    s.pending.push({ kind: 'action', key: 'phone_tip_agenda', turn: s.turn, data: { bloc: source, target: target.bloc, agenda: agendaId(says), grudge: grudgeTarget(says) ?? '' } });
  }
}

// ------------------------------------------------------------------ wiretaps

/** Tapping the lines takes the Ministry of State Security and one of the other security organs. */
export function canWiretap(state: GameState): boolean {
  return state.phase === 'turn' && state.calls > 0 && state.organs.mss && (state.organs.pap || state.organs.polileg);
}

export function tapExposureChance(state: GameState): number {
  const recent = ph(state).taps.filter((t) => state.turn - t < PHONE.tapWindow).length;
  return Math.min(0.9, PHONE.tapExposure + recent * PHONE.tapRepeat);
}

/**
 * Listen in on the two least friendly blocs talking to each other. You learn their real mood and whether they are
 * closing ranks against you, and pick up some dirt. If it comes out, everyone is frightened and the army talks.
 */
export function wiretap(s: GameState, rng: Rng) {
  const rivals = BLOCS.filter((b) => b !== 'xi' && b !== 'elders').sort((a, b) => s.blocs[a].attitude - s.blocs[b].attitude);
  const pair = rivals.slice(0, 2);
  const hostile = pair.filter((b) => s.blocs[b].attitude < 0);
  const against = hostile.length === 2 && hostile.reduce((sum, b) => sum + s.blocs[b].strength, 0) >= PHONE.allianceStrength;
  const exposed = rng.chance(tapExposureChance(s));
  s.phone.taps = [...s.phone.taps.filter((t) => s.turn - t < PHONE.tapWindow), s.turn];
  s.phone.heard = { turn: s.turn, blocs: pair, against, attitudes: pair.map((b) => s.blocs[b].attitude) };
  for (const b of pair) s.blocs[b].dirt = Math.round(clamp(s.blocs[b].dirt + PHONE.tapDirt));
  s.pending.push({ kind: 'action', key: against ? 'phone_tap_alliance' : 'phone_tap_quiet', turn: s.turn, data: { bloc: pair[0], other: pair[1] } });
  if (exposed) {
    for (const b of pair) nudge(s, b, PHONE.tapExposedAttitude);
    s.backlash += PHONE.tapExposedBacklash;
    s.intrigue.unrest = Math.round(clamp(s.intrigue.unrest + PHONE.tapExposedUnrest) * 10) / 10;
    s.pending.push({ kind: 'action', key: 'phone_tap_exposed', turn: s.turn, data: { bloc: pair[0], other: pair[1] } });
  }
}

// ------------------------------------------------------------------ incoming calls

/** Who would call you with a plot, and against whom. A bloc with an old score calls about that score. */
export function pickPlot(s: GameState, rng: Rng): { by: BlocKey; against: BlocKey } | null {
  const callers = AGENDA_BLOCS.filter((b) => s.blocs[b].attitude >= PHONE.plotMinAttitude && answersPhone(s, b));
  const by = rng.weighted(callers, (b) => 1 + (grudgeTarget(s.intrigue.agendas[b]) ? 3 : 0) + s.blocs[b].strength / 20);
  if (!by) return null;
  const marked = grudgeTarget(s.intrigue.agendas[by]);
  const against = marked ?? AGENDA_BLOCS.filter((b) => b !== by).sort((a, b) => s.blocs[b].strength - s.blocs[a].strength)[0];
  return against ? { by, against } : null;
}

/** Incoming calls are dealt only through the phone slot. */
export function isIncoming(ev: EventDef): boolean {
  return !!ev.phone;
}

/** This quarter's incoming call, if any. It replaces an optional card, so the quarter is no longer. */
export function pickIncoming(s: GameState, rng: Rng, eligible: EventDef[]): EventDef | null {
  if (s.turn < PHONE.incomingFrom || !rng.chance(PHONE.incomingChance)) return null;
  const options = eligible.filter((e) => e.phone);
  const ev = rng.weighted(options, (e) => (e.phone?.kind === 'plot' ? 2 : 1));
  if (!ev) return null;
  if (ev.phone?.kind === 'plot') {
    const plot = pickPlot(s, rng);
    if (!plot) return null;
    s.phone.plot = plot;
  }
  return ev;
}

/** Settle your answer to a plot. `apply` is game.ts applyOutcome. Sets s.outcomes for a feint that fails. */
export function resolvePlot(s: GameState, ev: EventDef, choice: Choice, rng: Rng, apply: (s: GameState, o: Outcome) => void) {
  const plot = s.phone.plot;
  if (!choice.plot || !plot) return;
  const { by, against } = plot;
  const o: Outcome = {};
  switch (choice.plot) {
    case 'join':
      o.strength = { [against]: -3, [by]: 1.5, xi: 1.5 };
      o.blocs = { [against]: -14, [by]: 8 };
      o.backlash = 3;
      break;
    case 'feign':
      if (rng.chance(PHONE.feignChance)) {
        s.outcomes[ev.id] = 'success';
        o.dirt = { [by]: 18 };
        o.strength = { [by]: -2 };
        o.blocs = { [by]: -10, [against]: 10 };
      } else {
        s.outcomes[ev.id] = 'failure';
        o.blocs = { [by]: -16, [against]: 4 };
        o.backlash = 3;
      }
      break;
    case 'report':
      o.dirt = { [by]: 8 };
      o.blocs = { [by]: -10, [against]: 10, others: 2 };
      break;
  }
  apply(s, o);
}

/** Text placeholders for a phone card: who is plotting against whom. */
export function plotOf(state: GameState, ev: EventDef): { by: BlocKey; against: BlocKey } | null {
  return ev.phone?.kind === 'plot' ? (state.phone?.plot ?? null) : null;
}

// ------------------------------------------------------------------ the quarter

/** Pledges lapse, promises kept to the end earn trust, grudges fade, and a bloc that stops answering is news. */
export function phoneQuarter(s: GameState): NewsItem[] {
  const p = s.phone;
  const news: NewsItem[] = [];
  p.pledged = [];
  const kept = p.promises.filter((x) => x.until <= s.turn);
  p.promises = p.promises.filter((x) => x.until > s.turn);
  for (const x of kept) {
    nudge(s, x.bloc, PHONE.keptAttitude);
    news.push({ kind: 'action', key: 'phone_kept', turn: s.turn, data: { bloc: x.bloc, offer: x.kind } });
  }
  for (const b of Object.keys(p.grudges) as BlocKey[]) {
    const g = round2((p.grudges[b] ?? 0) - PHONE.grudgeDecay);
    if (g > 0) p.grudges[b] = g;
    else delete p.grudges[b];
  }
  const silent = BLOCS.filter((b) => b !== 'xi' && !answersPhone(s, b));
  for (const b of silent) if (!p.silent.includes(b)) news.push({ kind: 'action', key: 'phone_rings_out', turn: s.turn, data: { bloc: b } });
  for (const b of p.silent) if (!silent.includes(b)) news.push({ kind: 'action', key: 'phone_answers', turn: s.turn, data: { bloc: b } });
  p.silent = silent;
  // Tips are about this quarter's agenda; the tips on agendas stay until the inspectors know better.
  p.tips = {};
  return news;
}
