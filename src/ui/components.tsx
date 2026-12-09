import { useEffect, useRef, useState } from 'react';
import { AXES, BLOCS, METERS, ORGANS, REGIONS } from '../engine/types';
import type { Axes, AxisKey, BlocKey, Choice, Effects, EventDef, GameState, MeetingKind, MeterKey, Meters, OrganKey, PendingVote, Report } from '../engine/types';
import {
  canAppoint,
  coupRisk,
  forecast,
  perceivedAttitude,
  ORGAN_OWNER,
} from '../engine/game';
import { turnToDate } from '../engine/calendar';
import { defaultContent } from '../engine/content';
import { CHARACTERS } from '../content/characters';
import { BLOC_DEFS, CAPITAL, RUDD_MARKER } from '../content/politics';
import { SAYINGS } from '../content/sayings';
import { formulation } from '../content/speeches';
import { REGION_LABELS, WORLD_PATHS, WORLD_VIEWBOX } from '../content/worldmap';
import { L, dateLabel, eventText, fmt, t } from '../i18n';
import { CharacterFace } from './Portrait';
import { doctrineOf } from './doctrine';
import { BravoCard } from './bravo';
import { diplomacyNewsText } from './diplomacy';
import { provinceNewsText } from './provinces';
import { BlocPhone, PhoneLine, phoneNewsText, plotVars } from './phone';
import type { PhoneAct } from './phone';
export { doctrineOf };

type Loc = ReturnType<typeof L>;

export const METER_GLYPH: Record<MeterKey, string> = {
  mood: '民',
  economy: '经',
  military: '军',
  international: '外',
  power: '权',
};

export const METER_COLOR: Record<MeterKey, string> = {
  mood: '#e76f51',
  economy: '#2a9d8f',
  military: '#5c6b3a',
  international: '#3a6ea5',
  power: '#d4a017',
};

export const BLOC_COLOR: Record<BlocKey, string> = {
  xi: '#c8281e',
  tuanpai: '#2f7d4f',
  jiang: '#2b4a7a',
  princelings: '#b8860b',
  security: '#4b4b4b',
  pla: '#5c6b3a',
  elders: '#7a5a8a',
};

const sign = (n: number) => (n > 0 ? `+${n}` : `${n}`);
const r = (n: number) => Math.round(n);

export const blocName = (b: BlocKey) => L().blocs[b].name;

export function meetingOf(ev: EventDef): MeetingKind {
  return ev.meeting ?? 'politburo';
}

export function docNumber(ev: EventDef, turn: number): string {
  let h = 0;
  for (const c of ev.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const year = turn < 0 ? 2012 : turnToDate(turn).year;
  return t('docNumber', { year, n: (h % 38) + 1 });
}

export function coupLevel(risk: number): string {
  return risk < 25 ? t('coupLow') : risk < 50 ? t('coupElevated') : risk < 75 ? t('coupHigh') : t('coupCritical');
}

// ------------------------------------------------------------------ meters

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

/** Capital and coup risk, shown next to the meters. */
export function StatusStrip({ state }: { state: GameState }) {
  const risk = coupRisk(state);
  return (
    <div className="status-strip">
      <div className="chip capital" title={t('capital')}>
        <span className="chip-glyph" aria-hidden>
          资
        </span>
        <span className="chip-label">{t('capital')}</span>
        <strong>{state.capital}</strong>
      </div>
      <div className={`chip coup ${risk >= 75 ? 'critical' : risk >= 50 ? 'high' : ''}`} title={t('coupRisk')}>
        <span className="chip-glyph" aria-hidden>
          变
        </span>
        <span>{t('coupRisk')}</span>
        <div className="gauge" aria-label={`${t('coupRisk')}: ${risk}`}>
          <div style={{ width: `${risk}%` }} />
        </div>
        <strong>
          {risk} <small>{coupLevel(risk)}</small>
        </strong>
      </div>
      <div className="chip censor" title={t('censorship')}>
        <span className="chip-glyph" aria-hidden>
          言
        </span>
        <span className="chip-label">{t('censorship')}</span>
        <strong>{state.censorship}</strong>
      </div>
      <div className={`chip strait ${state.strait.tension >= 70 ? 'critical' : state.strait.tension >= 55 ? 'high' : ''}`} title={t('straitTitle')}>
        <span className="chip-glyph" aria-hidden>
          台
        </span>
        <span className="chip-label">{t('tension')}</span>
        <strong>{Math.round(state.strait.tension)}</strong>
      </div>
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
  const text = L().characters[id as keyof Loc['characters']] ?? { name: id, role: '' };
  return (
    <div className="character">
      <CharacterFace id={id} size={size} label={text.name} />
      <div className="character-text">
        <strong>{text.name}</strong>
        <small>{text.role}</small>
      </div>
    </div>
  );
}

export function SayingBlock({ id }: { id?: string }) {
  if (!id || !SAYINGS[id]) return null;
  const s = SAYINGS[id];
  return (
    <blockquote className="saying">
      <p className="saying-cn" lang="zh">
        {s.cn}
      </p>
      <p className="saying-en">“{s.en}”</p>
      <footer>
        {t('saying')}, {s.occasion}, {s.year}
      </footer>
    </blockquote>
  );
}

// ------------------------------------------------------------------ the meeting table

export function choiceMeters(c: Choice): MeterKey[] {
  return METERS.filter((k) => c.effects?.[k] !== undefined || c.gamble?.success.effects?.[k] !== undefined || c.gamble?.failure.effects?.[k] !== undefined);
}

export type MeterDir = 'up' | 'down' | 'mixed';

/**
 * Which way a choice moves each meter it touches. A gamble adds its branch on top of the base
 * effects, so a meter is 'mixed' when one branch leaves it higher and the other lower.
 * Every meter is better higher, so up is good news.
 */
export function choiceMeterDirs(c: Choice): { key: MeterKey; dir: MeterDir }[] {
  const sign = (n: number) => (n > 0 ? 1 : n < 0 ? -1 : 0);
  const out: { key: MeterKey; dir: MeterDir }[] = [];
  for (const k of choiceMeters(c)) {
    const base = c.effects?.[k] ?? 0;
    const totals = c.gamble ? [base + (c.gamble.success.effects?.[k] ?? 0), base + (c.gamble.failure.effects?.[k] ?? 0)] : [base];
    const signs = new Set(totals.map(sign).filter((x) => x !== 0));
    if (signs.size === 0) continue;
    out.push({ key: k, dir: signs.size > 1 ? 'mixed' : signs.has(1) ? 'up' : 'down' });
  }
  return out;
}

export const DIR_ARROW: Record<MeterDir, string> = { up: '▲', down: '▼', mixed: '±' };

/** Seats around the table: one per bloc in the room, colored by its stance on the option under the cursor. */
export function MeetingTable({ state, stance }: { state: GameState; stance: PendingVote | null }) {
  const seats = BLOCS.filter((b) => b !== 'elders');
  return (
    <div className="table-strip" aria-label={t('aroundTable')}>
      <span className="table-label">{t('aroundTable')}</span>
      <div className="seats">
        {seats.map((b) => {
          const s = !stance ? 'idle' : stance.supporters.includes(b) ? 'support' : stance.opponents.includes(b) ? 'oppose' : 'silent';
          const member = BLOC_DEFS[b].members[0];
          const word = s === 'support' ? t('support') : s === 'oppose' ? t('oppose') : s === 'silent' ? t('silent') : '';
          return (
            <div key={b} className={`seat ${s}`} title={`${blocName(b)}${word ? `: ${word}` : ''}`}>
              {member && CHARACTERS[member] ? (
                <CharacterFace id={member} size={40} label={blocName(b)} />
              ) : (
                <span className="seat-glyph" style={{ background: BLOC_COLOR[b] }} aria-hidden>
                  {L().blocs[b].cn.slice(0, 1)}
                </span>
              )}
              <small>{blocName(b)}</small>
              <i className="seat-stance">{s === 'support' ? '✓' : s === 'oppose' ? '✗' : s === 'silent' ? '·' : ''}</i>
              <span className="seat-strength">{r(state.blocs[b].strength)}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ event card (the room seen from your chair: see bravo.tsx)

export function EventCard({
  ev,
  state,
  index,
  total,
  result,
  onChoose,
  onNext,
  showSaying = true,
}: {
  ev: EventDef;
  state: GameState;
  index: number;
  total: number;
  result: { choiceId: string; deltas?: Effects; outcome?: string; passage?: string } | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
  /** False when the saying is shown in its own box in the left column instead. */
  showSaying?: boolean;
}) {
  return <BravoCard ev={ev} state={state} index={index} total={total} result={result} onChoose={onChoose} onNext={onNext} showSaying={showSaying} />;
}

// ------------------------------------------------------------------ vote modal

export function VoteModal({
  state,
  onConsensus,
  onForce,
  onCancel,
}: {
  state: GameState;
  onConsensus: () => void;
  onForce: () => void;
  onCancel: () => void;
}) {
  const vote = state.vote!;
  const ev = defaultContent.events.find((e) => e.id === vote.eventId);
  const label = ev ? eventText(ev, plotVars(state, ev)).choices[vote.choiceId]?.label : vote.choiceId;
  const afford = state.capital >= vote.consensusCost;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('contested')}>
      <div className="modal vote">
        <header>
          <span className="eyebrow">{t('contested')}</span>
          <h2>“{label}”</h2>
        </header>
        <MeetingTable state={state} stance={vote} />
        <p>{t('contestedBy', { blocs: vote.opponents.map(blocName).join(', ') })}</p>
        <div className="vote-options">
          <button className="btn primary" onClick={onConsensus} disabled={!afford}>
            {t('consensus')}
            <small>{afford ? t('consensusCost', { n: vote.consensusCost }) : `${t('notEnoughCapital')} (${vote.consensusCost})`}</small>
          </button>
          <button className="btn danger" onClick={onForce}>
            {t('force')}
            <small>{t('forceNote')}</small>
          </button>
          <button className="btn ghost-dark" onClick={onCancel}>
            {t('reconsider')}
          </button>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ power panel: blocs, red phone, purges

export function PowerPanel({
  state,
  onCall,
  onTap,
}: {
  state: GameState;
  onCall: (b: BlocKey, act: PhoneAct) => void;
  onTap: () => void;
}) {
  return (
    <section className="panel power">
      <h3>
        {t('blocsTitle')} <span lang="zh">派系</span>
      </h3>
      <p className="small muted">{t('blocsNote')}</p>
      <PhoneLine state={state} onTap={onTap} />
      <ul className="blocs">
        {BLOCS.map((b) => {
          const att = b === 'xi' ? { low: state.blocs.xi.attitude, high: state.blocs.xi.attitude } : perceivedAttitude(state, b);
          const mid = (att.low + att.high) / 2;
          return (
            <li key={b} className="bloc">
              <div className="bloc-head">
                <i style={{ background: BLOC_COLOR[b] }} aria-hidden />
                <strong title={L().blocs[b].desc}>{blocName(b)}</strong>
                <span lang="zh" className="small muted">
                  {L().blocs[b].cn}
                </span>
                <span className="small bloc-str" title={t('strength')}>
                  {r(state.blocs[b].strength)}%
                </span>
              </div>
              <div className="att" title={`${t('attitude')}: ${att.low === att.high ? att.low : `${att.low}…${att.high}`}`}>
                <div className="att-track">
                  <div className="att-zero" />
                  <div
                    className={`att-range ${mid < -20 ? 'hostile' : mid > 20 ? 'loyal' : ''}`}
                    style={{ left: `${(att.low + 100) / 2}%`, width: `${Math.max(2, (att.high - att.low) / 2)}%` }}
                  />
                </div>
              </div>
              {b !== 'xi' && <BlocPhone state={state} bloc={b} onCall={onCall} />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function OrgansPanel({ state, onAppoint, embedded }: { state: GameState; onAppoint: (o: OrganKey) => void; embedded?: boolean }) {
  const Wrap = embedded ? 'div' : 'section';
  const Head = embedded ? 'h4' : 'h3';
  return (
    <Wrap className={embedded ? 'sc-block organs' : 'panel organs'}>
      <Head>
        {t('organsTitle')} <span lang="zh">刀把子</span>
      </Head>
      <p className="small muted">{t('organsNote', { cost: CAPITAL.appointCost })}</p>
      <ul>
        {ORGANS.map((o) => (
          <li key={o} className={state.organs[o] ? 'mine' : ''}>
            <span className="organ-seal" aria-hidden>
              {state.organs[o] ? '★' : '☆'}
            </span>
            <span className="organ-name">
              {L().organs[o].name} <small lang="zh">{L().organs[o].cn}</small>
            </span>
            {state.organs[o] ? (
              <span className="small">{t('controlled')}</span>
            ) : (
              state.phase === 'turn' && (
                <button className="btn tiny" disabled={!canAppoint(state, o)} onClick={() => onAppoint(o)} title={`${t('install')}: ${blocName(ORGAN_OWNER[o])} −8`}>
                  {t('install')}
                </button>
              )
            )}
          </li>
        ))}
      </ul>
    </Wrap>
  );
}

// ------------------------------------------------------------------ the line (Rudd's three axes) and the world

export function AxisRow({
  axis,
  value,
  range,
  onChange,
}: {
  axis: AxisKey;
  value: number;
  range?: [number, number];
  onChange?: (v: number) => void;
}) {
  const a = L().axes[axis];
  const pct = (v: number) => `${(v + 100) / 2}%`;
  return (
    <div className="axis">
      <div className="axis-label">
        <strong>{a.name}</strong> <span lang="zh">{a.cn}</span>
        <span className="axis-value">{value > 0 ? `+${value}` : value}</span>
      </div>
      <div className="axis-track">
        {range && <div className="axis-range" style={{ left: pct(range[0]), width: `${(range[1] - range[0]) / 2}%` }} />}
        <div className="axis-rudd" style={{ left: pct(RUDD_MARKER[axis]) }} title={t('ruddMarker')} lang="zh">
          陆
        </div>
        <div className="axis-dot" style={{ left: pct(value) }} />
        {onChange && range && (
          <input
            type="range"
            min={range[0]}
            max={range[1]}
            step={5}
            value={value}
            aria-label={a.name}
            onChange={(e) => onChange(Number(e.target.value))}
          />
        )}
      </div>
      <div className="axis-ends small">
        <span>{a.left}</span>
        <span>{a.right}</span>
      </div>
    </div>
  );
}

/** Diverging scale for regional standing: brick (hostile) through cream (neutral) to blue (friendly). */
const STANDING_STOPS: [number, number[]][] = [
  [0, [150, 52, 28]],
  [35, [222, 150, 104]],
  [50, [240, 228, 200]],
  [65, [140, 180, 224]],
  [100, [30, 74, 140]],
];
export function standingColor(v: number): string {
  const x = Math.max(0, Math.min(100, v));
  let i = 0;
  while (i < STANDING_STOPS.length - 2 && x > STANDING_STOPS[i + 1][0]) i++;
  const [a, ca] = STANDING_STOPS[i];
  const [b, cb] = STANDING_STOPS[i + 1];
  const k = (x - a) / (b - a);
  return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * k)).join(',')})`;
}

/** China's standing in five regions, on a world map. Their average feeds the World meter. */
export function WorldRegions({ state }: { state: GameState }) {
  return (
    <div className="sc-block world">
      <h4>
        {t('regionsTitle')} <span lang="zh">天下</span>
      </h4>
      <p className="small muted">{t('mapNote')}</p>
      <svg className="world-map" viewBox={WORLD_VIEWBOX} role="img" aria-label={REGIONS.map((g) => `${L().regions[g]} ${Math.round(state.regions[g])}`).join(', ')}>
        <path d={WORLD_PATHS.other} className="land-other" />
        {REGIONS.map((g) => (
          <path key={g} d={WORLD_PATHS[g]} fill={standingColor(state.regions[g])} className="land-region">
            <title>{`${L().regions[g]}: ${Math.round(state.regions[g])}`}</title>
          </path>
        ))}
        <path d={WORLD_PATHS.china} className="land-china" />
        <path d={WORLD_PATHS.taiwan} className="land-taiwan" />
        {REGIONS.map((g) => (
          <g key={g} className="map-badge" transform={`translate(${REGION_LABELS[g][0]} ${REGION_LABELS[g][1]})`} aria-hidden>
            <circle r={7.5} />
            <text dy={2.6}>{Math.round(state.regions[g])}</text>
          </g>
        ))}
      </svg>
      <div className="map-legend" aria-hidden>
        <span>{t('mapHostile')}</span>
        <i style={{ background: `linear-gradient(90deg, ${standingColor(0)}, ${standingColor(50)}, ${standingColor(100)})` }} />
        <span>{t('mapFriendly')}</span>
      </div>
      <ul className="map-key">
        {REGIONS.map((g) => (
          <li key={g}>
            <i style={{ background: standingColor(state.regions[g]) }} aria-hidden />
            {L().regions[g]} <strong>{Math.round(state.regions[g])}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AxesPanel({
  state,
  axes,
  onChange,
  ranges,
  showWorld = true,
}: {
  state: GameState;
  axes?: Axes;
  onChange?: (a: AxisKey, v: number) => void;
  ranges?: Record<AxisKey, [number, number]>;
  showWorld?: boolean;
}) {
  const values = axes ?? state.axes;
  const fc = forecast({ ...state, axes: values });
  return (
    <section className="panel axes-panel">
      <h3>
        {t('axesTitle')} <span lang="zh">路线</span>
      </h3>
      <DoctrineTag axes={values} />
      {onChange && <p className="small">{t('planAxesHint')}</p>}
      {AXES.map((a) => (
        <AxisRow key={a} axis={a} value={values[a]} range={ranges?.[a]} onChange={onChange ? (v) => onChange(a, v) : undefined} />
      ))}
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
      {showWorld && <WorldRegions state={state} />}
    </section>
  );
}

export function DoctrineTag({ axes }: { axes: Axes }) {
  const d = L().doctrines[doctrineOf(axes)];
  return (
    <div className="doctrine" title={d.desc}>
      <span className="small">{t('doctrine')}</span>
      <strong>{d.name}</strong>
      <span lang="zh">{d.cn}</span>
      <p className="small muted">{d.desc}</p>
    </div>
  );
}

// ------------------------------------------------------------------ news and communiqués

export function newsText(item: Report['news'][number]): string {
  if (item.key.startsWith('dip_')) return diplomacyNewsText(item);
  if (item.key.startsWith('phone_')) return phoneNewsText(item);
  const provincial = provinceNewsText(item);
  if (provincial !== null) return provincial;
  const loc = L();
  // The NDRC panel keeps its own news lines (src/i18n/en/economy.ts).
  const ndrc = loc.economy?.news[item.key];
  if (ndrc && (item.kind === 'shock' || item.kind === 'action')) return fmt(ndrc, (item.data ?? {}) as Record<string, string | number>);
  const news = loc.news as Record<string, string>;
  switch (item.kind) {
    case 'event': {
      const ev = defaultContent.events.find((e) => e.id === item.key);
      const vars = item.data?.plotter ? { plotter: blocName(item.data.plotter as BlocKey), target: blocName(item.data.target as BlocKey) } : undefined;
      const text = ev ? eventText(ev, vars) : loc.events[item.key as keyof Loc['events']];
      const c = text?.choices[String(item.data?.choice)];
      const body = item.data?.outcome === 'failure' ? c?.failResult ?? c?.result : c?.result;
      return `${text?.title ?? item.key}: ${body ?? ''}`;
    }
    case 'action': {
      if (item.key === 'speech') {
        const f = formulation(String(item.data?.occasion), String(item.data?.choice));
        return fmt(news.speech, { quote: f ? `“${f.en}” (${f.cn})` : '' });
      }
      const bloc = item.data?.bloc ? blocName(item.data.bloc as BlocKey) : '';
      const organ = item.data?.organ ? loc.organs[item.data.organ as OrganKey].name : '';
      const heir = item.data?.heir ? loc.heirs[String(item.data.heir)]?.name ?? '' : '';
      const n = Number(item.data?.n ?? 0);
      const key = item.key === 'dossier_note' && n > 1 ? 'dossier_notes' : item.key;
      const agendaDef = item.data?.agenda ? loc.intrigue.agendas[String(item.data.agenda)] : undefined;
      const agenda = agendaDef ? fmt(agendaDef.name, { target: item.data?.target ? blocName(item.data.target as BlocKey) : '' }) : '';
      const agendaLc = agenda.charAt(0).toLowerCase() + agenda.slice(1);
      return fmt(news[key] ?? item.key, { bloc, organ, heir, n, agenda: agendaLc });
    }
    case 'beidaihe':
      return news[item.key] ?? item.key;
    case 'axes':
      return t('axesNews');
    case 'shock':
      return loc.shocks[item.key as keyof typeof loc.shocks] ?? item.key;
    case 'milestone':
      return item.key === 'content_end' ? t('contentEnd') : item.key === 'congress' ? t('congressNews') : item.key;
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
      <div className="modal report communique">
        <header>
          <span className="eyebrow">
            {t('xinhua')} · <span lang="zh">新华社</span>
          </span>
          <h2>
            {title} · {range}
          </h2>
          <p className="small">{t('meetingHeld')}</p>
        </header>
        <ul className="news">
          {report.news.length === 0 && <li>{t('noShocks')}</li>}
          {report.news.map((n, i) => (
            <li key={i} className={`news-${n.kind}`}>
              {(n.kind === 'shock' || n.kind === 'milestone') && report.toTurn - report.fromTurn > 1 && <span className="news-date">{turnToDate(n.turn).year}</span>}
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

/** Crawl speed in pixels per second: slow enough to read a headline at a glance. */
export const TICKER_PX_PER_SEC = 45;

export function Ticker({ items }: { items: string[] }) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const line = items.join('   ★   ');

  // The crawl distance grows with the number of headlines, so a fixed duration made
  // a busy quarter fly by. Derive the duration from the measured width instead.
  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const measure = () => setDuration(Math.max(20, el.scrollWidth / TICKER_PX_PER_SEC));
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [line]);

  if (!items.length) return null;
  return (
    <div
      className={held ? 'ticker held' : 'ticker'}
      aria-hidden
      title={t('tickerHold')}
      onClick={() => setHeld((h) => !h)}
    >
      <span className="ticker-label">{t('xinhua')}</span>
      <div className="ticker-track">
        <span key={line} ref={spanRef} style={duration ? { animationDuration: `${duration}s` } : undefined}>
          {line}   ★   {line}
        </span>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ charts

export function MeterChart({ state }: { state: GameState }) {
  const W = 640;
  const H = 260;
  const pad = { l: 34, r: 12, t: 12, b: 26 };
  const h = state.history;
  const maxTurn = Math.max(h[h.length - 1]?.turn ?? 1, 1);
  const x = (turn: number) => pad.l + (turn / maxTurn) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / 100) * (H - pad.t - pad.b);
  const years: number[] = [];
  for (let turn = 1; turn <= maxTurn; turn += 4) years.push(turn);
  const step = years.length > 12 ? 3 : 1;
  const [focus, setFocus] = useState<MeterKey | 'coup' | null>(null);
  const lines: { key: MeterKey | 'coup'; color: string; label: string; values: number[] }[] = [
    ...METERS.map((k) => ({ key: k, color: METER_COLOR[k], label: L().meters[k].short, values: h.map((p) => p.meters[k]) })),
    { key: 'coup' as const, color: '#111', label: t('coupRisk'), values: h.map((p) => p.coup) },
  ];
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
        {lines.map((l) => (
          <polyline
            key={l.key}
            fill="none"
            className={l.key === 'coup' ? 'coup-line' : ''}
            stroke={l.color}
            strokeWidth={focus === l.key ? 3 : 2}
            strokeDasharray={l.key === 'coup' ? '5 4' : undefined}
            opacity={focus && focus !== l.key ? 0.2 : 1}
            strokeLinejoin="round"
            points={h.map((p, i) => `${x(p.turn).toFixed(1)},${y(l.values[i]).toFixed(1)}`).join(' ')}
          />
        ))}
      </svg>
      <div className="legend">
        {lines.map((l) => (
          <button key={l.key} onMouseEnter={() => setFocus(l.key)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(l.key)} onBlur={() => setFocus(null)}>
            <i className={l.key === 'coup' ? 'coup-key' : ''} style={{ background: l.color }} />
            {l.label}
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
    const id = window.setTimeout(() => done.current(), 2200);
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
