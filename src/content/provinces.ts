import type { BlocKey } from '../engine/types';
import type { PortraitTraits } from './characters';
import { dateToTurn } from '../engine/calendar';

// Provincial play: the map's provinces, the cadres who run them, fixed flashpoints and tunables.
// Party secretaries in the game are fictional cadres (names in i18n/en/provinces.ts). Real places and real
// events (the 2015 Tianjin blasts, the 2021 Henan floods) appear only as what officially happened.

export const PROVINCES = [
  'beijing', 'tianjin', 'hebei', 'shanxi', 'innermongolia', 'liaoning', 'jilin', 'heilongjiang', 'shanghai', 'jiangsu',
  'zhejiang', 'anhui', 'fujian', 'jiangxi', 'shandong', 'henan', 'hubei', 'hunan', 'guangdong', 'guangxi', 'hainan',
  'chongqing', 'sichuan', 'guizhou', 'yunnan', 'tibet', 'shaanxi', 'gansu', 'qinghai', 'ningxia', 'xinjiang', 'hongkong',
] as const;
export type ProvinceKey = (typeof PROVINCES)[number];

export type Zone = 'east' | 'central' | 'west' | 'northeast';
export type Hazard = 'flood' | 'quake' | 'blast' | 'epidemic';

export interface ProvinceDef {
  zone: Zone;
  /** Where growth settles with neutral policy (50 = about national average). */
  base: number;
  debt: number;
  stability: number;
  /** Posts whose holders build a power base and join the heir pool. */
  key?: boolean;
  /** Natural disasters this place is prone to. */
  hazards?: Hazard[];
  /** Starting secretary (cadre id). */
  boss: string;
}

// Starting debt and stability loosely follow reporting on provincial debt (Guizhou, Tianjin and the northeast
// carry the heaviest loads) and on unrest. Scores are game numbers, not statistics.
export const PROVINCE_DEFS: Record<ProvinceKey, ProvinceDef> = {
  beijing: { zone: 'east', base: 56, debt: 35, stability: 70, key: true, boss: 'c01' },
  tianjin: { zone: 'east', base: 52, debt: 62, stability: 65, hazards: ['blast'], boss: 'c02' },
  hebei: { zone: 'east', base: 46, debt: 40, stability: 60, boss: 'c03' },
  shanxi: { zone: 'central', base: 42, debt: 45, stability: 55, boss: 'c04' },
  innermongolia: { zone: 'west', base: 48, debt: 55, stability: 58, boss: 'c05' },
  liaoning: { zone: 'northeast', base: 40, debt: 55, stability: 56, boss: 'c06' },
  jilin: { zone: 'northeast', base: 42, debt: 50, stability: 58, boss: 'c07' },
  heilongjiang: { zone: 'northeast', base: 38, debt: 50, stability: 55, boss: 'c08' },
  shanghai: { zone: 'east', base: 58, debt: 30, stability: 72, key: true, boss: 'c09' },
  jiangsu: { zone: 'east', base: 58, debt: 45, stability: 66, hazards: ['flood'], boss: 'c10' },
  zhejiang: { zone: 'east', base: 58, debt: 38, stability: 68, boss: 'c11' },
  anhui: { zone: 'central', base: 52, debt: 40, stability: 60, hazards: ['flood'], boss: 'c12' },
  fujian: { zone: 'east', base: 56, debt: 35, stability: 66, boss: 'c13' },
  jiangxi: { zone: 'central', base: 52, debt: 42, stability: 60, hazards: ['flood'], boss: 'c14' },
  shandong: { zone: 'east', base: 54, debt: 40, stability: 64, boss: 'c15' },
  henan: { zone: 'central', base: 52, debt: 42, stability: 57, hazards: ['flood'], boss: 'c16' },
  hubei: { zone: 'central', base: 54, debt: 42, stability: 60, hazards: ['flood', 'epidemic'], boss: 'c17' },
  hunan: { zone: 'central', base: 52, debt: 48, stability: 60, hazards: ['flood'], boss: 'c18' },
  guangdong: { zone: 'east', base: 58, debt: 32, stability: 64, key: true, hazards: ['epidemic'], boss: 'c19' },
  guangxi: { zone: 'west', base: 48, debt: 50, stability: 58, boss: 'c20' },
  hainan: { zone: 'east', base: 50, debt: 45, stability: 62, boss: 'c21' },
  chongqing: { zone: 'west', base: 56, debt: 52, stability: 58, key: true, boss: 'c22' },
  sichuan: { zone: 'west', base: 52, debt: 45, stability: 56, hazards: ['quake'], boss: 'c23' },
  guizhou: { zone: 'west', base: 54, debt: 66, stability: 54, boss: 'c24' },
  yunnan: { zone: 'west', base: 50, debt: 55, stability: 55, hazards: ['quake'], boss: 'c25' },
  tibet: { zone: 'west', base: 50, debt: 30, stability: 42, hazards: ['quake'], boss: 'c26' },
  shaanxi: { zone: 'west', base: 52, debt: 45, stability: 60, boss: 'c27' },
  gansu: { zone: 'west', base: 44, debt: 45, stability: 55, hazards: ['quake'], boss: 'c28' },
  qinghai: { zone: 'west', base: 46, debt: 50, stability: 54, hazards: ['quake'], boss: 'c29' },
  ningxia: { zone: 'west', base: 46, debt: 45, stability: 56, boss: 'c30' },
  xinjiang: { zone: 'west', base: 48, debt: 40, stability: 40, boss: 'c31' },
  hongkong: { zone: 'east', base: 54, debt: 10, stability: 60, boss: 'c32' },
};

/** Provinces the poverty campaign reaches. */
export const WEST: ProvinceKey[] = (Object.keys(PROVINCE_DEFS) as ProvinceKey[]).filter((p) => PROVINCE_DEFS[p].zone === 'west');

export interface CadreDef {
  id: string;
  bloc: BlocKey;
  born: number;
  /** Above 1, a popular boss builds a local following (a cult) when things go well. */
  charisma: number;
  /** How fast they inflate their figures under pressure (0.5 honest .. 2 creative). */
  padding: number;
  /** Growth they add or subtract by running the place. */
  skill: number;
  female?: boolean;
}

// [id, bloc, born, charisma, padding, skill, female]
const ROSTER: [string, BlocKey, number, number, number, number, boolean?][] = [
  ['c01', 'jiang', 1950, 0.9, 1.0, 1],
  ['c02', 'jiang', 1953, 1.0, 1.6, 0],
  ['c03', 'princelings', 1955, 0.9, 1.2, -1],
  ['c04', 'tuanpai', 1956, 0.8, 1.7, -1],
  ['c05', 'tuanpai', 1957, 0.9, 1.9, 0],
  ['c06', 'princelings', 1954, 1.0, 1.8, -2],
  ['c07', 'jiang', 1955, 0.8, 1.3, -1],
  ['c08', 'jiang', 1953, 0.8, 1.2, -1],
  ['c09', 'jiang', 1954, 1.1, 0.8, 2],
  ['c10', 'jiang', 1956, 0.9, 1.0, 2],
  ['c11', 'xi', 1958, 0.9, 0.7, 2],
  ['c12', 'tuanpai', 1957, 0.9, 1.0, 1],
  ['c13', 'xi', 1957, 0.8, 0.8, 1],
  ['c14', 'jiang', 1955, 0.8, 1.3, 0],
  ['c15', 'jiang', 1952, 1.0, 1.1, 1],
  ['c16', 'tuanpai', 1956, 1.0, 1.4, 0, true],
  ['c17', 'jiang', 1955, 0.9, 1.2, 0],
  ['c18', 'tuanpai', 1958, 0.9, 1.1, 0],
  ['c19', 'tuanpai', 1963, 1.2, 0.9, 2],
  ['c20', 'tuanpai', 1958, 0.8, 1.2, 0],
  ['c21', 'jiang', 1954, 0.9, 1.3, 0],
  ['c22', 'tuanpai', 1963, 1.45, 1.0, 1],
  ['c23', 'security', 1953, 1.1, 1.3, 0],
  ['c24', 'tuanpai', 1960, 1.0, 1.5, 1],
  ['c25', 'security', 1955, 0.9, 1.4, 0],
  ['c26', 'tuanpai', 1958, 0.8, 1.0, -1],
  ['c27', 'princelings', 1957, 1.0, 1.1, 0],
  ['c28', 'elders', 1952, 0.7, 1.2, -1],
  ['c29', 'elders', 1953, 0.7, 1.1, -1],
  ['c30', 'elders', 1954, 0.8, 1.0, 0, true],
  ['c31', 'security', 1953, 1.0, 1.0, 0],
  ['c32', 'jiang', 1952, 0.8, 0.6, 0],
  // In reserve: cadres you can post.
  ['c33', 'xi', 1960, 1.0, 0.8, 2],
  ['c34', 'xi', 1961, 0.9, 0.9, 1, true],
  ['c35', 'xi', 1959, 1.3, 1.0, 2],
  ['c36', 'xi', 1962, 0.9, 0.7, 1],
  ['c37', 'xi', 1963, 1.1, 1.1, 1],
  ['c38', 'xi', 1964, 0.8, 0.8, 1],
  ['c39', 'tuanpai', 1964, 1.0, 0.9, 2],
  ['c40', 'tuanpai', 1962, 0.9, 1.0, 1],
  ['c41', 'jiang', 1958, 1.0, 1.2, 1],
  ['c42', 'jiang', 1960, 0.9, 1.0, 1],
  ['c43', 'princelings', 1959, 1.5, 1.2, 1],
  ['c44', 'princelings', 1961, 0.9, 0.9, 1, true],
  ['c45', 'security', 1958, 1.0, 1.1, 0],
  ['c46', 'security', 1960, 0.8, 1.2, 0],
  ['c47', 'pla', 1961, 1.1, 0.9, 0],
  ['c48', 'pla', 1962, 0.9, 1.0, 0],
  ['c49', 'elders', 1957, 0.8, 0.9, 0],
  ['c50', 'xi', 1966, 1.0, 0.9, 2, true],
  ['c51', 'tuanpai', 1966, 1.2, 1.0, 2],
  ['c52', 'xi', 1967, 1.2, 1.0, 2],
];

export const CADRES: CadreDef[] = ROSTER.map(([id, bloc, born, charisma, padding, skill, female]) => ({ id, bloc, born, charisma, padding, skill, female }));

export function cadre(id: string | null | undefined): CadreDef | undefined {
  return CADRES.find((c) => c.id === id);
}

const SKINS = ['#e8c19c', '#e4bc95', '#e9c4a0', '#e1b48c', '#e6bf99', '#dcae84', '#e7c3a0'];
const BGS = ['#b8401c', '#a8321c', '#c4441f', '#b03322', '#9e2f1f', '#7d1a12'];
const ACCENTS = ['#8f1d14', '#3c3c5a', '#1f4e8c', '#1f5a3a', '#5a1a1a', '#6b4e2e'];

/** A drawn portrait for a fictional cadre, varied by id. */
export function cadrePortrait(c: CadreDef): PortraitTraits {
  const n = Number(c.id.slice(1));
  return {
    skin: SKINS[n % SKINS.length],
    hair: c.female ? (n % 2 ? 'bob' : 'bun') : (['side', 'short', 'swept'] as const)[n % 3],
    hairColor: c.born < 1955 ? '#3a3330' : '#1a1716',
    glasses: n % 3 === 0,
    outfit: c.bloc === 'pla' ? 'uniform' : 'suit',
    accent: ACCENTS[n % ACCENTS.length],
    bg: BGS[n % BGS.length],
  };
}

export const SHOWCASES = {
  xiongan: ['hebei', 'beijing', 'tianjin'],
  gba: ['guangdong', 'hongkong'],
  yangtze: ['shanghai', 'jiangsu', 'zhejiang', 'anhui'],
  chengyu: ['sichuan', 'chongqing'],
} satisfies Record<string, ProvinceKey[]>;
export type ShowcaseKey = keyof typeof SHOWCASES;

export type IssueKind = 'protest' | 'deposits' | 'flood' | 'quake' | 'blast' | 'epidemic' | 'lgfv' | 'hk_protest';
/** Responses per issue kind. The first one is the default under standing orders, unless the orders say otherwise. */
export const RESPONSES = {
  protest: ['concede', 'arrest', 'censor'],
  deposits: ['concede', 'arrest', 'censor'],
  hk_protest: ['concede', 'arrest', 'censor'],
  flood: ['mobilize', 'coverup'],
  quake: ['mobilize', 'coverup'],
  blast: ['mobilize', 'coverup'],
  epidemic: ['mobilize', 'coverup'],
  lgfv: ['bailout', 'default'],
} as const satisfies Record<IssueKind, readonly string[]>;
export type ResponseKey = (typeof RESPONSES)[IssueKind][number];

/** Real events, placed at the quarter they happened. */
export const FIXED_ISSUES: { turn: number; kind: IssueKind; province: ProvinceKey; id: string }[] = [
  { turn: dateToTurn(2013, 2), kind: 'quake', province: 'sichuan', id: 'yaan_2013' },
  { turn: dateToTurn(2014, 4), kind: 'hk_protest', province: 'hongkong', id: 'umbrella_2014' },
  { turn: dateToTurn(2015, 3), kind: 'blast', province: 'tianjin', id: 'tianjin_2015' },
  { turn: dateToTurn(2016, 3), kind: 'protest', province: 'guangdong', id: 'wukan_2016' },
  { turn: dateToTurn(2019, 2), kind: 'hk_protest', province: 'hongkong', id: 'hk_2019' },
  { turn: dateToTurn(2019, 4), kind: 'epidemic', province: 'hubei', id: 'wuhan_2019' },
  { turn: dateToTurn(2021, 3), kind: 'flood', province: 'henan', id: 'henan_2021' },
  { turn: dateToTurn(2022, 2), kind: 'deposits', province: 'henan', id: 'deposits_2022' },
];

export const PARTY_CONGRESS_TURNS = [0, dateToTurn(2017, 4), dateToTurn(2022, 4), dateToTurn(2027, 4), dateToTurn(2032, 4)];

export const PROV = {
  /** Posts you can fill each quarter, in a Party Congress quarter, and on each Five-Year Plan screen. */
  appointments: 1,
  congressAppointments: 4,
  planAppointments: 4,
  inspections: 1,
  planInspections: 2,
  appointCost: 6,
  /** Removing a strongman costs more and frightens the Party. */
  strongmanCost: 14,
  strongmanBacklash: 6,
  /** Attitude lost by a bloc whose man you remove (doubled for a key post). */
  removeAnger: 6,
  inspectCost: 5,
  inspectCostNoCcdi: 8,
  /** Inflated figures above this gap give the inspectors a case. */
  inspectCase: 6,
  /** Fiscal dial (share of revenue provinces keep) and Hong Kong dial: change per quarter. */
  dialStep: 20,
  fiscalStart: 50,
  hongkongStart: 20,
  /** Quarters in a key post before the boss joins the heir pool. */
  heirTenure: 8,
  /** A boss's local following becomes a strongman's cult here. */
  cultStrongman: 70,
  /** Debt above this can blow up as an LGFV crisis. */
  debtBurst: 75,
  /**
   * Background borrowing each quarter, per province. Most new local debt now arrives from the NDRC panel's
   * national pile (economy.ts addLocalDebt, LOCAL_DEBT.provincialShare), so this is small.
   */
  debtDrift: 0.05,
  showcaseCost: 10,
  /** Growth target bonus for showcase provinces; stability lost elsewhere to jealousy. */
  showcaseGrowth: 10,
  jealousy: 3,
  povertyCost: 3,
  /** Per-quarter national pull from the provinces' average growth and stability. */
  economyPull: 0.03,
  moodPull: 0.02,
  /** Chance per quarter of a random disaster somewhere prone to one. */
  disasterChance: 0.05,
};
