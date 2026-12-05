import type { EventDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// v4 events: 2018–2035, replacing the Five-Year Plan screens. Text is in src/i18n/en/events4.ts.
// Up to mid-2026 these follow real, dated events as major press reported them; the choices are counterfactual.
// Purges show only official outcomes and charges. From late 2026 on the storylines are fiction and branch on flags.
// From 2018 a quarter deals one or two cards (engine/game.ts dealHand), so most real milestones are 'must'.

const T = dateToTurn;

/** Yearly meetings reuse one text; each year is its own card so it can fire once. */
const yearly = (prefix: string, textKey: string, years: number[], quarter: number, base: Omit<EventDef, 'id' | 'from' | 'to' | 'textKey'>): EventDef[] =>
  years.map((y) => ({ ...base, id: `${prefix}_${y}`, from: T(y, quarter), to: T(y, quarter), textKey }));

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const EVENTS_V4: EventDef[] = [
  // ================================================================== 2018
  {
    id: 'e4_amendment', character: 'chief_of_staff', from: T(2018, 1), to: T(2018, 1), priority: 'must', meeting: 'two_sessions', requires: ['term_limits_gone'],
    choices: [
      { id: 'unanimous', effects: { power: 4, international: -2, mood: -1 }, blocs: { elders: -6, tuanpai: -4 }, axes: { politics: 4 } },
      { id: 'allow_dissent', effects: { power: 3, international: -1 }, blocs: { elders: -2 } },
      { id: 'no_fanfare', effects: { power: 2 }, blocs: { elders: 2, tuanpai: 2 } },
    ],
  },
  {
    id: 'e4_successor_test', character: 'chief_of_staff', from: T(2018, 1), to: T(2018, 1), priority: 'must', meeting: 'two_sessions', requires: ['successor'],
    choices: [
      { id: 'keep_word', effects: { international: 3, mood: 2 }, blocs: { elders: 8, tuanpai: 6 } },
      { id: 'amend_anyway', effects: { power: 8, international: -4, mood: -3 }, blocs: { elders: -14, tuanpai: -10, xi: 6 }, backlash: 6, clearFlags: ['successor'], setFlags: ['term_limits_gone'] },
    ],
  },
  {
    id: 'e4_supervision', character: 'wang_qishan', from: T(2018, 1), to: T(2018, 2), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'create', effects: { power: 4, mood: 2, international: -1 }, axes: { politics: 5 }, blocs: { others: -4 }, dirt: { jiang: 5, tuanpai: 5, security: 5 }, setFlags: ['supervision_commission'] },
      { id: 'party_only', effects: { power: 1 }, blocs: { others: 2 } },
    ],
  },
  {
    id: 'e4_zte', character: 'liu_he', from: T(2018, 2), to: T(2018, 2), priority: 'must', meeting: 'red_phone',
    choices: [
      { id: 'pay', effects: { economy: 3, mood: -2, international: 2 }, blocs: { jiang: 4, pla: -3 } },
      { id: 'retaliate', effects: { economy: -3, mood: 3, international: -2 }, axes: { foreign: 4 }, blocs: { pla: 4, jiang: -4 } },
      { id: 'self_reliance', effects: { economy: -2, military: 1 }, axes: { economics: 4 }, blocs: { pla: 3 }, setFlags: ['chip_push'] },
    ],
  },
  {
    id: 'e4_tariffs', character: 'liu_he', from: T(2018, 3), to: T(2018, 3), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'match', effects: { economy: -4, mood: 3, international: -1 }, axes: { foreign: 5 }, blocs: { pla: 3, jiang: -4 } },
      { id: 'buy', effects: { economy: -1, international: 3, power: -2 }, axes: { foreign: -3 }, blocs: { jiang: 4, princelings: -4 } },
      { id: 'devalue', effects: { economy: 3, international: -3 }, blocs: { jiang: 2 }, setFlags: ['yuan_weapon'] },
    ],
  },
  {
    id: 'e4_xinjiang', character: 'ambassador', from: T(2018, 3), to: T(2018, 4), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'vocational', effects: { power: 2, international: -4 }, axes: { politics: 4 }, blocs: { security: 5, tuanpai: -3 }, regions: { europe: -4, americas: -4 }, setFlags: ['xinjiang_camps'] },
      { id: 'tours', effects: { international: -1 }, blocs: { security: 2 }, regions: { centralasia: 3, africa: 2 }, setFlags: ['xinjiang_camps'] },
      { id: 'wind_down', effects: { international: 5, power: -3 }, axes: { politics: -5 }, blocs: { security: -8, xi: -3 }, regions: { europe: 4, americas: 3 } },
    ],
  },
  {
    id: 'e4_meng', character: 'wang_yi', from: T(2018, 4), to: T(2019, 1), priority: 'must', meeting: 'red_phone',
    choices: [
      { id: 'detain', effects: { international: -4, mood: 3, power: 2 }, axes: { foreign: 5 }, blocs: { security: 4, jiang: -3 }, regions: { americas: -6, europe: -3 }, setFlags: ['hostage_diplomacy'] },
      { id: 'canola', effects: { international: -1, economy: -1, mood: 2 }, regions: { americas: -3 } },
      { id: 'courts', effects: { international: 2, mood: -3 }, axes: { foreign: -3 }, blocs: { pla: -3, jiang: 3 } },
    ],
  },
  {
    id: 'e4_gene_babies', character: 'dr_qian', from: T(2018, 4), to: T(2019, 1), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'prosecute', effects: { international: 3, mood: 1 }, axes: { politics: 2 } },
      { id: 'quiet', effects: { international: -1 }, censorship: 4 },
    ],
  },

  // ================================================================== 2019
  {
    id: 'e4_huawei_list', character: 'liu_he', from: T(2019, 2), to: T(2019, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'blacklist', effects: { economy: -2, international: -2, mood: 2 }, axes: { foreign: 5, economics: 3 }, blocs: { pla: 3, jiang: -3 }, setFlags: ['chip_push'] },
      { id: 'concede', effects: { economy: 3, power: -3 }, axes: { foreign: -4 }, blocs: { jiang: 5, princelings: -5, pla: -3 } },
      { id: 'rare_earths', effects: { international: -2, economy: -1, power: 2 }, axes: { foreign: 3 }, strait: { deterrence: 3 }, blocs: { pla: 2 }, setFlags: ['rare_earth_lever'] },
    ],
  },
  {
    id: 'e4_hk_bill', character: 'chief_of_staff', from: T(2019, 2), to: T(2019, 3), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'withdraw', effects: { international: 4, power: -3, mood: 1 }, axes: { politics: -3 }, blocs: { security: -5, tuanpai: 4 }, setFlags: ['hk_soft'] },
      { id: 'hold', effects: { international: -3, power: 2 }, blocs: { security: 4 } },
      { id: 'pap', effects: { military: 2, international: -4, power: 3, mood: 1 }, axes: { politics: 5 }, blocs: { security: 5, pla: 3, tuanpai: -5 }, regions: { europe: -3, americas: -3 }, setFlags: ['hk_hardline'] },
    ],
  },
  {
    id: 'e4_parade_2019', character: 'general_zhao', from: T(2019, 4), to: T(2019, 4), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'missiles', effects: { military: 4, mood: 4, international: -2 }, axes: { foreign: 4 }, strait: { deterrence: 5, tension: 3 }, blocs: { pla: 6, tuanpai: -2 } },
      { id: 'floats', effects: { mood: 5, economy: -1 }, blocs: { pla: -3 } },
    ],
  },
  {
    id: 'e4_phase_one', character: 'liu_he', from: T(2019, 4), to: T(2020, 1), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'sign', effects: { economy: 3, international: 3, power: -1 }, axes: { foreign: -3 }, blocs: { jiang: 4, pla: -3 }, setFlags: ['phase_one'] },
      { id: 'stall', effects: { economy: -3, mood: 2 }, axes: { foreign: 3 }, blocs: { pla: 3, jiang: -4 } },
    ],
  },

  // ================================================================== 2020
  {
    id: 'e4_wuhan', character: 'li_keqiang', from: T(2020, 1), to: T(2020, 1), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'lockdown', effects: { economy: -6, mood: 1, power: 3, international: 1 }, axes: { politics: 4 }, blocs: { security: 4, jiang: -3 }, setFlags: ['zero_covid'] },
      { id: 'transparent', effects: { economy: -4, mood: 4, international: 5, power: -3 }, axes: { politics: -4 }, censorship: -10, blocs: { security: -5, tuanpai: 4 }, setFlags: ['zero_covid'] },
      {
        id: 'downplay', effects: {}, censorship: 8,
        gamble: { chance: 0.2, success: { effects: { economy: 3 } }, failure: { effects: { mood: -10, international: -6, economy: -6 }, hidden: 10, blocs: { tuanpai: -5 } } },
      },
    ],
  },
  {
    id: 'e4_doctor', character: 'director_bai', from: T(2020, 1), to: T(2020, 1), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'martyr', effects: { mood: 6, power: -2 }, censorship: -5, blocs: { security: -4, tuanpai: 3 } },
      { id: 'inquiry', effects: { mood: 3 } },
      { id: 'censor', effects: { mood: -6, power: 2 }, censorship: 10, hidden: 5, blocs: { security: 4 } },
    ],
  },
  {
    id: 'e4_mask_diplomacy', character: 'wang_yi', from: T(2020, 2), to: T(2020, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'wolf', effects: { mood: 3, international: -4 }, axes: { foreign: 8 }, blocs: { pla: 4, tuanpai: -3 }, regions: { europe: -5 }, setFlags: ['wolf_warrior'] },
      { id: 'masks', effects: { international: 5, economy: -2 }, axes: { foreign: -3 }, regions: { all: 3 } },
      { id: 'inquiry', effects: { international: 6, power: -4 }, axes: { foreign: -5 }, blocs: { security: -5, pla: -3 }, regions: { europe: 4 } },
    ],
  },
  {
    id: 'e4_nsl', character: 'chief_of_staff', from: T(2020, 2), to: T(2020, 2), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'nsl', effects: { power: 5, international: -4 }, axes: { politics: 6 }, blocs: { security: 6, tuanpai: -4 }, regions: { europe: -5, americas: -5 }, setFlags: ['hk_nsl'] },
      { id: 'local', effects: { international: 2, power: -2 }, blocs: { security: -3, tuanpai: 3 } },
    ],
  },
  {
    id: 'e4_galwan', character: 'general_zhao', from: T(2020, 2), to: T(2020, 3), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'hold', effects: { military: 2, mood: 2, international: -2 }, blocs: { pla: 5 } },
      { id: 'disengage', effects: { international: 3 }, blocs: { pla: -5 } },
      {
        id: 'push', effects: { international: -3 }, axes: { foreign: 5 }, blocs: { pla: 6, tuanpai: -4 },
        gamble: { chance: 0.5, success: { effects: { military: 4, mood: 4 } }, failure: { effects: { military: -5, mood: -4 }, blocs: { pla: -6 } } },
      },
    ],
  },
  {
    id: 'e4_red_lines', character: 'yi_gang', from: T(2020, 3), to: T(2020, 3), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'impose', effects: { economy: -3, power: 1 }, axes: { economics: 3 }, blocs: { jiang: -5 }, setFlags: ['three_red_lines'] },
      { id: 'soft', effects: { economy: 3 }, blocs: { jiang: 4 }, setFlags: ['debt_up'] },
    ],
  },
  {
    id: 'e4_ant', character: 'yi_gang', from: T(2020, 4), to: T(2020, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'halt', effects: { power: 3, economy: -3, international: -1 }, axes: { economics: 6 }, blocs: { jiang: -8, security: 3 }, setFlags: ['tech_crackdown'] },
      { id: 'list', effects: { economy: 5, international: 2, power: -3 }, axes: { economics: -5 }, blocs: { jiang: 6, princelings: -4 } },
      { id: 'list_later', effects: { economy: 1, power: 1 }, blocs: { jiang: -2 } },
    ],
  },

  // ================================================================== 2021
  {
    id: 'e4_plan14', character: 'li_keqiang', from: T(2021, 1), to: T(2021, 1), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'self_reliance', effects: { economy: 1, military: 2, international: -1 }, axes: { economics: 5, foreign: 3 }, blocs: { pla: 4, jiang: -3 }, setFlags: ['chip_push'] },
      { id: 'opening', effects: { economy: 3, international: 3 }, axes: { economics: -5 }, blocs: { jiang: 5, tuanpai: 3, pla: -3 } },
      { id: 'no_number', effects: { power: 2, economy: -1, mood: 1 }, blocs: { tuanpai: 2 } },
    ],
  },
  {
    id: 'e4_poverty', character: 'secretary_ma', from: T(2021, 1), to: T(2021, 1), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'declare', effects: { mood: 5, power: 3 }, blocs: { xi: 4 }, setFlags: ['xiaokang'] },
      { id: 'keep_paying', effects: { mood: 3, economy: -2 }, blocs: { tuanpai: 4 }, setFlags: ['xiaokang'] },
    ],
  },
  {
    id: 'e4_hk_patriots', character: 'chief_of_staff', from: T(2021, 1), to: T(2021, 2), meeting: 'two_sessions', requires: ['hk_nsl'], weight: 4,
    choices: [
      { id: 'patriots', effects: { power: 3, international: -2 }, axes: { politics: 4 }, blocs: { security: 3 } },
      { id: 'leave', effects: { international: 2 }, blocs: { security: -3 } },
    ],
  },
  {
    id: 'e4_three_child', character: 'dr_qian', from: T(2021, 2), to: T(2021, 2), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'three', effects: { mood: 1, economy: 1 } },
      { id: 'no_limits', effects: { mood: 3, economy: 1 }, axes: { politics: -2 }, blocs: { security: -2 } },
    ],
  },
  {
    id: 'e4_double_reduction', character: 'director_bai', from: T(2021, 3), to: T(2021, 3), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'ban', effects: { mood: 3, economy: -4, international: -1 }, axes: { economics: 6, politics: 3 }, blocs: { jiang: -6, princelings: 3 }, setFlags: ['tech_crackdown'] },
      { id: 'regulate', effects: { mood: 1, economy: -1 }, axes: { economics: 2 } },
      { id: 'leave', effects: { economy: 2, mood: -2 }, axes: { economics: -3 }, blocs: { jiang: 3 } },
    ],
  },
  {
    id: 'e4_evergrande', character: 'liu_he', from: T(2021, 3), to: T(2021, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'no_bailout', effects: { economy: -6, mood: -3, power: 1 }, axes: { economics: 2 }, blocs: { jiang: -5 }, setFlags: ['property_bust'] },
      { id: 'bailout', effects: { economy: 3, mood: 1 }, blocs: { jiang: 4, princelings: -3 }, setFlags: ['debt_up'] },
      { id: 'managed', effects: { economy: -3 }, capital: -5, blocs: { jiang: -1 }, setFlags: ['property_bust'] },
    ],
  },
  {
    id: 'e4_resolution', character: 'wang_huning', from: T(2021, 4), to: T(2021, 4), priority: 'must', meeting: 'plenum',
    choices: [
      { id: 'two_establishes', effects: { power: 6 }, axes: { politics: 5 }, blocs: { elders: -6, tuanpai: -5, xi: 5 }, setFlags: ['historical_resolution'] },
      { id: 'collective', effects: { power: 1, mood: 1 }, blocs: { elders: 5, tuanpai: 4 } },
    ],
  },

  // ================================================================== 2022
  {
    id: 'e4_no_limits', character: 'wang_yi', from: T(2022, 1), to: T(2022, 1), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'no_limits', effects: { international: -1, military: 2 }, axes: { foreign: 5 }, blocs: { pla: 4, jiang: -2 }, regions: { europe: -4, centralasia: 2 }, setFlags: ['no_limits'] },
      { id: 'partnership', effects: { international: 2 }, axes: { foreign: -2 }, blocs: { pla: -2 } },
    ],
  },
  {
    id: 'e4_ukraine', character: 'wang_yi', from: T(2022, 1), to: T(2022, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'tilt', effects: { economy: 2, international: -1 }, blocs: { pla: 2 }, regions: { europe: -4 } },
      { id: 'condemn', effects: { international: 6, power: -2 }, axes: { foreign: -6 }, blocs: { pla: -6, princelings: -4, tuanpai: 4 }, regions: { europe: 8 }, clearFlags: ['no_limits'] },
      { id: 'arm', effects: { international: -7, military: 3 }, axes: { foreign: 8 }, blocs: { pla: 6, jiang: -6, tuanpai: -5 }, regions: { europe: -12, americas: -6 } },
    ],
  },
  {
    id: 'e4_shanghai', character: 'li_qiang', from: T(2022, 2), to: T(2022, 2), priority: 'must', meeting: 'psc', requires: ['zero_covid'],
    choices: [
      { id: 'lockdown', effects: { economy: -6, mood: -6, power: 2 }, axes: { politics: 3 }, blocs: { security: 3, jiang: -6 }, setFlags: ['zero_covid_long'] },
      { id: 'targeted', effects: { economy: -2, mood: -2 }, blocs: { jiang: 2 } },
      {
        id: 'live_with', effects: { power: -2 }, axes: { politics: -3 }, blocs: { security: -4, jiang: 5 }, clearFlags: ['zero_covid'], setFlags: ['covid_exit'],
        gamble: { chance: 0.5, success: { effects: { economy: 4, mood: 2 } }, failure: { effects: { mood: -6, economy: -2 } } },
      },
    ],
  },
  {
    id: 'e4_pelosi', character: 'general_zhao', from: T(2022, 3), to: T(2022, 3), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'drills', effects: { international: -3, mood: 2 }, strait: { deterrence: 10, tension: 8 }, blocs: { pla: 5, jiang: -2 } },
      { id: 'statement', effects: { international: 1 }, strait: { deterrence: -5 }, blocs: { pla: -5 } },
      { id: 'sanctions', effects: { economy: -1, international: -1 }, strait: { deterrence: 3, tension: 3 } },
    ],
  },
  {
    id: 'e4_third_term', character: 'chief_of_staff', from: T(2022, 4), to: T(2022, 4), priority: 'must', meeting: 'congress', requires: ['term_limits_gone'],
    choices: [
      { id: 'loyalists', effects: { power: 8, international: -1 }, strength: { xi: 8, tuanpai: -4, jiang: -4 }, blocs: { tuanpai: -12, elders: -8, jiang: -6, xi: 6 }, backlash: 6, setFlags: ['loyal_psc'] },
      { id: 'balanced', effects: { power: 2, economy: 1 }, strength: { xi: 3, jiang: -3 }, blocs: { tuanpai: 6, elders: 4 } },
      { id: 'heir_signal', effects: { power: -2, mood: 1 }, blocs: { elders: 8, tuanpai: 4 }, heir: 'xi' },
    ],
  },
  {
    id: 'e4_handover', character: 'chief_of_staff', from: T(2022, 4), to: T(2022, 4), priority: 'must', meeting: 'congress', requires: ['successor'],
    choices: [
      { id: 'cmc_only', effects: { power: -6, international: 4, mood: 2 }, blocs: { elders: 10, tuanpai: 8 }, setFlags: ['cmc_only'] },
      { id: 'stay', effects: { power: 6, international: -4, mood: -2 }, blocs: { elders: -12, tuanpai: -12, xi: 6 }, backlash: 8, clearFlags: ['successor'], setFlags: ['term_limits_gone'] },
    ],
  },
  {
    id: 'e4_limits_kept', character: 'chief_of_staff', from: T(2022, 4), to: T(2022, 4), priority: 'must', meeting: 'congress', excludes: ['term_limits_gone', 'successor'],
    choices: [
      { id: 'amend_now', effects: { power: 6, international: -4, mood: -2 }, blocs: { elders: -10, tuanpai: -8, xi: 4 }, backlash: 6, setFlags: ['term_limits_gone'] },
      { id: 'party_only', effects: { power: -2, international: 2 }, blocs: { elders: 4, tuanpai: 2 } },
      { id: 'cmc_only', effects: { power: -6, international: 4, mood: 2 }, blocs: { elders: 10, tuanpai: 8 }, setFlags: ['cmc_only'] },
    ],
  },
  {
    id: 'e4_a4', character: 'director_bai', from: T(2022, 4), to: T(2022, 4), priority: 'must', meeting: 'psc', requires: ['zero_covid'],
    choices: [
      { id: 'reopen', effects: { mood: 4, economy: 3, international: 2, power: -2 }, blocs: { jiang: 4, security: -3 }, clearFlags: ['zero_covid'], setFlags: ['covid_exit'] },
      { id: 'crack_down', effects: { mood: -6, power: 3, economy: -2 }, censorship: 10, blocs: { security: 6, tuanpai: -4 } },
      { id: 'phased', effects: { mood: 1, economy: 1 }, clearFlags: ['zero_covid'], setFlags: ['covid_exit'] },
    ],
  },
  {
    id: 'e4_space_station', character: 'general_zhao', from: T(2022, 4), to: T(2023, 1), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'national', effects: { mood: 4, military: 1 }, blocs: { pla: 3 } },
      { id: 'open', effects: { international: 4, mood: 2 }, regions: { africa: 3, seasia: 2 } },
    ],
  },

  // ================================================================== 2023
  {
    id: 'e4_party_state', character: 'cai_qi', from: T(2023, 1), to: T(2023, 1), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'commissions', effects: { power: 4, economy: -1 }, axes: { politics: 5 }, blocs: { tuanpai: -4, jiang: -3, xi: 4 }, setFlags: ['party_state'] },
      { id: 'light', effects: { economy: 1 }, blocs: { tuanpai: 2 } },
    ],
  },
  {
    id: 'e4_balloon', character: 'wang_yi', from: T(2023, 1), to: T(2023, 1), meeting: 'red_phone', weight: 3,
    choices: [
      { id: 'airship', effects: { international: -1, mood: 1 }, blocs: { pla: 2 } },
      { id: 'apologize', effects: { international: 3, power: -2 }, blocs: { pla: -4 } },
    ],
  },
  {
    id: 'e4_saudi_iran', character: 'wang_yi', from: T(2023, 1), to: T(2023, 2), meeting: 'psc', weight: 3,
    choices: [
      { id: 'host', effects: { international: 5, power: 1 }, axes: { foreign: -2 }, regions: { africa: 2, centralasia: 3 } },
      { id: 'pass', effects: {} },
    ],
  },
  {
    id: 'e4_rocket_force', character: 'general_zhao', from: T(2023, 3), to: T(2023, 4), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'sweep', effects: { military: -5, power: 5 }, blocs: { pla: -12 }, strength: { pla: -3, xi: 3 }, backlash: 8, dirt: { pla: -10 }, setFlags: ['rocket_purge'] },
      { id: 'quiet', effects: { military: -2, power: 2 }, blocs: { pla: -4 }, dirt: { pla: -4 } },
      { id: 'leave', effects: { power: -3 }, blocs: { pla: 5 }, dirt: { pla: 6 } },
    ],
  },
  {
    id: 'e4_youth_data', character: 'director_bai', from: T(2023, 3), to: T(2023, 3), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'suspend', effects: { mood: -1 }, censorship: 5, hidden: 6 },
      { id: 'publish', effects: { mood: -3, international: 2 } },
      { id: 'jobs', effects: { economy: -3, mood: 4 }, axes: { economics: 3 }, blocs: { tuanpai: 4 } },
    ],
  },
  {
    id: 'e4_country_garden', character: 'he_lifeng', from: T(2023, 3), to: T(2023, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'whitelist', effects: { economy: 2, mood: 2 }, blocs: { jiang: 2 } },
      { id: 'buy_homes', effects: { economy: 4, mood: 2 }, axes: { economics: 4 }, blocs: { jiang: 4 }, setFlags: ['debt_up'] },
      { id: 'let_fail', effects: { economy: -5, mood: -4, power: 1 }, axes: { economics: -2 }, blocs: { jiang: -5 } },
    ],
  },
  {
    id: 'e4_li_keqiang', character: 'director_bai', from: T(2023, 4), to: T(2023, 4), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'honours', effects: { mood: 3, power: -1 }, blocs: { tuanpai: 8, elders: 4 } },
      { id: 'restrict', effects: { mood: -3, power: 1 }, censorship: 5, blocs: { tuanpai: -6, security: 3 } },
    ],
  },
  {
    id: 'e4_woodside', character: 'wang_yi', from: T(2023, 4), to: T(2023, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'channels', effects: { international: 4 }, axes: { foreign: -3 }, strait: { tension: -5 }, blocs: { pla: -3 } },
      { id: 'cold', effects: { mood: 1, international: -1 }, axes: { foreign: 2 }, blocs: { pla: 2 } },
    ],
  },

  // ================================================================== 2024
  {
    id: 'e4_joint_sword', character: 'general_zhao', from: T(2024, 2), to: T(2024, 2), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'drills', effects: { international: -2, mood: 1 }, strait: { deterrence: 8, tension: 8 }, blocs: { pla: 5 } },
      { id: 'coast_guard', effects: { international: -1 }, strait: { deterrence: 4, tension: 3 }, blocs: { pla: 1 } },
      { id: 'restraint', effects: { international: 3 }, strait: { deterrence: -4, tension: -4 }, blocs: { pla: -5 } },
    ],
  },
  {
    id: 'e4_shoal', character: 'wang_yi', from: T(2024, 2), to: T(2024, 3), meeting: 'psc', weight: 3,
    choices: [
      { id: 'cannon', effects: { military: 2, international: -3 }, axes: { foreign: 4 }, blocs: { pla: 4 }, regions: { seasia: -6 } },
      { id: 'arrangement', effects: { international: 3 }, axes: { foreign: -2 }, blocs: { pla: -3 }, regions: { seasia: 5 } },
    ],
  },
  {
    id: 'e4_third_plenum', character: 'wang_huning', from: T(2024, 3), to: T(2024, 3), priority: 'must', meeting: 'plenum',
    choices: [
      { id: 'retirement', effects: { economy: 3, mood: -4 }, blocs: { tuanpai: -2, jiang: 3 }, setFlags: ['retirement_raised'] },
      { id: 'market', effects: { economy: 3, international: 2 }, axes: { economics: -5 }, blocs: { jiang: 4, tuanpai: 2, security: -2 } },
      { id: 'security', effects: { power: 3 }, axes: { politics: 4 }, blocs: { security: 4, jiang: -3 } },
    ],
  },
  {
    id: 'e4_bazooka', character: 'pan_gongsheng', from: T(2024, 3), to: T(2024, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'bazooka', effects: { economy: 5 }, blocs: { jiang: 4 }, setFlags: ['debt_up'] },
      { id: 'households', effects: { economy: 3, mood: 4 }, axes: { economics: 2 }, blocs: { tuanpai: 4, princelings: -2 }, setFlags: ['consumption_shift'] },
      { id: 'hold', effects: { economy: -3, power: 1 }, blocs: { jiang: -3 } },
    ],
  },
  {
    id: 'e4_trump_back', character: 'wang_yi', from: T(2024, 4), to: T(2024, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'toolkit', effects: { economy: -1, international: -1, power: 1 }, axes: { foreign: 3 }, blocs: { pla: 3 }, setFlags: ['rare_earth_lever'] },
      { id: 'charm', effects: { international: 3 }, axes: { foreign: -2 }, blocs: { jiang: 3, pla: -2 } },
    ],
  },

  // ================================================================== 2025
  {
    id: 'e4_deepseek', character: 'lucy_hou', from: T(2025, 1), to: T(2025, 1), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'symposium', effects: { economy: 4, mood: 2 }, axes: { economics: -4 }, blocs: { jiang: 6, security: -2 }, clearFlags: ['tech_crackdown'], setFlags: ['private_reset'] },
      { id: 'state_ai', effects: { economy: 1, military: 2 }, axes: { economics: 4 }, blocs: { pla: 4, jiang: -3 } },
      { id: 'open_source', effects: { international: 4, economy: 2 }, axes: { foreign: -2 }, regions: { all: 2 }, blocs: { security: -3 } },
    ],
  },
  {
    id: 'e4_liberation_day', character: 'he_lifeng', from: T(2025, 2), to: T(2025, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'match', effects: { economy: -4, mood: 4 }, axes: { foreign: 5 }, blocs: { pla: 4, jiang: -4 } },
      { id: 'rare_earths', effects: { economy: -1, international: -1, power: 2 }, strait: { deterrence: 4 }, blocs: { pla: 3 }, setFlags: ['rare_earth_lever'] },
      { id: 'talks', effects: { economy: 2, power: -2 }, axes: { foreign: -3 }, blocs: { jiang: 4, pla: -4 } },
    ],
  },
  {
    id: 'e4_parade_2025', character: 'general_zhao', from: T(2025, 3), to: T(2025, 3), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'rostrum', effects: { military: 3, international: -2, mood: 3 }, axes: { foreign: 5 }, blocs: { pla: 5, tuanpai: -3 }, regions: { europe: -4, centralasia: 3 } },
      { id: 'global_south', effects: { international: 3, mood: 2 }, regions: { africa: 4, seasia: 2 } },
    ],
  },
  {
    id: 'e4_overcapacity', character: 'he_lifeng', from: T(2025, 3), to: T(2026, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'involution', effects: { economy: -2, international: 3 }, axes: { economics: 3 }, blocs: { jiang: -3 } },
      { id: 'export', effects: { economy: 4, international: -4 }, blocs: { jiang: 3 }, regions: { europe: -5, americas: -3 } },
    ],
  },
  {
    id: 'e4_generals_expelled', character: 'li_xi', from: T(2025, 4), to: T(2025, 4), priority: 'must', meeting: 'plenum',
    choices: [
      { id: 'announce', effects: { power: 4, military: -3, mood: 2 }, blocs: { pla: -10 }, strength: { pla: -2, xi: 2 }, backlash: 6, dirt: { pla: -8 } },
      { id: 'quiet', effects: { power: 2, military: -1 }, blocs: { pla: -4 } },
    ],
  },
  {
    id: 'e4_busan', character: 'wang_yi', from: T(2025, 4), to: T(2025, 4), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'truce', effects: { economy: 4, international: 3 }, axes: { foreign: -2 }, blocs: { jiang: 4, pla: -2 } },
      { id: 'hold_out', effects: { economy: -2, power: 2, mood: 1 }, axes: { foreign: 3 }, blocs: { pla: 3 } },
    ],
  },
  {
    id: 'e4_takaichi', character: 'wang_yi', from: T(2025, 4), to: T(2026, 1), meeting: 'psc', weight: 3,
    choices: [
      { id: 'pressure', effects: { mood: 3, international: -2, economy: -1 }, axes: { foreign: 5 }, blocs: { pla: 4 }, strait: { deterrence: 3 } },
      { id: 'protest', effects: { international: 1 }, blocs: { pla: -2 } },
    ],
  },

  // ================================================================== 2026
  {
    id: 'e4_vice_chairman', character: 'li_xi', from: T(2026, 1), to: T(2026, 1), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'rebuild', effects: { power: 5, military: -4 }, blocs: { pla: -10 }, strength: { pla: -3, xi: 3 }, backlash: 8, organs: { cmc: true } },
      { id: 'steady', effects: { power: 2, military: -1 }, blocs: { pla: -3 } },
    ],
  },
  {
    id: 'e4_plan15', character: 'li_qiang', from: T(2026, 1), to: T(2026, 1), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'tech', effects: { economy: 2, military: 2, international: -1 }, axes: { economics: 4 }, blocs: { pla: 4, tuanpai: -2 }, setFlags: ['chip_push'] },
      { id: 'people', effects: { mood: 4, economy: 2 }, axes: { economics: -2 }, blocs: { tuanpai: 5, jiang: 2 }, setFlags: ['consumption_shift'] },
      { id: 'security', effects: { power: 3, economy: -1 }, axes: { politics: 4, foreign: 2 }, blocs: { security: 5, jiang: -3 } },
    ],
  },
  {
    id: 'e4_trump_beijing', character: 'wang_yi', from: T(2026, 2), to: T(2026, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'business', effects: { economy: 4, international: 4 }, axes: { foreign: -2 }, blocs: { jiang: 5, pla: -3 } },
      {
        id: 'taiwan_words', effects: { international: 1 }, axes: { foreign: 3 }, blocs: { pla: 3 },
        gamble: { chance: 0.35, success: { effects: { power: 4, mood: 3 }, strait: { deterrence: 6 } }, failure: { effects: { international: -1 } } },
      },
      { id: 'cool', effects: { mood: 1, economy: -1 }, axes: { foreign: 2 } },
    ],
  },
  {
    id: 'e4_apec', character: 'wang_yi', from: T(2026, 4), to: T(2026, 4), meeting: 'psc', weight: 4,
    choices: [
      { id: 'showcase', effects: { international: 4, economy: 2 }, regions: { seasia: 3, americas: 2 } },
      { id: 'trade_club', effects: { international: 2, economy: 3 }, axes: { economics: -2 }, regions: { seasia: 5 }, blocs: { jiang: 3 } },
    ],
  },

  // ================================================================== 2027–2035: fiction
  {
    id: 'e4_deflation', character: 'dr_qian', from: T(2026, 3), to: T(2028, 4), meeting: 'cewc', weight: 3,
    choices: [
      { id: 'cash', effects: { economy: 4, mood: 3 }, axes: { economics: 2 }, blocs: { tuanpai: 4, princelings: -3 }, setFlags: ['consumption_shift', 'debt_up'] },
      { id: 'build', effects: { economy: 3 }, blocs: { jiang: 3 }, setFlags: ['debt_up'] },
      { id: 'endure', effects: { economy: -3, power: 1 }, blocs: { jiang: -2 } },
    ],
  },
  {
    id: 'e4_ready_2027', character: 'general_zhao', from: T(2027, 2), to: T(2027, 3), priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'declare', effects: { international: -3, military: 2, mood: 2 }, strait: { deterrence: 10, tension: 8 }, blocs: { pla: 6 }, setFlags: ['ready_2027'] },
      { id: 'honest', effects: { military: 3, power: -1 }, strait: { deterrence: -4 }, blocs: { pla: -4, tuanpai: 2 } },
      {
        id: 'exercise', effects: { international: -1 }, blocs: { pla: 4 },
        gamble: { chance: 0.6, success: { strait: { deterrence: 12, tension: 6 }, effects: { mood: 2 } }, failure: { effects: { military: -6, power: -2 }, blocs: { pla: -6 } } },
      },
    ],
  },
  {
    id: 'e4_hukou', character: 'secretary_ma', from: T(2027, 1), to: T(2029, 4), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'abolish', effects: { mood: 6, economy: 3, power: -2 }, axes: { politics: -3, economics: -2 }, blocs: { security: -6, tuanpai: 5 }, setFlags: ['hukou_reform'] },
      { id: 'gradual', effects: { mood: 2, economy: 1 }, blocs: { tuanpai: 2 } },
      { id: 'keep', effects: { mood: -2, power: 1 }, blocs: { security: 3 } },
    ],
  },
  {
    id: 'e4_bri_debts', character: 'wang_yi', from: T(2027, 1), to: T(2030, 4), meeting: 'psc', weight: 2, requires: ['bri'],
    choices: [
      { id: 'forgive', effects: { international: 5, economy: -3 }, regions: { africa: 8, seasia: 3 }, blocs: { pla: -2 } },
      { id: 'seize', effects: { military: 2, international: -4, economy: 1 }, axes: { foreign: 5 }, regions: { africa: -8, seasia: -4 }, blocs: { pla: 5 }, setFlags: ['debt_trap_headlines'] },
      { id: 'restructure', effects: { international: 2, economy: -1 }, regions: { africa: 3 } },
    ],
  },
  {
    id: 'e4_birth_rate', character: 'aunt_zhang', from: T(2027, 1), to: T(2031, 4), meeting: 'two_sessions', weight: 2,
    choices: [
      { id: 'childcare', effects: { economy: -3, mood: 4 }, axes: { economics: 3 }, blocs: { tuanpai: 4 }, setFlags: ['family_support'] },
      { id: 'campaign', effects: { mood: -2, power: 1 }, axes: { politics: 2 } },
      { id: 'robots', effects: { economy: 2 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_fourth_term', character: 'chief_of_staff', from: T(2027, 4), to: T(2027, 4), priority: 'must', meeting: 'congress', requires: ['term_limits_gone'],
    choices: [
      { id: 'fourth', effects: { power: 5, international: -1 }, blocs: { elders: -8, tuanpai: -4 } },
      { id: 'chairman', effects: { power: 8, international: -3, mood: -1 }, axes: { politics: 8 }, blocs: { elders: -12, tuanpai: -8, xi: 6 }, backlash: 6, setFlags: ['party_chairman'] },
      { id: 'heir', effects: { power: -3, mood: 2, international: 2 }, blocs: { elders: 8, tuanpai: 6 }, heir: 'xi' },
    ],
  },
  {
    id: 'e4_slate_21', character: 'chief_of_staff', from: T(2027, 4), to: T(2027, 4), priority: 'must', meeting: 'congress',
    choices: [
      { id: 'loyalists', effects: { power: 5 }, strength: { xi: 5, tuanpai: -3, jiang: -2 }, blocs: { tuanpai: -8, jiang: -6, xi: 4 }, backlash: 4 },
      { id: 'technocrats', effects: { economy: 3, power: -2 }, strength: { tuanpai: 2, jiang: 2, xi: -4 }, blocs: { tuanpai: 5, jiang: 5 } },
      { id: 'generals', effects: { military: 3, power: 1 }, strength: { pla: 4, xi: -2, tuanpai: -2 }, blocs: { pla: 8, tuanpai: -5 } },
    ],
  },
  {
    id: 'e4_cmc_regency', character: 'chief_of_staff', from: T(2027, 4), to: T(2027, 4), priority: 'must', meeting: 'congress', requires: ['cmc_only'],
    choices: [
      { id: 'stay_back', effects: { international: 3, mood: 2, power: -2 }, blocs: { elders: 6, tuanpai: 6 } },
      { id: 'return', effects: { power: 8, international: -4, mood: -3 }, blocs: { tuanpai: -14, elders: -12, xi: 6 }, backlash: 10, clearFlags: ['cmc_only'], setFlags: ['term_limits_gone'] },
    ],
  },
  {
    id: 'e4_taiwan_2028', character: 'taiwan_lin', from: T(2028, 1), to: T(2028, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'carrots', effects: { international: 3, economy: -1 }, strait: { tension: -6 }, axes: { foreign: -3 }, blocs: { pla: -4, tuanpai: 3 }, setFlags: ['cross_strait_thaw'] },
      { id: 'pressure', effects: { international: -2, mood: 2 }, strait: { tension: 10, deterrence: 8 }, axes: { foreign: 4 }, blocs: { pla: 5 }, setFlags: ['quarantine_plan'] },
      { id: 'wait', effects: {}, strait: { tension: -2 } },
    ],
  },
  {
    id: 'e4_property_tax', character: 'dr_qian', from: T(2028, 1), to: T(2030, 4), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'levy', effects: { economy: 2, mood: -5 }, axes: { economics: 4 }, blocs: { jiang: -8, princelings: -6, tuanpai: 3 }, setFlags: ['property_tax'] },
      { id: 'pilot', effects: { mood: -1 }, blocs: { jiang: -2 } },
      { id: 'shelve', effects: { economy: -1, power: 1 }, blocs: { jiang: 3, princelings: 3 } },
    ],
  },
  {
    id: 'e4_debt_swap', character: 'he_lifeng', from: T(2028, 1), to: T(2030, 4), meeting: 'cewc', weight: 3, requires: ['debt_up'],
    choices: [
      { id: 'central', effects: { economy: 5, power: 3 }, capital: -8, axes: { economics: 3 }, blocs: { jiang: -3, tuanpai: 3 }, clearFlags: ['debt_up'], setFlags: ['debt_swap'] },
      { id: 'defaults', effects: { economy: -6, mood: -3 }, axes: { economics: -3 }, blocs: { jiang: -5 }, clearFlags: ['debt_up'], setFlags: ['deleveraged'] },
      { id: 'extend', effects: { economy: 1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_chips', character: 'lucy_hou', from: T(2028, 1), to: T(2031, 4), meeting: 'politburo', weight: 3,
    choices: [
      {
        id: 'moonshot', effects: { economy: -4 }, axes: { economics: 4 }, blocs: { pla: 4, jiang: -2 },
        gamble: { chance: 0.45, success: { effects: { economy: 6, military: 3, international: 2 }, setFlags: ['chip_selfreliance'] }, failure: { effects: { economy: -3, power: -2 }, dirt: { jiang: 6 } } },
      },
      { id: 'license', effects: { economy: 2, international: 2 }, axes: { foreign: -2 }, blocs: { pla: -3, jiang: 3 } },
      { id: 'steady', effects: { economy: 1 } },
    ],
  },
  {
    id: 'e4_quarantine', character: 'admiral_shen', from: T(2028, 3), to: T(2031, 4), meeting: 'cmc', weight: 3, requires: ['quarantine_plan'],
    choices: [
      {
        id: 'launch', effects: { international: -3 }, axes: { foreign: 6 }, blocs: { pla: 6, jiang: -6 },
        gamble: { chance: 0.5, success: { effects: { power: 5, mood: 5 }, strait: { deterrence: 15, tension: 10 }, setFlags: ['kinmen_quarantine'] }, failure: { effects: { international: -7, economy: -8, power: -3 }, strait: { deterrence: -10, tension: 15 }, blocs: { pla: -6 } } },
      },
      { id: 'stand_down', effects: { international: 2 }, strait: { tension: -5 }, blocs: { pla: -5 }, clearFlags: ['quarantine_plan'] },
    ],
  },
  {
    id: 'e4_strait_talks', character: 'taiwan_lin', from: T(2029, 1), to: T(2032, 4), meeting: 'psc', weight: 4, requires: ['cross_strait_thaw'],
    choices: [
      {
        id: 'framework', effects: { power: 1 }, axes: { foreign: -3 }, blocs: { pla: -5, tuanpai: 4 },
        gamble: { chance: 0.4, success: { effects: { international: 8, mood: 6, power: 5 }, strait: { tension: -15 }, setFlags: ['strait_framework'] }, failure: { effects: { power: -4, mood: -2 }, strait: { tension: 4 } } },
      },
      { id: 'trade_first', effects: { economy: 3, international: 2 }, strait: { tension: -5 }, blocs: { jiang: 4, pla: -2 } },
      { id: 'pause', effects: {}, blocs: { pla: 2 } },
    ],
  },
  {
    id: 'e4_us_president', character: 'ambassador', from: T(2029, 1), to: T(2029, 1), priority: 'must', meeting: 'psc',
    choices: [
      {
        id: 'bargain', effects: {}, axes: { foreign: -4 }, blocs: { pla: -5, jiang: 4 },
        gamble: { chance: 0.4, success: { effects: { international: 8, economy: 5 }, strait: { tension: -8 }, setFlags: ['us_detente'] }, failure: { effects: { international: -2, power: -3 } } },
      },
      { id: 'test', effects: { international: -3, mood: 2 }, axes: { foreign: 5 }, strait: { deterrence: 6, tension: 6 }, blocs: { pla: 5 } },
      { id: 'wait', effects: { international: 1 } },
    ],
  },
  {
    id: 'e4_scarborough', character: 'admiral_shen', from: T(2028, 1), to: T(2032, 4), meeting: 'cmc', weight: 2,
    choices: [
      { id: 'build', effects: { military: 3, international: -5 }, axes: { foreign: 6 }, regions: { seasia: -10 }, strait: { deterrence: 4 }, blocs: { pla: 6, tuanpai: -3 }, setFlags: ['scs_assertive'] },
      { id: 'code', effects: { international: 6 }, axes: { foreign: -4 }, regions: { seasia: 8 }, blocs: { pla: -6 }, setFlags: ['scs_code'] },
    ],
  },
  {
    id: 'e4_health_rumour', character: 'director_bai', from: T(2028, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'appear', effects: { power: 2, mood: 1 } },
      { id: 'arrest', effects: { power: 1, mood: -3 }, censorship: 8, blocs: { security: 3 } },
      {
        id: 'ignore', effects: {},
        gamble: { chance: 0.6, success: { effects: { mood: 1 } }, failure: { effects: { power: -4 }, blocs: { others: -4 } } },
      },
    ],
  },
  {
    id: 'e4_elders_letter', character: 'chief_of_staff', from: T(2028, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'tea', effects: { power: -1 }, capital: -5, blocs: { elders: 10, tuanpai: 3 } },
      { id: 'investigate', effects: { power: 3 }, blocs: { elders: -12, tuanpai: -6 }, backlash: 6, dirt: { elders: 10 } },
      { id: 'ignore', effects: {}, blocs: { elders: -4 } },
    ],
  },
  {
    id: 'e4_pension', character: 'dr_qian', from: T(2029, 1), to: T(2032, 4), meeting: 'two_sessions', weight: 3,
    choices: [
      { id: 'pool', effects: { economy: -3, mood: 4, power: 1 }, axes: { economics: 3 }, blocs: { tuanpai: 4, jiang: -3 } },
      { id: 'cut', effects: { economy: 2, mood: -6 }, blocs: { tuanpai: -4 } },
      { id: 'soe_shares', effects: { economy: 1, mood: 2 }, axes: { economics: -2 }, blocs: { princelings: -4, jiang: 2 } },
    ],
  },
  {
    id: 'e4_moon', character: 'general_zhao', from: T(2029, 3), to: T(2030, 4), meeting: 'politburo', weight: 4,
    choices: [
      { id: 'flag', effects: { mood: 6, military: 2, international: 2 }, blocs: { pla: 4 }, setFlags: ['moon_landing'] },
      { id: 'partners', effects: { mood: 4, international: 5 }, regions: { all: 3 }, setFlags: ['moon_landing'] },
    ],
  },
  {
    id: 'e4_carbon_peak', character: 'dr_qian', from: T(2030, 1), to: T(2030, 4), priority: 'must', meeting: 'work_conference',
    choices: [
      { id: 'declare', effects: { international: 5, economy: -1, mood: 2 }, regions: { europe: 4 }, blocs: { jiang: -2 }, setFlags: ['carbon_peak'] },
      { id: 'coal', effects: { economy: 2, international: -4 }, regions: { europe: -4 }, blocs: { jiang: 3 } },
    ],
  },
  {
    id: 'e4_robots', character: 'lucy_hou', from: T(2030, 1), to: T(2035, 3), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'basic_income', effects: { mood: 5, economy: -3 }, axes: { economics: 6 }, blocs: { tuanpai: 5, jiang: -4 }, setFlags: ['basic_income'] },
      { id: 'retrain', effects: { mood: 2, economy: -1 } },
      { id: 'slow', effects: { mood: 2, economy: -3 }, blocs: { pla: -2 } },
    ],
  },
  {
    id: 'e4_ai_race', character: 'lucy_hou', from: T(2030, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'governance', effects: { international: 5 }, axes: { foreign: -3 }, regions: { all: 3 }, blocs: { pla: -3 }, setFlags: ['ai_governance'] },
      { id: 'race', effects: { military: 4, economy: 3, international: -2 }, axes: { foreign: 3 }, blocs: { pla: 5 } },
      { id: 'licence', effects: { power: 2, economy: -1 }, axes: { politics: 3 }, censorship: 5, blocs: { security: 4 } },
    ],
  },
  {
    id: 'e4_plan16', character: 'chief_of_staff', from: T(2031, 1), to: T(2031, 1), priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'sprint', effects: { economy: 3, military: 2 }, axes: { economics: 4 }, blocs: { pla: 3, jiang: -2 }, setFlags: ['debt_up'] },
      { id: 'quality', effects: { mood: 3, economy: 1, international: 2 }, axes: { economics: -2 }, blocs: { tuanpai: 4 } },
      { id: 'security', effects: { power: 3 }, axes: { politics: 4, foreign: 3 }, blocs: { security: 5, jiang: -3 } },
    ],
  },
  {
    id: 'e4_strongman', character: 'secretary_ma', from: T(2029, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'transfer', effects: { power: 3 }, blocs: { princelings: -4 }, backlash: 3 },
      { id: 'praise', effects: { economy: 2, power: -2 } },
    ],
  },
  {
    id: 'e4_moscow', character: 'wang_yi', from: T(2030, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'incumbents', effects: { military: 2, international: -1 }, blocs: { pla: 3 }, regions: { europe: -3, centralasia: 2 } },
      { id: 'hedge', effects: { international: 2 }, regions: { europe: 2 } },
      { id: 'pipeline', effects: { economy: 4, international: -1 }, regions: { centralasia: 3 }, blocs: { jiang: 3 } },
    ],
  },
  {
    id: 'e4_korea', character: 'general_zhao', from: T(2031, 1), to: T(2035, 3), meeting: 'red_phone', weight: 2,
    choices: [
      { id: 'border', effects: { military: 2, international: -1 }, blocs: { pla: 3 } },
      { id: 'aid', effects: { economy: -2, international: 3 }, blocs: { pla: -2 } },
      {
        id: 'cross', effects: { international: -3 }, blocs: { pla: 6, tuanpai: -4 },
        gamble: { chance: 0.5, success: { effects: { military: 3, power: 3 } }, failure: { effects: { military: -6, international: -4 }, blocs: { pla: -5 } } },
      },
    ],
  },
  {
    id: 'e4_hong_kong_2030s', character: 'secretary_ma', from: T(2031, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'open', effects: { economy: 3, international: 2 }, axes: { politics: -2 }, blocs: { security: -3, jiang: 3 } },
      { id: 'merge', effects: { power: 2, economy: 1, international: -1 }, axes: { politics: 3 }, blocs: { security: 3 } },
    ],
  },
  {
    id: 'e4_fifth_term', character: 'chief_of_staff', from: T(2032, 4), to: T(2032, 4), priority: 'must', meeting: 'congress', excludes: ['cmc_only'],
    choices: [
      { id: 'fifth', effects: { power: 4, international: -1 }, blocs: { elders: -10, tuanpai: -6 } },
      { id: 'emeritus', effects: { power: -6, international: 4, mood: 3 }, blocs: { elders: 10, tuanpai: 8 }, setFlags: ['cmc_only'] },
      { id: 'age_norms', effects: { power: -2, economy: 1 }, blocs: { elders: 6, tuanpai: 4 } },
    ],
  },
  {
    id: 'e4_slate_22', character: 'chief_of_staff', from: T(2032, 4), to: T(2032, 4), priority: 'must', meeting: 'congress',
    choices: [
      { id: 'young', effects: { power: -2, economy: 2, mood: 2 }, strength: { tuanpai: 2, xi: -2 }, blocs: { tuanpai: 4, elders: 4 } },
      { id: 'loyalists', effects: { power: 4 }, strength: { xi: 4, jiang: -2, tuanpai: -2 }, blocs: { jiang: -6, tuanpai: -6, xi: 3 }, backlash: 4 },
    ],
  },
  {
    id: 'e4_review_2035', character: 'speechwriter', from: T(2035, 3), to: T(2035, 4), priority: 'must', meeting: 'plenum',
    choices: [
      { id: 'declare', effects: { mood: 3, power: 3, international: -1 } },
      { id: 'honest', effects: { international: 2, mood: -1 }, blocs: { tuanpai: 3 } },
      { id: 'next_goal', effects: { power: 2, mood: 1 }, axes: { foreign: 2 }, blocs: { pla: 2 } },
    ],
  },

  // ================================================================== more real events, 2018–2026 (optional)
  {
    id: 'e4_swine_fever', character: 'secretary_ma', from: T(2018, 4), to: T(2019, 3), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'cull', effects: { economy: -3, mood: 1 }, blocs: { tuanpai: 2 } },
      { id: 'reserves', effects: { economy: -1, mood: 3, international: 1 }, regions: { americas: 2, europe: 2 } },
      { id: 'hide', effects: { mood: -1 }, censorship: 4, hidden: 6, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_brf_2019', character: 'wang_yi', from: T(2019, 2), to: T(2019, 2), meeting: 'psc', weight: 4, requires: ['bri'],
    choices: [
      { id: 'green', effects: { international: 3, economy: -1 }, regions: { europe: 3, africa: 2 } },
      { id: 'grand', effects: { international: 2, economy: -2, power: 1 }, regions: { africa: 4, seasia: 3, centralasia: 3 }, blocs: { pla: 2 } },
    ],
  },
  {
    id: 'e4_hk_district', character: 'chief_of_staff', from: T(2019, 4), to: T(2019, 4), meeting: 'psc', weight: 4,
    choices: [
      { id: 'accept', effects: { international: 2, power: -1 }, blocs: { security: -3, tuanpai: 3 } },
      { id: 'blame', effects: { mood: 1, international: -2, power: 1 }, axes: { foreign: 3 }, blocs: { security: 3 } },
    ],
  },
  {
    id: 'e4_clean_plate', character: 'director_bai', from: T(2020, 3), to: T(2020, 3), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'campaign', effects: { power: 1, mood: -1 }, axes: { politics: 2 }, blocs: { jiang: -2 } },
      { id: 'quiet', effects: {} },
    ],
  },
  {
    id: 'e4_yangtze', character: 'dr_qian', from: T(2020, 1), to: T(2020, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'ban', effects: { mood: 1, economy: -1, international: 2 }, setFlags: ['war_on_pollution'] },
      { id: 'partial', effects: { economy: 1 } },
    ],
  },
  {
    id: 'e4_vaccines', character: 'wang_yi', from: T(2021, 1), to: T(2021, 2), meeting: 'psc', weight: 4,
    choices: [
      { id: 'donate', effects: { international: 4, economy: -2 }, regions: { africa: 4, seasia: 4, americas: 2 } },
      { id: 'sell', effects: { economy: 2, international: 1 }, regions: { seasia: 2 } },
      { id: 'mrna', effects: { mood: 2, international: 1, power: -1 }, axes: { foreign: -2 }, blocs: { security: -3, pla: -2 } },
    ],
  },
  {
    id: 'e4_didi', character: 'director_bai', from: T(2021, 3), to: T(2021, 3), meeting: 'psc', weight: 4,
    choices: [
      { id: 'probe', effects: { power: 2, economy: -3 }, axes: { economics: 3 }, blocs: { jiang: -4, security: 3 }, setFlags: ['tech_crackdown'] },
      { id: 'allow', effects: { economy: 2, power: -1 }, blocs: { jiang: 3, security: -3 } },
    ],
  },
  {
    id: 'e4_gaming', character: 'director_bai', from: T(2021, 3), to: T(2021, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'limit', effects: { mood: -1, economy: -1 }, axes: { politics: 2 }, blocs: { princelings: 3, jiang: -2 } },
      { id: 'leave', effects: { economy: 1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_power_cuts', character: 'he_lifeng', from: T(2021, 3), to: T(2021, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'coal', effects: { economy: 3, international: -2 }, blocs: { jiang: 2 } },
      { id: 'ration', effects: { economy: -3, mood: -2, international: 1 } },
    ],
  },
  {
    id: 'e4_lithuania', character: 'wang_yi', from: T(2021, 3), to: T(2022, 1), meeting: 'psc', weight: 3,
    choices: [
      { id: 'punish', effects: { international: -2, mood: 1 }, regions: { europe: -4 }, strait: { deterrence: 2 }, blocs: { pla: 2 } },
      { id: 'ignore', effects: { international: 1 }, strait: { deterrence: -1 } },
    ],
  },
  {
    id: 'e4_solomons', character: 'wang_yi', from: T(2022, 2), to: T(2022, 2), meeting: 'psc', weight: 3,
    choices: [
      { id: 'sign', effects: { military: 2, international: -1 }, regions: { americas: -2, seasia: 2 }, blocs: { pla: 3 } },
      { id: 'quiet', effects: { international: 1 } },
    ],
  },
  {
    id: 'e4_chip_controls', character: 'lucy_hou', from: T(2022, 4), to: T(2023, 1), meeting: 'psc', weight: 4,
    choices: [
      { id: 'big_fund', effects: { economy: -2, military: 1 }, axes: { economics: 3 }, blocs: { pla: 3 }, setFlags: ['chip_push'] },
      { id: 'smuggle', effects: { economy: 2, international: -2 }, blocs: { security: 2 } },
      { id: 'accept', effects: { economy: -1, international: 1 }, blocs: { pla: -2 } },
    ],
  },
  {
    id: 'e4_population_peak', character: 'dr_qian', from: T(2023, 1), to: T(2023, 1), meeting: 'politburo', weight: 4,
    choices: [
      { id: 'publish', effects: { mood: -1, international: 1 } },
      { id: 'reframe', effects: { power: 1 }, censorship: 3 },
    ],
  },
  {
    id: 'e4_spy_law', character: 'chief_of_staff', from: T(2023, 2), to: T(2023, 3), meeting: 'psc', weight: 3,
    choices: [
      { id: 'enforce', effects: { power: 2, international: -3, economy: -2 }, axes: { politics: 3 }, blocs: { security: 5, jiang: -3 } },
      { id: 'reassure', effects: { economy: 2, international: 1 }, blocs: { security: -3, jiang: 3 } },
    ],
  },
  {
    id: 'e4_fukushima', character: 'wang_yi', from: T(2023, 3), to: T(2023, 3), meeting: 'psc', weight: 3,
    choices: [
      { id: 'ban', effects: { mood: 2, international: -1, economy: -1 }, axes: { foreign: 2 } },
      { id: 'monitor', effects: { international: 1 } },
    ],
  },
  {
    id: 'e4_brics', character: 'wang_yi', from: T(2023, 3), to: T(2023, 3), meeting: 'psc', weight: 3,
    choices: [
      { id: 'expand', effects: { international: 3 }, regions: { africa: 3, centralasia: 2, americas: 1 }, axes: { foreign: 2 } },
      { id: 'slow', effects: { international: 1 } },
    ],
  },
  {
    id: 'e4_bri_10', character: 'wang_yi', from: T(2023, 4), to: T(2023, 4), meeting: 'psc', weight: 3, requires: ['bri'],
    choices: [
      { id: 'small', effects: { economy: 1, international: 2 }, regions: { africa: 2 } },
      { id: 'grand', effects: { international: 3, economy: -3 }, regions: { africa: 4, seasia: 3 } },
    ],
  },
  {
    id: 'e4_myanmar_scams', character: 'wang_yi', from: T(2023, 4), to: T(2024, 1), meeting: 'psc', weight: 3,
    choices: [
      { id: 'crackdown', effects: { mood: 3, international: 2 }, blocs: { security: 2 }, regions: { seasia: 2 } },
      { id: 'tolerate', effects: { mood: -2 }, regions: { seasia: -1 } },
    ],
  },
  {
    id: 'e4_ev_tariffs', character: 'he_lifeng', from: T(2024, 2), to: T(2024, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'brandy', effects: { mood: 1, international: -1 }, regions: { europe: -2 }, axes: { foreign: 2 } },
      { id: 'factories', effects: { economy: 2, international: 2 }, regions: { europe: 3 }, blocs: { jiang: 2 } },
      { id: 'price_floor', effects: { economy: -1, international: 2 }, regions: { europe: 2 } },
    ],
  },
  {
    id: 'e4_tiktok', character: 'lucy_hou', from: T(2024, 2), to: T(2025, 1), meeting: 'psc', weight: 2,
    choices: [
      { id: 'refuse', effects: { power: 1, international: -1 }, blocs: { security: 3 } },
      { id: 'sell', effects: { economy: 2, international: 1, power: -1 }, blocs: { security: -3, jiang: 2 } },
    ],
  },
  {
    id: 'e4_gaza', character: 'wang_yi', from: T(2023, 4), to: T(2024, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'host', effects: { international: 2 }, regions: { africa: 2, centralasia: 1, americas: -1 } },
      { id: 'stay_out', effects: {} },
    ],
  },
  {
    id: 'e4_low_altitude', character: 'lucy_hou', from: T(2024, 1), to: T(2025, 4), meeting: 'two_sessions', weight: 2,
    choices: [
      { id: 'boost', effects: { economy: 2, mood: 1 }, blocs: { jiang: 2 } },
      { id: 'regulate', effects: { power: 1 }, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_kashmir', character: 'general_zhao', from: T(2025, 2), to: T(2025, 2), meeting: 'cmc', weight: 3,
    choices: [
      { id: 'showcase', effects: { military: 2, economy: 1, international: -1 }, blocs: { pla: 4 } },
      { id: 'mediate', effects: { international: 2 }, blocs: { pla: -2 } },
    ],
  },
  {
    id: 'e4_sco_tianjin', character: 'wang_yi', from: T(2025, 3), to: T(2025, 3), meeting: 'psc', weight: 3,
    choices: [
      { id: 'india', effects: { international: 3 }, regions: { centralasia: 3 }, blocs: { pla: -2 } },
      { id: 'bloc', effects: { military: 1, international: -1 }, axes: { foreign: 3 }, blocs: { pla: 2 } },
    ],
  },
  {
    id: 'e4_childcare_subsidy', character: 'aunt_zhang', from: T(2025, 3), to: T(2025, 3), meeting: 'politburo', weight: 3,
    choices: [
      { id: 'subsidy', effects: { mood: 3, economy: -2 }, blocs: { tuanpai: 3 }, setFlags: ['family_support'] },
      { id: 'skip', effects: { economy: 1, mood: -1 } },
    ],
  },
  {
    id: 'e4_nexperia', character: 'he_lifeng', from: T(2025, 4), to: T(2025, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'block', effects: { power: 1, international: -2, economy: -1 }, regions: { europe: -3 }, blocs: { pla: 2 } },
      { id: 'negotiate', effects: { economy: 1, international: 1 }, regions: { europe: 2 } },
    ],
  },

  // ================================================================== repeatable cards, 2018–2035
  {
    id: 'e4_rpt_viral_official', character: 'director_bai', from: T(2018, 1), to: T(2035, 4), meeting: 'politburo', repeatable: { cooldown: 6 },
    choices: [
      { id: 'sack', effects: { mood: 3, power: -1 }, blocs: { tuanpai: -2 } },
      { id: 'censor', effects: { mood: -2 }, censorship: 3, hidden: 2 },
      { id: 'defend', effects: { mood: -4, power: 1 }, blocs: { xi: 2 } },
    ],
  },
  {
    id: 'e4_rpt_megaproject', character: 'secretary_ma', from: T(2018, 1), to: T(2035, 4), meeting: 'politburo', repeatable: { cooldown: 6 },
    choices: [
      { id: 'audit', effects: { economy: 1, power: 1 }, blocs: { jiang: -2 } },
      { id: 'praise', effects: { economy: -1, mood: 1 }, setFlags: ['ghost_city'] },
    ],
  },
  {
    id: 'e4_rpt_food_scare', character: 'aunt_zhang', from: T(2018, 1), to: T(2035, 4), meeting: 'politburo', repeatable: { cooldown: 6 },
    choices: [
      { id: 'recall', effects: { mood: 3, economy: -1 } },
      { id: 'hush', effects: { mood: -2 }, censorship: 3, hidden: 3 },
    ],
  },
  {
    id: 'e4_rpt_celebrity', character: 'director_bai', from: T(2018, 1), to: T(2035, 4), meeting: 'politburo', repeatable: { cooldown: 6 },
    choices: [
      { id: 'fine', effects: { mood: 2, economy: 1 } },
      { id: 'erase', effects: { mood: 1, power: 1 }, censorship: 4, axes: { politics: 2 } },
      { id: 'forgive', effects: { mood: -1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_rpt_journalist', character: 'ambassador', from: T(2018, 1), to: T(2035, 4), meeting: 'psc', repeatable: { cooldown: 6 },
    choices: [
      { id: 'renew', effects: { international: 2, power: -1 }, blocs: { security: -2 } },
      { id: 'expel', effects: { international: -2, power: 1 }, censorship: 2, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_rpt_graduate', character: 'director_bai', from: T(2018, 1), to: T(2035, 4), meeting: 'politburo', repeatable: { cooldown: 6 },
    choices: [
      { id: 'ignore', effects: { international: 1 } },
      { id: 'denounce', effects: { mood: 1, international: -1 }, axes: { foreign: 1 } },
    ],
  },

  // ================================================================== more fiction, 2027–2035
  {
    id: 'e4_digital_yuan', character: 'pan_gongsheng', from: T(2027, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'cross_border', effects: { international: 2, economy: 1, power: 1 }, regions: { africa: 3, centralasia: 3 }, axes: { foreign: 2 } },
      { id: 'domestic', effects: { power: 2, mood: -1 }, censorship: 3, blocs: { security: 3 } },
      { id: 'cash', effects: { mood: 1 } },
    ],
  },
  {
    id: 'e4_water', character: 'secretary_ma', from: T(2028, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'build', effects: { economy: -2, mood: 2, international: -2 }, regions: { seasia: -3 }, blocs: { jiang: 2 } },
      { id: 'save', effects: { economy: 1, mood: -1 } },
    ],
  },
  {
    id: 'e4_heatwave', character: 'dr_qian', from: T(2028, 2), to: T(2035, 3), meeting: 'red_phone', weight: 2,
    choices: [
      { id: 'cooling', effects: { economy: -2, mood: 3 }, blocs: { tuanpai: 2 } },
      { id: 'coal', effects: { economy: 1, international: -2, mood: 1 } },
      { id: 'blame', effects: { mood: -3 }, censorship: 3 },
    ],
  },
  {
    id: 'e4_arctic', character: 'admiral_shen', from: T(2028, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'invest', effects: { economy: 2, military: 1, international: -1 }, regions: { europe: -2 }, blocs: { pla: 3 } },
      { id: 'wait', effects: {} },
    ],
  },
  {
    id: 'e4_lying_flat', character: 'aunt_zhang', from: T(2029, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'four_days', effects: { mood: 4, economy: -2 }, axes: { politics: -2 }, blocs: { tuanpai: 3, jiang: -2 } },
      { id: 'patriotic', effects: { mood: -2, power: 1 }, axes: { politics: 3 }, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_cotton', character: 'ambassador', from: T(2029, 1), to: T(2035, 3), meeting: 'psc', weight: 2, requires: ['xinjiang_camps'],
    choices: [
      { id: 'audits', effects: { international: 3, power: -1 }, blocs: { security: -3 } },
      { id: 'deny', effects: { international: -3, mood: 1 }, regions: { europe: -3 }, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_himalaya', character: 'general_zhao', from: T(2028, 1), to: T(2035, 3), meeting: 'cmc', weight: 2,
    choices: [
      { id: 'hold', effects: { military: 2, international: -2 }, blocs: { pla: 4 } },
      { id: 'talks', effects: { international: 3 }, blocs: { pla: -3 } },
    ],
  },
  {
    id: 'e4_atlantic_base', character: 'admiral_shen', from: T(2028, 1), to: T(2035, 3), meeting: 'cmc', weight: 2,
    choices: [
      { id: 'build', effects: { military: 3, international: -4 }, regions: { africa: -2, americas: -4 }, axes: { foreign: 3 }, blocs: { pla: 5 } },
      { id: 'no', effects: { international: 1 }, blocs: { pla: -3 } },
    ],
  },
  {
    id: 'e4_vatican', character: 'wang_yi', from: T(2027, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'renew', effects: { international: 2 }, regions: { europe: 2, americas: 1 } },
      { id: 'sinicize', effects: { power: 1, international: -2 }, axes: { politics: 2 }, blocs: { security: 2 } },
    ],
  },
  {
    id: 'e4_olympic_bid', character: 'director_bai', from: T(2029, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'bid', effects: { mood: 3, international: 2, economy: -2 } },
      { id: 'pass', effects: { economy: 1 } },
    ],
  },
  {
    id: 'e4_treasuries', character: 'pan_gongsheng', from: T(2030, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'sell', effects: { economy: -2, international: -2, power: 1 }, axes: { foreign: 3 }, blocs: { pla: 2, jiang: -3 } },
      { id: 'gold', effects: { economy: -1, power: 1 } },
      { id: 'hold', effects: { economy: 1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_new_virus', character: 'dr_qian', from: T(2027, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'borders', effects: { economy: -2, mood: 1, international: -1 }, blocs: { security: 2 } },
      { id: 'help', effects: { international: 3, economy: -1 }, regions: { seasia: 4 } },
    ],
  },
  {
    id: 'e4_lunar_base', character: 'general_zhao', from: T(2031, 1), to: T(2035, 3), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'fund', effects: { economy: -2, military: 2, mood: 2 }, blocs: { pla: 3 } },
      { id: 'pause', effects: { economy: 1 }, blocs: { pla: -2 } },
    ],
  },
  {
    id: 'e4_taiwan_business', character: 'taiwan_lin', from: T(2029, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'woo', effects: { economy: 2 }, strait: { tension: -3 }, blocs: { jiang: 2 } },
      { id: 'squeeze', effects: { economy: -1, power: 1 }, strait: { deterrence: 2, tension: 3 }, blocs: { pla: 2 } },
    ],
  },
  {
    id: 'e4_succession_talk', character: 'chief_of_staff', from: T(2030, 1), to: T(2035, 3), meeting: 'psc', weight: 2,
    choices: [
      { id: 'name', effects: { mood: 1, power: -2, international: 1 }, blocs: { elders: 6, tuanpai: 3 }, heir: 'xi' },
      { id: 'silence', effects: { power: 1 }, blocs: { elders: -3 } },
    ],
  },
  {
    id: 'e4_desert_solar', character: 'dr_qian', from: T(2027, 1), to: T(2035, 3), meeting: 'cewc', weight: 2,
    choices: [
      { id: 'build', effects: { economy: 2, international: 2, mood: 1 }, blocs: { jiang: -1 } },
      { id: 'slow', effects: { economy: -1 } },
    ],
  },

  {
    id: 'e4_elder_care', character: 'aunt_zhang', from: T(2031, 1), to: T(2035, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'care_homes', effects: { mood: 3, economy: -2 }, blocs: { tuanpai: 3 } },
      { id: 'family_duty', effects: { economy: 1, mood: -2 }, axes: { politics: 2 }, blocs: { princelings: 2 } },
    ],
  },
  {
    id: 'e4_retirement_age', character: 'he_lifeng', from: T(2031, 1), to: T(2035, 4), meeting: 'psc', weight: 2,
    choices: [
      { id: 'raise', effects: { economy: 3, mood: -3 }, blocs: { tuanpai: -2, jiang: 2 } },
      { id: 'keep', effects: { economy: -2, mood: 2 } },
    ],
  },
  {
    id: 'e4_ai_jobs', character: 'lucy_hou', from: T(2031, 1), to: T(2035, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'basic_income', effects: { mood: 3, economy: -2 }, axes: { economics: 3 }, blocs: { tuanpai: 3, jiang: -3 } },
      { id: 'retrain', effects: { economy: 1, mood: -1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_rare_earths', character: 'he_lifeng', from: T(2031, 1), to: T(2035, 4), meeting: 'psc', weight: 2,
    choices: [
      { id: 'cut', effects: { power: 1, international: -3, economy: -1 }, regions: { americas: -3, europe: -2 }, axes: { foreign: 2 }, blocs: { pla: 3 } },
      { id: 'sell', effects: { economy: 2, international: 1 }, blocs: { jiang: 2 } },
    ],
  },
  {
    id: 'e4_hk_2047', character: 'chief_of_staff', from: T(2032, 1), to: T(2035, 4), meeting: 'psc', weight: 2,
    choices: [
      { id: 'extend', effects: { international: 2, economy: 1 }, blocs: { jiang: 3 } },
      { id: 'absorb', effects: { power: 2, international: -2 }, axes: { politics: 3 }, blocs: { security: 3, jiang: -2 } },
    ],
  },
  {
    id: 'e4_un_chief', character: 'wang_yi', from: T(2034, 1), to: T(2035, 4), meeting: 'psc', weight: 3,
    choices: [
      { id: 'run', effects: { international: 3, power: 1 }, regions: { africa: 3, americas: -2 } },
      { id: 'back_other', effects: { international: 2 }, regions: { africa: 2, seasia: 2 } },
    ],
  },
  {
    id: 'e4_megaflood', character: 'dr_qian', from: T(2031, 2), to: T(2035, 3), meeting: 'red_phone', weight: 2,
    choices: [
      { id: 'divert', effects: { economy: -1, mood: -2 }, blocs: { security: 2 } },
      { id: 'evacuate', effects: { economy: -3, mood: 3 }, blocs: { tuanpai: 2 } },
    ],
  },
  {
    id: 'e4_empty_towers', character: 'secretary_ma', from: T(2031, 1), to: T(2035, 4), meeting: 'cewc', weight: 2,
    choices: [
      { id: 'demolish', effects: { economy: 1, mood: 1 }, blocs: { jiang: -2 } },
      { id: 'social_housing', effects: { mood: 3, economy: -2 }, blocs: { tuanpai: 3 } },
    ],
  },
  {
    id: 'e4_single_parents', character: 'aunt_zhang', from: T(2032, 1), to: T(2035, 4), meeting: 'two_sessions', weight: 2,
    choices: [
      { id: 'allow', effects: { mood: 2 }, axes: { politics: -2 }, blocs: { tuanpai: 2 } },
      { id: 'traditional', effects: { mood: -1, power: 1 }, axes: { politics: 2 }, blocs: { princelings: 2 } },
    ],
  },

  {
    id: 'e4_ocean_fleet', character: 'secretary_ma', from: T(2033, 1), to: T(2035, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'farms', effects: { economy: -1, international: 2, mood: 1 } },
      { id: 'fleets', effects: { economy: 2, international: -2 }, regions: { americas: -2, africa: -2 }, blocs: { pla: 2 } },
    ],
  },
  {
    id: 'e4_mars_samples', character: 'dr_qian', from: T(2033, 1), to: T(2035, 4), meeting: 'politburo', weight: 2,
    choices: [
      { id: 'share', effects: { international: 3 }, regions: { europe: 2, americas: 1 } },
      { id: 'keep', effects: { mood: 2, power: 1 }, blocs: { pla: 2 } },
    ],
  },

  // ================================================================== yearly meetings, 2018–2035
  ...yearly('e4_two_sessions', 'two_sessions', range(2018, 2022), 1, {
    character: 'li_keqiang', meeting: 'two_sessions', weight: 1.5,
    choices: [
      { id: 'ambitious', effects: { economy: 4, mood: 1 }, axes: { economics: 3 }, blocs: { jiang: 3, tuanpai: -2 } },
      { id: 'realistic', effects: { economy: -1, international: 1 }, axes: { economics: -3 }, blocs: { tuanpai: 3 } },
    ],
  }),
  ...yearly('e4_two_sessions', 'e4_two_sessions_late', range(2023, 2032), 1, {
    character: 'li_qiang', meeting: 'two_sessions', weight: 1.5,
    choices: [
      { id: 'ambitious', effects: { economy: 4, mood: 1 }, axes: { economics: 3 }, blocs: { jiang: 3, tuanpai: -2 } },
      { id: 'realistic', effects: { economy: -1, international: 1 }, axes: { economics: -3 }, blocs: { tuanpai: 3 } },
    ],
  }),
  ...yearly('e4_two_sessions', 'e4_two_sessions_late', range(2033, 2035), 1, {
    character: 'dr_qian', meeting: 'two_sessions', weight: 1.5,
    choices: [
      { id: 'ambitious', effects: { economy: 4, mood: 1 }, axes: { economics: 3 }, blocs: { jiang: 3, tuanpai: -2 } },
      { id: 'realistic', effects: { economy: -1, international: 1 }, axes: { economics: -3 }, blocs: { tuanpai: 3 } },
    ],
  }),
  ...yearly('e4_cewc', 'cewc', range(2018, 2022), 4, {
    character: 'liu_he', meeting: 'cewc', weight: 1.5, saying: 'stability',
    choices: [
      { id: 'stability', effects: { mood: 2, economy: 1 }, axes: { economics: 2 } },
      { id: 'market', effects: { economy: 3, mood: -1 }, axes: { economics: -6 }, blocs: { tuanpai: 3, jiang: -2 } },
      { id: 'stimulus', effects: { economy: 5 }, axes: { economics: 6 }, blocs: { jiang: 3 }, setFlags: ['debt_up'] },
    ],
  }),
  ...yearly('e4_cewc', 'e4_cewc_late', range(2023, 2035), 4, {
    character: 'he_lifeng', meeting: 'cewc', weight: 1.5, saying: 'stability',
    choices: [
      { id: 'stability', effects: { mood: 2, economy: 1 }, axes: { economics: 2 } },
      { id: 'market', effects: { economy: 3, mood: -1 }, axes: { economics: -6 }, blocs: { tuanpai: 3, jiang: -2 } },
      { id: 'stimulus', effects: { economy: 5 }, axes: { economics: 6 }, blocs: { jiang: 3 }, setFlags: ['debt_up'] },
    ],
  }),
];
