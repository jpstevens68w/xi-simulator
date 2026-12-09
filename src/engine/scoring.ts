import { METERS } from './types';
import type { EndingDef, GameState } from './types';
import type { ContentPack } from './content';
import { finalTurn } from './calendar';
import { heldHardLine } from './hardline';

export interface ScoreBreakdown {
  prosperity: number;
  balance: number;
  milestones: number;
  longevity: number;
  total: number;
}

/**
 * The Chinese Dream score (0–100):
 *  - prosperity: average of all meters across the whole history (weight 0.5)
 *  - balance: average of the lowest meter each quarter (weight 0.3)
 *  - milestones: flag-based achievements, capped at +20 / floored at -10
 *  - longevity: a lost game is scaled down by how early it ended
 * The weighted sum is then stretched: score = (raw - 30) x 2, clamped to 0–100.
 */
export function scoreBreakdown(state: GameState, content: ContentPack): ScoreBreakdown {
  const h = state.history;
  const prosperity = h.reduce((sum, p) => sum + METERS.reduce((a, k) => a + p.meters[k], 0) / METERS.length, 0) / h.length;
  const balance = h.reduce((sum, p) => sum + Math.min(...METERS.map((k) => p.meters[k])), 0) / h.length;
  const flagPoints = state.flags.reduce((sum, f) => sum + (content.milestones[f] ?? 0), 0);
  const milestones = Math.max(-10, Math.min(20, flagPoints * 0.6));
  const longevity = Math.min(1, state.turn / finalTurn(state));
  // Raw values cluster around 40–65, so stretch them onto 0–100 for a more readable score.
  const raw = (prosperity * 0.5 + balance * 0.3 + milestones) * longevity;
  const total = Math.round(Math.max(0, Math.min(100, (raw - 30) * 2)));
  return {
    prosperity: Math.round(prosperity),
    balance: Math.round(balance),
    milestones: Math.round(milestones),
    longevity: Math.round(longevity * 100),
    total,
  };
}

export function chineseDreamScore(state: GameState, content: ContentPack): number {
  return scoreBreakdown(state, content).total;
}

export function pickWinEnding(score: number, state: GameState, content: ContentPack): EndingDef {
  const wins = content.endings
    .filter((e) => e.kind === 'win')
    .sort((a, b) => (b.minScore ?? 0) - (a.minScore ?? 0));
  const isSpecial = (e: EndingDef) => !!e.requiresFlags || !!e.requiresHardLine;
  const special = wins.find(
    (e) =>
      isSpecial(e) &&
      (e.requiresFlags ?? []).every((f) => state.flags.includes(f)) &&
      (!e.requiresHardLine || heldHardLine(state)) &&
      score >= (e.minScore ?? 0) &&
      score <= (e.maxScore ?? 100),
  );
  if (special) return special;
  return wins.find((e) => !isSpecial(e) && score >= (e.minScore ?? 0)) ?? wins[wins.length - 1];
}
