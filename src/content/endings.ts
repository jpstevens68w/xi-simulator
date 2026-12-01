import type { EndingDef, Effects } from '../engine/types';

// Losses fire the moment a meter hits 0. Wins are picked by Chinese Dream score at the end of 2035.
// To add an ending: add a def here and its text under `endings` in the locale file.
// Win endings are checked in order of minScore (highest first); requiresFlags lets special endings jump the queue.
export const ENDINGS: EndingDef[] = [
  { id: 'coup', kind: 'loss', meter: 'loyalty' },
  { id: 'unrest', kind: 'loss', meter: 'mood' },
  { id: 'collapse', kind: 'loss', meter: 'economy' },
  { id: 'revolt', kind: 'loss', meter: 'military' },
  { id: 'isolation', kind: 'loss', meter: 'international' },
  { id: 'sidelined', kind: 'loss', meter: 'power' },

  { id: 'rejuvenation', kind: 'win', minScore: 60 },
  { id: 'moderately_prosperous', kind: 'win', minScore: 40 },
  { id: 'middle_income_trap', kind: 'win', minScore: 0 },
];

/** Flags that count as milestones toward the Chinese Dream score. */
export const MILESTONES: Record<string, number> = {
  anticorruption: 3,
  big_tiger: 2,
  bri: 4,
  aiib: 3,
  brf: 2,
  war_on_pollution: 3,
  climate_pledge: 3,
  market_reform: 3,
  mic2025: 3,
  pla_reform: 3,
  two_child: 2,
  capacity_cut: 2,
  core: 2,
  xi_thought: 2,
  manila_deal: 2,
  smog_hidden: -3,
  ghost_city: -2,
  bike_bubble: -1,
  debt_trap_headlines: -2,
  reserves_spent: -1,
};

/**
 * Legacies: decisions that keep paying off (or costing) for the rest of the game.
 * Each shifts the resting point that a meter drifts toward. This is what makes 2012–2017 matter in 2035.
 */
export const LEGACY: Record<string, Effects> = {
  anticorruption: { mood: 4, power: 4, loyalty: -3 },
  anticorruption_lite: { mood: 1 },
  big_tiger: { power: 5, loyalty: -3 },
  frugality: { mood: 2 },
  chinese_dream: { mood: 2, power: 1 },
  war_on_pollution: { mood: 5, economy: -1, international: 2 },
  smog_hidden: { mood: -6, international: -3 },
  deleveraged: { economy: 4 },
  debt_up: { economy: -5 },
  bri: { international: 4, economy: 2 },
  aiib: { international: 4 },
  brf: { international: 2, economy: -1 },
  market_reform: { economy: 6, loyalty: -2 },
  leading_groups: { power: 4 },
  one_child_relaxed: { economy: 1 },
  two_child: { economy: 3, mood: 2 },
  ghost_city: { economy: -4 },
  audit: { economy: 2 },
  islands: { military: 4, international: -3 },
  scs_assertive: { military: 2, international: -3, mood: 1 },
  adiz: { military: 2, international: -2 },
  hk_hardline: { power: 3, international: -4 },
  hk_soft: { international: 3, power: -3 },
  climate_pledge: { international: 5, economy: -1 },
  mic2025: { economy: 5, international: -2 },
  bubble: { economy: -3 },
  bubble_cooled: { economy: 2 },
  national_team: { economy: -2, power: 1 },
  reserves_spent: { economy: -2 },
  pla_reform: { military: 7, power: 3 },
  capacity_cut: { economy: 4, mood: -1 },
  core: { power: 5, loyalty: -1 },
  manila_deal: { international: 3 },
  pooh_banned: { international: -1 },
  trade_prep: { economy: 2 },
  bike_bubble: { economy: -1 },
  xiongan: { power: 1, economy: -1 },
  debt_trap_headlines: { international: -4, military: 2 },
  xi_thought: { power: 6, loyalty: -2, international: -2 },
  successor: { loyalty: 6, power: -8, international: 2 },
  term_limits_gone: { power: 7, international: -4, loyalty: -3 },
};
