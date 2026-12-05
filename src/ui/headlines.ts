// Extra Xinhua headlines for the end-of-quarter ticker (strings in src/i18n/en/headlines.ts).
// The quarter's real news comes first; a few headlines from the wire are woven in after it.
// Picked from the year, the meters and the game seed, so a quarter always shows the same ones.
import { METERS } from '../engine/types';
import type { GameState } from '../engine/types';
import { turnToDate } from '../engine/calendar';
import { L } from '../i18n';
import { hash } from './scene';

/** The headlines available this quarter: the meters' (when one is low or high), the era's and the evergreen ones. */
export function headlinePool(state: GameState): { flagged: string[]; general: string[] } {
  const h = L().headlines;
  const year = state.turn < 1 ? 2012 : turnToDate(Math.max(0, state.turn - 1)).year;
  const flagged: string[] = [];
  for (const k of METERS) {
    const v = state.meters[k];
    const m = h.meters[k];
    if (v < 35) flagged.push(...m.low);
    else if (v > 70) flagged.push(...m.high);
  }
  const era = h.eras.filter((e) => year >= e.from && year <= e.to).flatMap((e) => e.lines);
  return { flagged, general: [...era, ...h.always] };
}

/** `count` headlines for this quarter, at most one about a meter, never the same one twice in a quarter. */
export function quarterHeadlines(state: GameState, count = 3): string[] {
  const { flagged, general } = headlinePool(state);
  const seed = hash(`${state.seed}:${state.turn}`);
  const out: string[] = [];
  if (flagged.length) out.push(flagged[seed % flagged.length]);
  for (let i = 0; out.length < count && i < general.length; i++) {
    const line = general[(seed + i * 7919) % general.length];
    if (!out.includes(line)) out.push(line);
  }
  return out;
}

/** The quarter's news with the wire's headlines woven in after it, one between each pair of real items. */
export function withHeadlines(state: GameState, news: string[], count = 3): string[] {
  const extra = quarterHeadlines(state, count);
  const out: string[] = [];
  const n = Math.max(news.length, extra.length);
  for (let i = 0; i < n; i++) {
    if (news[i]) out.push(news[i]);
    if (extra[i]) out.push(extra[i]);
  }
  return out;
}
