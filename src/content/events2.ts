import type { EventDef } from '../engine/types';

// v2 events: the 2012 prologue, yearly meetings, purges, organs of power, personnel and red-phone crises.
// Text is in src/i18n/en/events2.ts. Historical purges show only official outcomes and charges.

const yearly = (prefix: string, turns: number[], base: Omit<EventDef, 'id' | 'from' | 'to'>): EventDef[] =>
  turns.map((t) => ({ ...base, id: `${prefix}_${t}`, from: t, to: t, textKey: prefix }));

export const EVENTS_V2: EventDef[] = [
  // ------------------------------------------------------------------ prologue (turn -1, 2012)
  {
    id: 'pro_bo', character: 'chief_of_staff', from: -1, to: -1, priority: 'must', meeting: 'prologue',
    choices: [
      { id: 'public', effects: { mood: 4, power: 3 }, blocs: { security: -10, princelings: -4, tuanpai: 6 }, axes: { politics: 4 }, setFlags: ['bo_public'] },
      { id: 'quiet', effects: { mood: -3 }, blocs: { security: 4, elders: 6, princelings: 4 } },
    ],
  },
  {
    id: 'pro_family', character: 'director_bai', from: -1, to: -1, priority: 'must', meeting: 'prologue',
    choices: [
      { id: 'divest', effects: { power: -2 }, capital: -5, dirt: { xi: -15 }, setFlags: ['family_divest'] },
      { id: 'block', effects: { international: -4 }, axes: { politics: 4 }, regions: { europe: -3, americas: -4 }, setFlags: ['bloomberg_blocked'] },
      { id: 'silence', effects: { mood: -2 }, dirt: { xi: 5 } },
    ],
  },
  {
    id: 'pro_ling', character: 'chief_of_staff', from: -1, to: -1, priority: 'must', meeting: 'prologue',
    choices: [
      { id: 'leave_to_hu', blocs: { tuanpai: 8 } },
      { id: 'press', effects: { power: 3 }, blocs: { tuanpai: -10 }, dirt: { tuanpai: 10 }, setFlags: ['ling_marked'] },
    ],
  },
  {
    id: 'pro_handover', character: 'chief_of_staff', from: -1, to: -1, priority: 'must', meeting: 'prologue',
    choices: [
      { id: 'thank', blocs: { tuanpai: 12, elders: 6 }, axes: { politics: -4 } },
      { id: 'own_agenda', effects: { power: 4 }, blocs: { tuanpai: -2 }, axes: { politics: 4 } },
      { id: 'jiang', blocs: { jiang: 12, tuanpai: -6, elders: 4 } },
    ],
  },

  // ------------------------------------------------------------------ yearly meetings
  ...yearly('two_sessions', [1, 5, 9, 13, 17], {
    character: 'li_keqiang', priority: 'must', meeting: 'two_sessions',
    choices: [
      { id: 'ambitious', effects: { economy: 4, mood: 1 }, axes: { economics: 3 }, blocs: { jiang: 3, tuanpai: -2 } },
      { id: 'realistic', effects: { economy: -1, international: 1 }, axes: { economics: -3 }, blocs: { tuanpai: 3 } },
    ],
  }),
  ...yearly('cewc', [4, 8, 12, 16], {
    character: 'liu_he', priority: 'must', meeting: 'cewc', saying: 'stability',
    choices: [
      { id: 'stability', effects: { mood: 2, economy: 1 }, axes: { economics: 2 } },
      { id: 'market', effects: { economy: 3, mood: -1 }, axes: { economics: -6 }, blocs: { tuanpai: 3, jiang: -2 } },
      { id: 'stimulus', effects: { economy: 5 }, axes: { economics: 6 }, blocs: { jiang: 3 }, setFlags: ['debt_up'] },
    ],
  }),

  // ------------------------------------------------------------------ organs of power
  {
    id: 'polileg_downgrade', character: 'chief_of_staff', from: 0, to: 1, priority: 'must', meeting: 'psc',
    choices: [
      { id: 'downgrade', effects: { power: 3 }, blocs: { security: -10 }, strength: { security: -3, xi: 3 } },
      { id: 'keep', blocs: { security: 6 } },
    ],
  },
  {
    id: 'surnamed_party', character: 'director_bai', from: 13, to: 13, meeting: 'politburo', saying: 'story',
    choices: [
      { id: 'surnamed', effects: { mood: -2, power: 3 }, axes: { politics: 8 }, organs: { propaganda: true } },
      { id: 'loosen', effects: { mood: 2, power: -2 }, axes: { politics: -4 } },
    ],
  },
  {
    id: 'guard_bureau', character: 'chief_of_staff', from: 11, to: 12, priority: 'must', meeting: 'psc',
    choices: [
      { id: 'loyalist', effects: { power: 3 }, blocs: { others: -3 }, organs: { guard: true } },
      { id: 'professionals', blocs: { elders: 2 } },
    ],
  },
  {
    id: 'mss_chief', character: 'chief_of_staff', from: 16, to: 16, priority: 'must', meeting: 'psc',
    choices: [
      { id: 'ccdi_man', effects: { power: 2 }, blocs: { security: -6 }, organs: { mss: true } },
      { id: 'incumbent', blocs: { security: 4 } },
    ],
  },
  {
    id: 'pap_reform', character: 'general_zhao', from: 20, to: 20, priority: 'must', meeting: 'cmc',
    choices: [
      { id: 'under_cmc', effects: { power: 4 }, blocs: { security: -8 }, strength: { security: -2, xi: 2 }, organs: { pap: true } },
      { id: 'leave', blocs: { security: 4 } },
    ],
  },
  {
    id: 'four_consciousnesses', character: 'director_bai', from: 13, to: 14, meeting: 'politburo', saying: 'four_confidences',
    choices: [
      { id: 'all_cadres', effects: { power: 4 }, axes: { politics: 8 }, blocs: { tuanpai: -4 } },
      { id: 'politburo_only', axes: { politics: 2 } },
    ],
  },

  // ------------------------------------------------------------------ historical purges
  {
    id: 'xu_caihou', character: 'wang_qishan', from: 6, to: 6, priority: 'must', meeting: 'cmc', requires: ['anticorruption'],
    choices: [
      { id: 'expel', effects: { military: -4, power: 5 }, blocs: { pla: -15 }, strength: { pla: -3, xi: 3 }, backlash: 8, dirt: { pla: -10 }, setFlags: ['xu_expelled'] },
      { id: 'retire', effects: { power: -3 }, blocs: { pla: 6 } },
    ],
  },
  {
    id: 'ling_purge', character: 'wang_qishan', from: 8, to: 9, priority: 'must', meeting: 'psc', requires: ['anticorruption'],
    choices: [
      { id: 'investigate', effects: { power: 6, mood: 2 }, blocs: { tuanpai: -18 }, strength: { tuanpai: -4, xi: 2, princelings: 2 }, backlash: 10, dirt: { tuanpai: -10 }, setFlags: ['ling_purged'] },
      { id: 'spare', effects: { power: -4 }, blocs: { tuanpai: 8 } },
    ],
  },
  {
    id: 'zhou_verdict', character: 'wang_qishan', from: 10, to: 10, priority: 'must', meeting: 'psc', requires: ['big_tiger'], saying: 'cage',
    choices: [
      { id: 'televise', effects: { mood: 5, power: 4 }, blocs: { security: -10, elders: -4 } },
      { id: 'bulletin', blocs: { elders: 5 } },
    ],
  },
  {
    id: 'guo_boxiong', character: 'general_zhao', from: 11, to: 11, priority: 'must', meeting: 'cmc', requires: ['xu_expelled'],
    choices: [
      { id: 'expel', effects: { military: -3, power: 5 }, blocs: { pla: -12 }, strength: { pla: -3, xi: 3 }, backlash: 8, dirt: { pla: -10 } },
      { id: 'retire', effects: { power: -2 }, blocs: { pla: 5 } },
    ],
  },
  {
    id: 'sun_zhengcai', character: 'wang_qishan', from: 18, to: 19, priority: 'must', meeting: 'psc',
    choices: [
      { id: 'remove', effects: { power: 5 }, blocs: { others: -6 }, strength: { tuanpai: -1, jiang: -1, xi: 2 }, backlash: 6, setFlags: ['sun_removed'] },
      { id: 'keep', effects: { power: -3 }, blocs: { elders: 4 }, setFlags: ['rival_heir'] },
    ],
  },

  // ------------------------------------------------------------------ personnel before the 19th Congress
  {
    id: 'pers_discipline', character: 'chief_of_staff', from: 19, to: 19, priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'wang_stays', effects: { power: 4 }, axes: { politics: 6 }, blocs: { princelings: 8, elders: -10, tuanpai: -6 }, setFlags: ['age_norm_broken'] },
      { id: 'zhao_leji', effects: { power: 3 }, strength: { xi: 3, princelings: -3 }, blocs: { xi: 5 } },
      { id: 'youth_league', effects: { power: -4 }, strength: { tuanpai: 3, princelings: -3 }, blocs: { tuanpai: 10 } },
    ],
  },
  {
    id: 'pers_heir', character: 'chief_of_staff', from: 19, to: 19, priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'no_heir', effects: { power: 5 }, blocs: { elders: -8, tuanpai: -8 }, setFlags: ['no_heir'], heir: 'open' },
      { id: 'hu_chunhua', effects: { power: -6 }, strength: { tuanpai: 4, jiang: -4 }, blocs: { tuanpai: 12, elders: 6 }, setFlags: ['heir_tuanpai'], heir: 'hu_chunhua' },
      { id: 'chen_miner', effects: { power: 3 }, strength: { xi: 4, jiang: -4 }, blocs: { elders: -4, tuanpai: -6, jiang: -4 }, setFlags: ['heir_xi'], heir: 'chen_miner' },
    ],
  },
  {
    id: 'pers_slate', character: 'chief_of_staff', from: 19, to: 19, priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'historical', blocs: { jiang: 6, elders: 4 } },
      { id: 'loyalists', effects: { power: 6 }, strength: { xi: 6, jiang: -6 }, blocs: { jiang: -14, elders: -6 }, backlash: 5 },
      { id: 'balanced', effects: { power: -2 }, strength: { tuanpai: 2, jiang: -2 }, blocs: { tuanpai: 4, jiang: 4 } },
    ],
  },

  // ------------------------------------------------------------------ red phone and corruption
  {
    id: 'tianjin', character: 'chief_of_staff', from: 11, to: 11, meeting: 'red_phone', weight: 3,
    choices: [
      { id: 'open', effects: { mood: 4, power: 2 }, axes: { politics: -3 }, dirt: { jiang: 5 } },
      { id: 'control', effects: { mood: -4, power: 2 }, axes: { politics: 6 } },
    ],
  },
  {
    id: 'midnight_general', character: 'general_zhao', from: 14, to: 19, meeting: 'red_phone', requires: ['pla_reform'], weight: 2,
    choices: [
      { id: 'pay', effects: { economy: -3, military: 3 }, blocs: { pla: 10 } },
      { id: 'inspectors', effects: { military: -2, power: 3 }, blocs: { pla: -8 }, backlash: 4, dirt: { pla: -10 } },
    ],
  },
  {
    id: 'the_fixer', character: 'madam_su', from: 6, to: 16, meeting: 'red_phone', weight: 2,
    choices: [
      { id: 'look_away', capital: 8, blocs: { elders: 10, jiang: 4 }, dirt: { xi: 10 } },
      { id: 'detain', effects: { mood: 2 }, blocs: { elders: -8, jiang: -4 }, dirt: { elders: 15, jiang: 10 }, setFlags: ['fixer_detained'] },
      { id: 'use', capital: 4, dirt: { jiang: 15, security: 10, xi: 5 } },
    ],
  },
  {
    id: 'too_close', character: 'wang_qishan', from: 10, to: 20, meeting: 'psc', requires: ['anticorruption'], weight: 2,
    choices: [
      { id: 'prosecute', effects: { mood: 6, power: 2 }, blocs: { xi: -12 }, strength: { xi: -2, princelings: 2 }, dirt: { xi: -10 } },
      { id: 'retire', effects: { mood: -2 }, blocs: { xi: 4 }, dirt: { xi: 6 } },
    ],
  },
];
