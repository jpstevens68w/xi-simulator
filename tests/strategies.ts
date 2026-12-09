import type { EndYear } from '../src/engine/calendar';
import { canNameHeir, nameHeir, setDossierFocus, strikeRisks } from '../src/engine/statecraft';
import { answersPhone } from '../src/engine/phone';
import { AXES, BLOCS, METERS } from '../src/engine/types';
import type { Axes, GameState } from '../src/engine/types';
import {
  acknowledgeReport, applyEffects, appoint, availableChoices, canAppoint, canPurge, chooseOption, endTurn, findEvent, finishPrologue,
  newGame, phoneCall, purge, resolveVote, forecast, coupRisk,
} from '../src/engine/game';
import { defaultContent } from '../src/engine/content';
import { ORGANS, REGIONS } from '../src/engine/types';
import { leaseBlock, moveBlock, regionMove, russiaBlock, setRussia, setTone, signLease, takeMove } from '../src/engine/diplomacy';
import { LEASES, MOVES } from '../src/content/diplomacy';
import { canTakeStraitAction, straitAction, takeStraitAction } from '../src/engine/taiwan';
import { canLaunch, launchProject, setGrowthTarget, setProperty, setStimulus, trendGrowth } from '../src/engine/economy';
import { appointSecretary, bossOf, canAppointSecretary, reserveCadres } from '../src/engine/provinces';
import { PROVINCES, PROVINCE_DEFS } from '../src/content/provinces';

export type Picker = (s: GameState, eventId: string) => string;
export type Planner = (s: GameState) => Axes;
export type VotePolicy = (s: GameState) => 'consensus' | 'force';
export type Actor = (s: GameState) => GameState;

let lcg = 1;
export const randomPicker = (seed: number): Picker => {
  lcg = seed + 1;
  return (s, id) => {
    const cs = availableChoices(findEvent(id)!, s);
    lcg = (lcg * 1103515245 + 12345) >>> 0;
    return cs[lcg % cs.length].id;
  };
};

const minAfter = (s: GameState, c: { effects?: Record<string, number> }) => {
  const m = applyEffects(s.meters, c.effects ?? {});
  return Math.min(...METERS.map((k) => m[k]));
};
export const carefulPicker: Picker = (s, id) => {
  const cs = availableChoices(findEvent(id)!, s);
  let best = cs[0], bestV = -1e9;
  for (const c of cs) {
    const v = minAfter(s, c as never) + Object.values(c.effects ?? {}).reduce((a, b) => a + (b ?? 0), 0) * 0.05;
    if (v > bestV) { bestV = v; best = c; }
  }
  return best.id;
};
/** Prefer choices that earn milestone/legacy flags, then protect the weakest meter. */
export const ambitiousPicker: Picker = (s, id) => {
  const cs = availableChoices(findEvent(id)!, s);
  let best = cs[0], bestV = -1e9;
  for (const c of cs) {
    const flagValue = (c.setFlags ?? []).reduce((a, f) => a + (defaultContent.milestones[f] ?? 0) + Object.values(defaultContent.legacy[f] ?? {}).reduce((x, y) => x + (y ?? 0), 0), 0);
    const v = flagValue * 3 + minAfter(s, c as never);
    if (v > bestV) { bestV = v; best = c; }
  }
  return best.id;
};
/** Pick the option that most raises the given axis (e.g. always Leninist). */
export const axisPicker = (axis: (typeof AXES)[number], dir = 1): Picker => (s, id) => {
  const cs = availableChoices(findEvent(id)!, s);
  return cs.slice().sort((a, b) => dir * ((b.axes?.[axis] ?? 0) - (a.axes?.[axis] ?? 0)))[0].id;
};

/** Xi's own line, played with care: the most Leninist-and-nationalist option that keeps every meter at `floor` or above. */
export const hardLinePicker = (floor = 20): Picker => (s, id) => {
  const cs = availableChoices(findEvent(id)!, s);
  const ok = cs.filter((c) => minAfter(s, c as never) >= floor);
  if (!ok.length) return carefulPicker(s, id);
  const lean = (c: (typeof cs)[number]) => (c.axes?.politics ?? 0) + (c.axes?.foreign ?? 0);
  return ok.slice().sort((a, b) => lean(b) - lean(a))[0].id;
};

export const preferConsensus: VotePolicy = (s) => (s.vote && s.capital >= s.vote.consensusCost ? 'consensus' : 'force');
export const alwaysForce: VotePolicy = () => 'force';

export const keepAxes: Planner = (s) => s.axes;
/** Try a few axis settings and keep the one with the best worst forecast meter. */
export const balancedPlanner: Planner = (s) => {
  let best = s.axes, bestV = -1e9;
  for (const p of [-30, 0, 30]) for (const e of [-30, 0, 30]) for (const f of [-30, 0, 30]) {
    const axes = { politics: s.axes.politics + p, economics: s.axes.economics + e, foreign: s.axes.foreign + f };
    const fc = forecast({ ...s, axes });
    const v = Math.min(...METERS.map((k) => fc[k])) * 2 + METERS.reduce((a, k) => a + fc[k], 0) / 5;
    if (v > bestV) { bestV = v; best = axes; }
  }
  return best;
};
export const pushPlanner = (d: Partial<Axes>): Planner => (s) => ({ politics: s.axes.politics + (d.politics ?? 0), economics: s.axes.economics + (d.economics ?? 0), foreign: s.axes.foreign + (d.foreign ?? 0) });

/** Uses the red phone on the most hostile bloc, appoints loyalists, and purges when coup risk climbs. */
export const shrewdActor: Actor = (s0) => {
  let s = s0;
  // Red phone: before the votes, buy the quiet of the least friendly faction that still answers, promising to go easy on them.
  const hostile = BLOCS.filter((b) => b !== 'xi' && answersPhone(s, b)).sort((a, b) => s.blocs[a].attitude - s.blocs[b].attitude)[0];
  if (hostile && s.blocs[hostile].attitude < 0) s = phoneCall(s, hostile, 'deal', 'leniency');
  const promised = (b: string) => s.phone.promises.some((p) => p.bloc === b && p.kind === 'leniency');
  const organ = ORGANS.find((o) => canAppoint(s, o));
  if (organ && s.capital > 30) s = appoint(s, organ);
  // A shrewd player builds a file first and strikes at most once a year.
  const richest = BLOCS.filter((b) => b !== 'xi').sort((a, b) => s.blocs[b].dirt - s.blocs[a].dirt)[0];
  if (s.dossierFocus === null && s.organs.ccdi) s = setDossierFocus(s, richest);
  if (coupRisk(s) > 40) {
    // A shrewd player keeps their word.
    const target = BLOCS.filter((b) => b !== 'xi' && !promised(b) && canPurge(s, b) && !strikeRisks(s, b).premature && !strikeRisks(s, b).tooSoon).sort(
      (a, b) => s.blocs[b].dirt - s.blocs[a].dirt,
    )[0];
    if (target) s = purge(s, target);
  }
  if (s.succession.anxiety > 35 && canNameHeir(s)) s = nameHeir(s, 'chen_miner');
  // In the provinces: unseat rival strongmen, then rotate loyalists into the key posts.
  const loyal = reserveCadres(s).find((c) => c.bloc === 'xi');
  const strongman = PROVINCES.find((p) => s.provinces.map[p].strongman && bossOf(s, p).bloc !== 'xi');
  const key = PROVINCES.find((p) => PROVINCE_DEFS[p].key && bossOf(s, p).bloc !== 'xi');
  const target = strongman ?? (s.capital > 40 ? key : undefined);
  if (loyal && target && canAppointSecretary(s, target, loyal.id)) s = appointSecretary(s, target, loyal.id);
  return ndrcSteward(s);
};

/** A sensible economic manager: targets it can hit, stimulus that shrinks as debt grows, red lines before the bubble bursts. */
export const ndrcSteward: Actor = (s0) => {
  let s = s0;
  const e = s.economy;
  const room = trendGrowth(s.turn) + 0.3;
  s = setGrowthTarget(s, room >= 8 ? 'high' : room >= 7 ? 'mid' : 'around5');
  s = setStimulus(s, e.localDebt > 40 ? e.stimulus - 20 : e.localDebt < 25 ? e.stimulus + 20 : e.stimulus);
  s = setProperty(s, e.leverage > 65 ? 'redlines' : e.leverage < 45 ? 'prop' : 'neutral');
  if (e.localDebt > 45 && s.capital > 30 && canLaunch(s, 'debt_swap')) s = launchProject(s, 'debt_swap');
  for (const id of ['hsr', 'dual_circulation', 'three_child']) if (s.capital > 45 && canLaunch(s, id)) s = launchProject(s, id);
  return s;
};

/** Strikes whenever coup risk is high, without regard to evidence or timing. */
export const recklessActor: Actor = (s0) => {
  let s = s0;
  if (coupRisk(s) > 40) {
    const target = BLOCS.filter((b) => b !== 'xi' && canPurge(s, b)).sort((a, b) => s.blocs[b].dirt - s.blocs[a].dirt)[0];
    if (target) s = purge(s, target);
  }
  return s;
};
export const passiveActor: Actor = (s) => s;

/** Takes Taiwan and US panel actions in order of preference, as many as it may. */
export const straitActor = (ids: string[], keep = 10): Actor => (s0) => {
  let s = s0;
  for (const id of ids) if (s.capital - (straitAction(id)?.cost ?? 0) >= keep && canTakeStraitAction(s, id)) s = takeStraitAction(s, id);
  return s;
};
export const hawkActor = straitActor(['joint_sword', 'air_incursions', 'rare_earths', 'amphibious', 'cut_cables', 'tariffs', 'kinmen_patrols']);
export const doveActor = straitActor(['summit', 'kmt_forum', 'trade_perks', 'hotline', 'influence_ops', 'cips', 'stockpile_oil', 'soybeans']);

/** `_plan` and `_planAct` drove the Five-Year Plan screens, which are gone; kept so the balance table's rows stay the same. */
export function play(seed: number | string, pick: Picker, _plan: Planner = keepAxes, vote: VotePolicy = preferConsensus, act: Actor = passiveActor, _planAct: Actor = passiveActor, endYear: EndYear = 2035): GameState {
  let s = newGame(seed, undefined, endYear);
  for (const id of s.hand) s = chooseOption(s, id, pick(s, id));
  s = finishPrologue(s);
  let guard = 0;
  while (s.phase !== 'ended' && guard++ < 500) {
    s = acknowledgeReport(s);
    if (s.phase === 'turn') {
      s = act(s);
      if (s.phase !== 'turn') break;
      for (const id of s.hand) {
        if (s.phase !== 'turn') break;
        s = chooseOption(s, id, pick(s, id));
        if (s.vote) s = resolveVote(s, vote(s));
      }
      if (s.phase === 'turn') s = endTurn(s);
    } else break;
  }
  return s;
}

/** Works the Foreign Affairs panel every quarter: a soft tone, aid to the weakest region, the UN and cheap oil. */
export const diplomatActor: Actor = (s0) => {
  let s = shrewdActor(s0);
  s = setTone(s, 0);
  const weakest = [...REGIONS].sort((a, b) => s.regions[a] - s.regions[b])[0];
  s = regionMove(s, s.meters.economy > 45 ? 'loan' : 'aid', weakest);
  // Spends capital on diplomacy only with some to spare for the factions.
  const spare = (id: string) => !moveBlock(s, id) && s.capital - (-(MOVES.find((m) => m.id === id)?.outcome.capital ?? 0)) >= 25;
  for (const id of ['sco', 'brics', 'mediate', 'gdi', 'climate', 'peacekeepers', 'who_fund', 'agency_head']) if (spare(id)) { s = takeMove(s, id); }
  for (const id of ['discount_oil', 'iran_oil', 'dprk_lifeline']) if (!moveBlock(s, id)) { s = takeMove(s, id); break; }
  return s;
};

/** Wolf warrior: "no limits" with Moscow, arms sales, ports everywhere and vetoes. */
export const wolfActor: Actor = (s0) => {
  let s = shrewdActor(s0);
  s = setTone(s, 100);
  if (!russiaBlock(s, 'nolimits')) s = setRussia(s, 'nolimits');
  const lease = Object.keys(LEASES).find((id) => !leaseBlock(s, id));
  if (lease) s = signLease(s, lease);
  else s = regionMove(s, 'arms', 'africa');
  for (const id of ['veto', 'hrc_letter']) if (!moveBlock(s, id)) { s = takeMove(s, id); break; }
  for (const id of ['dual_use', 'joint_patrol', 'discount_oil']) if (!moveBlock(s, id)) { s = takeMove(s, id); break; }
  return s;
};

/** Runs several actors in turn each quarter. */
export const both = (...actors: Actor[]): Actor => (s) => actors.reduce((x, a) => (x.phase === 'turn' ? a(x) : x), s);

/** Uses the panel when the situation calls for it, and keeps capital for votes. */
export const smartStraitActor: Actor = (s0) => {
  let s = s0;
  const want: string[] = [];
  if (s.strait.tension > 50) want.push('hotline', 'summit');
  if (s.strait.deterrence < 45) want.push('air_incursions', 'tariffs');
  if (s.taiwan.resilience < 20 && s.meters.economy > 55) want.push('stockpile_oil');
  if (s.taiwan.exposure < 10) want.push('influence_ops');
  want.push('kmt_forum', 'cips');
  return straitActor(want, 25)(s);
};
