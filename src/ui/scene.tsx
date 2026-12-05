// Shared pieces of the event card (src/ui/bravo.tsx): the paper an item arrives on (red-header
// document, internal reference, cable, Weibo screenshot, red phone transcript) and what the blocs
// around the table say about an option. Presentation only: nothing here changes an effect or a vote.
import type { BlocKey, Choice, EventDef, GameState, PendingVote } from '../engine/types';
import { turnToDate } from '../engine/calendar';
import type { SourceFormat } from '../content/sources';
import { L, fmt } from '../i18n';

export function hash(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

const pick = <T,>(list: readonly T[], seed: string): T => list[hash(seed) % list.length];

export type VoiceStance = 'support' | 'oppose' | 'aside';
export type Voice = { bloc: BlocKey; line: string; stance: VoiceStance };

/**
 * Everyone in the room with something to say about an option: every bloc that opposes it, then every
 * bloc that supports it (strongest first), then any wry asides written for blocs that do not care.
 * Lines come from src/i18n/en/quips.ts; a bloc that takes a side with no line written falls back on
 * a stock line in its own voice, so a bloc that moves never moves in silence.
 */
export function roomVoices(state: GameState, ev: EventDef, c: Choice, vote: PendingVote): Voice[] {
  const written = L().quips[ev.textKey ?? ev.id]?.[c.id] ?? {};
  const own = written as Partial<Record<BlocKey, string>>;
  const asides = (written.aside ?? {}) as Partial<Record<BlocKey, string>>;
  const loudest = (list: BlocKey[]) => [...list].sort((a, b) => state.blocs[b].strength - state.blocs[a].strength);
  const say = (b: BlocKey, stance: 'support' | 'oppose'): Voice => {
    const stock = L().stanceLines[stance][b as keyof ReturnType<typeof L>['stanceLines']['support']] ?? [];
    return { bloc: b, stance, line: own[b] ?? pick(stock, `${ev.id}:${c.id}:${b}`) ?? '' };
  };
  const taken = new Set<BlocKey>([...vote.supporters, ...vote.opponents]);
  return [
    ...loudest(vote.opponents).map((b) => say(b, 'oppose')),
    ...loudest(vote.supporters).map((b) => say(b, 'support')),
    ...(Object.keys(asides) as BlocKey[]).filter((b) => !taken.has(b) && asides[b]).map((b) => ({ bloc: b, stance: 'aside' as const, line: asides[b] as string })),
  ].filter((v) => v.line);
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
