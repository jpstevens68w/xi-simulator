import type { BlocKey, Choice, EventDef, IntrigueDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';

// The rumor mill (小道消息) and other elite intrigue: whispers, vanished officials, elders, red families,
// a rival in the provinces, military whispers and wild cards, plus the Beidaihe retreat every summer.
// Text is in src/i18n/en/intrigue.ts, faction comments in src/i18n/en/quipsIntrigue.ts.
//
// Content rules: every rumor, scandal or disappearance with a hidden answer concerns a FICTIONAL cadre.
// The few cards about real, already-public events are labelled unverified gossip, never settle what
// "really" happened, and attribute no wrongdoing beyond official outcomes.

const T = dateToTurn;
const END = T(2035, 4);

export const INTRIGUE = {
  /** Share of the intrigue cards that make it into each run's deck. */
  deckShare: 0.85,
  /** Chance per quarter of one intrigue card on the agenda, from 2013. */
  slotChance: 0.5,
  slotFrom: 1,
  /** A bloc's hidden agenda shows in its dossier once the inspectors' file is this deep. */
  revealDepth: 26,
  /** At this depth on the subject's file, the inspectors pencil their own view on a rumor card. */
  marginDepth: 38,
  /** Truth chance moves with the subject's dirt: +dirt/200. */
  dirtTruth: 0.005,
  unrestDecay: 0.1,
  unrestCoup: 0.25,
  /** The rival in the provinces grows this much a quarter, plus more when the public is unhappy. */
  rivalGrowth: 1.3,
  rivalCoup: 0.15,
  rivalDrain: 0.015,
  /** Thresholds that bring the rival's next card. */
  rivalStages: [30, 55, 80],
  /** Quarters before a buried story comes back. */
  chainAfter: [5, 12] as [number, number],
  /** Chance a true story comes back, by how you played it. */
  comebackChance: { bury: 0.75, ignore: 0.5, trust: 1 } as Record<string, number>,
  /** Largest per-quarter attitude pull from a hidden agenda. */
  agendaPull: 0.4,
  /** Elders this hostile send an ultimatum. */
  eldersRestless: -35,
};

/**
 * Hidden agendas: each rival bloc draws one per run. They tilt the bloc's mood each quarter and decide
 * who plants stories about whom. The dossier reveals them as the inspectors' file deepens, or at once
 * when you catch a bloc planting a story.
 */
export const AGENDAS: { id: string; blocs: BlocKey[] }[] = [
  { id: 'heir', blocs: ['tuanpai', 'jiang', 'princelings', 'security', 'pla'] },
  { id: 'money', blocs: ['jiang', 'princelings', 'security'] },
  { id: 'hawk', blocs: ['pla', 'security', 'princelings'] },
  { id: 'market', blocs: ['jiang', 'tuanpai'] },
  { id: 'grudge', blocs: ['tuanpai', 'jiang', 'princelings', 'security', 'pla'] },
  { id: 'elders', blocs: ['tuanpai', 'jiang', 'princelings'] },
  { id: 'patient', blocs: ['tuanpai', 'jiang', 'princelings', 'security', 'pla'] },
];
export const AGENDA_BLOCS: BlocKey[] = ['tuanpai', 'jiang', 'princelings', 'security', 'pla'];

// ------------------------------------------------------------------ helpers

const rumor = (subject: BlocKey, truth: number, kind: IntrigueDef['kind'] = 'rumor', extra: Partial<IntrigueDef> = {}): IntrigueDef => ({
  kind,
  slot: true,
  subject,
  truth,
  unverified: kind === 'rumor',
  ...extra,
});

/** The four ways to play a whisper. Static effects here; the hidden truth adds the rest (engine/intrigue.ts). */
const whisper = (s: BlocKey, extra: Partial<Record<'probe' | 'bury' | 'ignore' | 'strike', Partial<Choice>>> = {}): Choice[] => [
  { id: 'probe', play: 'probe', capital: -5, effects: { power: 1 }, blocs: { [s]: -3 }, ...extra.probe },
  { id: 'bury', play: 'bury', censorship: 3, effects: { international: -1 }, blocs: { [s]: 3 }, ...extra.bury },
  { id: 'ignore', play: 'ignore', effects: {}, ...extra.ignore },
  { id: 'strike', play: 'strike', effects: { power: 1, mood: 1 }, blocs: { [s]: -5 }, backlash: 2, ...extra.strike },
];

/** A vanished official: look first, replace quietly, purge in public, or bring them back. */
const vanish = (s: BlocKey): Choice[] => [
  { id: 'probe', play: 'probe', capital: -5, effects: {}, blocs: { [s]: -2 } },
  { id: 'replace', play: 'bury', effects: { international: -1 }, blocs: { [s]: -2 } },
  { id: 'purge', play: 'strike', effects: { power: 2, international: -2 }, blocs: { [s]: -6 }, backlash: 3 },
  { id: 'reinstate', play: 'trust', effects: { international: 2, power: -2 }, blocs: { [s]: 6 } },
];

const comebacks: EventDef[] = [];
/** Register the card that returns when a story is buried: same subject, shared text by kind. */
function withComeback(ev: EventDef, textKey: 'ig_cb_scandal' | 'ig_cb_military' | 'ig_cb_whistle', subject: BlocKey): EventDef {
  const id = `ig_cb_${ev.id.replace(/^ig_/, '')}`;
  const military = textKey === 'ig_cb_military';
  const choices: Choice[] =
    textKey === 'ig_cb_whistle'
      ? [
          { id: 'come_clean', effects: { mood: 2, power: -3, economy: -2 }, blocs: { [subject]: -6 } },
          { id: 'scapegoat', effects: { power: 1, mood: -2 }, blocs: { [subject]: -8 }, backlash: 5 },
          { id: 'crush', effects: { mood: -4, international: -3, power: 2 }, censorship: 8, hidden: 6 },
        ]
      : military
        ? [
            { id: 'purge_command', effects: { military: -3, power: 3 }, blocs: { [subject]: -10 }, backlash: 6, intrigue: { unrest: -12 } },
            { id: 'cover', effects: { military: -4 }, hidden: 4, intrigue: { unrest: 10 } },
            { id: 'overhaul', effects: { military: 2, economy: -3 }, blocs: { [subject]: -4 }, intrigue: { unrest: -6 } },
          ]
        : [
            { id: 'come_clean', effects: { power: -4, mood: 3, international: 2 }, blocs: { [subject]: -6 } },
            { id: 'scapegoat', effects: { power: 1, mood: -1 }, blocs: { [subject]: -10 }, backlash: 6 },
            { id: 'crush', effects: { international: -4, mood: -2, power: 2 }, censorship: 8, hidden: 6 },
          ];
  comebacks.push({
    id,
    character: military ? 'general_zhao' : 'chief_of_staff',
    from: 1,
    to: END,
    priority: 'must',
    meeting: military ? 'cmc' : 'psc',
    requires: [`ripe_${id}`],
    textKey,
    intrigue: { kind: 'comeback', origin: ev.id, subject },
    choices,
  });
  return { ...ev, intrigue: { ...ev.intrigue!, comeback: id } };
}

// ------------------------------------------------------------------ the cards

const SLOT: EventDef[] = [
  // ---------------------------------------------------------------- rumor mill: fictional cadres, hidden truth
  withComeback(
    { id: 'ig_r_villa', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', intrigue: rumor('jiang', 0.55), choices: whisper('jiang') },
    'ig_cb_scandal',
    'jiang',
  ),
  withComeback(
    {
      id: 'ig_r_salon', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', intrigue: rumor('tuanpai', 0.45),
      choices: whisper('tuanpai', { strike: { axes: { politics: 3 } }, bury: { axes: { politics: -2 } } }),
    },
    'ig_cb_scandal',
    'tuanpai',
  ),
  withComeback(
    { id: 'ig_r_toast', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', intrigue: rumor('princelings', 0.5), choices: whisper('princelings') },
    'ig_cb_scandal',
    'princelings',
  ),
  withComeback(
    {
      id: 'ig_r_wiretap', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', intrigue: rumor('security', 0.5),
      choices: whisper('security', { strike: { effects: { power: 3 }, organs: { polileg: true } } }),
    },
    'ig_cb_scandal',
    'security',
  ),
  withComeback(
    {
      id: 'ig_r_ranks', character: 'general_zhao', from: 1, to: END, meeting: 'cmc', intrigue: rumor('pla', 0.6),
      choices: whisper('pla', { ignore: { intrigue: { unrest: 4 } }, strike: { effects: { power: 2, military: -2 } } }),
    },
    'ig_cb_military',
    'pla',
  ),
  withComeback(
    {
      id: 'ig_r_tigerlist', character: 'chief_of_staff', from: 3, to: END, meeting: 'psc', intrigue: rumor('jiang', 0.4),
      choices: whisper('jiang', { strike: { dirt: { jiang: 6 } }, bury: { effects: { economy: 1 } } }),
    },
    'ig_cb_scandal',
    'jiang',
  ),
  withComeback(
    { id: 'ig_r_heirdeal', character: 'chief_of_staff', from: 8, to: END, meeting: 'psc', intrigue: rumor('princelings', 0.45), choices: whisper('princelings') },
    'ig_cb_scandal',
    'princelings',
  ),
  withComeback(
    {
      id: 'ig_r_parade', character: 'general_zhao', from: 4, to: END, meeting: 'cmc', intrigue: rumor('security', 0.35, 'military', { unverified: true }),
      choices: whisper('security', { ignore: { intrigue: { unrest: 6 } }, bury: { intrigue: { unrest: 3 } }, probe: { intrigue: { unrest: -4 } } }),
    },
    'ig_cb_military',
    'security',
  ),

  // ---------------------------------------------------------------- disappearing officials
  withComeback(
    { id: 'ig_v_minister', character: 'chief_of_staff', from: 1, to: END, meeting: 'politburo', intrigue: rumor('jiang', 0.5, 'vanish'), choices: vanish('jiang') },
    'ig_cb_scandal',
    'jiang',
  ),
  withComeback(
    {
      id: 'ig_v_general', character: 'general_zhao', from: 1, to: END, meeting: 'cmc', intrigue: rumor('pla', 0.55, 'vanish'),
      choices: vanish('pla').map((c) => (c.id === 'replace' ? { ...c, intrigue: { unrest: 4 } } : c)),
    },
    'ig_cb_military',
    'pla',
  ),
  withComeback(
    {
      id: 'ig_v_banker', character: 'chief_of_staff', from: 1, to: END, meeting: 'politburo', intrigue: rumor('tuanpai', 0.45, 'vanish'),
      choices: vanish('tuanpai').map((c) => (c.id === 'purge' ? { ...c, effects: { power: 3, economy: -2, international: -1 } } : c)),
    },
    'ig_cb_scandal',
    'tuanpai',
  ),

  // ---------------------------------------------------------------- elder politics
  {
    id: 'ig_e_eulogy', character: 'speechwriter', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'elders', slot: true },
    choices: [
      { id: 'full_title', effects: { power: -1 }, blocs: { elders: 8, tuanpai: 3 } },
      { id: 'standard', effects: {}, blocs: { elders: -4 } },
      { id: 'yourself', effects: { mood: 1 }, capital: -4, blocs: { elders: 6, xi: 2 } },
    ],
  },
  {
    id: 'ig_e_memoir', character: 'director_bai', from: 4, to: END, meeting: 'politburo', intrigue: { kind: 'elders', slot: true },
    choices: [
      { id: 'edit', effects: { power: 1 }, censorship: 3, blocs: { elders: -3 } },
      { id: 'publish', effects: { power: -3, mood: 1, international: 1 }, blocs: { elders: 7, tuanpai: 4 }, axes: { politics: -3 } },
      { id: 'block', effects: { power: 2 }, censorship: 5, blocs: { elders: -9, tuanpai: -3 }, chain: { event: 'ig_cb_e_memoir', chance: 0.5 } },
    ],
  },
  {
    id: 'ig_e_birthday', character: 'chief_of_staff', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'elders', slot: true },
    choices: [
      { id: 'attend', effects: { power: -1 }, capital: -3, blocs: { elders: 7, princelings: 4 } },
      { id: 'flowers', effects: {}, blocs: { elders: -2 } },
      { id: 'deputy', effects: { power: 1 }, blocs: { elders: -6, princelings: -3 } },
    ],
  },
  {
    id: 'ig_e_hospital', character: 'chief_of_staff', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'elders', slot: true },
    choices: [
      { id: 'promote_son', effects: { power: -2 }, blocs: { elders: 9, princelings: 4, tuanpai: -3 } },
      { id: 'visit', effects: { mood: 1 }, capital: -2, blocs: { elders: 3 } },
      { id: 'decline', effects: { power: 1 }, blocs: { elders: -7 } },
    ],
  },
  {
    id: 'ig_e_word', character: 'chief_of_staff', from: 2, to: END, meeting: 'psc', intrigue: { kind: 'elders', slot: true },
    choices: [
      { id: 'heed', effects: { power: -3, mood: -1 }, blocs: { elders: 9, jiang: 4, xi: -3 } },
      { id: 'refuse', effects: { power: 2 }, blocs: { elders: -9, princelings: 3 }, backlash: 3 },
      { id: 'split', effects: { power: -1 }, capital: -4, blocs: { elders: 3 } },
    ],
  },

  // ---------------------------------------------------------------- princeling feuds and red-family scandals
  {
    id: 'ig_p_crash', character: 'director_bai', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'red_family', slot: true, subject: 'princelings' },
    choices: [
      { id: 'shield', effects: { mood: -2 }, censorship: 4, blocs: { princelings: 6 }, chain: { event: 'ig_cb_p_crash', chance: 0.6 } },
      { id: 'punish', effects: { mood: 4, power: 2 }, blocs: { princelings: -8 }, backlash: 3 },
      { id: 'settle', effects: { mood: -1 }, capital: -3, blocs: { princelings: 2 } },
    ],
  },
  {
    id: 'ig_p_offshore', character: 'director_bai', from: 4, to: END, meeting: 'psc', intrigue: { kind: 'red_family', slot: true, subject: 'princelings' },
    choices: [
      { id: 'scrub', effects: { international: -2 }, censorship: 5, blocs: { princelings: 5, jiang: 3 }, chain: { event: 'ig_cb_p_offshore', chance: 0.5 } },
      { id: 'repatriate', effects: { economy: 1, power: 2 }, blocs: { princelings: -6, jiang: -4 } },
      { id: 'prosecute', effects: { mood: 4, power: 3, international: 1 }, blocs: { princelings: -10, jiang: -3 }, backlash: 6, dirt: { princelings: 8 } },
    ],
  },
  {
    id: 'ig_p_weibo', character: 'aunt_zhang', from: 1, to: END, meeting: 'politburo', repeatable: { cooldown: 16 }, intrigue: { kind: 'red_family', slot: true, subject: 'princelings' },
    choices: [
      { id: 'delete', effects: { mood: 1 }, censorship: 2, blocs: { princelings: -2 } },
      { id: 'punish_father', effects: { mood: 4, power: 1 }, blocs: { princelings: -7 } },
      { id: 'private', effects: { mood: -4 }, blocs: { princelings: 4 } },
    ],
  },
  {
    id: 'ig_p_wedding', character: 'director_bai', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'red_family', slot: true, subject: 'princelings' },
    choices: [
      { id: 'overlook', effects: { mood: -2 }, blocs: { princelings: 4, pla: 2 } },
      { id: 'discipline', effects: { mood: 2, power: 2 }, blocs: { princelings: -6, pla: -3 } },
      { id: 'send_gift', effects: { mood: -1 }, capital: -2, blocs: { princelings: 6 } },
    ],
  },
  {
    id: 'ig_p_feud', character: 'madam_su', from: 2, to: END, meeting: 'politburo', intrigue: { kind: 'red_family', slot: true, subject: 'princelings' },
    choices: [
      { id: 'back_lu', effects: { economy: -1 }, blocs: { princelings: 3, pla: 3, jiang: -3 }, strength: { princelings: 1 } },
      { id: 'back_ma', effects: { economy: 1 }, blocs: { princelings: 1, jiang: 3, pla: -3 } },
      { id: 'technocrat', effects: { economy: 2 }, blocs: { princelings: -6, tuanpai: 3 } },
    ],
  },

  // ---------------------------------------------------------------- the rival in the provinces (first card)
  {
    id: 'ig_rv_rise', character: 'secretary_ma', from: 4, to: T(2029, 4), meeting: 'politburo', weight: 2, intrigue: { kind: 'rival', slot: true, subject: 'princelings' },
    choices: [
      { id: 'promote', effects: { power: -3 }, blocs: { princelings: 6 }, setFlags: ['rival_coopted'] },
      { id: 'transfer', effects: { power: 2, mood: -1 }, blocs: { princelings: -6 }, backlash: 3 },
      {
        id: 'investigate', capital: -6, effects: {}, blocs: { princelings: -3 },
        gamble: { chance: 0.6, success: { effects: { power: 3, mood: 2 }, dirt: { princelings: 8 } }, failure: { effects: { power: -2 }, intrigue: { rival: 30 }, setFlags: ['rival_rising'] } },
      },
      { id: 'let_be', effects: { mood: 2, economy: 1 }, blocs: { princelings: 4 }, intrigue: { rival: 20 }, setFlags: ['rival_rising'] },
    ],
  },

  // ---------------------------------------------------------------- military whispers
  withComeback(
    {
      id: 'ig_m_fuel', character: 'general_zhao', from: 4, to: END, meeting: 'cmc', intrigue: rumor('pla', 0.5, 'military', { unverified: true }),
      choices: whisper('pla', { ignore: { intrigue: { unrest: 5 } }, bury: { intrigue: { unrest: 3 } }, strike: { effects: { power: 2, military: -2 }, intrigue: { unrest: -4 } } }),
    },
    'ig_cb_military',
    'pla',
  ),
  withComeback(
    {
      id: 'ig_m_reshuffle', character: 'general_zhao', from: 1, to: END, meeting: 'cmc', intrigue: rumor('pla', 0.5, 'military', { unverified: true }),
      choices: whisper('pla', { ignore: { intrigue: { unrest: 6 } }, probe: { intrigue: { unrest: -3 } } }),
    },
    'ig_cb_military',
    'pla',
  ),
  withComeback(
    {
      id: 'ig_m_garrison', character: 'general_zhao', from: 1, to: END, meeting: 'cmc', intrigue: rumor('security', 0.3, 'military', { unverified: true }),
      choices: whisper('security', { ignore: { intrigue: { unrest: 7 } }, bury: { intrigue: { unrest: 4 } }, strike: { organs: { garrison: true }, intrigue: { unrest: -6 } } }),
    },
    'ig_cb_military',
    'security',
  ),
  {
    id: 'ig_m_parade', character: 'general_zhao', from: 4, to: END, meeting: 'cmc', intrigue: { kind: 'military', slot: true, subject: 'pla' },
    choices: [
      { id: 'explain', effects: { power: -1 }, intrigue: { unrest: -4 } },
      { id: 'silence', effects: {}, censorship: 3, intrigue: { unrest: 6 } },
      { id: 'demote', effects: { power: 2, military: -1 }, blocs: { pla: -6 }, backlash: 4, intrigue: { unrest: -2 } },
    ],
  },
  {
    id: 'ig_m_essay', character: 'general_zhao', from: 1, to: END, meeting: 'cmc', intrigue: { kind: 'military', slot: true },
    choices: [
      { id: 'purge_authors', effects: { power: 2, international: -1 }, axes: { politics: 3 }, blocs: { pla: 3, tuanpai: -3 }, intrigue: { unrest: -5 } },
      { id: 'debate', effects: { mood: 1, international: 1, power: -2 }, axes: { politics: -3 }, blocs: { pla: -6, tuanpai: 4 }, intrigue: { unrest: 6 } },
      { id: 'reassign', effects: {}, blocs: { pla: -2 }, intrigue: { unrest: 2 } },
    ],
  },

  // ---------------------------------------------------------------- wild cards
  {
    id: 'ig_w_bankrun', character: 'dr_qian', from: 4, to: END, meeting: 'politburo', intrigue: { kind: 'wild', slot: true },
    choices: [
      { id: 'pay_out', effects: { economy: -3, mood: 4 }, blocs: { tuanpai: 3, jiang: -2 } },
      { id: 'red_codes', effects: { mood: -4, power: 1, international: -1 }, censorship: 4, blocs: { security: 3, tuanpai: -3 } },
      { id: 'arrest_bosses', effects: { mood: 2, power: 2, economy: -1 }, blocs: { jiang: -4 }, dirt: { jiang: 4 } },
    ],
  },
  withComeback(
    {
      id: 'ig_w_whistle', character: 'aunt_zhang', from: 1, to: END, meeting: 'politburo', intrigue: { kind: 'wild', slot: true, subject: 'jiang' },
      choices: [
        { id: 'thank', effects: { mood: 4, power: -1 }, blocs: { jiang: -4 } },
        { id: 'detain', effects: { mood: -3, power: 1 }, censorship: 4, blocs: { security: 3 }, chain: { event: 'ig_cb_w_whistle', chance: 0.6 } },
        { id: 'fix_quietly', effects: { economy: -2, mood: 1 }, blocs: { jiang: 2 } },
      ],
    },
    'ig_cb_whistle',
    'jiang',
  ),
  withComeback(
    {
      id: 'ig_w_defector', character: 'chief_of_staff', from: 1, to: END, meeting: 'red_phone', intrigue: { kind: 'wild', slot: true, subject: 'security' },
      choices: [
        { id: 'surround', effects: { power: 2, international: -3 }, blocs: { security: 4 } },
        { id: 'let_go', effects: { international: 1, power: -4 }, blocs: { security: -4 }, chain: { event: 'ig_cb_w_defector', chance: 0.5 } },
        {
          id: 'negotiate', capital: -4, effects: {},
          gamble: { chance: 0.6, success: { effects: { power: 2 }, dirt: { security: 6 } }, failure: { effects: { international: -3, power: -3 }, blocs: { security: -4 } } },
        },
      ],
    },
    'ig_cb_scandal',
    'security',
  ),
  {
    id: 'ig_w_assassin', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', intrigue: { kind: 'wild', slot: true, unverified: true },
    choices: [
      { id: 'cancel_trip', effects: { power: -2 }, intrigue: { unrest: 5 } },
      { id: 'carry_on', effects: { mood: 3, power: 2 }, gamble: { chance: 0.85, success: {}, failure: { effects: { power: -3 }, intrigue: { unrest: 8 } } } },
      { id: 'purge_local', effects: { power: 2 }, blocs: { security: -6 }, backlash: 4 },
    ],
  },
  {
    id: 'ig_w_health', character: 'director_bai', from: 8, to: END, meeting: 'psc', intrigue: { kind: 'wild', slot: true, unverified: true },
    choices: [
      { id: 'appear', effects: { mood: 2, power: 2 }, capital: -2 },
      { id: 'say_nothing', effects: { power: -3 }, intrigue: { unrest: 6 } },
      { id: 'arrest_gossips', effects: { international: -2, power: 1 }, censorship: 5, blocs: { security: 3 } },
    ],
  },
];

/** Comebacks for plain cards that chain on one choice (no hidden truth). */
for (const [id, key, subject] of [
  ['ig_p_crash', 'ig_cb_scandal', 'princelings'],
  ['ig_p_offshore', 'ig_cb_scandal', 'princelings'],
  ['ig_e_memoir', 'ig_cb_scandal', 'tuanpai'],
] as const) {
  const i = SLOT.findIndex((e) => e.id === id);
  SLOT[i] = withComeback(SLOT[i], key, subject);
}

// ---------------------------------------------------------------- cards outside the slot

const OTHER: EventDef[] = [
  // The elders' patience runs out (set by the engine when their attitude falls far enough).
  {
    id: 'ig_e_ultimatum', character: 'chief_of_staff', from: 1, to: END, meeting: 'psc', priority: 'must', requires: ['elders_restless'], repeatable: { cooldown: 16 },
    intrigue: { kind: 'elders' },
    choices: [
      { id: 'concede', effects: { power: -7 }, capital: -5, blocs: { elders: 20, tuanpai: 5, xi: -5 }, clearFlags: ['elders_restless'] },
      { id: 'face_down', effects: { power: 4 }, blocs: { elders: -10, tuanpai: -4, jiang: -4 }, backlash: 10, intrigue: { unrest: 12 }, clearFlags: ['elders_restless'] },
      { id: 'buy_off', effects: { power: -2 }, capital: -14, blocs: { elders: 12 }, clearFlags: ['elders_restless'] },
    ],
  },
  // The rival's rise, stage by stage (stage flags are set by the engine).
  {
    id: 'ig_rv_model', character: 'secretary_ma', from: 4, to: END, meeting: 'politburo', priority: 'must', requires: ['rival_rising', 'rival_stage_1'], intrigue: { kind: 'rival', subject: 'princelings' },
    choices: [
      { id: 'rein_in', effects: { power: 1, mood: -2 }, blocs: { princelings: -5 }, backlash: 4, intrigue: { rival: -18 } },
      { id: 'adopt', effects: { mood: 2, power: -2 }, axes: { politics: 5, economics: 4 }, blocs: { princelings: 4, jiang: -4 }, intrigue: { rival: -6 } },
      {
        id: 'investigate', capital: -6, effects: {}, blocs: { princelings: -4 },
        gamble: { chance: 0.5, success: { effects: { power: 3 }, intrigue: { rival: -100 }, dirt: { princelings: 8 } }, failure: { effects: { power: -3 }, intrigue: { rival: 10 } } },
      },
    ],
  },
  {
    id: 'ig_rv_lobby', character: 'chief_of_staff', from: 4, to: END, meeting: 'psc', priority: 'must', requires: ['rival_rising', 'rival_stage_2'], intrigue: { kind: 'rival', subject: 'princelings' },
    choices: [
      { id: 'bring_in', effects: { power: -6 }, blocs: { princelings: 8 }, intrigue: { rival: -100 }, setFlags: ['rival_coopted'] },
      { id: 'counter', effects: { power: 1 }, capital: -8, blocs: { princelings: -4 }, intrigue: { rival: -15 } },
      { id: 'arrest', effects: { power: 3, mood: -3, international: -2 }, blocs: { princelings: -12, security: 3 }, backlash: 12, gamble: { chance: 0.55, success: { intrigue: { rival: -100 } }, failure: { effects: { power: -5 }, intrigue: { rival: 10, unrest: 10 } } } },
    ],
  },
  {
    id: 'ig_rv_showdown', character: 'chief_of_staff', from: 4, to: END, meeting: 'plenum', priority: 'must', requires: ['rival_rising', 'rival_stage_3'], intrigue: { kind: 'rival', subject: 'princelings' },
    choices: [
      { id: 'premier', effects: { power: -10 }, blocs: { princelings: 10 }, intrigue: { rival: -100 }, setFlags: ['rival_coopted'] },
      {
        id: 'vote', effects: {}, capital: -10,
        gamble: { chance: 0.55, success: { effects: { power: 6 }, blocs: { princelings: -8 }, intrigue: { rival: -100 } }, failure: { effects: { power: -14, mood: -3 }, blocs: { princelings: 6 }, intrigue: { rival: -40 } } },
      },
      { id: 'detain', effects: { power: 5, international: -4, mood: -4 }, blocs: { princelings: -15, pla: -4 }, backlash: 16, intrigue: { rival: -100, unrest: 15 } },
    ],
  },
  // Real, already-public events, told as gossip: no verdict on what really happened.
  {
    id: 'ig_v_hu_exit', character: 'director_bai', from: T(2022, 4), to: T(2023, 1), meeting: 'psc', weight: 3, intrigue: { kind: 'rumor', unverified: true },
    choices: [
      { id: 'unwell', effects: { international: 1 }, blocs: { tuanpai: 2 } },
      { id: 'scrub', effects: { international: -2, power: 1 }, censorship: 5, blocs: { tuanpai: -3 } },
      { id: 'visit_hu', effects: { mood: 1, power: -1 }, blocs: { tuanpai: 6, elders: 4 } },
    ],
  },
  {
    id: 'ig_v_ministers_2023', character: 'chief_of_staff', from: T(2023, 3), to: T(2023, 4), meeting: 'politburo', weight: 3, intrigue: { kind: 'vanish', unverified: true },
    choices: [
      { id: 'say_nothing', effects: { international: -2, power: 1 }, censorship: 3 },
      { id: 'health_reasons', effects: { international: -1 }, blocs: { security: 2 } },
      { id: 'brief_envoys', effects: { international: 2, power: -2 }, blocs: { security: -3 } },
    ],
  },
];

// ---------------------------------------------------------------- Beidaihe: the summer retreat, every Q3

/** Which question the elders and the leadership settle at the seaside each summer. */
export const BEIDAIHE_THEMES: Record<number, string> = {
  2013: 'rules', 2014: 'tigers', 2015: 'economy', 2016: 'military', 2017: 'slate', 2018: 'line', 2019: 'family', 2020: 'economy',
  2021: 'world', 2022: 'slate', 2023: 'military', 2024: 'line', 2025: 'succession', 2026: 'family', 2027: 'slate', 2028: 'world',
  2029: 'line', 2030: 'succession', 2031: 'economy', 2032: 'slate', 2033: 'military', 2034: 'world', 2035: 'succession',
};

const BEIDAIHE_CHOICES: Record<string, Choice[]> = {
  rules: [
    { id: 'strict', effects: { power: 3, mood: 2 }, blocs: { elders: -2, princelings: -1 }, setFlags: ['bd_elder_rules'] },
    { id: 'gentle', effects: { power: 1 }, blocs: { elders: 2 } },
    { id: 'exempt', effects: { power: -2 }, blocs: { elders: 10, jiang: 3 } },
  ],
  tigers: [
    { id: 'no_ceiling', effects: { power: 2, mood: 3 }, blocs: { elders: -3, jiang: -2 }, dirt: { jiang: 6 } },
    { id: 'ceiling', effects: { power: -2 }, blocs: { elders: 10, jiang: 6 }, setFlags: ['bd_tiger_ceiling'] },
    { id: 'case_by_case', effects: {}, capital: -1, blocs: { elders: 2 } },
  ],
  economy: [
    { id: 'growth', effects: { economy: 3, power: -1 }, hidden: 3, axes: { economics: -3 }, blocs: { jiang: 5, tuanpai: 2, elders: 3 } },
    { id: 'deleverage', effects: { economy: -3, power: 2 }, axes: { economics: 3 }, blocs: { jiang: -1, elders: -1 } },
    { id: 'common_prosperity', effects: { mood: 3, economy: -2 }, axes: { economics: 6 }, blocs: { jiang: -2, princelings: 3, elders: -1 } },
  ],
  military: [
    { id: 'budget', effects: { military: 4, economy: -3 }, blocs: { pla: 6, elders: 2 }, intrigue: { unrest: -3 } },
    { id: 'clean_house', effects: { power: 3, military: -2 }, blocs: { pla: -2, elders: -1 }, dirt: { pla: 6 } },
    { id: 'rotate', effects: { power: 1 }, capital: -1, blocs: { pla: -1 }, organs: { cmc: true }, intrigue: { unrest: -2 } },
  ],
  slate: [
    { id: 'own_men', effects: { power: 3 }, strength: { xi: 4 }, blocs: { elders: -3, tuanpai: -1, jiang: -1 } },
    { id: 'balanced', effects: { power: 1 }, capital: -2, blocs: { elders: 6, tuanpai: 3, jiang: 3 } },
    { id: 'elders_pick', effects: { power: -4 }, strength: { xi: -1 }, blocs: { elders: 14, tuanpai: 4, princelings: 4 } },
  ],
  succession: [
    { id: 'promise', effects: { power: -3, international: 1 }, blocs: { elders: 12, tuanpai: 5 }, setFlags: ['bd_heir_promised'] },
    { id: 'later', effects: { power: 1 }, blocs: { elders: -2 } },
    { id: 'rule_out', effects: { power: 2 }, blocs: { elders: -4, tuanpai: -2, xi: 4 } },
  ],
  line: [
    { id: 'core', effects: { power: 3, international: -2 }, axes: { politics: 6 }, blocs: { elders: -2, tuanpai: -2, xi: 5 }, setFlags: ['bd_line_core'] },
    { id: 'collective', effects: { power: -5, international: 2, mood: 1 }, axes: { politics: -6 }, blocs: { elders: 14, tuanpai: 6, xi: -2 }, setFlags: ['bd_line_collective'] },
    { id: 'facts', effects: { economy: 3, power: -1 }, axes: { economics: -4, politics: -2 }, blocs: { elders: 6, jiang: 5 }, setFlags: ['bd_line_facts'] },
  ],
  family: [
    { id: 'divest', effects: { mood: 3, power: 2 }, blocs: { elders: -2, princelings: -2, jiang: -1 } },
    { id: 'register', effects: { mood: 1 }, blocs: { elders: -1, princelings: -1 } },
    { id: 'look_away', effects: { mood: -2 }, blocs: { elders: 7, princelings: 6, jiang: 4 } },
  ],
  world: [
    { id: 'lie_low', effects: { international: 3, military: -1 }, axes: { foreign: -5 }, blocs: { elders: 8, pla: -1 } },
    { id: 'stand_tall', effects: { international: -3, mood: 3 }, axes: { foreign: 6 }, blocs: { elders: -2, pla: 6 } },
    { id: 'trade_first', effects: { economy: 2, international: 1, military: -1 }, axes: { foreign: -2 }, blocs: { jiang: 5, elders: 2 } },
  ],
};

const BEIDAIHE: EventDef[] = Object.entries(BEIDAIHE_THEMES).map(([year, theme]) => ({
  id: `ig_bd_${year}`,
  character: 'elder_wen',
  from: T(Number(year), 3),
  to: T(Number(year), 3),
  priority: 'must' as const,
  meeting: 'beidaihe' as const,
  textKey: `ig_bd_${theme}`,
  intrigue: { kind: 'beidaihe' as const },
  choices: BEIDAIHE_CHOICES[theme],
}));

/** What the summer's big decisions leave behind: a lasting shift in where the meters settle (merged into LEGACY). */
export const BEIDAIHE_LEGACY: Record<string, Partial<Record<'mood' | 'economy' | 'military' | 'international' | 'power', number>>> = {
  bd_elder_rules: { power: 2 },
  bd_tiger_ceiling: { power: -1, mood: -1 },
  bd_line_core: { power: 2, international: -1 },
  bd_line_collective: { power: -2, international: 2, mood: 1 },
  bd_line_facts: { economy: 2 },
  bd_heir_promised: { international: 1, power: -1 },
};

export const EVENTS_INTRIGUE: EventDef[] = [...SLOT, ...OTHER, ...comebacks, ...BEIDAIHE];

/** Cards that can go in a run's deck (the intrigue slot). */
export const SLOT_IDS = SLOT.map((e) => e.id);
