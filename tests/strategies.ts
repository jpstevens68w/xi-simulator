import { canNameHeir, nameHeir, setDossierFocus, strikeRisks } from '../src/engine/statecraft';
import { AXES, BLOCS, METERS } from '../src/engine/types';
import type { Axes, GameState } from '../src/engine/types';
import {
  acknowledgeReport, applyEffects, appoint, availableChoices, canAppoint, canPurge, chooseOption, endTurn, findEvent, finishPrologue,
  newGame, phoneCall, purge, resolveVote, runPlan, forecast, coupRisk,
} from '../src/engine/game';
import { defaultContent } from '../src/engine/content';
import { ORGANS } from '../src/engine/types';
import { canLaunch, launchProject, setGrowthTarget, setProperty, setStimulus, trendGrowth } from '../src/engine/economy';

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
  const hostile = BLOCS.filter((b) => b !== 'xi').sort((a, b) => s.blocs[a].attitude - s.blocs[b].attitude)[0];
  if (s.blocs[hostile].attitude < 0) s = phoneCall(s, hostile, s.blocs[hostile].dirt >= 50 ? 'warn' : 'deal');
  const organ = ORGANS.find((o) => canAppoint(s, o));
  if (organ && s.capital > 30) s = appoint(s, organ);
  // A shrewd player builds a file first and strikes at most once a year.
  const richest = BLOCS.filter((b) => b !== 'xi').sort((a, b) => s.blocs[b].dirt - s.blocs[a].dirt)[0];
  if (s.dossierFocus === null && s.organs.ccdi) s = setDossierFocus(s, richest);
  if (coupRisk(s) > 40) {
    const target = BLOCS.filter((b) => b !== 'xi' && canPurge(s, b) && !strikeRisks(s, b).premature && !strikeRisks(s, b).tooSoon).sort(
      (a, b) => s.blocs[b].dirt - s.blocs[a].dirt,
    )[0];
    if (target) s = purge(s, target);
  }
  if (s.succession.anxiety > 35 && canNameHeir(s)) s = nameHeir(s, 'chen_miner');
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
/** Actors that also manage the NDRC dials before each Five-Year Plan. */
const STEWARDS = new Set<Actor>([shrewdActor]);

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

export function play(seed: number | string, pick: Picker, plan: Planner = keepAxes, vote: VotePolicy = preferConsensus, act: Actor = passiveActor): GameState {
  let s = newGame(seed);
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
    } else if (s.phase === 'plan') {
      if (STEWARDS.has(act)) s = ndrcSteward(s);
      s = runPlan(s, plan(s));
    }
  }
  return s;
}
