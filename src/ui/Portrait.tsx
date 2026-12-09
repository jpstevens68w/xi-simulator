import { CHARACTERS, type PortraitTraits } from '../content/characters';

/** Facial expression, used by the meeting scene to show how a seat reacts to the option under the cursor. */
export type PortraitMood = 'neutral' | 'pleased' | 'frown' | 'away' | 'listen';

// Stylized propaganda-poster portrait drawn in SVG: sunburst background, flat shapes, gold frame.
export function Portrait({
  traits,
  size = 120,
  label,
  mood = 'neutral',
}: {
  traits: PortraitTraits;
  size?: number;
  label: string;
  mood?: PortraitMood;
}) {
  const { skin, hair, hairColor, glasses, outfit, accent, bg } = traits;
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const a2 = a + Math.PI / 16;
    return `M60 70 L${60 + Math.cos(a) * 110} ${70 + Math.sin(a) * 110} L${60 + Math.cos(a2) * 110} ${70 + Math.sin(a2) * 110} Z`;
  });
  const shade = 'rgba(0,0,0,0.12)';
  return (
    <svg viewBox="0 0 120 140" width={size} height={(size * 140) / 120} role="img" aria-label={label} className="portrait">
      <rect width="120" height="140" fill={bg} />
      <g fill="#f2c14e" opacity="0.22">
        {rays.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {/* body */}
      {outfit === 'uniform' && (
        <>
          <path d="M14 140 Q18 104 60 98 Q102 104 106 140 Z" fill="#3e5a2e" />
          <path d="M48 100 L60 118 L72 100 Z" fill="#2c4220" />
          <rect x="26" y="112" width="14" height="5" fill="#c8281e" />
          <rect x="26" y="118" width="14" height="5" fill="#f2c14e" />
          <circle cx="92" cy="114" r="4" fill="#f2c14e" />
        </>
      )}
      {outfit === 'suit' && (
        <>
          <path d="M14 140 Q18 104 60 98 Q102 104 106 140 Z" fill="#1c1c22" />
          <path d="M50 100 L60 140 L70 100 Z" fill="#f4efe6" />
          <path d="M57 104 L60 102 L63 104 L61 130 L60 133 L59 130 Z" fill={accent} />
          <circle cx="40" cy="116" r="2.5" fill="#c8281e" />
        </>
      )}
      {outfit === 'mao' && (
        <>
          <path d="M14 140 Q18 104 60 98 Q102 104 106 140 Z" fill="#4a4f5a" />
          <path d="M50 100 L60 108 L70 100 L70 104 L60 112 L50 104 Z" fill="#3b3f48" />
          {[116, 124, 132].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.6" fill="#22252b" />
          ))}
          <circle cx="40" cy="116" r="3" fill={accent} />
        </>
      )}
      {outfit === 'cardigan' && (
        <>
          <path d="M14 140 Q18 104 60 98 Q102 104 106 140 Z" fill={accent} />
          <path d="M52 100 L60 140 L68 100 Z" fill="#efe4cf" />
        </>
      )}
      {outfit === 'casual' && (
        <>
          <path d="M14 140 Q18 104 60 98 Q102 104 106 140 Z" fill={accent} />
          <path d="M50 100 Q60 110 70 100" stroke="#555" strokeWidth="2" fill="none" />
        </>
      )}
      {/* neck */}
      <rect x="52" y="84" width="16" height="18" fill={skin} />
      <rect x="52" y="92" width="16" height="6" fill={shade} />
      {/* head */}
      <ellipse cx="60" cy="62" rx="22" ry="27" fill={skin} />
      <ellipse cx="38" cy="64" rx="4" ry="6" fill={skin} />
      <ellipse cx="82" cy="64" rx="4" ry="6" fill={skin} />
      {/* hair */}
      {hair === 'side' && <path d="M37 58 Q36 30 60 32 Q86 32 83 58 Q80 44 66 42 Q50 46 40 46 Z" fill={hairColor} />}
      {hair === 'swept' && <path d="M37 58 Q34 32 62 31 Q88 34 83 58 Q82 42 70 40 Q52 38 42 46 Z" fill={hairColor} />}
      {hair === 'short' && <path d="M37 60 Q34 30 60 31 Q86 30 83 60 Q84 44 74 42 Q60 36 46 42 Q38 46 37 60 Z" fill={hairColor} />}
      {hair === 'bald' && <path d="M38 62 Q37 52 40 50 L42 62 Z M82 62 Q83 52 80 50 L78 62 Z" fill={hairColor} />}
      {hair === 'bob' && <path d="M35 76 Q30 30 60 30 Q90 30 85 76 L80 76 Q82 48 64 42 Q48 46 40 52 L40 76 Z" fill={hairColor} />}
      {hair === 'bun' && (
        <>
          <circle cx="60" cy="28" r="9" fill={hairColor} />
          <path d="M37 60 Q34 32 60 33 Q86 32 83 60 Q80 42 60 40 Q42 42 37 60 Z" fill={hairColor} />
        </>
      )}
      {hair === 'cap' && (
        <>
          <path d="M34 46 Q36 26 60 26 Q86 26 88 46 Z" fill="#3e5a2e" />
          <rect x="32" y="44" width="58" height="6" rx="2" fill="#2c4220" />
          <path d="M60 30 l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#c8281e" />
        </>
      )}
      {/* face: brows, eyes and mouth change with mood */}
      {mood === 'frown' ? (
        <path d="M47 56 L56 59 M73 56 L64 59" stroke="#2a1f1a" strokeWidth="2.4" strokeLinecap="round" />
      ) : mood === 'pleased' ? (
        <path d="M48 57 Q52 55 56 57 M64 57 Q68 55 72 57" stroke="#2a1f1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M48 58 h8 M64 58 h8" stroke="#2a1f1a" strokeWidth="2" strokeLinecap="round" />
      )}
      {mood === 'pleased' ? (
        <path d="M49.5 64.5 Q52 62 54.5 64.5 M65.5 64.5 Q68 62 70.5 64.5" stroke="#2a1f1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx={mood === 'away' ? 49 : mood === 'listen' ? 50.5 : 52} cy={mood === 'away' ? 63 : 64} r="2" fill="#2a1f1a" />
          <circle cx={mood === 'away' ? 65 : mood === 'listen' ? 66.5 : 68} cy={mood === 'away' ? 63 : 64} r="2" fill="#2a1f1a" />
        </>
      )}
      {glasses && (
        <g stroke="#2a1f1a" strokeWidth="1.6" fill="none">
          <rect x="45" y="59" width="13" height="10" rx="3" />
          <rect x="62" y="59" width="13" height="10" rx="3" />
          <path d="M58 63 h4" />
        </g>
      )}
      <path d="M58 68 Q60 74 62 70" stroke={shade} strokeWidth="2" fill="none" />
      {mood === 'frown' ? (
        <path d="M53 81 Q60 76 67 81" stroke="#8a4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : mood === 'pleased' ? (
        <path d="M52 77 Q60 85 68 77" stroke="#8a4a3a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      ) : mood === 'away' ? (
        <path d="M55 79 h10" stroke="#8a4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M53 78 Q60 82 67 78" stroke="#8a4a3a" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      <rect x="1.5" y="1.5" width="117" height="137" fill="none" stroke="#f2c14e" strokeWidth="3" />
    </svg>
  );
}

/**
 * Characters with a painted portrait in public/portraits/<id>.webp (Joe's art).
 * Add an id here when its file lands; everyone else keeps the drawn portrait.
 */
export const PAINTED = new Set([
  'chief_of_staff',
  'wang_yi',
  'general_zhao',
  'director_bai',
  'wang_qishan',
  'zhou_xiaochuan',
  'secretary_ma',
  'liu_he',
  'dr_qian',
  'li_keqiang',
  'aunt_zhang',
  'ambassador',
  'madam_su',
  'lucy_hou',
  'speechwriter',
  'li_zhanshu',
  'zhao_leji',
  'wang_yang',
  'zhang_dejiang',
  'liu_yunshan',
  'zhang_gaoli',
  'han_zheng',
  'yu_zhengsheng',
  // heirs
  'chen_miner',
  'ding_xuexiang',
  'li_qiang',
  'hu_chunhua',
  'zhou_qiang',
  'liu_yuan',
  // 2018–2035 presenters (events with these presenters land in PR #17)
  'cai_qi',
  'wang_huning',
  'he_lifeng',
  'pan_gongsheng',
  'yi_gang',
  'li_xi',
  'taiwan_lin',
  'admiral_shen',
  // fictional provincial cadres (heir candidates once they hold a key post); batch 1: the four starting key-post chiefs
  'c01',
  'c09',
  'c19',
  'c22',
  // batch 2: your network
  'c11',
  'c13',
  'c33',
  'c34',
  'c35',
  'c36',
  'c37',
  // batch 3
  'c02',
  'c03',
  'c06',
  'c07',
  'c08',
  'c10',
  'c40',
  'c16',
  'c28',
  'c30',
  'c31',
  'c38',
  'c50',
  'c29',
  'c44',
  'c47',
  'c48',
  'c04',
  'c05',
  'c12',
  'c14',
  'c15',
  'c52',
  'c17',
  'c18',
  'c20',
  'c21',
  'c23',
  'c24',
  'c25',
  'c26',
  'c27',
  'c32',
  'c39',
  'c41',
  'c42',
  'c43',
  'c45',
  'c46',
  'c49',
  'c51',
]);

/**
 * A character's face: the painted portrait where there is one, otherwise the drawn one.
 * Pass `traits` for people outside CHARACTERS (heirs, provincial cadres).
 */
export function CharacterFace({ id, size = 120, label, traits }: { id: string; size?: number; label: string; traits?: PortraitTraits }) {
  const c = traits ?? (CHARACTERS[id] ?? CHARACTERS.chief_of_staff).portrait;
  if (PAINTED.has(id)) {
    return (
      <img
        className="portrait painted"
        src={`./portraits/${id}.webp`}
        alt={label}
        width={size}
        height={Math.round((size * 140) / 120)}
        loading="lazy"
      />
    );
  }
  return <Portrait traits={c} size={size} label={label} />;
}
