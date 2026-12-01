// Illustrated comic panels for the prologue, drawn as SVG in the game's poster style.
// Real people appear in public settings only: silhouettes, or the Standing Committee's public walk-out drawn
// in the same style as the game's advisor portraits.

import { useState } from 'react';
import type { ReactNode } from 'react';
import { t } from '../i18n';
import { CHARACTERS } from '../content/characters';
import type { PortraitTraits } from '../content/characters';

const INK = '#1a0d0a';
const RED = '#c8281e';
const DEEP = '#7a0c10';
const GOLD = '#f2c14e';
const PAPER = '#f6ecd6';

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`dots-${id}`} width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="1.3" fill={INK} opacity="0.18" />
      </pattern>
      <pattern id={`rain-${id}`} width="14" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
        <line x1="7" y1="0" x2="7" y2="10" stroke="#9fb4d8" strokeWidth="1.4" opacity="0.6" />
      </pattern>
      <radialGradient id={`spot-${id}`} cx="50%" cy="0%" r="90%">
        <stop offset="0" stopColor="#fff6c8" stopOpacity="0.45" />
        <stop offset="1" stopColor="#fff6c8" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** A plain silhouette. `walk` adds a stride; `bundle` a carried pack. */
function Figure({ x, y, s = 1, fill = INK, walk = false, bundle = false, suit = false }: { x: number; y: number; s?: number; fill?: string; walk?: boolean; bundle?: boolean; suit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <circle cx="0" cy="-62" r="9" />
      <path d="M-11 -50 Q0 -54 11 -50 L13 -18 L-13 -18 Z" />
      {suit && <path d="M-3 -50 L0 -38 L3 -50 Z" fill={PAPER} />}
      {walk ? (
        <>
          <path d="M-9 -19 L-16 0 L-10 0 L-3 -17 Z" />
          <path d="M9 -19 L13 0 L7 0 L2 -17 Z" />
          <path d="M-12 -48 L-20 -28 L-15 -27 L-8 -44 Z" />
          <path d="M12 -48 L18 -30 L13 -28 L8 -44 Z" />
        </>
      ) : (
        <>
          <rect x="-11" y="-19" width="9" height="19" />
          <rect x="2" y="-19" width="9" height="19" />
          <rect x="-16" y="-48" width="5" height="26" rx="2" />
          <rect x="11" y="-48" width="5" height="26" rx="2" />
        </>
      )}
      {bundle && <ellipse cx="-14" cy="-50" rx="11" ry="9" fill={DEEP} />}
    </g>
  );
}

function Caption({ x, y, w, children, dark = false }: { x: number; y: number; w: number; children: ReactNode; dark?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="26" fill={dark ? INK : GOLD} stroke={INK} strokeWidth="2.5" />
      <text x={x + 8} y={y + 18} fontFamily="Oswald, 'Arial Narrow', sans-serif" fontSize="14" letterSpacing="1" fill={dark ? GOLD : INK}>
        {children}
      </text>
    </g>
  );
}

function Frame({ x, y, w, h, children, id, bg }: { x: number; y: number; w: number; h: number; children: ReactNode; id: string; bg: string }) {
  const clip = `clip-${id}`;
  return (
    <g>
      <clipPath id={clip}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={x} y={y} width={w} height={h} fill={bg} />
        {children}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth="4" />
    </g>
  );
}

function Rays({ cx, cy, color, n = 18, len = 700 }: { cx: number; cy: number; color: string; n?: number; len?: number }) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = a0 + Math.PI / n;
    out.push(
      <path key={i} d={`M${cx} ${cy} L${cx + Math.cos(a0) * len} ${cy + Math.sin(a0) * len} L${cx + Math.cos(a1) * len} ${cy + Math.sin(a1) * len} Z`} fill={color} />,
    );
  }
  return <g>{out}</g>;
}

// ------------------------------------------------------------------ 1969: Liangjiahe

function Liangjiahe() {
  return (
    <>
      <Frame x={4} y={4} w={632} h={352} id="lj" bg="#f0c27a">
        <Rays cx={480} cy={110} color="#f6d79a" />
        <circle cx={480} cy={110} r={46} fill={RED} />
        {/* loess terraces */}
        <path d="M0 190 Q160 150 320 175 T640 160 L640 360 L0 360 Z" fill="#d9a35a" />
        <path d="M0 215 Q200 190 360 210 T640 200" stroke="#b9823e" strokeWidth="3" fill="none" />
        <path d="M0 245 Q180 225 380 240 T640 232" stroke="#b9823e" strokeWidth="3" fill="none" />
        <path d="M0 255 L640 255 L640 360 L0 360 Z" fill="#c98f47" />
        {/* cave dwellings (yaodong) */}
        {[70, 170, 270].map((x) => (
          <g key={x}>
            <path d={`M${x} 330 L${x} 280 Q${x + 35} 238 ${x + 70} 280 L${x + 70} 330 Z`} fill="#f6ecd6" stroke={INK} strokeWidth="3" />
            <path d={`M${x + 10} 300 L${x + 10} 284 Q${x + 35} 256 ${x + 60} 284 L${x + 60} 300 Z`} fill="none" stroke={INK} strokeWidth="2" />
            <line x1={x + 35} y1={262} x2={x + 35} y2={300} stroke={INK} strokeWidth="1.5" />
            <line x1={x + 12} y1={290} x2={x + 58} y2={290} stroke={INK} strokeWidth="1.5" />
            <rect x={x + 25} y={304} width={20} height={26} fill={DEEP} stroke={INK} strokeWidth="2" />
          </g>
        ))}
        <path d="M0 330 L640 330 L640 360 L0 360 Z" fill="#a86f33" />
        {/* the sent-down youth arrives */}
        <path d="M640 345 Q520 335 430 340" stroke="#8a5a28" strokeWidth="10" fill="none" strokeLinecap="round" />
        <Figure x={470} y={338} s={1.05} walk bundle />
        <rect x={4} y={4} width={632} height={352} fill="url(#dots-lj)" />
      </Frame>
      <Caption x={16} y={16} w={210}>LIANGJIAHE · SHAANXI · 1969</Caption>
      <Caption x={386} y={316} w={238} dark>
        SEVEN YEARS IN A CAVE HOME
      </Caption>
    </>
  );
}

// ------------------------------------------------------------------ 1982–2007: the provinces

function Provinces() {
  return (
    <>
      <Frame x={4} y={4} w={204} h={352} id="pv1" bg="#e9d7b0">
        {/* Zhengding: a temple pagoda */}
        <Rays cx={106} cy={90} color="#f2e2bf" n={12} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={76 + i * 5} y={250 - i * 34} width={60 - i * 10} height={26} fill={DEEP} stroke={INK} strokeWidth="2" />
            <path d={`M${64 + i * 5} ${250 - i * 34} L${148 - i * 5} ${250 - i * 34} L${136 - i * 5} ${240 - i * 34} L${76 + i * 5} ${240 - i * 34} Z`} fill={INK} />
          </g>
        ))}
        <rect x={0} y={276} width={204} height={80} fill="#c9a66b" />
        <Figure x={160} y={330} s={0.7} suit />
        <rect x={4} y={4} width={204} height={352} fill="url(#dots-pv1)" />
      </Frame>
      <Frame x={218} y={4} w={204} h={352} id="pv2" bg="#bfe0d2">
        {/* Fujian: tea terraces and the sea */}
        <path d="M218 150 Q320 100 422 140 L422 360 L218 360 Z" fill="#5c9a5a" />
        {[170, 200, 230, 260].map((y) => (
          <path key={y} d={`M218 ${y} Q320 ${y - 30} 422 ${y - 6}`} stroke="#2f6b3a" strokeWidth="5" fill="none" strokeDasharray="10 6" />
        ))}
        <path d="M218 290 L422 280 L422 360 L218 360 Z" fill="#3a6ea5" />
        <path d="M218 300 Q260 292 300 300 T380 298 T422 300" stroke="#cfe3f5" strokeWidth="2" fill="none" />
        <Figure x={330} y={276} s={0.7} suit />
        <rect x={218} y={4} width={204} height={352} fill="url(#dots-pv2)" />
      </Frame>
      <Frame x={432} y={4} w={204} h={352} id="pv3" bg="#d8e4ee">
        {/* Zhejiang: West Lake, a pagoda across the water */}
        <path d="M432 190 Q500 150 560 170 T636 160 L636 230 L432 230 Z" fill="#7c9a86" />
        <rect x={588} y={110} width={16} height={70} fill={DEEP} stroke={INK} strokeWidth="2" />
        <path d="M582 110 L610 110 L596 92 Z" fill={INK} />
        <rect x={432} y={230} width={204} height={126} fill="#8fb4cf" />
        <path d="M440 262 Q500 238 560 262" stroke={INK} strokeWidth="4" fill="none" />
        <path d="M440 262 L560 262" stroke={INK} strokeWidth="2" />
        <Figure x={500} y={248} s={0.6} suit />
        <rect x={432} y={4} width={204} height={352} fill="url(#dots-pv3)" />
      </Frame>
      {/* a steady climb, panel to panel */}
      <path d="M150 300 L240 260 L380 230 L470 200" stroke={RED} strokeWidth="5" fill="none" strokeDasharray="2 10" strokeLinecap="round" />
      <Caption x={14} y={14} w={120}>HEBEI · 1982</Caption>
      <Caption x={228} y={14} w={150}>FUJIAN · 1985–2002</Caption>
      <Caption x={442} y={14} w={160}>ZHEJIANG · 2002–07</Caption>
      <Caption x={14} y={318} w={270} dark>
        A CAREFUL CLIMB. FEW ENEMIES.
      </Caption>
    </>
  );
}

// ------------------------------------------------------------------ 2007: Shanghai, then the Standing Committee

function Shanghai() {
  return (
    <>
      <Frame x={4} y={4} w={390} h={352} id="sh" bg="#f3b36b">
        <Rays cx={200} cy={250} color="#f7c98a" />
        {/* Pudong skyline in silhouette */}
        <g fill={DEEP}>
          <rect x={30} y={190} width={36} height={130} />
          <rect x={74} y={160} width={28} height={160} />
          {/* a pearl-and-spindle TV tower */}
          <rect x={146} y={70} width={6} height={250} />
          <rect x={132} y={210} width={4} height={110} transform="rotate(-8 134 265)" />
          <rect x={162} y={210} width={4} height={110} transform="rotate(8 164 265)" />
          <circle cx={149} cy={228} r={24} />
          <circle cx={149} cy={140} r={15} />
          <circle cx={149} cy={96} r={6} />
          {/* a tiered tower and a tower with an open top */}
          <path d="M210 320 L210 120 L222 96 L234 120 L234 320 Z" />
          <path d="M262 320 L262 80 L292 80 L292 320 Z" />
          <rect x={268} y={86} width={18} height={14} fill="#f3b36b" />
          <rect x={310} y={200} width={40} height={120} />
        </g>
        <rect x={4} y={318} width={390} height={40} fill="#3a2a5a" />
        <path d="M4 330 Q60 322 120 330 T240 330 T394 330" stroke="#f3b36b" strokeWidth="2" fill="none" />
        <rect x={4} y={4} width={390} height={352} fill="url(#dots-sh)" />
      </Frame>
      <Frame x={404} y={4} w={232} h={352} id="gh" bg={RED}>
        <Rays cx={520} cy={120} color="#d84a33" n={16} />
        <circle cx={520} cy={110} r={30} fill={GOLD} />
        <text x={520} y={122} textAnchor="middle" fontSize="34" fill={RED}>
          ★
        </text>
        {/* the Great Hall's colonnade */}
        <rect x={420} y={190} width={200} height={20} fill={PAPER} stroke={INK} strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={428 + i * 28} y={212} width={10} height={90} fill={PAPER} stroke={INK} strokeWidth="1.5" />
        ))}
        <rect x={414} y={302} width={212} height={54} fill="#e8d4a8" stroke={INK} strokeWidth="2" />
        <Figure x={520} y={300} s={0.85} suit />
        <rect x={404} y={4} width={232} height={352} fill="url(#dots-gh)" />
      </Frame>
      <path d="M360 160 L420 160" stroke={INK} strokeWidth="10" />
      <path d="M416 142 L446 160 L416 178 Z" fill={INK} />
      <Caption x={14} y={14} w={180}>SHANGHAI · MARCH 2007</Caption>
      <Caption x={414} y={14} w={176}>BEIJING · OCTOBER 2007</Caption>
      <Caption x={14} y={318} w={180} dark>
        SEVEN MONTHS LATER…
      </Caption>
    </>
  );
}

// ------------------------------------------------------------------ 2012: the year of turbulence

function Turbulence() {
  return (
    <>
      {/* February: a night drive to a consulate */}
      <Frame x={4} y={4} w={314} h={172} id="t1" bg="#1d2440">
        <rect x={4} y={4} width={314} height={172} fill="url(#rain-t1)" />
        <rect x={190} y={60} width={120} height={100} fill="#2d3658" stroke="#0e1226" strokeWidth="2" />
        <rect x={180} y={56} width={140} height={10} fill="#0e1226" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={196 + i * 20} y1={110} x2={196 + i * 20} y2={160} stroke="#0e1226" strokeWidth="3" />
        ))}
        <line x1={300} y1={20} x2={300} y2={60} stroke="#cfd6e8" strokeWidth="2" />
        <rect x={300} y={22} width={22} height={14} fill="#cfd6e8" />
        <path d="M30 150 L40 128 L120 124 L140 140 L160 142 L160 158 L30 158 Z" fill="#0b0d18" />
        <circle cx={58} cy={158} r={9} fill="#333" />
        <circle cx={136} cy={158} r={9} fill="#333" />
        <path d="M160 146 L240 128 L240 160 Z" fill="#fff6c8" opacity="0.35" />
      </Frame>
      {/* March: an empty seat on the dais */}
      <Frame x={322} y={4} w={314} h={172} id="t2" bg="#8f1d14">
        <rect x={322} y={110} width={314} height={66} fill="#5a0a0d" />
        <rect x={330} y={100} width={298} height={12} fill={GOLD} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            {i !== 2 && <Figure x={362 + i * 60} y={100} s={0.55} suit fill="#1a0d0a" />}
            <rect x={346 + i * 60} y={114} width={32} height={10} fill={PAPER} stroke={INK} />
          </g>
        ))}
        <path d="M466 64 L496 94 M496 64 L466 94" stroke={GOLD} strokeWidth="5" />
      </Frame>
      {/* June: a news story */}
      <Frame x={4} y={180} w={314} h={176} id="t3" bg="#efe6d2">
        <rect x={40} y={210} width={240} height={130} fill={PAPER} stroke={INK} strokeWidth="3" transform="rotate(-4 160 275)" />
        <g transform="rotate(-4 160 275)">
          <rect x={56} y={224} width={208} height={18} fill={INK} />
          <text x={160} y={238} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize="13" fill={PAPER} letterSpacing="1">
            BLOOMBERG · JUNE 2012
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={56} y={252 + i * 12} width={i % 3 === 2 ? 140 : 208} height={5} fill="#9b8f7c" />
          ))}
        </g>
        <rect x={4} y={180} width={314} height={176} fill="url(#dots-t3)" />
      </Frame>
      {/* September: two weeks out of view */}
      <Frame x={322} y={180} w={314} h={176} id="t4" bg="#e8d4a8">
        <rect x={322} y={300} width={314} height={56} fill="#c9a66b" />
        <path d="M450 300 L450 230 Q480 214 510 230 L510 300" fill={DEEP} stroke={INK} strokeWidth="3" />
        <rect x={440} y={268} width={80} height={14} fill={DEEP} stroke={INK} strokeWidth="3" />
        <rect x={446} y={282} width={8} height={30} fill={INK} />
        <rect x={506} y={282} width={8} height={30} fill={INK} />
        <text x={560} y={250} fontFamily="Oswald, sans-serif" fontSize="44" fill={RED}>
          ?
        </text>
        <text x={380} y={232} fontFamily="Oswald, sans-serif" fontSize="30" fill={RED} transform="rotate(-12 380 232)">
          ?
        </text>
        <path d="M340 200 L356 214 M356 200 L340 214" stroke={GOLD} strokeWidth="3" />
        <path d="M600 200 L616 214 M616 200 L600 214" stroke={GOLD} strokeWidth="3" />
      </Frame>
      <Caption x={12} y={12} w={150} dark>
        FEB · CHENGDU
      </Caption>
      <Caption x={330} y={12} w={190} dark>
        MARCH · BO XILAI FALLS
      </Caption>
      <Caption x={12} y={188} w={186}>
        JUNE · A NEWS STORY
      </Caption>
      <Caption x={330} y={188} w={190}>
        SEPT · TWO WEEKS UNSEEN
      </Caption>
    </>
  );
}

// ------------------------------------------------------------------ 15 November 2012

/** A Standing Committee member: dark suit, white shirt, tie, a face drawn from the game's portrait traits. */
function Member({ x, y, s, traits, you }: { x: number; y: number; s: number; traits: PortraitTraits; you?: boolean }) {
  const hair = traits.hairColor;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs and suit */}
      <rect x={-12} y={-24} width={10} height={24} fill={INK} />
      <rect x={2} y={-24} width={10} height={24} fill={INK} />
      <path d="M-17 -58 Q0 -64 17 -58 L19 -22 L-19 -22 Z" fill="#1d1a22" />
      <path d="M-6 -60 L0 -42 L6 -60 Z" fill="#fff" />
      <path d="M-2 -57 L2 -57 L3 -40 L0 -36 L-3 -40 Z" fill={traits.accent} />
      <rect x={-23} y={-56} width={7} height={30} rx={3} fill="#1d1a22" />
      <rect x={16} y={-56} width={7} height={30} rx={3} fill="#1d1a22" />
      {/* head */}
      <rect x={-4} y={-66} width={8} height={7} fill={traits.skin} />
      <ellipse cx={0} cy={-78} rx={11} ry={13} fill={traits.skin} stroke={INK} strokeWidth="1" />
      {traits.hair === 'side' ? (
        <path d="M-11 -80 Q-12 -93 0 -93 Q12 -93 11 -80 L8 -86 Q-2 -88 -6 -84 L-9 -79 Z" fill={hair} />
      ) : (
        <path d="M-11 -80 Q-12 -95 0 -94 Q12 -95 11 -80 Q6 -88 0 -88 Q-6 -88 -11 -80 Z" fill={hair} />
      )}
      {traits.glasses ? (
        <g fill="none" stroke={INK} strokeWidth="1.2">
          <circle cx={-4.5} cy={-78} r={3.2} />
          <circle cx={4.5} cy={-78} r={3.2} />
          <line x1={-1.3} y1={-78} x2={1.3} y2={-78} />
        </g>
      ) : (
        <g fill={INK}>
          <circle cx={-4} cy={-78} r={1.2} />
          <circle cx={4} cy={-78} r={1.2} />
        </g>
      )}
      <path d="M-3.5 -71 Q0 -69 3.5 -71" stroke={INK} strokeWidth="1.1" fill="none" />
      {you && <circle cx={0} cy={-78} r={20} fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="3 3" />}
    </g>
  );
}

/** The 18th Politburo Standing Committee, in order of rank, as it walked out on 15 November 2012. */
const PSC: { id: string; name: string }[] = [
  { id: 'you', name: 'YOU' },
  { id: 'li_keqiang', name: 'LI KEQIANG' },
  { id: 'zhang_dejiang', name: 'ZHANG DEJIANG' },
  { id: 'yu_zhengsheng', name: 'YU ZHENGSHENG' },
  { id: 'liu_yunshan', name: 'LIU YUNSHAN' },
  { id: 'wang_qishan', name: 'WANG QISHAN' },
  { id: 'zhang_gaoli', name: 'ZHANG GAOLI' },
];
const YOU: PortraitTraits = { skin: '#e3b891', hair: 'swept', hairColor: '#141110', outfit: 'suit', accent: '#b3121a', bg: '#c8281e' };

function GreatHall() {
  return (
    <>
      <Frame x={4} y={4} w={632} h={352} id="gr" bg={DEEP}>
        {/* the great landscape painting behind the stage */}
        <rect x={70} y={26} width={500} height={150} fill="#3e6b5a" stroke={GOLD} strokeWidth="6" />
        <path d="M70 176 L160 86 L230 136 L320 56 L420 146 L480 106 L570 176 Z" fill="#2c4d40" />
        <circle cx={470} cy={66} r={18} fill={RED} />
        <path d="M70 176 Q260 146 570 168" stroke="#e8efe6" strokeWidth="6" fill="none" opacity="0.6" />
        {/* curtains, stage, carpet */}
        <path d="M4 4 L46 4 Q34 180 52 356 L4 356 Z" fill={RED} />
        <path d="M636 4 L594 4 Q606 180 588 356 L636 356 Z" fill={RED} />
        <rect x={4} y={276} width={632} height={80} fill="#b3121a" />
        <rect x={4} y={272} width={632} height={6} fill={GOLD} />
        <rect x={4} y={4} width={632} height={352} fill={`url(#spot-gr)`} />
        <ellipse cx={92} cy={276} rx={34} ry={7} fill="#fff6c8" opacity="0.55" />
        {PSC.map((m, i) => (
          <Member key={m.id} x={92 + i * 76} y={274} s={1.55} traits={m.id === 'you' ? YOU : CHARACTERS[m.id].portrait} you={m.id === 'you'} />
        ))}
        {/* name plates */}
        {PSC.map((m, i) => (
          <g key={m.id}>
            <rect x={92 + i * 76 - 36} y={286} width={72} height={18} fill={m.id === 'you' ? GOLD : PAPER} stroke={INK} strokeWidth="1.5" />
            <text x={92 + i * 76} y={299} textAnchor="middle" fontFamily="Oswald, 'Arial Narrow', sans-serif" fontSize={m.name.length > 11 ? 9.5 : 11} fill={INK}>
              {m.name}
            </text>
          </g>
        ))}
        {/* press flashes */}
        {[40, 190, 330, 470, 610].map((x, i) => (
          <path key={x} d={`M${x} ${336 - (i % 2) * 6} l6 -14 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 Z`} fill="#fffbe6" opacity="0.9" />
        ))}
      </Frame>
      <Caption x={16} y={16} w={318}>
        GREAT HALL OF THE PEOPLE · 15 NOV 2012
      </Caption>
      <Caption x={396} y={322} w={228} dark>
        YOU WALK OUT FIRST.
      </Caption>
    </>
  );
}

const SCENES = [Liangjiahe, Provinces, Shanghai, Turbulence, GreatHall];

/** Illustrated panels supplied for the prologue (public/prologue). If one fails to load, the drawn SVG scene is shown. */
const PANEL_IMAGES = [1, 2, 3, 4, 5].map((n) => `./prologue/panel-${n}.webp`);

export function ComicPanel({ index, label, caption }: { index: number; label: string; caption?: string }) {
  const [failed, setFailed] = useState(false);
  const src = PANEL_IMAGES[index];
  if (src && !failed) {
    return (
      <figure className="comic comic-art">
        <img src={src} alt={label} onError={() => setFailed(true)} />
        {caption && <figcaption className="comic-caption">{caption}</figcaption>}
        {index === 3 && (
          <div className="comic-screen" aria-hidden>
            <strong>{t('newsScreen')}</strong>
            <span>{t('newsScreenText')}</span>
          </div>
        )}
      </figure>
    );
  }
  return <DrawnPanel index={index} label={label} />;
}

function DrawnPanel({ index, label }: { index: number; label: string }) {
  const Scene = SCENES[index] ?? SCENES[0];
  return (
    <svg className="comic" viewBox="0 0 640 360" role="img" aria-label={label}>
      <Defs id={['lj', 'pv1', 'sh', 't3', 'gr'][index] ?? 'x'} />
      {index === 1 && (
        <>
          <Defs id="pv2" />
          <Defs id="pv3" />
        </>
      )}
      {index === 2 && <Defs id="gh" />}
      {index === 3 && <Defs id="t1" />}
      <Scene />
    </svg>
  );
}
