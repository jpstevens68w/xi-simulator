// A ContentPack bundles all data the engine reads. The engine never imports UI or locale code.
// Swapping or extending the pack (e.g. with AI-generated events later) needs no engine change.
import type { EndingDef, Effects, EventDef, PlanDef, PolicyDef, ShockDef } from './types';
import { EVENTS } from '../content/events';
import { BASE_DRIFT, PLANS, POLICIES, POLICY_CHANGES_PER_TURN, SHOCKS, SHOCK_CHANCE } from '../content/policies';
import { ENDINGS, LEGACY, MILESTONES } from '../content/endings';

export interface ContentPack {
  events: EventDef[];
  policies: PolicyDef[];
  baseDrift: Effects;
  policyChangesPerTurn: number;
  plans: PlanDef[];
  shocks: ShockDef[];
  shockChance: number;
  endings: EndingDef[];
  milestones: Record<string, number>;
  /** Flags that permanently shift a meter's resting point. */
  legacy: Record<string, Effects>;
}

export const defaultContent: ContentPack = {
  events: EVENTS,
  policies: POLICIES,
  baseDrift: BASE_DRIFT,
  policyChangesPerTurn: POLICY_CHANGES_PER_TURN,
  plans: PLANS,
  shocks: SHOCKS,
  shockChance: SHOCK_CHANCE,
  endings: ENDINGS,
  milestones: MILESTONES,
  legacy: LEGACY,
};

/**
 * Hook for future generated events (e.g. from an LLM). A source returns extra EventDefs with
 * `source: 'generated'` and `inlineText`; merge them into a pack with `withEvents`.
 */
export interface EventSource {
  fetchEvents(context: { turn: number; flags: string[] }): Promise<EventDef[]>;
}

export function withEvents(pack: ContentPack, extra: EventDef[]): ContentPack {
  const ids = new Set(pack.events.map((e) => e.id));
  return { ...pack, events: [...pack.events, ...extra.filter((e) => !ids.has(e.id))] };
}
