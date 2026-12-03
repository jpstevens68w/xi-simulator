// The Taiwan and United States panel: gray-zone pressure, carrots, a Washington back channel, trade levers,
// PLA readiness, united front work and sanctions-proofing. Pure functions on a cloned state.
import { Rng } from './rng';
import { turnToDate } from './calendar';
import { applyOutcome, diffMeters } from './game';
import type { Effects, GameState, NewsItem, TaiwanTrack } from './types';
import { STRAIT_ACTIONS, TAIWAN } from '../content/taiwan';
import type { StraitActionDef } from '../content/taiwan';

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

export function taiwanDefaults(): TaiwanTrack {
  return { lean: TAIWAN.leanBase, channel: 0, resilience: 0, exposure: 0, lastUsed: {}, actedTurn: -99, acted: 0, elections: {}, exposures: 0 };
}

/** A separate random stream for this track, so taking no actions leaves the rest of the game's dice untouched. */
function trackRng(s: GameState, salt: number): Rng {
  return new Rng((s.seed ^ Math.imul(s.turn + 101, 2654435761) ^ salt) >>> 0);
}

export function straitAction(id: string): StraitActionDef | undefined {
  return STRAIT_ACTIONS.find((a) => a.id === id);
}

export function straitActionLimit(state: GameState): number {
  return state.phase === 'plan' ? TAIWAN.perPlan : TAIWAN.perQuarter;
}

export function straitActionsLeft(state: GameState): number {
  const used = state.taiwan.actedTurn === state.turn ? state.taiwan.acted : 0;
  return Math.max(0, straitActionLimit(state) - used);
}

export type ActionBlock = 'phase' | 'limit' | 'cooldown' | 'capital' | 'done' | 'year' | null;

/** Why an action cannot be taken now (null when it can), and how many quarters until it is ready again. */
export function straitActionStatus(state: GameState, id: string): { block: ActionBlock; readyIn: number } {
  const a = straitAction(id);
  if (!a || (state.phase !== 'turn' && state.phase !== 'plan')) return { block: 'phase', readyIn: 0 };
  const last = state.taiwan.lastUsed[id];
  if (a.once && last !== undefined) return { block: 'done', readyIn: 0 };
  if (a.fromYear && turnToDate(state.turn).year < a.fromYear) return { block: 'year', readyIn: 0 };
  // Between Five-Year Plans years pass, so cooldowns only bite within the meeting years.
  const readyIn = state.phase === 'turn' && last !== undefined ? Math.max(0, last + a.cooldown - state.turn) : 0;
  if (readyIn > 0 || (last === state.turn && state.phase === 'plan')) return { block: 'cooldown', readyIn: Math.max(1, readyIn) };
  if (straitActionsLeft(state) <= 0) return { block: 'limit', readyIn: 0 };
  if (state.capital < a.cost) return { block: 'capital', readyIn: 0 };
  return { block: null, readyIn: 0 };
}

export function canTakeStraitAction(state: GameState, id: string): boolean {
  return straitActionStatus(state, id).block === null;
}

/** Take one action from the panel. */
export function takeStraitAction(state: GameState, id: string): GameState {
  const a = straitAction(id);
  if (!a || !canTakeStraitAction(state, id)) return state;
  const s = structuredClone(state);
  const before = { ...s.meters };
  s.capital -= a.cost;
  applyOutcome(s, a);
  const tw = s.taiwan;
  if (a.lean) tw.lean = round1(clamp(tw.lean + a.lean, -100, 100));
  if (a.channel) tw.channel = round1(clamp(tw.channel + a.channel));
  if (a.resilience) tw.resilience = round1(clamp(tw.resilience + a.resilience));
  if (a.exposure) tw.exposure = round1(clamp(tw.exposure + a.exposure));
  tw.lastUsed[id] = s.turn;
  tw.acted = tw.actedTurn === s.turn ? tw.acted + 1 : 1;
  tw.actedTurn = s.turn;
  s.pending.push({ kind: 'action', key: `strait_${id}`, turn: s.turn, deltas: diffMeters(before, s.meters) });
  return s;
}

/** Multiplier on the chance of a crisis: a working back channel keeps incidents from spiralling. */
export function crisisDamping(s: GameState): number {
  return 1 - (s.taiwan?.channel ?? 0) / TAIWAN.channelCrisis;
}

/** Share of a lost standoff's damage absorbed by the back channel and stockpiles. `economic` counts stockpiles only. */
export function lossCushion(s: GameState, economic = false): number {
  const tw = s.taiwan;
  if (!tw) return 0;
  const c = (economic ? 0 : tw.channel / TAIWAN.channelCushion) + tw.resilience / TAIWAN.resilienceCushion;
  return Math.min(TAIWAN.maxCushion, c);
}

/** Stockpiles soften the economic damage of a trade war or sanctions shock. */
export function cushionShock(s: GameState, shockId: string, effects: Effects): Effects {
  if (!TAIWAN.cushionedShocks.includes(shockId) || !s.taiwan) return effects;
  const k = 1 - lossCushion(s, true);
  const out: Effects = { ...effects };
  if (out.economy && out.economy < 0) out.economy = round1(out.economy * k);
  return out;
}

/** Scripted flashpoints that do not happen because a friendlier government won in Taipei. */
export function flashSuppressed(s: GameState, flashId: string): boolean {
  const year = TAIWAN.suppressedBy[flashId];
  return year !== undefined && s.taiwan?.elections[year] === 'friendly';
}

/** Run every quarter before the strait itself: opinion drifts, channels fade, secrets leak, Taiwan votes. */
export function taiwanQuarter(s: GameState): NewsItem[] {
  const news: NewsItem[] = [];
  const tw = s.taiwan;
  const st = s.strait;
  tw.lean += (TAIWAN.leanBase - tw.lean) * TAIWAN.leanDrift;
  if (st.tension > TAIWAN.leanTensionFloor) tw.lean -= (st.tension - TAIWAN.leanTensionFloor) * TAIWAN.leanTension;
  tw.lean = round1(clamp(tw.lean, -100, 100));
  if (tw.channel > 0) {
    // A working relationship with Washington calms the strait and keeps trade flowing.
    st.tension = round1(clamp(st.tension - tw.channel * TAIWAN.channelCalm));
    s.meters.economy = round1(clamp(s.meters.economy + tw.channel * TAIWAN.channelTrade));
    tw.channel = round1(tw.channel * (1 - TAIWAN.channelDecay));
  }
  const cips = tw.lastUsed.cips !== undefined;
  tw.resilience = round1(tw.resilience * (1 - TAIWAN.resilienceDecay * (cips ? 0.5 : 1)));

  if (tw.exposure > 0) {
    const chance = Math.max(0, tw.exposure - TAIWAN.exposureFloor) / TAIWAN.exposureSpread;
    if (chance > 0 && trackRng(s, 0x5eed).chance(chance)) {
      const x = TAIWAN.exposed;
      applyOutcome(s, { effects: { international: x.international }, regions: x.regions, strait: { tension: x.tension } });
      tw.lean = round1(clamp(tw.lean + x.lean, -100, 100));
      tw.exposure = 0;
      tw.exposures += 1;
      news.push({ kind: 'shock', key: 'front_exposed', turn: s.turn });
    } else {
      tw.exposure = round1(tw.exposure * (1 - TAIWAN.exposureDecay));
    }
  }

  const election = TAIWAN.elections.find((e) => e.turn === s.turn);
  if (election && s.phase !== 'prologue') {
    const roll = (trackRng(s, 0xe1ec).next() * 2 - 1) * TAIWAN.electionSwing;
    const friendly = tw.lean + roll > 0;
    tw.elections[election.year] = friendly ? 'friendly' : 'hostile';
    if (friendly) {
      const f = TAIWAN.friendly;
      applyOutcome(s, { effects: { international: f.international, power: f.power }, strait: { tension: f.tension } });
    } else {
      applyOutcome(s, { strait: { tension: TAIWAN.hostile.tension } });
    }
    news.push({ kind: 'shock', key: `taiwan_vote_${friendly ? 'friendly' : 'hostile'}`, turn: s.turn, data: { year: election.year } });
  }
  return news;
}
