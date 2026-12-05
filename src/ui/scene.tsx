// Shared pieces of the event card (src/ui/bravo.tsx): the paper an item arrives on (red-header
// document, internal reference, cable, Weibo screenshot, red phone transcript) and the objections
// blocs raise against an option. Presentation only: nothing here changes an effect or a vote.
import { METERS } from '../engine/types';
import type { Choice, EventDef, GameState, MeterKey, PendingVote } from '../engine/types';
import { turnToDate } from '../engine/calendar';
import type { SourceFormat } from '../content/sources';
import { L, fmt } from '../i18n';

export function hash(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

const pick = <T,>(list: readonly T[], seed: string): T => list[hash(seed) % list.length];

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
    return { bloc: b, line };
  });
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
