// The National Development and Reform Commission: growth targets, stimulus, property, big projects and the
// slow pressures underneath. Pure functions on a cloned state, like the other quarterly systems.
//
// Local debt is one national pile (`economy.localDebt`), handled like the censors' "out of view" pile: it grows
// quietly and can burst as an LGFV crisis. Everything that adds to it goes through `addLocalDebt`, which also
// passes the change on to the provinces' own debt (provinces.ts), spread evenly or to one named province.
import type { Rng } from './rng';
import { turnToDate } from './calendar';
import { BLOCS, REGIONS } from './types';
import type { AxisEffects, BlocEffects, Effects, GameState, MeterKey, NewsItem, RegionEffects } from './types';
import {
  CHILL, DEMOGRAPHICS, GROWTH, LOCAL_DEBT, OVERCAPACITY, PROJECTS, PROPERTY, PROPERTY_REACTION, RESILIENCE, STIMULUS,
  STIMULUS_CUT_SOES, STIMULUS_STEP_REACTION, TARGET_REACTION, YOUTH, projectDef,
} from '../content/economy';
import type { GrowthTarget, ProjectDef, PropertyLine } from '../content/economy';
import { STRAIT } from '../content/statecraft';
import { addProvincialDebt } from './provinces';
import { PROVINCES } from '../content/provinces';
import type { ProvinceKey } from '../content/provinces';

export interface ProjectState {
  /** Turn launched. */
  started: number;
  done: boolean;
  outcome?: 'success' | 'white_elephant';
}

export interface EconomyState {
  target: GrowthTarget;
  /** 0..100: infrastructure and credit spending. */
  stimulus: number;
  property: PropertyLine;
  /** 0..100: local government financing vehicle debt, kept off the books. */
  localDebt: number;
  /** 0..100: how leveraged the property sector is. */
  leverage: number;
  /** Last quarter's growth as reported, and as it really was (annual rates, percent). */
  growth: number;
  trueGrowth: number;
  /** Reported figures so far this year. The target is judged on their average each Q4. */
  yearGrowth: number[];
  /** Youth unemployment, percent. */
  youth: number;
  /** Whether you stopped publishing the youth unemployment figure. */
  youthHidden: boolean;
  /** 0..100: steel, solar and cement gluts. */
  overcapacity: number;
  dumping: boolean;
  /** 0..100 each. */
  selfReliance: number;
  dualCirculation: number;
  commonProsperity: number;
  /** 0..100: private-sector fear after a crackdown. Decays. */
  chill: number;
  projects: Record<string, ProjectState>;
  /** Turn on which each dial was last changed. */
  setOn: { target?: number; stimulus?: number; property?: number };
  /** Where the stimulus dial stood before this quarter's change: it can move one step from there. */
  stimulusFrom?: number;
  record: { hits: number; misses: number; crises: number; crashes: number };
}

export function economyDefaults(): EconomyState {
  return {
    target: 'around5',
    stimulus: STIMULUS.start,
    property: 'prop',
    localDebt: LOCAL_DEBT.start,
    leverage: PROPERTY.start,
    growth: 7.8,
    trueGrowth: 7.8,
    yearGrowth: [],
    youth: 10,
    youthHidden: false,
    overcapacity: OVERCAPACITY.start,
    dumping: false,
    selfReliance: 10,
    dualCirculation: 0,
    commonProsperity: 0,
    chill: 0,
    projects: {},
    setOn: {},
    record: { hits: 0, misses: 0, crises: 0, crashes: 0 },
  };
}

/** The state's economy, filled in for older saves. */
export function econ(state: GameState): EconomyState {
  return state.economy ?? economyDefaults();
}

const clamp = (v: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, v));
const round1 = (v: number) => Math.round(v * 10) / 10;
const round2 = (v: number) => Math.round(v * 100) / 100;

function bump(s: GameState, meter: MeterKey, d: number) {
  if (d) s.meters[meter] = round1(clamp(s.meters[meter] + d));
}
function bumpAll(s: GameState, e: Effects = {}) {
  for (const k of Object.keys(e) as MeterKey[]) bump(s, k, e[k] ?? 0);
}
function blocsShift(s: GameState, e: BlocEffects = {}, scale = 1) {
  for (const b of BLOCS) {
    const d = ((e[b] ?? 0) + (b !== 'xi' ? e.others ?? 0 : 0) + (e.all ?? 0)) * scale;
    if (d) s.blocs[b].attitude = Math.round(clamp(s.blocs[b].attitude + d, -100, 100));
  }
}
function axesShift(s: GameState, e: AxisEffects = {}, scale = 1) {
  for (const k of Object.keys(e) as (keyof AxisEffects)[]) s.axes[k] = Math.round(clamp(s.axes[k] + (e[k] ?? 0) * scale, -100, 100));
}
function regionsShift(s: GameState, e: RegionEffects = {}) {
  for (const r of REGIONS) {
    const d = (e[r] ?? 0) + (e.all ?? 0);
    if (d) s.regions[r] = Math.round(clamp(s.regions[r] + d));
  }
}

/**
 * Add to (or pay down) local government debt. The national pile moves by `amount`, and the provinces' own debt
 * moves by `LOCAL_DEBT.provincialShare` of it: spread evenly across every province, or, when one is named, all
 * in that province (so the provincial average moves by the same amount either way).
 */
export function addLocalDebt(s: GameState, amount: number, province?: string) {
  const before = s.economy.localDebt;
  s.economy.localDebt = round1(clamp(before + amount));
  mirrorToProvinces(s, s.economy.localDebt - before, province);
}

/** Pass a change in the national pile on to the provinces. */
function mirrorToProvinces(s: GameState, change: number, province?: string) {
  if (!change || !s.provinces) return;
  const delta = change * LOCAL_DEBT.provincialShare;
  if (province && (PROVINCES as readonly string[]).includes(province)) addProvincialDebt(s, delta * PROVINCES.length, [province as ProvinceKey]);
  else addProvincialDebt(s, delta);
}

// ------------------------------------------------------------------ growth

export function trendGrowth(turn: number): number {
  const year = turnToDate(Math.max(0, turn)).year;
  return Math.max(GROWTH.trendFloor, GROWTH.trendStart - GROWTH.trendFall * (year - 2012));
}

export function demographicDrag(state: GameState): number {
  const year = turnToDate(Math.max(0, state.turn)).year;
  if (year < DEMOGRAPHICS.from) return 0;
  const drag = Math.min(DEMOGRAPHICS.max, DEMOGRAPHICS.perYear * (year - DEMOGRAPHICS.from + 1));
  return drag * (econ(state).projects.three_child ? 1 - DEMOGRAPHICS.threeChildOffset : 1);
}

/** Underlying growth this quarter, before local officials massage the figures. */
export function trueGrowth(state: GameState): number {
  const e = econ(state);
  const g =
    trendGrowth(state.turn) +
    (state.meters.economy - 50) * GROWTH.meterWeight +
    ((e.stimulus - STIMULUS.start) / 100) * STIMULUS.growth +
    PROPERTY.growth[e.property] -
    e.chill * CHILL.growth -
    Math.max(0, e.overcapacity - OVERCAPACITY.dragFloor) * OVERCAPACITY.drag -
    demographicDrag(state);
  return round1(Math.max(-2, g));
}

/** Share of trade-war damage you are insulated from. */
export function resilience(state: GameState): number {
  const e = econ(state);
  return (e.selfReliance / 100) * RESILIENCE.selfReliance + (e.dualCirculation / 100) * RESILIENCE.dualCirculation;
}

/** Shocks whose economic damage self-reliance and dual circulation soften. */
const TRADE_SHOCKS = ['trade_war', 'sanctions'];

/** Called after a random shock lands: give back the share of its damage your resilience absorbs. */
export function cushionShock(s: GameState, shockId: string, effects: Effects) {
  if (!TRADE_SHOCKS.includes(shockId) || !s.economy) return;
  const hit = Math.min(0, effects.economy ?? 0);
  bump(s, 'economy', -hit * resilience(s));
}

// ------------------------------------------------------------------ dials

export function canSetDial(state: GameState, dial: 'target' | 'stimulus' | 'property'): boolean {
  if (state.phase !== 'turn' && state.phase !== 'plan') return false;
  // Growth targets are announced at the Two Sessions each March. A new Five-Year Plan can reset one at any time.
  if (dial === 'target' && state.phase === 'turn' && turnToDate(state.turn).quarter !== 1) return false;
  return true;
}

function withEconomy(state: GameState, fn: (s: GameState) => void): GameState {
  const s = structuredClone(state);
  s.economy = { ...economyDefaults(), ...s.economy };
  fn(s);
  return s;
}

/** Faction and axis reactions are the difference between the new setting's reaction and the old one's, so changing your mind nets out. */
export function setGrowthTarget(state: GameState, target: GrowthTarget): GameState {
  if (!canSetDial(state, 'target') || econ(state).target === target) return state;
  return withEconomy(state, (s) => {
    blocsShift(s, TARGET_REACTION[s.economy.target].blocs, -1);
    blocsShift(s, TARGET_REACTION[target].blocs);
    s.economy.target = target;
    s.economy.setOn.target = s.turn;
  });
}

/** The stimulus dial can move up to one step from where it stood at the start of the quarter (or plan). */
export function stimulusRange(state: GameState): [number, number] {
  const e = econ(state);
  const anchor = e.setOn.stimulus === state.turn && e.stimulusFrom !== undefined ? e.stimulusFrom : e.stimulus;
  return [Math.max(0, anchor - STIMULUS.step), Math.min(100, anchor + STIMULUS.step)];
}

/** Bloc and axis reaction to moving the stimulus dial from `from` to `to`. Whole steps only, so rounding never drifts. */
function stimulusReaction(s: GameState, from: number, to: number, sign: 1 | -1) {
  const steps = Math.round((to - from) / STIMULUS.step);
  if (!steps) return;
  blocsShift(s, STIMULUS_STEP_REACTION.blocs, steps * sign);
  axesShift(s, STIMULUS_STEP_REACTION.axes, steps * sign);
  if (steps < 0) blocsShift(s, { security: STIMULUS_CUT_SOES }, -steps * sign);
}

export function setStimulus(state: GameState, level: number): GameState {
  if (!canSetDial(state, 'stimulus')) return state;
  const [lo, hi] = stimulusRange(state);
  const v = Math.round(clamp(Math.round(level / STIMULUS.step) * STIMULUS.step, lo, hi));
  const cur = econ(state).stimulus;
  if (v === cur) return state;
  return withEconomy(state, (s) => {
    const e = s.economy;
    const from = e.setOn.stimulus === s.turn && e.stimulusFrom !== undefined ? e.stimulusFrom : cur;
    stimulusReaction(s, from, cur, -1);
    stimulusReaction(s, from, v, 1);
    e.stimulusFrom = from;
    e.stimulus = v;
    e.setOn.stimulus = s.turn;
  });
}

export function setProperty(state: GameState, line: PropertyLine): GameState {
  if (!canSetDial(state, 'property') || econ(state).property === line) return state;
  return withEconomy(state, (s) => {
    const old = PROPERTY_REACTION[s.economy.property];
    blocsShift(s, old.blocs, -1);
    axesShift(s, old.axes, -1);
    blocsShift(s, PROPERTY_REACTION[line].blocs);
    axesShift(s, PROPERTY_REACTION[line].axes);
    s.economy.property = line;
    s.economy.setOn.property = s.turn;
  });
}

/** Stop (or resume) publishing the youth unemployment figure. */
export function setYouthHidden(state: GameState, hidden: boolean): GameState {
  if ((state.phase !== 'turn' && state.phase !== 'plan') || econ(state).youthHidden === hidden) return state;
  return withEconomy(state, (s) => {
    s.economy.youthHidden = hidden;
    // Resuming publication comes with a new method that leaves out students, as in 2024.
    if (!hidden) s.economy.youth = round1(Math.max(5, s.economy.youth - 3));
    axesShift(s, { politics: hidden ? 3 : -2 });
    s.pending.push({ kind: 'action', key: hidden ? 'youth_hidden' : 'youth_published', turn: s.turn });
  });
}

/** Sell the glut abroad, or keep it at home. */
export function setDumping(state: GameState, dumping: boolean): GameState {
  if ((state.phase !== 'turn' && state.phase !== 'plan') || econ(state).dumping === dumping) return state;
  return withEconomy(state, (s) => {
    s.economy.dumping = dumping;
    blocsShift(s, dumping ? { security: 3, jiang: -2 } : { security: -2 });
  });
}

// ------------------------------------------------------------------ projects

export type ProjectStatus = 'available' | 'locked' | 'building' | 'done' | 'cooldown' | 'poor';

export function projectStatus(state: GameState, id: string): ProjectStatus {
  const def = projectDef(id);
  if (!def) return 'locked';
  const p = econ(state).projects[id];
  if (p && !p.done) return 'building';
  if (p && p.done && !def.cooldown) return 'done';
  if (p && def.cooldown && state.turn - p.started < def.cooldown) return 'cooldown';
  if (state.turn < def.from) return 'locked';
  if (state.capital < def.capital) return 'poor';
  return 'available';
}

export function canLaunch(state: GameState, id: string): boolean {
  return (state.phase === 'turn' || state.phase === 'plan') && projectStatus(state, id) === 'available';
}

/** Quarters left before a project pays off. */
export function quartersLeft(state: GameState, id: string): number {
  const def = projectDef(id);
  const p = econ(state).projects[id];
  if (!def || !p || p.done) return 0;
  return Math.max(0, p.started + def.build - state.turn);
}

export function launchProject(state: GameState, id: string): GameState {
  const def = projectDef(id);
  if (!def || !canLaunch(state, id)) return state;
  return withEconomy(state, (s) => {
    const before = { ...s.meters };
    const l = def.launch;
    s.capital -= def.capital;
    bumpAll(s, l.effects);
    blocsShift(s, l.blocs);
    axesShift(s, l.axes);
    regionsShift(s, l.regions);
    if (l.debt) addLocalDebt(s, l.debt);
    if (l.chill) s.economy.chill = clamp(s.economy.chill + l.chill);
    if (l.commonProsperity) s.economy.commonProsperity = clamp(s.economy.commonProsperity + l.commonProsperity);
    if (l.youth) s.economy.youth = round1(Math.max(5, s.economy.youth + l.youth));
    s.economy.projects = { ...s.economy.projects, [id]: { started: s.turn, done: def.build === 0 } };
    const deltas: Effects = {};
    for (const k of Object.keys(before) as MeterKey[]) if (s.meters[k] !== before[k]) deltas[k] = round1(s.meters[k] - before[k]);
    s.pending.push({ kind: 'action', key: `ndrc_${id}`, turn: s.turn, deltas });
  });
}

function progressProjects(s: GameState, rng: Rng, news: NewsItem[]) {
  const e = s.economy;
  for (const def of PROJECTS) {
    const p = e.projects[def.id];
    if (!p || p.done) continue;
    applyPerQuarter(s, def);
    if (s.turn - p.started + 1 < def.build) continue;
    const elephant = !!def.whiteElephant && rng.chance(def.whiteElephant.chance);
    const out = elephant ? def.whiteElephant! : def.payoff ?? {};
    bumpAll(s, out.effects);
    if (out.debt) addLocalDebt(s, out.debt);
    e.projects[def.id] = { ...p, done: true, outcome: elephant ? 'white_elephant' : 'success' };
    news.push({ kind: 'shock', key: `ndrc_${def.id}_${elephant ? 'white_elephant' : 'done'}`, turn: s.turn });
  }
}

function applyPerQuarter(s: GameState, def: ProjectDef) {
  const q = def.perQuarter;
  if (!q) return;
  const e = s.economy;
  if (q.selfReliance) e.selfReliance = round1(clamp(e.selfReliance + q.selfReliance));
  if (q.dualCirculation) e.dualCirculation = round1(clamp(e.dualCirculation + q.dualCirculation));
  if (q.overcapacity) e.overcapacity = round1(clamp(e.overcapacity + q.overcapacity));
}

// ------------------------------------------------------------------ the quarter

/** Whether this year's reported growth met the target, given the figures so far. */
export function targetMet(target: GrowthTarget, average: number): boolean {
  return average >= GROWTH.target[target] - GROWTH.tolerance[target];
}

/** The economy's quarter. Runs before information control, so the censors can hide part of the damage. */
export function economyQuarter(s: GameState, rng: Rng): NewsItem[] {
  if (s.phase === 'prologue') return [];
  s.economy = { ...economyDefaults(), ...s.economy };
  const e = s.economy;
  const news: NewsItem[] = [];
  const { quarter } = turnToDate(s.turn);

  // Growth, and the figures local officials borrow into existence to hit the target.
  const real = trueGrowth(s);
  const gap = GROWTH.target[e.target] - real;
  const fudge = gap > 0 ? Math.min(gap, GROWTH.fudgeMax) : 0;
  if (fudge > 0) addLocalDebt(s, fudge * GROWTH.fudgeDebt);
  e.trueGrowth = real;
  e.growth = round1(real + fudge);
  e.yearGrowth = [...e.yearGrowth, e.growth];
  if (quarter === 4) {
    const avg = e.yearGrowth.reduce((a, b) => a + b, 0) / e.yearGrowth.length;
    const hit = targetMet(e.target, avg);
    if (hit) {
      bump(s, 'power', GROWTH.hitPower[e.target]);
      e.record.hits += 1;
    } else {
      bump(s, 'power', GROWTH.missPower);
      bump(s, 'mood', GROWTH.missMood);
      e.record.misses += 1;
    }
    news.push({ kind: 'shock', key: hit ? 'growth_hit' : 'growth_miss', turn: s.turn, data: { growth: round1(avg), target: GROWTH.target[e.target] } });
    e.yearGrowth = [];
  }

  // Stimulus: growth now, debt later.
  const c = e.stimulus / 100;
  bump(s, 'economy', ((e.stimulus - STIMULUS.start) / 100) * STIMULUS.economy);
  addLocalDebt(s, c * STIMULUS.debt - (e.stimulus < STIMULUS.disciplineBelow ? STIMULUS.paydown : 0));
  e.overcapacity = round1(clamp(e.overcapacity + c * STIMULUS.overcapacity - OVERCAPACITY.absorb));

  // Property.
  e.leverage = round1(clamp(e.leverage + PROPERTY.leverage[e.property]));
  const crashChance =
    (e.property === 'redlines' ? Math.max(0, e.leverage - PROPERTY.crashFloor) / PROPERTY.crashSpread : 0) +
    Math.max(0, e.leverage - PROPERTY.bubbleFloor) / PROPERTY.bubbleSpread;
  if (rng.chance(crashChance)) {
    bump(s, 'economy', PROPERTY.crash.economy);
    bump(s, 'mood', PROPERTY.crash.mood);
    addLocalDebt(s, PROPERTY.crash.debt);
    e.leverage = round1(clamp(e.leverage + PROPERTY.crash.leverage));
    e.record.crashes += 1;
    news.push({ kind: 'shock', key: 'property_crash', turn: s.turn });
  }

  // Local debt grows out of sight and can burst.
  if (e.localDebt > LOCAL_DEBT.interestFloor) addLocalDebt(s, e.localDebt * LOCAL_DEBT.interest - e.localDebt);
  addLocalDebt(s, -LOCAL_DEBT.writeOff);
  const burstChance = Math.max(0, e.localDebt - LOCAL_DEBT.burstFloor) / LOCAL_DEBT.burstSpread;
  if (e.localDebt >= LOCAL_DEBT.forced || rng.chance(burstChance)) {
    const size = e.localDebt;
    bump(s, 'economy', -size * LOCAL_DEBT.burst.economy);
    bump(s, 'mood', -size * LOCAL_DEBT.burst.mood);
    bump(s, 'power', -size * LOCAL_DEBT.burst.power);
    addLocalDebt(s, size * LOCAL_DEBT.remains - size);
    e.record.crises += 1;
    blocsShift(s, { tuanpai: -3 });
    news.push({ kind: 'shock', key: 'lgfv_crisis', turn: s.turn, data: { size: Math.round(size) } });
  }

  // Youth unemployment follows real growth, not the reported figure.
  const glut = s.turn >= YOUTH.glutFrom ? YOUTH.glut : 0;
  const youthTarget = clamp(YOUTH.base + (7 - real) * YOUTH.slope + glut, 5, YOUTH.max);
  e.youth = round1(e.youth + (youthTarget - e.youth) * 0.5);
  const pain = Math.max(0, e.youth - YOUTH.painFloor) * YOUTH.pain;
  if (e.youthHidden) {
    bump(s, 'mood', -pain * (1 - YOUTH.hideShare));
    s.hidden = round1(clamp(s.hidden + pain * YOUTH.hideShare * 1.5));
  } else {
    bump(s, 'mood', -pain);
  }

  // Overcapacity: sold abroad, it props up factories and invites tariffs.
  if (e.dumping && e.overcapacity > 10) {
    bump(s, 'economy', OVERCAPACITY.dumpEconomy * (e.overcapacity / 50));
    e.overcapacity = round1(clamp(e.overcapacity - OVERCAPACITY.dumpRelief));
    if (rng.chance(OVERCAPACITY.tariffChance * (e.overcapacity / 50))) {
      const t = OVERCAPACITY.tariff;
      bump(s, 'economy', t.economy * (1 - resilience(s)));
      regionsShift(s, { europe: t.europe, americas: t.americas });
      news.push({ kind: 'shock', key: 'antidumping_tariffs', turn: s.turn });
    }
  }

  progressProjects(s, rng, news);

  // Self-reliance and dual circulation soften the trade pain of high cross-strait tension.
  if (s.strait.tension > STRAIT.painFloor) bump(s, 'economy', (s.strait.tension - STRAIT.painFloor) * 0.02 * resilience(s));
  // Common prosperity keeps the public on side, slowly.
  bump(s, 'mood', e.commonProsperity * 0.004);
  e.chill = round2(e.chill * (1 - CHILL.decay));
  return news;
}

/** A rough word for the debt pile. Like the censors' pile, your reports cannot say exactly how much. */
export function debtLevel(debt: number): 'low' | 'mid' | 'high' {
  return debt < 35 ? 'low' : debt < 55 ? 'mid' : 'high';
}
