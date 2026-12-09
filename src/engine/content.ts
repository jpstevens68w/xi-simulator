// A ContentPack bundles all data the engine reads. The engine never imports UI or locale code.
// Swapping or extending the pack (e.g. with AI-generated events later) needs no engine change.
import type { Choice, EndingDef, Effects, EventDef, ShockDef } from './types';
import { EVENTS_V1 } from '../content/events';
import { EVENTS_V2 } from '../content/events2';
import { EVENTS_V3 } from '../content/events3';
import { EVENTS_V4 } from '../content/events4';
import { BEIDAIHE_LEGACY, EVENTS_INTRIGUE } from '../content/intrigue';
import { OVERLAY } from '../content/overlay';
import { EVENTS_PHONE } from '../content/phone';
import { BASE_DRIFT, CONGRESS_TURNS, LATE_DRIFT, SHOCKS, SHOCK_CHANCE } from '../content/policies';
import { ENDINGS, LEGACY, MILESTONES } from '../content/endings';

export interface ContentPack {
  events: EventDef[];
  baseDrift: Effects;
  /** Extra pressure per quarter from 2018 on, when every quarter brings cards again: an aging, indebted, contested China. */
  lateDrift: Effects;
  congressTurns: number[];
  shocks: ShockDef[];
  shockChance: number;
  endings: EndingDef[];
  milestones: Record<string, number>;
  /** Flags that permanently shift a meter's resting point. */
  legacy: Record<string, Effects>;
}

/** Merge v2 overlay data (meeting, quotation, axes, specific blocs…) into a v1 event. */
export function applyOverlay(ev: EventDef): EventDef {
  const o = OVERLAY[ev.id];
  if (!o) return ev;
  const choices: Choice[] = ev.choices.map((c) => {
    const extra = o.choices?.[c.id];
    if (!extra) return c;
    const merged: Choice = { ...c, ...extra };
    // Specific bloc effects replace the generic one converted from v1 "Party loyalty".
    if (extra.blocs) merged.blocs = { ...extra.blocs };
    if (extra.setFlags || c.setFlags) merged.setFlags = [...(c.setFlags ?? []), ...(extra.setFlags ?? [])];
    return merged;
  });
  return { ...ev, meeting: o.meeting ?? ev.meeting, saying: o.saying ?? ev.saying, choices };
}

export const defaultContent: ContentPack = {
  events: [...EVENTS_V1.map(applyOverlay), ...EVENTS_V2, ...EVENTS_V3, ...EVENTS_V4, ...EVENTS_INTRIGUE, ...EVENTS_PHONE],
  baseDrift: BASE_DRIFT,
  lateDrift: LATE_DRIFT,
  congressTurns: CONGRESS_TURNS,
  shocks: SHOCKS,
  shockChance: SHOCK_CHANCE,
  endings: ENDINGS,
  milestones: MILESTONES,
  legacy: { ...LEGACY, ...BEIDAIHE_LEGACY },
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
