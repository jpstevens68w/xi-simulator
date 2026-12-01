import { useEffect, useRef, useState } from 'react';
import { METERS } from '../engine/types';
import type { Effects, EventDef, GameState, MeterKey, Meters, Report } from '../engine/types';
import { availableChoices, forecast } from '../engine/game';
import { turnToDate } from '../engine/calendar';
import { defaultContent } from '../engine/content';
import { CHARACTERS } from '../content/characters';
import { L, dateLabel, eventText, fmt, t } from '../i18n';
import { Portrait } from './Portrait';

export const METER_GLYPH: Record<MeterKey, string> = {
  loyalty: '党',
  mood: '民',
  economy: '经',
  military: '军',
  international: '外',
  power: '权',
};

export const METER_COLOR: Record<MeterKey, string> = {
  loyalty: '#c1121f',
  mood: '#e76f51',
  economy: '#2a9d8f',
  military: '#5c6b3a',
  international: '#3a6ea5',
  power: '#d4a017',
};

const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);
const r = (n: number) => Math.round(n);

export function MeterBar({ meters, flash }: { meters: Meters; flash?: Effects }) {
  return (
    <div className="meters" role="list">
      {METERS.map((k) => {
        const v = meters[k];
        const d = flash?.[k];
        const danger = v <= 20;
        return (
          <div key={k} className={`meter ${danger ? 'danger' : ''}`} role="listitem" title={L().meters[k].desc}>
            <span className="meter-glyph" style={{ background: METER_COLOR[k] }} aria-hidden>
              {METER_GLYPH[k]}
            </span>
            <div className="meter-body">
              <div className="meter-label">
                <span>{L().meters[k].short}</span>
                <span className="meter-value">
                  {r(v)}
                  {d !== undefined && Math.abs(d) >= 0.5 && (
                    <em key={`${k}${d}`} className={d > 0 ? 'up' : 'down'}>
                      {sign(r(d))}
                    </em>
                  )}
                </span>
              </div>
              <div className="meter-track" aria-label={`${L().meters[k].name}: ${r(v)}`}>
                <div className="meter-fill" style={{ width: `${v}%`, background: METER_COLOR[k] }} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Deltas({ deltas }: { deltas?: Effects }) {
  if (!deltas) return null;
  const items = METERS.filter((k) => deltas[k] !== undefined && Math.abs(deltas[k] as number) >= 0.5);
  if (!items.length) return <span className="deltas muted">—</span>;
  return (
    <span className="deltas">
      {items.map((k) => (
        <span key={k} className={`delta ${(deltas[k] as number) > 0 ? 'up' : 'down'}`}>
          <b style={{ background: METER_COLOR[k] }}>{METER_GLYPH[k]}</b>
          {sign(r(deltas[k] as number))}
        </span>
      ))}
    </span>
  );
}

export function CharacterBadge({ id, size = 120 }: { id: string; size?: number }) {
  const c = CHARACTERS[id] ?? CHARACTERS.chief_of_staff;
  const text = L().characters[id as keyof ReturnType<typeof L>['characters']] ?? { name: id, role: '' };
  return (
    <div className="character">
      <Portrait traits={c.portrait} size={size} label={text.name} />
      <div className="character-text">
        <strong>{text.name}</strong>
        <small>{text.role}</small>
      </div>
    </div>
  );
}

export function EventCard({
  ev,
  state,
  index,
  total,
  result,
  onChoose,
  onNext,
}: {
  ev: EventDef;
  state: GameState;
  index: number;
  total: number;
  result: { choiceId: string; deltas?: Effects; outcome?: string } | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
}) {
  const text = eventText(ev);
  const choices = availableChoices(ev, state);
  const [hover, setHover] = useState<string | null>(null);
  const chosen = result ? text.choices[result.choiceId] : null;
  return (
    <article className="card" aria-live="polite">
      <div className="card-top">
        <CharacterBadge id={ev.character} />
        <div className="card-head">
          <span className="card-count">{t('cardOf', { n: index + 1, total })}</span>
          <h2>{text.title}</h2>
          <p className="flavor">{text.text}</p>
        </div>
      </div>
      {!result ? (
        <div className="choices">
          {choices.map((c) => {
            const touched = METERS.filter((k) => c.effects[k] !== undefined || c.gamble?.success[k] !== undefined || c.gamble?.failure[k] !== undefined);
            return (
              <button
                key={c.id}
                className="choice"
                onClick={() => onChoose(c.id)}
                onMouseEnter={() => setHover(c.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(c.id)}
                onBlur={() => setHover(null)}
              >
                <span>{text.choices[c.id]?.label ?? c.id}</span>
                <span className={`hint ${hover === c.id ? 'show' : ''}`} aria-label={t('affects')}>
                  {c.gamble && <i className="gamble">?</i>}
                  {touched.map((k) => (
                    <b key={k} style={{ background: METER_COLOR[k] }} title={L().meters[k].name}>
                      {METER_GLYPH[k]}
                    </b>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="result">
          <p className="result-choice">“{chosen?.label}”</p>
          <p>{result.outcome === 'failure' ? chosen?.failResult ?? chosen?.result : chosen?.result}</p>
          <Deltas deltas={result.deltas} />
          <button className="btn primary" onClick={onNext} autoFocus>
            {t('next')}
          </button>
        </div>
      )}
    </article>
  );
}

export function PolicyPanel({
  state,
  onChange,
  unlimited,
}: {
  state: GameState;
  onChange: (id: string, level: number) => void;
  unlimited?: boolean;
}) {
  const left = defaultContent.policyChangesPerTurn - state.policyChanges;
  const locked = !unlimited && left <= 0;
  const fc = forecast(state);
  return (
    <section className="panel policies">
      <h3>{t('policies')}</h3>
      {!unlimited && <p className={`small ${locked ? 'warn' : ''}`}>{locked ? t('policyLocked') : t('policyChangesLeft', { n: left })}</p>}
      {defaultContent.policies.map((p) => {
        const text = L().policies[p.id as keyof ReturnType<typeof L>['policies']];
        const level = state.policies[p.id];
        return (
          <div key={p.id} className="policy">
            <span className="policy-name">{text.name}</span>
            <div className="seg" role="radiogroup" aria-label={text.name}>
              {p.levels.map((eff, i) => (
                <button
                  key={i}
                  role="radio"
                  aria-checked={level === i}
                  className={level === i ? 'on' : ''}
                  disabled={locked && level !== i}
                  onClick={() => onChange(p.id, i)}
                  title={METERS.filter((k) => eff[k])
                    .map((k) => `${L().meters[k].short} ${sign(eff[k] as number)}`)
                    .join(', ')}
                >
                  {text.levels[i]}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      <div className="forecast">
        <span className="small">{t('forecast')}</span>
        <div className="forecast-row">
          {METERS.map((k) => (
            <span key={k} className={fc[k] <= 20 ? 'warn' : ''} title={L().meters[k].name}>
              <b style={{ background: METER_COLOR[k] }}>{METER_GLYPH[k]}</b>
              {fc[k]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function newsText(item: Report['news'][number]): string {
  const loc = L();
  switch (item.kind) {
    case 'event': {
      const ev = defaultContent.events.find((e) => e.id === item.key);
      const text = ev ? eventText(ev) : loc.events[item.key];
      const c = text?.choices[String(item.data?.choice)];
      const body = item.data?.outcome === 'failure' ? c?.failResult ?? c?.result : c?.result;
      return `${text?.title ?? item.key}: ${body ?? ''}`;
    }
    case 'policy':
      return t('policyNews');
    case 'shock':
      return loc.shocks[item.key as keyof typeof loc.shocks] ?? item.key;
    case 'milestone':
      return item.key === 'content_end' ? t('contentEnd') : item.key;
    default:
      return item.key;
  }
}

export function ReportModal({ report, title, onClose }: { report: Report; title: string; onClose: () => void }) {
  const total: Effects = {};
  for (const k of METERS) total[k] = Math.round(report.after[k] - report.before[k]);
  const from = turnToDate(report.fromTurn);
  const to = turnToDate(Math.max(report.fromTurn, report.toTurn - 1));
  const range = report.toTurn - report.fromTurn > 1 ? `${from.year}–${to.year}` : dateLabel(from.year, from.quarter);
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal report">
        <header>
          <span className="eyebrow">{t('ticker')}</span>
          <h2>
            {title} · {range}
          </h2>
        </header>
        <ul className="news">
          {report.news.length === 0 && <li>{t('noShocks')}</li>}
          {report.news.map((n, i) => (
            <li key={i} className={`news-${n.kind}`}>
              {n.kind === 'shock' && <span className="news-date">{turnToDate(n.turn).year}</span>}
              <span>{newsText(n)}</span>
              <Deltas deltas={n.deltas} />
            </li>
          ))}
        </ul>
        <footer>
          <Deltas deltas={total} />
          <button className="btn primary" onClick={onClose} autoFocus>
            {t('continueBtn')}
          </button>
        </footer>
      </div>
    </div>
  );
}

export function Ticker({ items }: { items: string[] }) {
  if (!items.length) return null;
  const line = items.join('   ★   ');
  return (
    <div className="ticker" aria-hidden>
      <span className="ticker-label">{t('ticker')}</span>
      <div className="ticker-track">
        <span>{line}   ★   {line}</span>
      </div>
    </div>
  );
}

export function MeterChart({ state }: { state: GameState }) {
  const W = 640;
  const H = 260;
  const pad = { l: 34, r: 12, t: 12, b: 26 };
  const h = state.history;
  const maxTurn = Math.max(h[h.length - 1].turn, 1);
  const x = (turn: number) => pad.l + (turn / maxTurn) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const years: number[] = [];
  for (let turn = 1; turn <= maxTurn; turn += 4) years.push(turn);
  const step = years.length > 12 ? 3 : 1;
  const [focus, setFocus] = useState<MeterKey | null>(null);
  return (
    <figure className="chart">
      <figcaption>{t('meterHistory')}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('meterHistory')}>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" className="axis">
              {v}
            </text>
          </g>
        ))}
        {years
          .filter((_, i) => i % step === 0)
          .map((turn) => (
            <text key={turn} x={x(turn)} y={H - 8} textAnchor="middle" className="axis">
              {turnToDate(turn).year}
            </text>
          ))}
        {METERS.map((k) => (
          <polyline
            key={k}
            fill="none"
            stroke={METER_COLOR[k]}
            strokeWidth={focus === k ? 3 : 2}
            opacity={focus && focus !== k ? 0.2 : 1}
            strokeLinejoin="round"
            points={h.map((p) => `${x(p.turn).toFixed(1)},${y(p.meters[k]).toFixed(1)}`).join(' ')}
          />
        ))}
      </svg>
      <div className="legend">
        {METERS.map((k) => (
          <button key={k} onMouseEnter={() => setFocus(k)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(k)} onBlur={() => setFocus(null)}>
            <i style={{ background: METER_COLOR[k] }} />
            {L().meters[k].short}
          </button>
        ))}
      </div>
    </figure>
  );
}

export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    if (!message) return;
    const id = window.setTimeout(() => done.current(), 1800);
    return () => window.clearTimeout(id);
  }, [message]);
  if (!message) return null;
  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export { fmt };
