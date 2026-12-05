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
  elder_wen: {
    id: 'elder_wen',
    real: false,
    portrait: { skin: '#e2b68e', hair: 'swept', hairColor: '#cfcac4', glasses: true, outfit: 'mao', accent: '#3a2a20', bg: '#2a6a8a' },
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
  speechwriter: {
    id: 'speechwriter',
    real: false,
    portrait: { skin: '#e9c29b', hair: 'short', hairColor: '#2a2422', glasses: true, outfit: 'mao', accent: '#8f1d14', bg: '#b8401c' },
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
  madam_su: {
    id: 'madam_su',
    real: false,
    portrait: { skin: '#f0cba8', hair: 'bun', hairColor: '#2a1a14', outfit: 'suit', accent: '#b8860b', bg: '#7a1f3a' },
  },
  li_zhanshu: {
    id: 'li_zhanshu',
    real: true,
    portrait: { skin: '#e1b690', hair: 'swept', hairColor: '#1b1817', outfit: 'suit', accent: '#7a0c10', bg: '#a4261a' },
  },
  zhao_leji: {
    id: 'zhao_leji',
    real: true,
    portrait: { skin: '#e5bd97', hair: 'side', hairColor: '#191514', glasses: true, outfit: 'suit', accent: '#3a3a3a', bg: '#962a1d' },
  },
  wang_yang: {
    id: 'wang_yang',
    real: true,
    portrait: { skin: '#e3ba93', hair: 'side', hairColor: '#1c1918', outfit: 'suit', accent: '#1f5a3a', bg: '#b03322' },
  },
  zhang_dejiang: {
    id: 'zhang_dejiang',
    real: true,
    portrait: { skin: '#ddb08a', hair: 'swept', hairColor: '#171414', outfit: 'suit', accent: '#5a1a1a', bg: '#8c2318' },
  },
  liu_yunshan: {
    id: 'liu_yunshan',
    real: true,
    portrait: { skin: '#e6bf9a', hair: 'side', hairColor: '#1e1a19', glasses: true, outfit: 'suit', accent: '#7a0c10', bg: '#a8301e' },
  },
  zhang_gaoli: {
    id: 'zhang_gaoli',
    real: true,
    portrait: { skin: '#e0b48d', hair: 'side', hairColor: '#161312', outfit: 'suit', accent: '#2b4a7a', bg: '#9a2b1c' },
  },
  han_zheng: {
    id: 'han_zheng',
    real: true,
    portrait: { skin: '#e8c19c', hair: 'swept', hairColor: '#1a1716', glasses: true, outfit: 'suit', accent: '#4b4b4b', bg: '#b23a24' },
  },
  yu_zhengsheng: {
    id: 'yu_zhengsheng',
    real: true,
    portrait: { skin: '#e2b792', hair: 'swept', hairColor: '#bdb7b0', outfit: 'suit', accent: '#5a1a1a', bg: '#8f1d14' },
  },
  // 2018–2035 presenters (events4.ts). Real figures in their public roles; taiwan_lin and admiral_shen are fictional.
  li_qiang: {
    id: 'li_qiang',
    real: true,
    portrait: { skin: '#e4bb95', hair: 'side', hairColor: '#1a1716', outfit: 'suit', accent: '#7a0c10', bg: '#a8301e' },
  },
  cai_qi: {
    id: 'cai_qi',
    real: true,
    portrait: { skin: '#e2b893', hair: 'side', hairColor: '#1c1918', glasses: true, outfit: 'suit', accent: '#3a3a3a', bg: '#962a1d' },
  },
  wang_huning: {
    id: 'wang_huning',
    real: true,
    portrait: { skin: '#e8c29e', hair: 'side', hairColor: '#232020', glasses: true, outfit: 'suit', accent: '#5a1a1a', bg: '#8f1d14' },
  },
  he_lifeng: {
    id: 'he_lifeng',
    real: true,
    portrait: { skin: '#e0b48e', hair: 'swept', hairColor: '#1a1716', glasses: true, outfit: 'suit', accent: '#2b4a7a', bg: '#b03322' },
  },
  pan_gongsheng: {
    id: 'pan_gongsheng',
    real: true,
    portrait: { skin: '#e6be99', hair: 'side', hairColor: '#2a2624', glasses: true, outfit: 'suit', accent: '#4b4b4b', bg: '#9e2f1f' },
  },
  yi_gang: {
    id: 'yi_gang',
    real: true,
    portrait: { skin: '#e5bd98', hair: 'short', hairColor: '#3b3634', glasses: true, outfit: 'suit', accent: '#5a1a1a', bg: '#a4261a' },
  },
  li_xi: {
    id: 'li_xi',
    real: true,
    portrait: { skin: '#ddb18b', hair: 'side', hairColor: '#171414', outfit: 'suit', accent: '#7a0c10', bg: '#8c2318' },
  },
  taiwan_lin: {
    id: 'taiwan_lin',
    real: false,
    portrait: { skin: '#eec8a4', hair: 'bob', hairColor: '#241a16', glasses: true, outfit: 'suit', accent: '#1f5a3a', bg: '#b8361f' },
  },
  admiral_shen: {
    id: 'admiral_shen',
    real: false,
    portrait: { skin: '#d8a880', hair: 'cap', hairColor: '#111', outfit: 'uniform', accent: '#1e3a8a', bg: '#7d1a12' },
  },
};
