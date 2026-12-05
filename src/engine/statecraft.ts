// v3 systems that run every quarter: information control, the Taiwan and US track, succession and dossiers.
// Pure functions that act on a cloned state.
import type { Rng } from './rng';
import { BLOCS } from './types';
import { turnToDate } from './calendar';
import type { BlocKey, Chronicle, GameState, NewsItem, Posture } from './types';
import { DOSSIER, FLASHPOINTS, INFO, NOTES, STRAIT, SUCCESSION } from '../content/statecraft';
import { availableHeirs, heirCandidate } from '../content/heirs';
import type { HeirCandidate } from '../content/heirs';
import { crisisDamping, flashSuppressed, lossCushion, taiwanDefaults } from './taiwan';
import { provincialHeirs } from './provinces';

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;

export const START_CHRONICLE: Chronicle = {
  quarters: 0,
  censorshipSum: 0,
  bursts: 0,
  standoffsWon: 0,
  standoffsLost: 0,
  heirsRemoved: 0,
  prematureStrikes: 0,
};

/** Fields added in v3, for new games and for older saves. */
export function statecraftDefaults(): Pick<
  GameState,
  'censorship' | 'hidden' | 'censorshipSet' | 'strait' | 'taiwan' | 'succession' | 'dossierFocus' | 'strikeTurns' | 'investigations' | 'fileDepth' | 'speeches' | 'chronicle'
> {
  return {
    censorship: INFO.start,
    hidden: 0,
    censorshipSet: false,
    strait: { ...STRAIT.start, posture: 'deterrence' },
    taiwan: taiwanDefaults(),
    succession: { status: 'open', heirBloc: null, heirId: null, heirPower: 0, anxiety: 0, removedIds: [] },
    dossierFocus: null,
    strikeTurns: [],
    investigations: {},
    fileDepth: {},
    speeches: {},
    chronicle: { ...START_CHRONICLE },
  };
}

function bump(s: GameState, meter: keyof GameState['meters'], d: number) {
  s.meters[meter] = round1(clamp(s.meters[meter] + d));
}

// ------------------------------------------------------------------ information control

/**
 * Called after the quarter's meters move. Censorship keeps part of a fall in public mood out of view,
 * where it grows. When the hidden pile is large it can burst, all at once.
 */
export function infoQuarter(s: GameState, moodBefore: number, rng: Rng): NewsItem | null {
  const c = s.censorship / 100;
  const drop = moodBefore - s.meters.mood;
  if (drop > 0 && c > 0) {
    const hiddenNow = drop * c * INFO.hideShare;
    bump(s, 'mood', hiddenNow);
    s.hidden += hiddenNow * 1.5;
  }
  bump(s, 'power', INFO.power * c);
  bump(s, 'international', INFO.international * c);
  bump(s, 'economy', INFO.economy * c);
  if (s.censorship > INFO.quietLevel) s.hidden += (s.censorship - INFO.quietLevel) * 0.03;
  s.hidden *= s.censorship > INFO.quietLevel ? INFO.growth : 1 - INFO.thaw;
  s.hidden = round1(clamp(s.hidden));
  s.chronicle.quarters += 1;
  s.chronicle.censorshipSum += s.censorship;

  const chance = Math.max(0, s.hidden - INFO.burstFloor) / 80;
  if (s.hidden >= 60 || rng.chance(chance)) {
    const size = s.hidden;
    bump(s, 'mood', -size * 0.5);
    bump(s, 'power', -size * 0.15);
    bump(s, 'economy', -size * 0.1);
    s.hidden = round1(size * 0.2);
    s.chronicle.bursts += 1;
    return { kind: 'shock', key: 'hidden_burst', turn: s.turn, data: { size: Math.round(size) } };
  }
  return null;
}

export function censorshipRange(state: GameState): [number, number] {
  if (state.censorshipSet) return [state.censorship, state.censorship];
  return [Math.max(0, state.censorship - INFO.step), Math.min(100, state.censorship + INFO.step)];
}

/** Turn the censors up or down, once per quarter, by at most INFO.step. */
export function setCensorship(state: GameState, level: number): GameState {
  if (state.phase !== 'turn' && state.phase !== 'plan') return state;
  const [lo, hi] = censorshipRange(state);
  const v = Math.round(clamp(level, lo, hi));
  if (v === state.censorship) return state;
  return { ...state, censorship: v, censorshipSet: true };
}

// ------------------------------------------------------------------ the Taiwan and US track

function standoff(s: GameState, rng: Rng, key: string): NewsItem {
  const won = rng.chance(0.15 + (s.strait.deterrence / 100) * 0.7);
  if (won) {
    bump(s, 'power', 4);
    bump(s, 'military', 3);
    bump(s, 'mood', 3);
    s.strait.tension = clamp(s.strait.tension - 12);
    s.chronicle.standoffsWon += 1;
  } else {
    // A back channel and stockpiles absorb part of the damage.
    const k = 1 - lossCushion(s);
    bump(s, 'international', -5 * k);
    bump(s, 'economy', -5 * k);
    bump(s, 'power', -4 * k);
    s.strait.tension = clamp(s.strait.tension - 5);
    s.strait.deterrence = clamp(s.strait.deterrence - 8 * k);
    s.chronicle.standoffsLost += 1;
  }
  return { kind: 'shock', key: `${key}_${won ? 'won' : 'lost'}`, turn: s.turn };
}

/** Tension settles toward your posture; high tension costs trade and standing; crises test deterrence. */
export function straitQuarter(s: GameState, rng: Rng): NewsItem[] {
  const news: NewsItem[] = [];
  const st = s.strait;
  st.tension = round1(clamp(st.tension + (STRAIT.target[st.posture] - st.tension) * STRAIT.pull));
  st.deterrence = round1(clamp(st.deterrence + STRAIT.credibility[st.posture] + (s.meters.military - 50) * 0.02));
  if (st.tension > STRAIT.painFloor) {
    const over = st.tension - STRAIT.painFloor;
    bump(s, 'international', -over * 0.025);
    bump(s, 'economy', -over * 0.02 * (1 - lossCushion(s, true)));
    bump(s, 'mood', over * 0.01);
  }
  if (st.posture === 'escalation') {
    for (const b of ['pla', 'security'] as BlocKey[]) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + 1, -100, 100));
  } else if (st.posture === 'patience') {
    s.blocs.pla.attitude = Math.round(clamp(s.blocs.pla.attitude - 1, -100, 100));
  }
  const flash = FLASHPOINTS.find((f) => f.turn === s.turn);
  if (flash && !flashSuppressed(s, flash.id)) {
    st.tension = round1(clamp(st.tension + flash.tension));
    news.push({ kind: 'shock', key: flash.id, turn: s.turn });
  }
  const chance = (Math.max(0, st.tension - STRAIT.crisisFloor) / STRAIT.crisisSpread) * crisisDamping(s);
  if (s.phase !== 'prologue' && rng.chance(chance)) news.push(standoff(s, rng, 'strait_crisis'));
  return news;
}

export function setPosture(state: GameState, posture: Posture): GameState {
  if (state.strait.posture === posture) return state;
  return { ...state, strait: { ...state.strait, posture } };
}

// ------------------------------------------------------------------ succession

export function successionCoupTerm(state: GameState): number {
  const sc = state.succession;
  if (sc.status === 'named') return -SUCCESSION.heirCoupRelief;
  return sc.anxiety * SUCCESSION.anxietyCoup;
}

export function successionQuarter(s: GameState): NewsItem | null {
  const sc = s.succession;
  if (sc.status === 'named' && sc.heirBloc) {
    const ambition = heirCandidate(sc.heirId)?.ambition ?? 1;
    sc.heirPower = round1(clamp(sc.heirPower + (SUCCESSION.heirGrowth + s.blocs[sc.heirBloc].strength / 20) * ambition));
    sc.anxiety = round1(clamp(sc.anxiety - 3));
    bump(s, 'power', -sc.heirPower * SUCCESSION.heirDrain);
    if (sc.heirPower >= SUCCESSION.challengeAt && sc.heirPower > s.meters.power) {
      bump(s, 'power', -6);
      s.blocs[sc.heirBloc].strength += 2;
      for (const b of ['elders', 'tuanpai'] as BlocKey[]) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + 4, -100, 100));
      sc.heirPower = round1(sc.heirPower - 10);
      return { kind: 'shock', key: 'heir_challenge', turn: s.turn };
    }
    return null;
  }
  const tier = s.turn >= SUCCESSION.anxietyFrom[1] ? 2 : s.turn >= SUCCESSION.anxietyFrom[0] ? 1 : 0;
  sc.anxiety = round1(clamp(sc.anxiety + SUCCESSION.anxiety[tier] + (sc.status === 'removed' ? 0.5 : 0)));
  s.blocs.elders.attitude = Math.round(clamp(s.blocs.elders.attitude - sc.anxiety * 0.03, -100, 100));
  return null;
}

const DEFAULT_HEIR: Partial<Record<BlocKey, string>> = { xi: 'chen_miner', tuanpai: 'hu_chunhua', jiang: 'han_zheng', princelings: 'liu_yuan' };

/** Apply an `heir` outcome: name a candidate (or the default candidate of a bloc), or leave the question open. */
export function applyHeir(s: GameState, heir: string) {
  if (heir === 'open') {
    s.succession = { ...s.succession, status: s.succession.status === 'removed' ? 'removed' : 'open', heirBloc: null, heirId: null, heirPower: 0 };
    return;
  }
  const c = heirCandidate(heir) ?? heirCandidate(DEFAULT_HEIR[heir as BlocKey]);
  if (!c) return;
  s.succession = {
    ...s.succession,
    status: 'named',
    heirBloc: c.bloc,
    heirId: c.id,
    heirPower: c.bloc === 'xi' ? 5 : 10,
    anxiety: Math.max(0, s.succession.anxiety - 20 - c.reassurance),
  };
}

/** Candidates you can name now: in office at this date and not one you already removed. */
export function heirChoices(state: GameState): HeirCandidate[] {
  const removed = state.succession.removedIds ?? [];
  const provincial = provincialHeirs(state).map((c) => heirCandidate(c.id)!).filter(Boolean);
  return [...availableHeirs(state.turn), ...provincial].filter((c) => !removed.includes(c.id));
}

export function canNameHeir(state: GameState, id?: string): boolean {
  if (!(state.phase === 'turn' || state.phase === 'plan') || state.succession.status === 'named' || state.capital < SUCCESSION.nameCost) return false;
  return id === undefined || heirChoices(state).some((c) => c.id === id);
}

/** Name a successor. One from your own network is safer for you; one from another bloc calms the Party more. */
export function nameHeir(state: GameState, id: string): GameState {
  const c = heirCandidate(id) ?? heirCandidate(DEFAULT_HEIR[id as BlocKey]);
  if (!c || !canNameHeir(state, c.id)) return state;
  const s = structuredClone(state);
  s.capital -= SUCCESSION.nameCost;
  applyHeir(s, c.id);
  if (c.bloc !== 'xi') {
    s.succession.anxiety = Math.max(0, s.succession.anxiety - 15);
    s.blocs[c.bloc].attitude = Math.round(clamp(s.blocs[c.bloc].attitude + 15, -100, 100));
    s.blocs.elders.attitude = Math.round(clamp(s.blocs.elders.attitude + 10, -100, 100));
  } else {
    for (const b of BLOCS) if (b !== 'xi') s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude - 2, -100, 100));
  }
  s.pending.push({ kind: 'action', key: 'heir_named', turn: s.turn, data: { bloc: c.bloc, heir: c.id } });
  return s;
}

export function canRemoveHeir(state: GameState): boolean {
  return (state.phase === 'turn' || state.phase === 'plan') && state.succession.status === 'named' && state.capital >= SUCCESSION.removeCost;
}

/** Remove the heir you named. You keep the throne; the Party learns that nobody is safe. */
export function removeHeir(state: GameState): GameState {
  if (!canRemoveHeir(state)) return state;
  const s = structuredClone(state);
  const bloc = s.succession.heirBloc as BlocKey;
  s.capital -= SUCCESSION.removeCost;
  s.backlash += SUCCESSION.removeBacklash;
  s.blocs[bloc].attitude = Math.round(clamp(s.blocs[bloc].attitude - 25, -100, 100));
  s.blocs[bloc].strength = Math.max(1, s.blocs[bloc].strength - 3);
  s.meters.power = round1(clamp(s.meters.power + 6));
  const heir = s.succession.heirId ?? '';
  s.succession = {
    status: 'removed',
    heirBloc: null,
    heirId: null,
    heirPower: 0,
    anxiety: clamp(s.succession.anxiety + 40),
    removedIds: [...(s.succession.removedIds ?? []), heir],
  };
  s.chronicle.heirsRemoved += 1;
  s.pending.push({ kind: 'action', key: 'heir_removed', turn: s.turn, data: { bloc, heir } });
  return s;
}

// ------------------------------------------------------------------ dossiers

/** Inspectors' work each quarter: evidence on every rival bloc, more on the focus. Returns news of new notes. */
export function dossierQuarter(s: GameState): NewsItem[] {
  const news: NewsItem[] = [];
  for (const b of BLOCS) {
    if (b === 'xi') continue;
    let gain = s.organs.ccdi ? DOSSIER.sweep : 0;
    if (s.dossierFocus === b) gain += s.organs.ccdi ? DOSSIER.focus : DOSSIER.focusNoCcdi;
    if (!gain) continue;
    s.blocs[b].dirt = Math.round(clamp(s.blocs[b].dirt + gain));
    const before = notesOpen(s, b);
    s.fileDepth = { ...s.fileDepth, [b]: (s.fileDepth?.[b] ?? 0) + gain };
    const item = newNotesNews(s, b, before);
    if (item) news.push(item);
  }
  return news;
}

/** How many of a bloc's inspectors' notes are open. Never goes down. */
export function notesOpen(state: GameState, bloc: BlocKey): number {
  const depth = (state.fileDepth?.[bloc] ?? 0) + (state.investigations?.[bloc] ?? 0) * NOTES.perInvestigation;
  return NOTES.ladder.filter((at) => at <= depth).length;
}

/** Depth still needed to open the next note, or null when the file is complete. */
export function nextNoteIn(state: GameState, bloc: BlocKey): number | null {
  const depth = (state.fileDepth?.[bloc] ?? 0) + (state.investigations?.[bloc] ?? 0) * NOTES.perInvestigation;
  const next = NOTES.ladder.find((at) => at > depth);
  return next === undefined ? null : Math.ceil(next - depth);
}

/** A news line when a bloc's file gained notes since `before`. */
export function newNotesNews(s: GameState, bloc: BlocKey, before: number): NewsItem | null {
  const n = notesOpen(s, bloc) - before;
  return n > 0 ? { kind: 'action', key: 'dossier_note', turn: s.turn, data: { bloc, n } } : null;
}

export function setDossierFocus(state: GameState, bloc: BlocKey | null): GameState {
  if (bloc === 'xi') return state;
  return { ...state, dossierFocus: bloc };
}

/** Whether striking this bloc now would look premature, or come too soon after the last strike. */
export function strikeRisks(state: GameState, bloc: BlocKey): { premature: boolean; tooSoon: boolean } {
  return {
    premature: state.blocs[bloc].dirt < DOSSIER.premature,
    tooSoon: state.strikeTurns.some((t) => state.turn - t < DOSSIER.window),
  };
}

/** Evidence or investigations needed to open each section of a dossier. */
export const DOSSIER_SECTIONS = {
  figures: { dirt: 40, investigations: 1 },
  cases: { dirt: 55, investigations: 1 },
  /** Notes open one by one with the inspectors' work (see notesOpen); this is only the old section gate. */
  notes: { dirt: Infinity, investigations: Infinity },
} as const;
export type DossierSection = keyof typeof DOSSIER_SECTIONS;

/** Which sections of a bloc's dossier the inspectors have filled in. The overview is always open. */
export function dossierAccess(state: GameState, bloc: BlocKey): Record<DossierSection, boolean> {
  const dirt = state.blocs[bloc].dirt;
  const n = state.investigations?.[bloc] ?? 0;
  const open = (k: DossierSection) => dirt >= DOSSIER_SECTIONS[k].dirt || n >= DOSSIER_SECTIONS[k].investigations;
  return { figures: open('figures'), cases: open('cases'), notes: notesOpen(state, bloc) > 0 };
}

/** Entries already public by the game's current year. */
export function publicEntries<T extends { year?: number }>(state: GameState, entries: T[]): T[] {
  const year = turnToDate(Math.max(0, state.turn)).year;
  return entries.filter((e) => (e.year ?? 0) <= year);
}
