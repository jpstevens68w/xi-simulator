// The Taiwan and United States panel: the strait track, the posture, and seven groups of actions.
import { BLOCS, METERS } from '../engine/types';
import type { BlocKey, GameState, Posture } from '../engine/types';
import { straitActionLimit, straitActionsLeft, straitActionStatus } from '../engine/taiwan';
import { turnToDate } from '../engine/calendar';
import { STRAIT_ACTIONS, STRAIT_GROUPS, TAIWAN } from '../content/taiwan';
import type { StraitActionDef, StraitGroup } from '../content/taiwan';
import { L, t } from '../i18n';
import { blocName } from './components';
import { StraitControl } from './statecraft';
import './taiwan.css';

const r = Math.round;

function Gauge({ label, hint, value, tone, word }: { label: string; hint: string; value: number; tone: string; word?: string }) {
  return (
    <div className="sc-row" title={hint}>
      <span>{label}</span>
      <div className="sc-bar" role="meter" aria-label={label} aria-valuenow={r(value)} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${Math.max(2, value)}%`, background: tone }} />
      </div>
      <strong>{word ?? r(value)}</strong>
    </div>
  );
}

function leanWord(lean: number): string {
  return lean < -30 ? t('leanHostile') : lean < -5 ? t('leanWary') : lean < 20 ? t('leanOpen') : t('leanWarm');
}

function exposureWord(x: number): string {
  return x < 15 ? t('exposureLow') : x < 35 ? t('exposureMid') : t('exposureHigh');
}

type Tag = { text: string; good: boolean };

/** Short effect tags for an action, e.g. "Deterrence +6", "World −1", "PLA +". */
export function actionTags(a: StraitActionDef): Tag[] {
  const tags: Tag[] = [];
  const sign = (n: number) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);
  if (a.strait?.deterrence) tags.push({ text: `${t('deterrence')} ${sign(a.strait.deterrence)}`, good: a.strait.deterrence > 0 });
  if (a.strait?.tension) tags.push({ text: `${t('tension')} ${sign(a.strait.tension)}`, good: a.strait.tension < 0 });
  for (const m of METERS) {
    const d = a.effects?.[m];
    if (d) tags.push({ text: `${L().meters[m].short} ${sign(d)}`, good: d > 0 });
  }
  if (a.backlash) tags.push({ text: `${t('coupRisk')} ${a.backlash < 0 ? '−' : '+'}`, good: a.backlash < 0 });
  if (a.lean) tags.push({ text: `${t('straitIslandOpinion')} ${a.lean > 0 ? '+' : '−'}`, good: a.lean > 0 });
  if (a.channel) tags.push({ text: `${t('straitChannel')} +`, good: true });
  if (a.resilience) tags.push({ text: `${t('straitResilience')} +`, good: true });
  if (a.exposure) tags.push({ text: `${t('straitExposure')} +`, good: false });
  for (const b of BLOCS) {
    const d = a.blocs?.[b as BlocKey];
    if (d) tags.push({ text: `${blocName(b)} ${d > 0 ? '+' : '−'}`, good: d > 0 });
  }
  return tags;
}

function ActionRow({ state, a, onAct }: { state: GameState; a: StraitActionDef; onAct?: (id: string) => void }) {
  const text = L().taiwan.actions[a.id as keyof ReturnType<typeof L>['taiwan']['actions']];
  const { block, readyIn } = straitActionStatus(state, a.id);
  const reason =
    block === 'cooldown'
      ? t('straitReadyIn', { n: readyIn })
      : block === 'done'
        ? t('straitDone')
        : block === 'year'
          ? t('straitFromYear', { year: a.fromYear ?? '' })
          : block === 'capital'
            ? t('straitNoCapital')
            : null;
  return (
    <li className={`strait-action ${block ? 'blocked' : ''}`}>
      <div className="strait-action-head">
        <strong title={text.desc}>{text.name}</strong>
        <span className="small muted">{a.cost ? t('straitCost', { n: a.cost }) : t('straitFree')}</span>
        <button className="btn tiny" disabled={!onAct || block !== null} title={reason ?? text.desc} onClick={() => onAct?.(a.id)}>
          {reason && block !== 'limit' ? reason : t('straitTake')}
        </button>
      </div>
      <p className="small muted">{text.desc}</p>
      <ul className="strait-tags" aria-label={text.name}>
        {actionTags(a).map((tag) => (
          <li key={tag.text} className={tag.good ? 'good' : 'bad'}>
            {tag.text}
          </li>
        ))}
      </ul>
    </li>
  );
}

function Group({ state, group, onAct }: { state: GameState; group: StraitGroup; onAct?: (id: string) => void }) {
  const g = L().taiwan.groups[group];
  return (
    <details className="strait-group">
      <summary>
        <span>{g.name}</span> <span lang="zh">{g.cn}</span>
      </summary>
      <p className="small muted">{g.note}</p>
      <ul className="strait-actions">
        {STRAIT_ACTIONS.filter((a) => a.group === group).map((a) => (
          <ActionRow key={a.id} state={state} a={a} onAct={onAct} />
        ))}
      </ul>
    </details>
  );
}

/** The island, the channel, the stockpiles and the hidden risk. */
export function StraitTrack({ state }: { state: GameState }) {
  const tw = state.taiwan;
  const year = turnToDate(Math.max(0, state.turn)).year;
  const next = TAIWAN.elections.find((e) => e.turn >= state.turn);
  const past = Object.entries(tw.elections);
  return (
    <div className="sc-block">
      <Gauge label={t('straitIslandOpinion')} hint={t('straitIslandHint')} value={(tw.lean + 100) / 2} tone="#2f6f8f" word={leanWord(tw.lean)} />
      <Gauge label={t('straitChannel')} hint={t('straitChannelHint')} value={tw.channel} tone="#6a5a8e" />
      <Gauge label={t('straitResilience')} hint={t('straitResilienceHint')} value={tw.resilience} tone="#8a6a1e" />
      <p className="small" title={t('straitExposureHint')}>
        {t('straitExposure')}: <strong className={tw.exposure >= 35 ? 'warn' : ''}>{exposureWord(tw.exposure)}</strong>
      </p>
      {next && next.year >= year && <p className="small">{t('straitNextVote', { year: next.year })}</p>}
      {past.length > 0 && (
        <p className="small muted">
          {t('straitPastVotes')}: {past.map(([y, v]) => `${y} ${v === 'friendly' ? t('straitFriendly') : t('straitHostile')}`).join(' · ')}
        </p>
      )}
    </div>
  );
}

/** The actions, with how many are left this quarter (or this plan). */
export function StraitActions({ state, onAct }: { state: GameState; onAct?: (id: string) => void }) {
  const left = straitActionsLeft(state);
  return (
    <div className="sc-block strait-moves">
      <p className="small muted">{t('straitPanelNote', { n: TAIWAN.perQuarter, plan: TAIWAN.perPlan })}</p>
      <p className="small">
        <strong className={left === 0 ? 'warn' : ''}>{left === 0 ? t('straitNoActions') : t('straitActionsLeft', { n: `${left} / ${straitActionLimit(state)}` })}</strong>
      </p>
      {STRAIT_GROUPS.map((g) => (
        <Group key={g} state={state} group={g} onAct={left > 0 ? onAct : undefined} />
      ))}
    </div>
  );
}

/** The whole panel, for the quarter sidebar and the plan screen. */
export function TaiwanUsPanel({
  state,
  posture,
  onPosture,
  onAct,
}: {
  state: GameState;
  posture?: Posture;
  onPosture?: (p: Posture) => void;
  onAct?: (id: string) => void;
}) {
  return (
    <section className="panel statecraft strait-panel">
      <h3>
        {t('tabStrait')} <span lang="zh">台美</span>
      </h3>
      <StraitControl state={state} posture={posture} onPosture={onPosture} />
      <StraitTrack state={state} />
      <StraitActions state={state} onAct={onAct} />
    </section>
  );
}
