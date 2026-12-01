import { METERS } from '../src/engine/types';
import type { GameState } from '../src/engine/types';
import { availableChoices, chooseOption, endTurn, findEvent, newGame, runPlan, acknowledgeReport, applyEffects, setPolicy, policyPush } from '../src/engine/game';
import { defaultContent } from '../src/engine/content';

export type Picker = (s: GameState, eventId: string) => string;
export type Planner = (s: GameState) => GameState;

export const randomPicker = (seed: number): Picker => {
  let x = seed;
  return (s, id) => {
    const ev = findEvent(id)!;
    const cs = availableChoices(ev, s);
    x = (x * 1103515245 + 12345) >>> 0;
    return cs[x % cs.length].id;
  };
};

const minAfter = (s: GameState, eff: Record<string, number>) => {
  const m = applyEffects(s.meters, eff);
  return Math.min(...METERS.map((k) => m[k]));
};
export const carefulPicker: Picker = (s, id) => {
  const ev = findEvent(id)!;
  const cs = availableChoices(ev, s);
  let best = cs[0], bestV = -1;
  for (const c of cs) {
    const eff = { ...c.effects } as Record<string, number>;
    const v = minAfter(s, eff) + Object.values(eff).reduce((a, b) => a + b, 0) * 0.05;
    if (v > bestV) { bestV = v; best = c; }
  }
  return best.id;
};
/** Pick the option that hurts the target meter most. */
export const recklessPicker = (meter: (typeof METERS)[number]): Picker => (s, id) => {
  const ev = findEvent(id)!;
  const cs = availableChoices(ev, s);
  return cs.slice().sort((a, b) => (a.effects[meter] ?? 0) - (b.effects[meter] ?? 0))[0].id;
};

export const keepPolicies: Planner = (s) => s;
/** Greedy: tune each policy to maximise the lowest equilibrium. */
export const balancedPlanner: Planner = (s0) => {
  let s = s0;
  for (let pass = 0; pass < 2; pass++) {
    for (const p of defaultContent.policies) {
      let best = s.policies[p.id], bestV = -1e9;
      for (let l = 0; l < p.levels.length; l++) {
        const t = { ...s, policies: { ...s.policies, [p.id]: l } };
        const push = policyPush(t);
        const eq = METERS.map((k) => 0.5 * s.meters[k] + 0.5 * (50 + (push[k] ?? 0) / 0.06));
        const v = Math.min(...eq) * 2 + eq.reduce((a, b) => a + b, 0) / 6;
        if (v > bestV) { bestV = v; best = l; }
      }
      s = setPolicy(s, p.id, best);
    }
  }
  return s;
};
export const extremePlanner = (levels: Record<string, number>): Planner => (s0) => {
  let s = s0;
  for (const [k, v] of Object.entries(levels)) s = setPolicy(s, k, v);
  return s;
};

export function play(seed: number | string, pick: Picker, plan: Planner = keepPolicies, turnPolicy?: Planner): GameState {
  let s = newGame(seed);
  let guard = 0;
  while (s.phase !== 'ended' && guard++ < 500) {
    s = acknowledgeReport(s);
    if (s.phase === 'turn') {
      if (turnPolicy) s = turnPolicy(s);
      for (const id of s.hand) {
        if (s.phase !== 'turn') break;
        s = chooseOption(s, id, pick(s, id));
      }
      if (s.phase === 'turn') s = endTurn(s);
    } else if (s.phase === 'plan') {
      s = runPlan(plan(s));
    }
  }
  return s;
}

/** Prefer choices that earn milestone/legacy flags, then protect the weakest meter. */
export const ambitiousPicker: Picker = (s, id) => {
  const ev = findEvent(id)!;
  const cs = availableChoices(ev, s);
  let best = cs[0], bestV = -1e9;
  for (const c of cs) {
    const flagValue = (c.setFlags ?? []).reduce((a, f) => a + (defaultContent.milestones[f] ?? 0) + Object.values(defaultContent.legacy[f] ?? {}).reduce((x, y) => x + y, 0), 0);
    const v = flagValue * 3 + minAfter(s, c.effects as Record<string, number>);
    if (v > bestV) { bestV = v; best = c; }
  }
  return best.id;
};
