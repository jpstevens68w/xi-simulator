// The historian's verdict: two judgments of your rule, assembled from what actually happened in the game.
// Returns locale keys (i18n verdict.daily / verdict.scholar), so the engine stays free of text.
import type { GameState } from './types';
import type { ContentPack } from './content';
import { defaultContent } from './content';

export interface Verdict {
  daily: string[];
  scholar: string[];
}

export function averageCensorship(state: GameState): number {
  const c = state.chronicle;
  return c.quarters ? c.censorshipSum / c.quarters : state.censorship;
}

export function verdict(state: GameState, content: ContentPack = defaultContent): Verdict {
  const ending = content.endings.find((e) => e.id === state.ending?.id);
  const won = ending?.kind === 'win';
  // A loss opens with its own cause (open_unrest, open_coup...). The UI falls back to open_loss for an ending with no text.
  const lossOpen = ending && !won ? `open_${ending.id}` : 'open_loss';
  const score = state.ending?.score ?? 0;
  const { politics, economics } = state.axes;
  const c = state.chronicle;
  const censor = averageCensorship(state);
  const sc = state.succession;

  const daily: string[] = [won ? 'open_win' : lossOpen];
  if (politics >= 40) daily.push('discipline');
  else if (politics <= -20) daily.push('democracy');
  if (economics >= 30) daily.push('common');
  else if (economics <= -20) daily.push('reform');
  if (state.purgeCount >= 3) daily.push('tigers');
  if (c.standoffsWon > 0) daily.push('strait_won');
  else if (state.strait.posture === 'patience') daily.push('strait_peace');
  else daily.push('strait_firm');
  // After a loss to protests, the paper blames hostile forces whatever the censors managed.
  if (c.bursts > 0 || ending?.id === 'unrest') daily.push('hostile_forces');
  else if (censor >= 55) daily.push('positive_energy');
  // A fallen leader is no longer "the core": the paper credits the collective instead.
  daily.push(sc.status === 'named' ? 'successor' : won ? 'core' : 'collective');
  daily.push('close');

  const scholar: string[] = [won ? (score >= 74 ? 'open_high' : score >= 45 ? 'open_mid' : 'open_low') : lossOpen];
  if (politics >= 40) scholar.push('leninist');
  else if (politics <= -20) scholar.push('opening');
  if (economics >= 30) scholar.push('state');
  else if (economics <= -20) scholar.push('market');
  if (c.prematureStrikes > 0) scholar.push('vendetta');
  else if (state.purgeCount >= 3) scholar.push('purges');
  // Censorship cannot have "kept the mood steady" in a game lost to protests, nor open information have "fixed problems in time" in any loss.
  if (censor >= 55) scholar.push(c.bursts > 0 || ending?.id === 'unrest' ? 'bursts' : 'censorship');
  else if (censor < 30) scholar.push(won ? 'open_info' : 'open_info_loss');
  if (c.standoffsLost > 0) scholar.push('strait_lost');
  else if (c.standoffsWon > 0) scholar.push('strait_won');
  else if (state.strait.tension >= 60) scholar.push('strait_tense');
  else if (state.strait.tension <= 30) scholar.push('strait_calm');
  // "The transition held" only after a win; a loss hands the heir (or the open question) a crisis.
  if (sc.status === 'named') scholar.push(won ? 'heir_named' : 'heir_named_loss');
  else if (sc.status === 'removed') scholar.push('heir_removed');
  else scholar.push(won ? 'heir_open' : 'heir_open_loss');
  scholar.push('close');
  return { daily, scholar };
}
