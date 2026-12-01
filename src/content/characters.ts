// Characters who present event cards. Names and roles live in the locale file.
// Portraits are drawn as stylized SVG from these traits (see ui/Portrait.tsx).
// Real figures appear only as advisors in their public roles.

export interface PortraitTraits {
  skin: string;
  hair: 'side' | 'swept' | 'bald' | 'short' | 'bun' | 'bob' | 'cap';
  hairColor: string;
  glasses?: boolean;
  outfit: 'suit' | 'uniform' | 'mao' | 'casual' | 'cardigan';
  accent: string;
  /** Background tint behind the sunburst. */
  bg: string;
}

export interface CharacterDef {
  id: string;
  real: boolean;
  portrait: PortraitTraits;
}

export const CHARACTERS: Record<string, CharacterDef> = {
  chief_of_staff: {
    id: 'chief_of_staff',
    real: false,
    portrait: { skin: '#e8c39e', hair: 'bob', hairColor: '#1d1a19', glasses: true, outfit: 'suit', accent: '#7a0c10', bg: '#c8281e' },
  },
  wang_qishan: {
    id: 'wang_qishan',
    real: true,
    portrait: { skin: '#e2b994', hair: 'swept', hairColor: '#2a2522', outfit: 'suit', accent: '#1f3b70', bg: '#8f1d14' },
  },
  li_keqiang: {
    id: 'li_keqiang',
    real: true,
    portrait: { skin: '#e6be98', hair: 'side', hairColor: '#151312', outfit: 'suit', accent: '#9a1c1c', bg: '#b8361f' },
  },
  wang_yi: {
    id: 'wang_yi',
    real: true,
    portrait: { skin: '#e4bc96', hair: 'swept', hairColor: '#cfcac4', outfit: 'suit', accent: '#2b4a7a', bg: '#a02a1c' },
  },
  liu_he: {
    id: 'liu_he',
    real: true,
    portrait: { skin: '#e3b892', hair: 'side', hairColor: '#2a2624', glasses: true, outfit: 'suit', accent: '#4b4b4b', bg: '#b23a24' },
  },
  zhou_xiaochuan: {
    id: 'zhou_xiaochuan',
    real: true,
    portrait: { skin: '#e7c19c', hair: 'side', hairColor: '#3b3634', glasses: true, outfit: 'suit', accent: '#5a1a1a', bg: '#9e2f1f' },
  },
  general_zhao: {
    id: 'general_zhao',
    real: false,
    portrait: { skin: '#d9a97f', hair: 'cap', hairColor: '#111', outfit: 'uniform', accent: '#3c5a2a', bg: '#7d1a12' },
  },
  director_bai: {
    id: 'director_bai',
    real: false,
    portrait: { skin: '#efcaa6', hair: 'bun', hairColor: '#1a1414', outfit: 'mao', accent: '#c8281e', bg: '#d14a1e' },
  },
  secretary_ma: {
    id: 'secretary_ma',
    real: false,
    portrait: { skin: '#dcae84', hair: 'bald', hairColor: '#333', outfit: 'suit', accent: '#b8860b', bg: '#a8321c' },
  },
  dr_qian: {
    id: 'dr_qian',
    real: false,
    portrait: { skin: '#edc7a3', hair: 'short', hairColor: '#2b2321', glasses: true, outfit: 'cardigan', accent: '#6b4e2e', bg: '#b9481f' },
  },
  aunt_zhang: {
    id: 'aunt_zhang',
    real: false,
    portrait: { skin: '#dfb28a', hair: 'short', hairColor: '#6b3a6b', outfit: 'cardigan', accent: '#d23c6a', bg: '#cf5b26' },
  },
  lucy_hou: {
    id: 'lucy_hou',
    real: false,
    portrait: { skin: '#f0cdaa', hair: 'bob', hairColor: '#3a2418', outfit: 'casual', accent: '#222', bg: '#b42a2a' },
  },
  ambassador: {
    id: 'ambassador',
    real: false,
    portrait: { skin: '#f2d2bd', hair: 'swept', hairColor: '#b08a52', outfit: 'suit', accent: '#1e3a8a', bg: '#8a2416' },
  },
};
