// The event card as a scene: the presenter tables an item on its own kind of paper
// (red-header document, internal reference, cable, Weibo screenshot, red phone transcript),
// and the Standing Committee reacts around the table as you consider each option.
// Presentation only: nothing here changes an effect or a vote.
import { BLOCS, METERS } from '../engine/types';
import type { BlocKey, Choice, EventDef, GameState, MeterKey, PendingVote } from '../engine/types';
import { turnToDate } from '../engine/calendar';
import { CHARACTERS } from '../content/characters';
import { BLOC_DEFS } from '../content/politics';
import type { SourceFormat } from '../content/sources';
import { L, fmt, t } from '../i18n';
import { Portrait } from './Portrait';
import type { PortraitMood } from './Portrait';

type Stance = 'idle' | 'support' | 'oppose' | 'silent';

const BLOC_TINT: Record<BlocKey, string> = {
  xi: '#c8281e',
  tuanpai: '#2f7d4f',
  jiang: '#2b4a7a',
  princelings: '#b8860b',
  security: '#4b4b4b',
  pla: '#5c6b3a',
  elders: '#7a5a8a',
};

export function hash(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

const pick = <T,>(list: readonly T[], seed: string): T => list[hash(seed) % list.length];

export const SEATS: BlocKey[] = BLOCS.filter((b) => b !== 'elders');

function stanceOf(b: BlocKey, vote: PendingVote | null): Stance {
  if (!vote) return 'idle';
  return vote.supporters.includes(b) ? 'support' : vote.opponents.includes(b) ? 'oppose' : 'silent';
}

const MOOD: Record<Stance, PortraitMood> = { idle: 'listen', support: 'pleased', oppose: 'frown', silent: 'away' };

/** The meter an option hurts most, if any. */
function worstMeter(c: Choice): MeterKey | null {
  let worst: MeterKey | null = null;
  let low = 0;
  for (const k of METERS) {
    const v = c.effects?.[k] ?? 0;
    if (v < low) {
      low = v;
      worst = k;
    }
  }
  return worst;
}

/** Up to two objections, strongest bloc first: the first names the meter at risk, the second speaks in the bloc's voice. */
export function interjections(state: GameState, ev: EventDef, c: Choice, vote: PendingVote) {
  const loud = [...vote.opponents].sort((a, b) => state.blocs[b].strength - state.blocs[a].strength).slice(0, 2);
  const meter = worstMeter(c);
  return loud.map((b, i) => {
    const seed = `${ev.id}:${c.id}:${b}`;
    const line = i === 0 && meter ? L().scene.meterObjections[meter] : pick(L().scene.objections[b], seed);
    return { bloc: b, seat: SEATS.indexOf(b), line };
  });
}

function SeatFace({ b, size, mood, presenter }: { b: BlocKey; size: number; mood: PortraitMood; presenter: string }) {
  // The presenter is standing; the seat shows another member of the same bloc when there is one.
  const member = BLOC_DEFS[b].members.find((m) => m !== presenter) ?? BLOC_DEFS[b].members[0];
  if (member && CHARACTERS[member]) return <Portrait traits={CHARACTERS[member].portrait} size={size} label={L().blocs[b].name} mood={mood} />;
  return (
    <span className="seat-glyph" style={{ background: BLOC_TINT[b], width: size, height: (size * 140) / 120 }} aria-hidden>
      {L().blocs[b].cn.slice(0, 1)}
    </span>
  );
}

function TeaCup() {
  return (
    <svg className="teacup" viewBox="0 0 24 22" width="20" height="18" aria-hidden>
      <ellipse cx="12" cy="6" rx="8" ry="2.4" fill="#e9e2d0" stroke="#9a8f78" strokeWidth="0.8" />
      <circle cx="12" cy="3.6" r="1.6" fill="#e9e2d0" stroke="#9a8f78" strokeWidth="0.8" />
      <path d="M4.5 7 Q5 18 12 18 Q19 18 19.5 7 Z" fill="#f4efe2" stroke="#9a8f78" strokeWidth="0.8" />
      <path d="M7 11 h10" stroke="#3a6ea5" strokeWidth="1" />
      <ellipse cx="12" cy="19.5" rx="8" ry="1.6" fill="#d8cfb8" />
    </svg>
  );
}

// ------------------------------------------------------------------ presenter and table

export function Presenter({ ev, format, done }: { ev: EventDef; format: SourceFormat; done: boolean }) {
  const c = CHARACTERS[ev.character] ?? CHARACTERS.chief_of_staff;
  const who = L().characters[ev.character as keyof ReturnType<typeof L>['characters']] ?? { name: ev.character, role: '' };
  const line = pick(L().scene.intro[format], ev.id);
  return (
    <div className="presenter">
      <div className="presenter-face">
        <Portrait traits={c.portrait} size={86} label={who.name} mood={done ? 'pleased' : 'neutral'} />
      </div>
      <div className="bubble presenter-bubble" key={done ? 'done' : 'open'}>
        <strong>{who.name}</strong>
        <small>{who.role}</small>
        <p>{line}</p>
      </div>
    </div>
  );
}

export function TableScene({
  state,
  ev,
  choice,
  vote,
  live,
}: {
  state: GameState;
  ev: EventDef;
  choice: Choice | undefined;
  vote: PendingVote | null;
  /** False once the item is decided: the room keeps its faces but stops talking. */
  live: boolean;
}) {
  const voices = live && choice && vote ? interjections(state, ev, choice, vote) : [];
  return (
    <div className="scene-table" aria-label={t('aroundTable')}>
      <div className="scene-seats">
        {SEATS.map((b) => {
          const s = stanceOf(b, vote);
          return (
            <div key={b} className={`scene-seat ${s}`} title={L().blocs[b].name}>
              <span className="seat-react" aria-hidden>
                {s === 'support' ? t('sceneAgreed') : s === 'oppose' ? '!' : ''}
              </span>
              <div className="seat-face">
                <SeatFace b={b} size={50} mood={MOOD[s]} presenter={ev.character} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="table-top" aria-hidden>
        {SEATS.map((b) => (
          <div key={b} className="place">
            <TeaCup />
            <span className="nameplate" style={{ borderTopColor: BLOC_TINT[b] }}>
              {L().blocs[b].name}
              <i>{Math.round(state.blocs[b].strength)}%</i>
            </span>
          </div>
        ))}
      </div>
      {live && (
        <div className="scene-voices" aria-live="polite">
          {!choice ? (
            <p className="scene-hint">{t('sceneHoverHint')}</p>
          ) : voices.length === 0 ? (
            <p className="scene-hint calm">{t('sceneNoObjection')}</p>
          ) : (
            voices.map((v) => (
              <div
                key={`${choice.id}:${v.bloc}`}
                className="bubble voice"
                style={{ ['--caret' as string]: `${((v.seat + 0.5) / SEATS.length) * 100}%` }}
              >
                <strong style={{ color: BLOC_TINT[v.bloc] }}>{L().blocs[v.bloc].name}</strong> {v.line}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ the paper the item arrives on

export function SourceDoc({
  ev,
  state,
  format,
  title,
  text,
  docNo,
}: {
  ev: EventDef;
  state: GameState;
  format: SourceFormat;
  title: string;
  text: string;
  docNo: string;
}) {
  const f = L().scene.formats;
  const year = state.turn < 0 ? 2012 : turnToDate(state.turn).year;
  const h = hash(ev.id);
  if (format === 'neican') {
    return (
      <section className="src neican">
        <header>
          <span className="neican-title" lang="zh">
            {f.neican.cn}
          </span>
          <span className="stamp-secret" lang="zh">
            {f.neican.classified}
          </span>
          <div className="neican-meta">
            <span>{f.neican.publisher}</span>
            <span>{fmt(f.neican.issue, { n: (h % 90) + 10, year })}</span>
          </div>
        </header>
        <h2>{title}</h2>
        <p className="src-body">{text}</p>
      </section>
    );
  }
  if (format === 'cable' || format === 'leak' || format === 'flash') {
    const c = f[format];
    const dtg = `${String((h % 28) + 1).padStart(2, '0')}${String(h % 24).padStart(2, '0')}${String((h >> 3) % 60).padStart(2, '0')}Z`;
    return (
      <section className={`src cable ${format}`}>
        <div className="tractor" aria-hidden />
        <div className="cable-paper">
          <pre className="cable-head">
            {`${c.classified}\nDTG ${dtg} ${year}\n${c.from}\n${c.to}\nSUBJ: ${title.toUpperCase()}`}
          </pre>
          <p className="src-body">{text}</p>
          {'note' in c && <p className="cable-note">{c.note}</p>}
        </div>
        <span className="cable-chop" lang="zh" aria-hidden>
          {c.cn}
        </span>
        <div className="tractor" aria-hidden />
      </section>
    );
  }
  if (format === 'weibo') {
    const handle = L().scene.handles[ev.character] ?? L().scene.handles.default;
    const n = (k: number) => `${((h >>> k) % 900) + 12}k`;
    return (
      <section className="src weibo">
        <header className="weibo-digest">
          <span lang="zh">{f.weibo.cn}</span> · {f.weibo.note}
        </header>
        <div className="weibo-shot">
          <div className="weibo-trend">
            <span className="hot">{fmt(f.weibo.trending, { n: (h % 9) + 1 })}</span> #{title}#
          </div>
          <div className="weibo-post">
            <span className="avatar" aria-hidden>
              {handle.replace('@', '').slice(0, 1)}
            </span>
            <div>
              <strong>{handle}</strong>
              <small>{f.weibo.time}</small>
            </div>
          </div>
          <p className="src-body">{text}</p>
          <div className="weibo-stats">
            <span>↻ {n(2)}</span>
            <span>💬 {n(5)}</span>
            <span>♥ {n(9)}</span>
          </div>
        </div>
      </section>
    );
  }
  if (format === 'phone') {
    const hr = `0${h % 4}`;
    const min = (h >>> 4) % 59;
    const time = `${hr}:${String(min).padStart(2, '0')}`;
    const reply = `${hr}:${String(min + 1).padStart(2, '0')}`;
    return (
      <section className="src phone-log">
        <header>
          <span className="phone-icon" aria-hidden>
            ☎
          </span>
          <span lang="zh">{f.phone.cn}</span>
          <small>{f.phone.note}</small>
        </header>
        <h2>{title}</h2>
        <p className="src-body">
          <b>[{time}]</b>{' '}
          {text}
        </p>
        <p className="phone-you">
          <b>
            [{reply}] {f.phone.you}:
          </b>{' '}
          <span className="cursor">▍</span>
        </p>
      </section>
    );
  }
  return (
    <section className="src directive">
      <header className="doc-head">
        <span className="doc-title" lang="zh">
          {f.directive.cn}
        </span>
        <div className="doc-meta">
          <span>{docNo}</span>
        </div>
        <div className="doc-rule" aria-hidden>
          <span>★</span>
        </div>
      </header>
      <h2>{title}</h2>
      <p className="src-body">{text}</p>
    </section>
  );
}
