// The rumor mill and elite intrigue: this run's deck and hidden agendas, the quarter's intrigue slot,
// hidden truths on whispers, chained consequences, military unrest and the rival in the provinces.
// Pure functions that act on a cloned state.
import { Rng, seedFrom } from './rng';
import type { BlocKey, Choice, EventDef, GameState, IntrigueState, NewsItem, Outcome } from './types';
import { AGENDAS, AGENDA_BLOCS, INTRIGUE, SLOT_IDS } from '../content/intrigue';

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

/**
 * A new run's intrigue: which cards are in the deck and each rival bloc's secret aim. Drawn from its own
 * stream of the seed, so the main dice are untouched and the same seed always gives the same mix.
 */
export function intrigueDefaults(seed: number): IntrigueState {
  const rng = new Rng(seedFrom(`intrigue:${seed}`));
  const deck = SLOT_IDS.filter(() => rng.chance(INTRIGUE.deckShare));
  const agendas: Partial<Record<BlocKey, string>> = {};
  for (const b of AGENDA_BLOCS) {
    const options = AGENDAS.filter((a) => a.blocs.includes(b));
    const pick = options[Math.floor(rng.next() * options.length)];
    if (pick.id === 'grudge') {
      const targets = AGENDA_BLOCS.filter((x) => x !== b);
      agendas[b] = `grudge:${targets[Math.floor(rng.next() * targets.length)]}`;
    } else agendas[b] = pick.id;
  }
  return { deck, agendas, known: [], rumors: {}, chains: [], unrest: 0, rival: 0 };
}

export const agendaId = (agenda: string | undefined) => (agenda ?? '').split(':')[0];
export const grudgeTarget = (agenda: string | undefined): BlocKey | null => (agenda?.startsWith('grudge:') ? (agenda.split(':')[1] as BlocKey) : null);

/** Intrigue cards are dealt only through the slot, and only if they are in this run's deck. Beidaihe has its own seat. */
export function inNormalPool(ev: EventDef): boolean {
  return !ev.intrigue?.slot && ev.intrigue?.kind !== 'beidaihe';
}

/** Flags the engine sets itself (not a choice): ripe follow-ups, restless elders, the rival's stages. */
export function engineFlags(events: EventDef[]): string[] {
  const ripe = events.flatMap((e) => [e.intrigue?.comeback, ...e.choices.map((c) => c.chain?.event)]).filter((x): x is string => !!x).map((id) => `ripe_${id}`);
  return [...ripe, 'elders_restless', ...INTRIGUE.rivalStages.map((_, i) => `rival_stage_${i + 1}`)];
}

/** Ripen follow-up cards that are due, so their 'must' card enters the pool this quarter. */
export function ripenChains(s: GameState) {
  const due = s.intrigue.chains.filter((c) => c.due <= s.turn);
  if (!due.length) return;
  s.intrigue.chains = s.intrigue.chains.filter((c) => c.due > s.turn);
  for (const c of due) if (!s.flags.includes(`ripe_${c.event}`)) s.flags.push(`ripe_${c.event}`);
}

/** Pick this quarter's intrigue card, if any. */
export function pickIntrigue(s: GameState, rng: Rng, pool: EventDef[]): EventDef | null {
  if (s.turn < INTRIGUE.slotFrom || !rng.chance(INTRIGUE.slotChance)) return null;
  const options = pool.filter((e) => e.intrigue?.slot && s.intrigue.deck.includes(e.id));
  return rng.weighted(options, (e) => (e.weight ?? 1) * (e.repeatable ? 0.5 : 1)) ?? null;
}

/** Roll the hidden answer for a whisper when it is dealt: true, or planted by a rival bloc. */
export function rollTruth(s: GameState, ev: EventDef, rng: Rng) {
  const def = ev.intrigue;
  if (!def || def.truth === undefined || !def.subject) return;
  const subject = def.subject;
  const p = clamp(def.truth + s.blocs[subject].dirt * INTRIGUE.dirtTruth, 0.05, 0.95);
  const truth = rng.chance(p);
  let planter: BlocKey | null = null;
  if (!truth) {
    const rivals = AGENDA_BLOCS.filter((b) => b !== subject);
    planter =
      rng.weighted(rivals, (b) => {
        const agenda = s.intrigue.agendas[b];
        // A grudge aims at one bloc; money and heir-hunting breed smears; the hostile smear more.
        return 1 + (grudgeTarget(agenda) === subject ? 4 : 0) + (['money', 'heir'].includes(agendaId(agenda)) ? 1 : 0) + Math.max(0, -s.blocs[b].attitude) / 25;
      }) ?? rivals[0];
  }
  s.intrigue.rumors[ev.id] = { truth, planter, revealed: false };
}

/** The inspectors' pencilled view, if their file on the subject is deep enough. */
export function marginNote(state: GameState, ev: EventDef): 'true' | 'planted' | null {
  const def = ev.intrigue;
  const r = state.intrigue?.rumors[ev.id];
  if (!def?.subject || !r || def.truth === undefined) return null;
  if ((state.fileDepth[def.subject] ?? 0) < INTRIGUE.marginDepth) return null;
  return r.truth ? 'true' : 'planted';
}

function revealAgenda(s: GameState, b: BlocKey, news: NewsItem[]) {
  if (s.intrigue.known.includes(b) || !s.intrigue.agendas[b]) return;
  s.intrigue.known.push(b);
  news.push({ kind: 'action', key: 'agenda_revealed', turn: s.turn, data: { bloc: b, agenda: agendaId(s.intrigue.agendas[b]), target: grudgeTarget(s.intrigue.agendas[b]) ?? '' } });
}

function schedule(s: GameState, rng: Rng, event: string, origin: string, after: [number, number] = INTRIGUE.chainAfter) {
  if (s.intrigue.chains.some((c) => c.event === event) || s.seen[event] !== undefined) return;
  s.intrigue.chains.push({ event, origin, due: s.turn + rng.int(after[0], after[1]) });
}

/**
 * After a choice on an intrigue card: settle what the hidden truth means for how you played it, and
 * schedule any follow-up. `apply` is game.ts applyOutcome (passed in to avoid an import cycle).
 */
export function resolveIntrigue(s: GameState, ev: EventDef, choice: Choice, rng: Rng, apply: (s: GameState, o: Outcome) => void) {
  const def = ev.intrigue;
  const r = s.intrigue.rumors[ev.id];
  if (def?.subject && r && choice.play) {
    const S = def.subject;
    const P = r.planter;
    const o: Outcome = {};
    const blocs: Partial<Record<BlocKey, number>> = {};
    let comeback = 0;
    switch (choice.play) {
      case 'probe':
        r.revealed = true;
        if (r.truth) {
          o.dirt = { [S]: 15 };
          o.effects = { power: 2 };
          blocs[S] = -4;
        } else if (P) {
          o.dirt = { [P]: 12 };
          blocs[P] = -4;
          blocs[S] = 5;
          revealAgenda(s, P, s.pending);
        }
        break;
      case 'strike':
        if (r.truth) {
          o.strength = { [S]: -3, xi: 2 };
          o.effects = { power: 3 };
          blocs[S] = -4;
          // Whoever has a grudge against the subject enjoys it.
          for (const b of AGENDA_BLOCS) if (grudgeTarget(s.intrigue.agendas[b]) === S) blocs[b] = (blocs[b] ?? 0) + 5;
        } else {
          // You were played. It comes out that the story was planted.
          r.revealed = true;
          o.effects = { power: -4, international: -1 };
          o.backlash = 5;
          blocs[S] = -10;
          if (P) o.strength = { [P]: 2 };
        }
        break;
      case 'bury':
        if (r.truth) comeback = INTRIGUE.comebackChance.bury;
        else blocs[S] = 3;
        break;
      case 'ignore':
        if (r.truth) {
          comeback = INTRIGUE.comebackChance.ignore;
          o.dirt = { [S]: 4 };
        } else {
          blocs[S] = -3;
          if (P) o.strength = { [P]: 1.5 };
        }
        break;
      case 'trust':
        if (r.truth) comeback = INTRIGUE.comebackChance.trust;
        else {
          blocs[S] = 8;
          o.effects = { power: 1, mood: 1 };
        }
        break;
    }
    if (Object.keys(blocs).length) o.blocs = blocs;
    apply(s, o);
    if (def.comeback && comeback > 0 && rng.chance(comeback)) schedule(s, rng, def.comeback, ev.id);
  }
  if (choice.chain && rng.chance(choice.chain.chance)) schedule(s, rng, choice.chain.event, ev.id, choice.chain.after);
}

/** What a hidden agenda wants this quarter, as an attitude nudge (−1..1, scaled by INTRIGUE.agendaPull). */
function agendaWant(s: GameState, b: BlocKey): number {
  const agenda = s.intrigue.agendas[b];
  switch (agendaId(agenda)) {
    case 'heir':
      return s.succession.status === 'named' ? (s.succession.heirBloc === b ? 1 : -0.8) : 0;
    case 'money':
      return -Math.min(1, s.backlash / 30);
    case 'hawk':
      return clamp((s.strait.tension - 45) / 25, -1, 1);
    case 'market':
      return clamp(-s.axes.economics / 50, -1, 1);
    case 'grudge': {
      const t = grudgeTarget(agenda);
      return t ? clamp((15 - s.blocs[t].strength) / 10, -1, 1) : 0;
    }
    case 'elders':
      return clamp(s.blocs.elders.attitude / 40, -1, 1);
    default:
      return 0;
  }
}

/** Once a quarter: agendas pull, patient blocs gather seats, files reveal agendas, unrest fades, the rival grows. */
export function intrigueQuarter(s: GameState): NewsItem[] {
  const news: NewsItem[] = [];
  for (const b of AGENDA_BLOCS) {
    // Attitudes are whole numbers: the pull lands every other quarter, about INTRIGUE.agendaPull a quarter on average.
    const d = s.turn % 2 === 0 ? Math.round(agendaWant(s, b) * INTRIGUE.agendaPull * 2) : 0;
    if (d) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + d, -100, 100));
    if (agendaId(s.intrigue.agendas[b]) === 'patient') s.blocs[b].strength = round1(s.blocs[b].strength + 0.15);
    if ((s.fileDepth[b] ?? 0) >= INTRIGUE.revealDepth) revealAgenda(s, b, news);
  }
  s.intrigue.unrest = round1(clamp(s.intrigue.unrest * (1 - INTRIGUE.unrestDecay)));
  if (s.intrigue.rival > 0 && s.flags.includes('rival_rising')) {
    s.intrigue.rival = round1(clamp(s.intrigue.rival + INTRIGUE.rivalGrowth + Math.max(0, 50 - s.meters.mood) / 25));
    s.meters.power = round1(clamp(s.meters.power - s.intrigue.rival * INTRIGUE.rivalDrain));
    INTRIGUE.rivalStages.forEach((at, i) => {
      const flag = `rival_stage_${i + 1}`;
      if (s.intrigue.rival >= at && !s.flags.includes(flag)) {
        s.flags.push(flag);
        news.push({ kind: 'action', key: 'rival_grows', turn: s.turn, data: { n: Math.round(s.intrigue.rival) } });
      }
    });
  }
  // Ignoring the elders is cheap until it isn't.
  if (s.blocs.elders.attitude <= INTRIGUE.eldersRestless && !s.flags.includes('elders_restless')) s.flags.push('elders_restless');
  return news;
}

/** Apply an outcome's intrigue part. */
export function applyIntrigue(s: GameState, o: Outcome) {
  if (!o.intrigue) return;
  if (o.intrigue.unrest) s.intrigue.unrest = round1(clamp(s.intrigue.unrest + o.intrigue.unrest));
  if (o.intrigue.rival) {
    s.intrigue.rival = round1(clamp(s.intrigue.rival + o.intrigue.rival));
    if (s.intrigue.rival <= 0) s.flags = s.flags.filter((f) => f !== 'rival_rising' && !f.startsWith('rival_stage_'));
  }
}

/** Coup risk from military whispers and a rival with a following. */
export function intrigueCoupTerm(state: GameState): number {
  const i = state.intrigue;
  if (!i) return 0;
  return i.unrest * INTRIGUE.unrestCoup + (state.flags.includes('rival_rising') ? i.rival * INTRIGUE.rivalCoup : 0);
}
