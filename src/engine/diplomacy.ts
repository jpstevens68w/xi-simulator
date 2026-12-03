// Foreign Affairs: regional moves, port leases, the diplomatic tone, bloc building, the Russia line,
// the United Nations and the axis of upheaval. Pure functions on a cloned state.
import { Rng } from './rng';
import { REGIONS } from './types';
import type { Effects, GameState, NewsItem, RegionKey } from './types';
import { turnToDate } from './calendar';
import { applyOutcome, checkLoss } from './game';
import {
  BLOC_BONUS, BRICS_LOAN_BONUS, DIPLO, LEASES, MOVES, PARTNERS, PARTNER_PAYOFF, PARTNER_START, REGION_MOVE_DEFS, REGION_PAYOFF,
  RUSSIA_QUARTER, RUSSIA_TARGET, SEA_CALM, UN_VOTES,
} from '../content/diplomacy';
import type { DiploMoveDef, DiploSection, PartnerKey, RegionMove, RussiaStance } from '../content/diplomacy';

export interface DiplomacyState {
  /** 0 = charm offensive .. 100 = wolf warrior. */
  tone: number;
  toneSet: boolean;
  /** Regional moves (and port leases) left this quarter. */
  regionMoves: number;
  /** Move slots already used this quarter. */
  used: { blocs: boolean; un: boolean; axis: boolean };
  /** Port lease id to the turn it was signed. */
  leases: Record<string, number>;
  russia: RussiaStance;
  /** Turn the Russia line last changed. */
  russiaTurn: number;
  /** 0..100 relations with each axis partner. */
  partners: Record<PartnerKey, number>;
  /** Move id to the turn it was last used. */
  lastUsed: Record<string, number>;
  /** One-off moves already done. */
  done: string[];
  /** Region a Five-Year Plan concentrates on. */
  focus: RegionKey | null;
  /** UN agencies you placed a national at the head of. */
  agencies: number;
}

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

export function diplomacyDefaults(): DiplomacyState {
  return {
    tone: DIPLO.toneStart,
    toneSet: false,
    regionMoves: DIPLO.regionMoves,
    used: { blocs: false, un: false, axis: false },
    leases: {},
    russia: 'balanced',
    russiaTurn: -99,
    partners: { ...PARTNER_START },
    lastUsed: {},
    done: [],
    focus: null,
    agencies: 0,
  };
}

/** The state's diplomacy, filled in for saves made before it existed. */
export function dip(state: GameState): DiplomacyState {
  return state.diplomacy ?? diplomacyDefaults();
}

/** Start-of-quarter reset. */
export function resetDiplomacyQuarter(s: GameState) {
  s.diplomacy = { ...dip(s), toneSet: false, regionMoves: DIPLO.regionMoves, used: { blocs: false, un: false, axis: false } };
}

const active = (state: GameState) => state.phase === 'turn';

function bumpRegion(s: GameState, r: RegionKey, d: number) {
  s.regions[r] = round1(clamp(s.regions[r] + d));
}
function bumpMeters(s: GameState, e: Effects | undefined, scale = 1) {
  if (!e) return;
  for (const [k, v] of Object.entries(e)) {
    const m = k as keyof GameState['meters'];
    s.meters[m] = round1(clamp(s.meters[m] + (v as number) * scale));
  }
}
function bumpPartners(s: GameState, p: Partial<Record<PartnerKey, number>> | undefined) {
  if (!p) return;
  for (const k of PARTNERS) if (p[k]) s.diplomacy.partners[k] = Math.round(clamp(s.diplomacy.partners[k] + (p[k] as number)));
}

/** Gains shrink above the soft cap: friends are easy to make and hard to keep making. */
export function softGain(current: number, gain: number): number {
  if (gain <= 0) return gain;
  return gain * clamp(1 - Math.max(0, current - DIPLO.softCap) / (100 - DIPLO.softCap) * 0.75, 0.25, 1);
}

// ------------------------------------------------------------------ the UN

/** Roughly how many of the 193 member states vote with you. */
export function unVotes(state: GameState): number {
  const d = dip(state);
  let v = UN_VOTES.base;
  for (const r of REGIONS) v += (state.regions[r] - 50) * UN_VOTES.weight[r];
  if (state.regions.africa >= DIPLO.strong) v += UN_VOTES.strongAfrica;
  if (state.flags.includes('bloc_brics')) v += UN_VOTES.brics;
  if (state.flags.includes('bloc_mediator')) v += UN_VOTES.mediator;
  v += (d.agencies ?? 0) * UN_VOTES.agency;
  return Math.round(clamp(v, 20, 170));
}

export function moveOdds(state: GameState, def: DiploMoveDef): number {
  const d = dip(state);
  switch (def.gamble?.odds) {
    case 'un':
      return clamp((unVotes(state) - 70) / 70, 0.15, 0.9);
    case 'mediation':
      return clamp(0.2 + d.partners.iran / 250 + (100 - d.tone) / 400 + (state.meters.international - 50) / 200, 0.1, 0.8);
    case 'sanctions':
      return clamp(0.75 - (d.russia === 'nolimits' ? 0.1 : 0) - Math.max(0, state.regions.americas - 50) / 200, 0.3, 0.8);
    default:
      return 1;
  }
}

// ------------------------------------------------------------------ availability

const SLOT: Record<DiploSection, 'blocs' | 'un' | 'axis'> = { blocs: 'blocs', un: 'un', russia: 'axis', iran: 'axis', dprk: 'axis' };

export function moveDef(id: string): DiploMoveDef | undefined {
  return MOVES.find((m) => m.id === id);
}

export function moveCost(def: DiploMoveDef): number {
  return -(def.outcome.capital ?? 0);
}

/** Why a move can't be taken now, or null if it can. */
export function moveBlock(state: GameState, id: string): 'done' | 'cooldown' | 'year' | 'slot' | 'capital' | 'phase' | null {
  const def = moveDef(id);
  if (!def) return 'done';
  const d = dip(state);
  if (def.once && d.done.includes(id)) return 'done';
  const last = d.lastUsed[id];
  if (def.cooldown && last !== undefined && state.turn - last < def.cooldown) return 'cooldown';
  if (def.fromYear && turnToDate(Math.max(0, state.turn)).year < def.fromYear) return 'year';
  if (!active(state)) return 'phase';
  if (d.used[SLOT[def.section]]) return 'slot';
  if (state.capital < moveCost(def)) return 'capital';
  return null;
}

export function cooldownLeft(state: GameState, id: string): number {
  const def = moveDef(id);
  const last = dip(state).lastUsed[id];
  if (!def?.cooldown || last === undefined) return 0;
  return Math.max(0, def.cooldown - (state.turn - last));
}

export function regionMoveBlock(state: GameState, move: RegionMove): 'slot' | 'capital' | 'phase' | null {
  if (!active(state)) return 'phase';
  if (dip(state).regionMoves <= 0) return 'slot';
  if (state.capital < -(REGION_MOVE_DEFS[move].cost.capital ?? 0)) return 'capital';
  return null;
}

/** Expected standing gain for a move in a region, before any roll. */
export function regionMoveGain(state: GameState, move: RegionMove, region: RegionKey): number {
  const def = REGION_MOVE_DEFS[move];
  let fit = def.fit[region];
  if (move === 'loan' && state.flags.includes('bloc_brics')) fit += BRICS_LOAN_BONUS;
  return round1(softGain(state.regions[region], def.gain * fit));
}

export function leaseBlock(state: GameState, id: string): 'done' | 'year' | 'slot' | 'capital' | 'phase' | null {
  const def = LEASES[id];
  if (!def || dip(state).leases[id] !== undefined) return 'done';
  if (turnToDate(Math.max(0, state.turn)).year < def.year - 2) return 'year';
  if (!active(state)) return 'phase';
  if (dip(state).regionMoves <= 0) return 'slot';
  if (state.capital < -(def.cost.capital ?? 0)) return 'capital';
  return null;
}

export function toneRange(state: GameState): [number, number] {
  const d = dip(state);
  if (d.toneSet) return [d.tone, d.tone];
  return [Math.max(0, d.tone - DIPLO.toneStep), Math.min(100, d.tone + DIPLO.toneStep)];
}

export function planToneRange(state: GameState): [number, number] {
  const t = dip(state).tone;
  return [Math.max(0, t - DIPLO.toneStep * 2), Math.min(100, t + DIPLO.toneStep * 2)];
}

export function russiaBlock(state: GameState, stance: RussiaStance): 'same' | 'cooldown' | 'capital' | 'phase' | null {
  const d = dip(state);
  if (d.russia === stance) return 'same';
  if (state.phase !== 'turn' && state.phase !== 'plan') return 'phase';
  if (state.turn - d.russiaTurn < DIPLO.russiaCooldown) return 'cooldown';
  if (state.capital < DIPLO.russiaCost) return 'capital';
  return null;
}

// ------------------------------------------------------------------ actions

export type ForeignOp =
  | { kind: 'region'; move: RegionMove; region: RegionKey }
  | { kind: 'lease'; id: string }
  | { kind: 'move'; id: string }
  | { kind: 'tone'; value: number }
  | { kind: 'russia'; stance: RussiaStance };

function start(state: GameState): GameState {
  const s = structuredClone(state);
  s.diplomacy = structuredClone(dip(state));
  return s;
}

export function foreignAction(state: GameState, op: ForeignOp): GameState {
  switch (op.kind) {
    case 'region':
      return regionMove(state, op.move, op.region);
    case 'lease':
      return signLease(state, op.id);
    case 'move':
      return takeMove(state, op.id);
    case 'tone':
      return setTone(state, op.value);
    case 'russia':
      return setRussia(state, op.stance);
  }
}

export function regionMove(state: GameState, move: RegionMove, region: RegionKey): GameState {
  if (regionMoveBlock(state, move)) return state;
  const s = start(state);
  const def = REGION_MOVE_DEFS[move];
  const before = { ...s.meters };
  s.diplomacy.regionMoves -= 1;
  applyOutcome(s, def.cost);
  const risk = def.risk?.[region] ?? 0;
  let result = 'ok';
  if (risk > 0) {
    const rng = new Rng(s.rng);
    if (rng.chance(risk)) result = 'backfire';
    s.rng = rng.state;
  }
  const gain = regionMoveGain(state, move, region);
  bumpRegion(s, region, result === 'ok' ? gain : -2);
  s.pending.push({ kind: 'action', key: 'dip_region', turn: s.turn, deltas: diffOf(before, s), data: { move, region, result, gain: Math.round(gain) } });
  return checkLoss(s);
}

export function signLease(state: GameState, id: string): GameState {
  if (leaseBlock(state, id)) return state;
  const s = start(state);
  const def = LEASES[id];
  const before = { ...s.meters };
  s.diplomacy.regionMoves -= 1;
  s.diplomacy.leases[id] = s.turn;
  applyOutcome(s, def.cost);
  bumpRegion(s, def.region, softGain(s.regions[def.region], def.gain));
  s.blocs.pla.attitude = Math.round(clamp(s.blocs.pla.attitude + 2, -100, 100));
  s.pending.push({ kind: 'action', key: 'dip_lease', turn: s.turn, deltas: diffOf(before, s), data: { id, region: def.region } });
  return checkLoss(s);
}

export function takeMove(state: GameState, id: string): GameState {
  if (moveBlock(state, id)) return state;
  const def = moveDef(id)!;
  const s = start(state);
  const before = { ...s.meters };
  s.diplomacy.used[SLOT[def.section]] = true;
  s.diplomacy.lastUsed[id] = s.turn;
  applyOutcome(s, def.outcome);
  bumpPartners(s, def.partners);
  let result: 'success' | 'failure' | undefined;
  if (def.gamble) {
    const rng = new Rng(s.rng);
    result = rng.chance(moveOdds(state, def)) ? 'success' : 'failure';
    s.rng = rng.state;
    const branch = def.gamble[result];
    applyOutcome(s, branch);
    bumpPartners(s, branch.partners);
  }
  if (def.once && result !== 'failure') s.diplomacy.done.push(id);
  if (def.unlock && !s.flags.includes(def.unlock)) s.flags.push(def.unlock);
  if (id === 'agency_head' && result === 'success') s.diplomacy.agencies = (s.diplomacy.agencies ?? 0) + 1;
  s.pending.push({ kind: 'action', key: 'dip_move', turn: s.turn, deltas: diffOf(before, s), data: { id, ...(result ? { result } : {}) } });
  return checkLoss(s);
}

export function setTone(state: GameState, value: number): GameState {
  if (state.phase !== 'turn') return state;
  const [lo, hi] = toneRange(state);
  const v = Math.round(clamp(value, lo, hi));
  if (v === dip(state).tone) return state;
  return { ...state, diplomacy: { ...dip(state), tone: v, toneSet: true } };
}

export function setRussia(state: GameState, stance: RussiaStance): GameState {
  if (russiaBlock(state, stance)) return state;
  const s = start(state);
  s.capital -= DIPLO.russiaCost;
  s.diplomacy.russia = stance;
  s.diplomacy.russiaTurn = s.turn;
  if (stance === 'nolimits') {
    s.blocs.pla.attitude = Math.round(clamp(s.blocs.pla.attitude + 4, -100, 100));
    bumpRegion(s, 'europe', -4);
    bumpRegion(s, 'americas', -3);
    bumpPartners(s, { russia: 10 });
  } else if (stance === 'distance') {
    s.blocs.pla.attitude = Math.round(clamp(s.blocs.pla.attitude - 3, -100, 100));
    bumpRegion(s, 'europe', 3);
    bumpPartners(s, { russia: -10 });
  }
  s.pending.push({ kind: 'action', key: 'dip_russia', turn: s.turn, data: { stance } });
  return s;
}

function diffOf(before: GameState['meters'], s: GameState): Effects {
  const out: Effects = {};
  for (const k of Object.keys(before) as (keyof GameState['meters'])[]) {
    const d = round1(s.meters[k] - before[k]);
    if (d) out[k] = d;
  }
  return out;
}

// ------------------------------------------------------------------ each quarter

/** Lasting effects: tone, Russia line, leases and their backlash, blocs, partners and region payoffs. */
export function diplomacyQuarter(s: GameState, rng: Rng): NewsItem[] {
  s.diplomacy = structuredClone(dip(s));
  const d = s.diplomacy;
  const news: NewsItem[] = [];

  // Tone: wolf warriors please the nationalists and cost goodwill; charm wins friends and looks soft at home.
  const k = (d.tone - 50) / 50;
  bumpMeters(s, { power: DIPLO.tone.power * k, mood: DIPLO.tone.mood * k, international: DIPLO.tone.international * k });
  for (const r of REGIONS) bumpRegion(s, r, DIPLO.tone.regions * k);
  if (k > 0.4) for (const b of ['pla', 'security'] as const) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + DIPLO.tone.nationalists, -100, 100));

  // The Russia line.
  const rq = RUSSIA_QUARTER[d.russia];
  for (const r of REGIONS) if (rq[r]) bumpRegion(s, r, rq[r] as number);
  const energy = d.russia === 'nolimits' && turnToDate(Math.max(0, s.turn)).year >= 2022 ? 1.6 : 1;
  bumpMeters(s, { economy: (rq.economy ?? 0) * energy, power: rq.power ?? 0 });

  // Partners drift toward where your line puts them.
  for (const p of PARTNERS) {
    const target = p === 'russia' ? RUSSIA_TARGET[d.russia] : 45;
    d.partners[p] = round1(clamp(d.partners[p] + (target - d.partners[p]) * 0.05));
  }
  for (const p of PARTNERS) if (d.partners[p] >= PARTNER_PAYOFF[p].at) bumpMeters(s, PARTNER_PAYOFF[p].effects as Effects);
  if (s.flags.includes('pipeline')) bumpMeters(s, PARTNER_PAYOFF.pipeline);
  const axisAvg = PARTNERS.reduce((a, p) => a + d.partners[p], 0) / PARTNERS.length;
  if (axisAvg > PARTNER_PAYOFF.suspicionAt) {
    bumpRegion(s, 'europe', -PARTNER_PAYOFF.suspicion);
    bumpRegion(s, 'americas', -PARTNER_PAYOFF.suspicion);
  }
  if (s.phase !== 'prologue' && d.partners.dprk < PARTNER_PAYOFF.dprkUnruly && rng.chance(PARTNER_PAYOFF.dprkProvocation)) {
    bumpRegion(s, 'seasia', -3);
    bumpMeters(s, { international: -1, military: -0.5 });
    news.push({ kind: 'shock', key: 'dip_dprk_test', turn: s.turn });
  }

  // Bloc building.
  for (const [flag, bonus] of Object.entries(BLOC_BONUS)) {
    if (!s.flags.includes(flag)) continue;
    for (const r of REGIONS) if (bonus[r]) bumpRegion(s, r, softGain(s.regions[r], bonus[r] as number));
  }

  // Port leases pay, and can blow up into a debt-trap story.
  for (const [id, signed] of Object.entries(d.leases)) {
    const def = LEASES[id];
    if (!def || signed === s.turn) continue;
    bumpRegion(s, def.region, softGain(s.regions[def.region], def.perQuarter));
    bumpMeters(s, { economy: def.economy });
    const chance = DIPLO.leaseBacklash * (1 + Math.max(0, k)) * (1 + (Object.keys(d.leases).length - 1) * 0.2);
    if (s.phase !== 'prologue' && rng.chance(chance)) {
      bumpRegion(s, def.region, -def.backlash);
      for (const r of REGIONS) if (r !== def.region) bumpRegion(s, r, -1);
      bumpMeters(s, { international: -1.5 });
      news.push({ kind: 'shock', key: 'dip_lease_backlash', turn: s.turn, data: { id, region: def.region } });
    }
  }

  // A Five-Year Plan's focus region.
  if (s.phase === 'plan' && d.focus) {
    bumpRegion(s, d.focus, softGain(s.regions[d.focus], DIPLO.planFocus.region));
    bumpMeters(s, { economy: DIPLO.planFocus.economy });
  }

  // What strong standing does.
  for (const r of REGIONS) {
    const pay = REGION_PAYOFF[r];
    if (s.regions[r] >= DIPLO.strong) {
      bumpMeters(s, pay.strong);
      if (r === 'seasia') s.strait.tension = round1(clamp(s.strait.tension - SEA_CALM));
    }
    else if (pay.weak && s.regions[r] <= DIPLO.weak) bumpMeters(s, pay.weak);
  }
  return news;
}

/** Options from the plan screen. */
export function applyPlanDiplomacy(s: GameState, opts: { tone?: number; russia?: RussiaStance; focus?: RegionKey | null }) {
  s.diplomacy = structuredClone(dip(s));
  if (opts.tone !== undefined) {
    const [lo, hi] = planToneRange(s);
    s.diplomacy.tone = Math.round(clamp(opts.tone, lo, hi));
  }
  if (opts.russia && opts.russia !== s.diplomacy.russia && !russiaBlock(s, opts.russia)) {
    const next = setRussia(s, opts.russia);
    Object.assign(s, next);
  }
  if (opts.focus !== undefined) s.diplomacy.focus = opts.focus;
}

