import { METERS } from './types';
import type { GameState } from './types';
import { dateToTurn, FINAL_TURN } from './calendar';

export interface AchievementDef {
  id: string;
  test: (state: GameState) => boolean;
}

const minEver = (s: GameState) => Math.min(...s.history.flatMap((p) => METERS.map((k) => p.meters[k])));
const maxOf = (s: GameState, k: (typeof METERS)[number]) => Math.max(...s.history.map((p) => p.meters[k]), s.meters[k]);
const won = (s: GameState) => s.phase === 'ended' && s.turn > FINAL_TURN;

// Checked when a game ends. Text lives under `achievements` in the locale file.
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'long_march', test: won },
  { id: 'short_march', test: (s) => s.phase === 'ended' && !won(s) && s.turn < dateToTurn(2014, 1) },
  { id: 'tigers_and_flies', test: (s) => s.flags.includes('big_tiger') && s.flags.includes('anticorruption') },
  { id: 'all_roads', test: (s) => ['bri', 'aiib', 'brf'].every((f) => s.flags.includes(f)) },
  { id: 'steady_hand', test: (s) => won(s) && minEver(s) >= 20 },
  { id: 'brinkmanship', test: (s) => won(s) && minEver(s) <= 8 },
  { id: 'the_core', test: (s) => maxOf(s, 'power') >= 90 },
  { id: 'panda_diplomacy', test: (s) => maxOf(s, 'international') >= 85 },
  { id: 'blue_skies', test: (s) => s.flags.includes('war_on_pollution') && s.flags.includes('climate_pledge') },
  { id: 'rejuvenated', test: (s) => s.ending?.id === 'rejuvenation' },
];

export function earnedAchievements(state: GameState): string[] {
  return ACHIEVEMENTS.filter((a) => a.test(state)).map((a) => a.id);
}
