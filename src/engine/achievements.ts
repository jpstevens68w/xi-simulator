import { AXES, METERS } from './types';
import type { GameState } from './types';
import { dateToTurn, finalTurn } from './calendar';
import { RUDD_MARKER } from '../content/politics';

export interface AchievementDef {
  id: string;
  test: (state: GameState) => boolean;
}

const minEver = (s: GameState) => Math.min(...s.history.flatMap((p) => METERS.map((k) => p.meters[k])));
const maxOf = (s: GameState, k: (typeof METERS)[number]) => Math.max(...s.history.map((p) => p.meters[k]), s.meters[k]);
const maxCoup = (s: GameState) => Math.max(0, ...s.history.map((p) => p.coup));
const won = (s: GameState) => s.phase === 'ended' && s.turn > finalTurn(s);

// Checked when a game ends. Text lives under `achievements` in the locale file.
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'long_march', test: (s) => won(s) && s.endYear !== 2022 },
  { id: 'third_term', test: (s) => won(s) && s.endYear === 2022 },
  { id: 'short_march', test: (s) => s.phase === 'ended' && !won(s) && s.turn < dateToTurn(2014, 1) },
  { id: 'tigers_and_flies', test: (s) => s.flags.includes('big_tiger') && s.flags.includes('anticorruption') },
  { id: 'all_roads', test: (s) => ['bri', 'aiib', 'brf'].every((f) => s.flags.includes(f)) },
  { id: 'steady_hand', test: (s) => won(s) && minEver(s) >= 20 },
  { id: 'the_core', test: (s) => maxOf(s, 'power') >= 90 },
  { id: 'gun_and_knife', test: (s) => Object.values(s.organs).every(Boolean) },
  { id: 'night_of_long_knives', test: (s) => s.purgeCount >= 5 },
  { id: 'close_shave', test: (s) => won(s) && maxCoup(s) >= 80 },
  { id: 'rudds_xi', test: (s) => AXES.every((a) => Math.abs(s.axes[a] - RUDD_MARKER[a]) <= 20) },
  { id: 'blue_skies', test: (s) => s.flags.includes('war_on_pollution') && s.flags.includes('climate_pledge') },
  { id: 'rejuvenated', test: (s) => s.ending?.id === 'rejuvenation' },
];

export function earnedAchievements(state: GameState): string[] {
  return ACHIEVEMENTS.filter((a) => a.test(state)).map((a) => a.id);
}
