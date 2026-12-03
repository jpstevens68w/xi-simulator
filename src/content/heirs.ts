import type { BlocKey } from '../engine/types';
import type { PortraitTraits } from './characters';
import { dateToTurn } from '../engine/calendar';
import { cadre, cadrePortrait } from './provinces';

// Successor candidates. Real people, shown as illustrated portraits with public-record careers only
// (bios in i18n/en/heirs.ts). Faction labels follow how analysts commonly describe their careers.
// Naming one is the counterfactual part; none of them was named heir in real life.

export interface HeirCandidate {
  id: string;
  bloc: BlocKey;
  born: number;
  /** Available up to this turn (retirement or age). */
  until?: number;
  /** Multiplies how fast the heir builds a following. */
  ambition: number;
  /** Extra fall in Party anxiety when named. */
  reassurance: number;
  portrait: PortraitTraits;
}

export const HEIR_CANDIDATES: HeirCandidate[] = [
  {
    id: 'chen_miner', bloc: 'xi', born: 1960, ambition: 0.8, reassurance: 0,
    portrait: { skin: '#e8c19c', hair: 'side', hairColor: '#1a1716', glasses: true, outfit: 'suit', accent: '#8f1d14', bg: '#b8401c' },
  },
  {
    id: 'ding_xuexiang', bloc: 'xi', born: 1962, ambition: 0.7, reassurance: -5,
    portrait: { skin: '#e4bc95', hair: 'short', hairColor: '#1d1a18', glasses: true, outfit: 'suit', accent: '#3c3c5a', bg: '#a8321c' },
  },
  {
    id: 'li_qiang', bloc: 'xi', born: 1959, ambition: 1.0, reassurance: 5,
    portrait: { skin: '#e9c4a0', hair: 'swept', hairColor: '#2a2422', outfit: 'suit', accent: '#1f4e8c', bg: '#c4441f' },
  },
  {
    id: 'hu_chunhua', bloc: 'tuanpai', born: 1963, ambition: 1.1, reassurance: 15,
    portrait: { skin: '#e1b48c', hair: 'side', hairColor: '#141212', outfit: 'suit', accent: '#1f5a3a', bg: '#b03322' },
  },
  {
    id: 'zhou_qiang', bloc: 'tuanpai', born: 1960, ambition: 0.9, reassurance: 10,
    portrait: { skin: '#e6bf99', hair: 'short', hairColor: '#1b1817', glasses: true, outfit: 'suit', accent: '#5a1a1a', bg: '#9e2f1f' },
  },
  {
    id: 'han_zheng', bloc: 'jiang', born: 1954, until: dateToTurn(2027, 4), ambition: 1.2, reassurance: 8,
    portrait: { skin: '#e7c3a0', hair: 'swept', hairColor: '#262120', glasses: true, outfit: 'suit', accent: '#6b4e2e', bg: '#b9481f' },
  },
  {
    id: 'liu_yuan', bloc: 'princelings', born: 1951, until: dateToTurn(2015, 4), ambition: 1.4, reassurance: 0,
    portrait: { skin: '#dcae84', hair: 'cap', hairColor: '#111', outfit: 'uniform', accent: '#3c5a2a', bg: '#7d1a12' },
  },
];

export function heirCandidate(id: string | null | undefined): HeirCandidate | undefined {
  return HEIR_CANDIDATES.find((c) => c.id === id) ?? cadreHeir(id);
}

/** A fictional provincial chief who held a key post long enough to be considered (see engine/provinces.ts). */
function cadreHeir(id: string | null | undefined): HeirCandidate | undefined {
  const c = cadre(id);
  if (!c) return undefined;
  return { id: c.id, bloc: c.bloc, born: c.born, ambition: c.charisma, reassurance: c.bloc === 'xi' ? 0 : 5, portrait: cadrePortrait(c) };
}

export function availableHeirs(turn: number): HeirCandidate[] {
  return HEIR_CANDIDATES.filter((c) => c.until === undefined || turn <= c.until);
}
