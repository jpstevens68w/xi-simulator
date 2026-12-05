import type { EventDef } from '../engine/types';
import { FINAL_TURN } from '../engine/calendar';

// Event mechanics. Text (titles, flavor, choice labels, results) lives in src/i18n/en/events.ts under the same id.
// Turn windows: 0 = Q4 2012, 1 = Q1 2013 ... 20 = Q4 2017.  See README "Adding events".
//
// Meter keys: loyalty, mood, economy, military, international, power.

export const EVENTS_V1: EventDef[] = [
  // ---------------------------------------------------------------- 2012 Q4 / 2013
  {
    id: 'eight_points', character: 'chief_of_staff', from: 0, to: 0, priority: 'must',
    choices: [
      { id: 'ban', effects: { mood: 8, power: 4, economy: -2 }, blocs: { others: -9 }, setFlags: ['frugality'] },
      { id: 'remind', effects: { mood: -4, power: -2 }, blocs: { others: 6 } },
    ],
  },
  {
    id: 'tigers_flies', character: 'wang_qishan', from: 0, to: 1, priority: 'must',
    choices: [
      { id: 'both', effects: { mood: 10, power: 8 }, blocs: { others: -15 }, setFlags: ['anticorruption'] },
      { id: 'flies', effects: { mood: 4, power: 2 }, blocs: { others: -4 }, setFlags: ['anticorruption_lite'] },
      { id: 'committee', effects: { mood: -6, power: -4 }, blocs: { others: 9 } },
    ],
  },
  {
    id: 'chinese_dream', character: 'director_bai', from: 0, to: 1, priority: 'must',
    choices: [
      { id: 'rejuvenation', effects: { mood: 6, power: 4, international: -2 }, setFlags: ['chinese_dream'] },
      { id: 'prosperity', effects: { mood: 3, economy: 2, international: 2 }, setFlags: ['chinese_dream'] },
      {
        id: 'committee', effects: {},
        gamble: { chance: 0.5, success: { effects: { mood: 5, power: 2 }, setFlags: ['chinese_dream'] }, failure: { effects: { mood: -3, power: -1 } } },
      },
    ],
  },
  {
    id: 'airpocalypse', character: 'li_keqiang', from: 1, to: 2, priority: 'must',
    choices: [
      { id: 'war', effects: { economy: -6, mood: 6, international: 3 }, setFlags: ['war_on_pollution'] },
      { id: 'hide', effects: { mood: -5, power: 2, international: -3 }, setFlags: ['smog_hidden'] },
      { id: 'masks', effects: { mood: 1, economy: 1 } },
    ],
  },
  {
    id: 'embassy_monitor', character: 'ambassador', from: 3, to: 8, requires: ['smog_hidden'], weight: 3,
    choices: [
      { id: 'protest', effects: { international: -5, mood: -3, power: 1 } },
      { id: 'publish', effects: { mood: 4, power: -2, international: 2 }, clearFlags: ['smog_hidden'], setFlags: ['war_on_pollution'] },
    ],
  },
  {
    id: 'sunnylands', character: 'wang_yi', from: 2, to: 2, priority: 'must',
    choices: [
      { id: 'new_type', effects: { international: 6, power: 3, military: -2 } },
      { id: 'small_talk', effects: { international: 2 } },
      { id: 'cyber', effects: { international: -4, mood: 4, military: 2 } },
    ],
  },
  {
    id: 'cash_crunch', character: 'zhou_xiaochuan', from: 2, to: 3,
    choices: [
      { id: 'hold', effects: { economy: -8, power: 3 }, blocs: { others: -4 }, setFlags: ['deleveraged'] },
      { id: 'inject', effects: { economy: 5 }, blocs: { others: 3 }, setFlags: ['debt_up'] },
      { id: 'blame', effects: { mood: 3, international: -3, economy: -2 } },
    ],
  },
  {
    id: 'trial', character: 'director_bai', from: 3, to: 3,
    choices: [
      { id: 'liveblog', effects: { mood: 5, power: 3, international: 1 }, blocs: { others: -4 } },
      { id: 'closed', effects: { mood: -3 }, blocs: { others: 4 } },
    ],
  },
  {
    id: 'new_silk_road', character: 'wang_yi', from: 3, to: 4, priority: 'must',
    choices: [
      { id: 'grand', effects: { economy: 4, international: 8, military: 1 }, blocs: { others: 3 }, setFlags: ['bri'] },
      { id: 'pilot', effects: { economy: 2, international: 3 }, setFlags: ['bri'] },
      { id: 'domestic', effects: { economy: 3, mood: 2, international: -2 } },
    ],
  },
  {
    id: 'third_plenum', character: 'liu_he', from: 4, to: 4, priority: 'must',
    choices: [
      { id: 'decisive', effects: { economy: 6, international: 3 }, blocs: { others: -9 }, setFlags: ['market_reform'] },
      { id: 'characteristics', effects: { economy: 2, power: 2 }, blocs: { others: 3 } },
      { id: 'small_group', effects: { power: 8, economy: -1 }, blocs: { others: -4 }, setFlags: ['leading_groups'] },
    ],
  },
  {
    id: 'adiz', character: 'general_zhao', from: 4, to: 5,
    choices: [
      { id: 'declare', effects: { military: 6, mood: 4, international: -8 }, setFlags: ['adiz'] },
      { id: 'drawer', effects: { military: -2 } },
      { id: 'hotline', effects: { international: 4, military: -4, mood: -2 } },
    ],
  },
  {
    id: 'demographics', character: 'dr_qian', from: 4, to: 6, priority: 'must',
    choices: [
      { id: 'relax', effects: { mood: 5, economy: 2 }, blocs: { others: -3 }, setFlags: ['one_child_relaxed'] },
      { id: 'keep', effects: { mood: -3, economy: -2 }, blocs: { others: 2 } },
    ],
  },
  {
    id: 'ghost_city', character: 'secretary_ma', from: 1, to: 8,
    choices: [
      { id: 'praise', effects: { economy: 3, mood: -3 }, blocs: { others: 6 }, setFlags: ['ghost_city'] },
      { id: 'audit', effects: { economy: -4, power: 3 }, blocs: { others: -6 }, setFlags: ['audit'] },
      { id: 'university', effects: { mood: 2, economy: 1 }, blocs: { others: -2 } },
    ],
  },
  {
    id: 'eiffel', character: 'secretary_ma', from: 2, to: 12,
    choices: [
      { id: 'celebrate', effects: { mood: 2, economy: -2, international: 1 } },
      { id: 'ban', effects: { power: 3, mood: -1 }, blocs: { others: -2 }, setFlags: ['weird_arch'] },
    ],
  },

  // ---------------------------------------------------------------- 2014
  {
    id: 'island_building', character: 'general_zhao', from: 5, to: 9, priority: 'must',
    choices: [
      { id: 'runways', effects: { military: 8, international: -8, mood: 3 }, setFlags: ['islands', 'scs_assertive'] },
      { id: 'lighthouses', effects: { military: 3, international: -2 }, setFlags: ['islands'] },
      { id: 'pause', effects: { international: 4, military: -5, mood: -2 } },
    ],
  },
  {
    id: 'biggest_tiger', character: 'wang_qishan', from: 6, to: 8, priority: 'must', requires: ['anticorruption'],
    choices: [
      { id: 'investigate', effects: { mood: 8, power: 12 }, blocs: { others: -18 }, setFlags: ['big_tiger'] },
      { id: 'sleep', effects: { power: -6, mood: -4 }, blocs: { others: 8 } },
    ],
  },
  {
    id: 'flies_upgrade', character: 'wang_qishan', from: 5, to: 9, requires: ['anticorruption_lite'], weight: 3,
    choices: [
      { id: 'tigers_too', effects: { mood: 6, power: 6 }, blocs: { others: -12 }, setFlags: ['anticorruption'], clearFlags: ['anticorruption_lite'] },
      { id: 'more_flies', effects: { mood: 2 }, blocs: { others: -2 } },
    ],
  },
  {
    id: 'oil_rig', character: 'general_zhao', from: 6, to: 6,
    choices: [
      { id: 'escort', effects: { military: 5, mood: 3, international: -7 }, setFlags: ['scs_assertive'] },
      { id: 'typhoon', effects: { international: 4, military: -3, mood: -3 } },
    ],
  },
  {
    id: 'gas_deal', character: 'wang_yi', from: 5, to: 7,
    choices: [
      { id: 'bargain', effects: { economy: 6, international: -3 } },
      { id: 'friendship', effects: { international: 4, military: 2, economy: -2 } },
      { id: 'lng', effects: { economy: 2, international: 2, military: -1 } },
    ],
  },
  {
    id: 'hk_decision', character: 'chief_of_staff', from: 7, to: 8, priority: 'must',
    choices: [
      { id: 'screened', effects: { power: 6, international: -6, mood: -2 }, blocs: { others: 6 }, setFlags: ['hk_hardline'] },
      { id: 'broader', effects: { international: 6, power: -8 }, blocs: { others: -8 }, setFlags: ['hk_soft'] },
      { id: 'delay', effects: { international: -1, power: -2, mood: -1 } },
    ],
  },
  {
    id: 'umbrellas', character: 'chief_of_staff', from: 7, to: 9, priority: 'must', requires: ['hk_hardline'],
    choices: [
      { id: 'wait', effects: { international: 2, power: -2, mood: -1 } },
      { id: 'clear', effects: { power: 4, international: -10, mood: -2, military: 1 } },
    ],
  },
  {
    id: 'apec_blue', character: 'secretary_ma', from: 8, to: 8,
    choices: [
      { id: 'shut', effects: { economy: -5, international: 5, mood: 4 } },
      {
        id: 'wind', effects: {},
        gamble: { chance: 0.4, success: { effects: { international: 4, economy: 1 } }, failure: { effects: { international: -4, mood: -3 } } },
      },
    ],
  },
  {
    id: 'aiib', character: 'zhou_xiaochuan', from: 7, to: 9, priority: 'must',
    choices: [
      { id: 'found', effects: { international: 7, economy: 3, power: 2, military: -1 }, setFlags: ['aiib'] },
      { id: 'world_bank', effects: { international: 2, mood: -2, economy: 1 } },
    ],
  },
  {
    id: 'climate_deal', character: 'wang_yi', from: 8, to: 8,
    choices: [
      { id: 'peak', effects: { international: 8, economy: -4 }, setFlags: ['climate_pledge'] },
      { id: 'developing', effects: { international: -3, economy: 3, mood: 1 } },
    ],
  },
  {
    id: 'football', character: 'director_bai', from: 5, to: 18,
    choices: [
      { id: 'schools', effects: { mood: 4, economy: -3, power: 2 } },
      { id: 'clubs', effects: { international: 3, economy: -4, mood: 2 } },
      { id: 'ping_pong', effects: { mood: -2, economy: 1 } },
    ],
  },

  // ---------------------------------------------------------------- 2015
  {
    id: 'under_the_dome', character: 'director_bai', from: 9, to: 9,
    choices: [
      { id: 'keep_up', effects: { mood: 6, power: -4, economy: -2 }, setFlags: ['war_on_pollution'] },
      { id: 'take_down', effects: { mood: -4, power: 3 } },
      { id: 'praise_then_remove', effects: { mood: 1, power: 1, international: -1 } },
    ],
  },
  {
    id: 'mic2025', character: 'liu_he', from: 9, to: 11, priority: 'must',
    choices: [
      { id: 'fanfare', effects: { economy: 6, international: -6, mood: 2 }, setFlags: ['mic2025'] },
      { id: 'quiet', effects: { economy: 3, international: -1 }, setFlags: ['mic2025'] },
      { id: 'market', effects: { economy: 1, international: 3 }, blocs: { others: -3 } },
    ],
  },
  {
    id: 'bull_market', character: 'dr_qian', from: 9, to: 10, priority: 'must',
    choices: [
      { id: 'cheer', effects: { mood: 6, economy: 4 }, setFlags: ['bubble'] },
      { id: 'cool', effects: { economy: -3, mood: -4 }, setFlags: ['bubble_cooled'] },
    ],
  },
  {
    id: 'stock_crash', character: 'zhou_xiaochuan', from: 10, to: 11, priority: 'must', requires: ['bubble'],
    choices: [
      { id: 'national_team', effects: { economy: 2, power: 3, international: -4 }, blocs: { others: 3 }, setFlags: ['national_team'] },
      { id: 'floor', effects: { economy: -10, mood: -8, international: 4 } },
      { id: 'arrest', effects: { mood: -3, power: 4, international: -6, economy: -3 } },
    ],
  },
  {
    id: 'toilet_revolution', character: 'chief_of_staff', from: 9, to: 14,
    choices: [
      { id: 'national', effects: { mood: 5, economy: -2, international: 2 } },
      { id: 'provinces', effects: { mood: -2, economy: 1 } },
    ],
  },
  {
    id: 'devaluation', character: 'zhou_xiaochuan', from: 11, to: 12,
    choices: [
      { id: 'devalue', effects: { economy: 4, international: -5, mood: -2 } },
      { id: 'defend', effects: { economy: -4, international: 3 }, setFlags: ['reserves_spent'] },
    ],
  },
  {
    id: 'victory_parade', character: 'general_zhao', from: 11, to: 11, priority: 'must',
    choices: [
      { id: 'parade_cut', effects: { military: -4, international: 6, power: 4, mood: 3 } },
      { id: 'parade', effects: { military: 6, international: -3, mood: 4 } },
      { id: 'modest', effects: { economy: 2, mood: -3, military: -2 } },
    ],
  },
  {
    id: 'pla_reform', character: 'general_zhao', from: 12, to: 13, priority: 'must',
    choices: [
      { id: 'sweeping', effects: { military: -6, power: 10 }, blocs: { others: -6 }, setFlags: ['pla_reform'] },
      { id: 'incremental', effects: { military: 2, power: -2 } },
    ],
  },
  {
    id: 'two_children', character: 'dr_qian', from: 12, to: 13, requires: ['one_child_relaxed'], priority: 'must',
    choices: [
      { id: 'two', effects: { mood: 5, economy: 3 }, setFlags: ['two_child'] },
      { id: 'wait', effects: { mood: -2, economy: -2 } },
    ],
  },
  {
    id: 'cross_strait', character: 'wang_yi', from: 12, to: 12,
    choices: [
      { id: 'meet', effects: { international: 5, mood: 2, military: -2 } },
      { id: 'decline', effects: { military: 2, international: -2, mood: 1 } },
    ],
  },
  {
    id: 'lazy_cadres', character: 'chief_of_staff', from: 10, to: 16, requires: ['big_tiger'], weight: 3,
    choices: [
      { id: 'campaign', effects: { economy: 3, power: 2 }, blocs: { others: -6 } },
      { id: 'ease', effects: { mood: -4, power: -3 }, blocs: { others: 8 } },
    ],
  },

  // ---------------------------------------------------------------- 2016
  {
    id: 'circuit_breaker', character: 'zhou_xiaochuan', from: 13, to: 13, requires: ['national_team'],
    choices: [
      { id: 'keep', effects: { economy: -6, mood: -4, power: 3 } },
      { id: 'suspend', effects: { economy: 3, power: -3 } },
    ],
  },
  {
    id: 'generals_cellar', character: 'general_zhao', from: 13, to: 16, requires: ['pla_reform', 'anticorruption'], priority: 'must',
    choices: [
      { id: 'example', effects: { military: -6, power: 6, mood: 5 } },
      { id: 'internal', effects: { military: 3, mood: -3 }, blocs: { others: 3 } },
    ],
  },
  {
    id: 'supply_side', character: 'liu_he', from: 13, to: 14, priority: 'must',
    choices: [
      { id: 'close', effects: { economy: 3, mood: -6, international: 3 }, blocs: { others: -4 }, setFlags: ['capacity_cut'] },
      { id: 'merge', effects: { economy: -2, mood: 1 }, blocs: { others: 4 } },
    ],
  },
  {
    id: 'resemblance', character: 'director_bai', from: 14, to: 19,
    choices: [
      { id: 'ban', effects: { power: 3, mood: -3, international: -4 }, setFlags: ['pooh_banned'] },
      { id: 'ignore', effects: { power: -3, mood: 3 } },
      {
        id: 'lean_in', effects: {},
        gamble: { chance: 0.5, success: { effects: { mood: 8, international: 3 } }, failure: { effects: { power: -6, mood: 2 } } },
      },
    ],
  },
  {
    id: 'capital_flight', character: 'zhou_xiaochuan', from: 14, to: 16,
    choices: [
      { id: 'controls', effects: { economy: -2, international: -3, power: 2 } },
      { id: 'flow', effects: { economy: -5, international: 4 } },
    ],
  },
  {
    id: 'arbitration', character: 'wang_yi', from: 15, to: 15, priority: 'must',
    choices: [
      { id: 'waste_paper', effects: { mood: 5, international: -8, military: 2 } },
      { id: 'manila', effects: { international: 5, mood: -3 }, setFlags: ['manila_deal'] },
      { id: 'ignore', effects: { international: -3 } },
    ],
  },
  {
    id: 'g20', character: 'wang_yi', from: 15, to: 15,
    choices: [
      { id: 'lavish', effects: { international: 7, economy: -3, mood: -3 } },
      { id: 'modest', effects: { international: 3, economy: 1 } },
    ],
  },
  {
    id: 'the_core', character: 'chief_of_staff', from: 16, to: 16, priority: 'must',
    choices: [
      { id: 'accept', effects: { power: 12, international: -2 }, blocs: { others: -6 }, setFlags: ['core'] },
      { id: 'decline', effects: { power: -6 }, blocs: { others: 9 } },
    ],
  },
  {
    id: 'us_election', character: 'ambassador', from: 16, to: 17, priority: 'must',
    choices: [
      { id: 'prepare', effects: { economy: -2, military: 2, mood: 2 }, setFlags: ['trade_prep'] },
      { id: 'soybeans', effects: { international: 4, economy: -2 } },
      { id: 'wait', effects: { international: -1 } },
    ],
  },
  {
    id: 'bike_mountain', character: 'dr_qian', from: 15, to: 20,
    choices: [
      { id: 'bloom', effects: { economy: 3, mood: 2 }, setFlags: ['bike_bubble'] },
      { id: 'regulate', effects: { economy: -1, mood: -1, power: 1 } },
    ],
  },

  // ---------------------------------------------------------------- 2017
  {
    id: 'davos', character: 'liu_he', from: 17, to: 17,
    choices: [
      { id: 'defend', effects: { international: 8, mood: 1 }, blocs: { others: -3 } },
      { id: 'premier', effects: { international: 2, power: -1 } },
    ],
  },
  {
    id: 'xiongan', character: 'secretary_ma', from: 17, to: 18,
    choices: [
      { id: 'millennium', effects: { power: 5, economy: -3, mood: 2 }, setFlags: ['xiongan'] },
      { id: 'decade', effects: { economy: 1 } },
    ],
  },
  {
    id: 'brf', character: 'wang_yi', from: 18, to: 18, priority: 'must', requires: ['bri'],
    choices: [
      { id: 'pledge', effects: { international: 8, economy: -4, power: 3 }, setFlags: ['brf'] },
      { id: 'consolidate', effects: { economy: 3, international: 2 } },
    ],
  },
  {
    id: 'port_lease', character: 'dr_qian', from: 18, to: 20, requires: ['bri'],
    choices: [
      { id: 'lease', effects: { military: 4, international: -6, economy: 2 }, setFlags: ['debt_trap_headlines'] },
      { id: 'restructure', effects: { international: 5, economy: -4 } },
    ],
  },
  {
    id: 'paris', character: 'wang_yi', from: 18, to: 19,
    choices: [
      { id: 'reaffirm', effects: { international: 8, economy: -2 } },
      { id: 'slow', effects: { economy: 3, international: -4 } },
    ],
  },
  {
    id: 'doklam', character: 'general_zhao', from: 18, to: 19,
    choices: [
      { id: 'road', effects: { military: 4, international: -6, mood: 3 } },
      { id: 'disengage', effects: { international: 5, military: -3, mood: -2 } },
    ],
  },
  {
    id: 'rockets', character: 'wang_yi', from: 19, to: 19,
    choices: [
      { id: 'sanctions', effects: { international: 6, military: -2 }, blocs: { others: -2 } },
      { id: 'shield', effects: { international: -6, military: 2 } },
      { id: 'coal', effects: { international: 3, economy: -2 } },
    ],
  },
  {
    id: 'congress19', character: 'chief_of_staff', from: 20, to: 20, priority: 'must',
    choices: [
      { id: 'thought', effects: { power: 12, international: -3 }, blocs: { others: -8 }, setFlags: ['xi_thought'] },
      { id: 'addendum', effects: { power: 4 }, blocs: { others: 4 } },
      { id: 'successor', effects: { power: -10, international: 4 }, blocs: { others: 12 }, setFlags: ['successor'] },
    ],
  },
  {
    id: 'term_limits', character: 'chief_of_staff', from: 20, to: 20, priority: 'must', excludes: ['successor'],
    choices: [
      { id: 'draft', effects: { power: 8, international: -5, mood: -2 }, setFlags: ['term_limits_gone'] },
      { id: 'leave', effects: { power: -4, international: 3 }, blocs: { others: 4 } },
    ],
  },

  // ---------------------------------------------------------------- recurring
  {
    id: 'round_numbers', character: 'secretary_ma', from: 1, to: FINAL_TURN, repeatable: { cooldown: 7 },
    choices: [
      { id: 'accept', effects: { economy: 2, international: -2 }, blocs: { others: 4 } },
      { id: 'auditors', effects: { economy: -3, power: 3 }, blocs: { others: -4 } },
    ],
  },
  {
    id: 'square_dance', character: 'aunt_zhang', from: 1, to: FINAL_TURN, repeatable: { cooldown: 9 },
    choices: [
      { id: 'aunties', effects: { mood: 4, international: -1 } },
      { id: 'decibels', effects: { mood: -3, economy: 2 } },
      { id: 'fitness', effects: { mood: 2, power: 2, economy: -2 } },
    ],
  },
  {
    id: 'petitioner', character: 'aunt_zhang', from: 2, to: FINAL_TURN, repeatable: { cooldown: 6 },
    choices: [
      { id: 'reverse', effects: { mood: 5, economy: -2 }, blocs: { others: -6 } },
      { id: 'promise', effects: { mood: -3 }, blocs: { others: 3 } },
    ],
  },
  {
    id: 'tech_founder', character: 'lucy_hou', from: 3, to: FINAL_TURN, repeatable: { cooldown: 8 },
    choices: [
      { id: 'applaud', effects: { economy: 4, power: -4 } },
      { id: 'tea', effects: { power: 4, economy: -4, international: -2 } },
    ],
  },
  {
    id: 'pandas', character: 'wang_yi', from: 2, to: FINAL_TURN, repeatable: { cooldown: 7 },
    choices: [
      { id: 'lend', effects: { international: 5, economy: -1 } },
      { id: 'leverage', effects: { economy: 3, international: -2 } },
    ],
  },
  {
    id: 'boycott', character: 'director_bai', from: 9, to: FINAL_TURN, repeatable: { cooldown: 8 },
    choices: [
      { id: 'encourage', effects: { mood: 4, international: -5, economy: -2 } },
      { id: 'discourage', effects: { mood: -3, international: 3 } },
    ],
  },
];
