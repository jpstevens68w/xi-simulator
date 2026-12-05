import { useState } from 'react';
import { AXES } from '../engine/types';
import type { Axes, AxisKey, BlocKey, GameState, Posture, RegionKey } from '../engine/types';
import { dip } from '../engine/diplomacy';
import type { RussiaStance } from '../content/diplomacy';
import { ForeignLine } from './diplomacy';
import { turnToDate, FINAL_TURN } from '../engine/calendar';
import { defaultContent } from '../engine/content';
import { scoreBreakdown } from '../engine/scoring';
import { ACHIEVEMENTS } from '../engine/achievements';
import { planAxisRange, planCensorshipRange } from '../engine/game';
import type { PlanOptions } from '../engine/game';
import { verdict } from '../engine/verdict';
import { speechForPlan } from '../content/speeches';
import { DossierPanel, InfoControl, SpeechPicker, SuccessionControl } from './statecraft';
import { TaiwanUsPanel } from './taiwan';
import { L, dateLabel, t } from '../i18n';
import { AxesPanel, AxisRow, DoctrineTag, MeterChart, SayingBlock } from './components';
import { ProvincesPanel } from './provinces';
import { ComicPanel } from './Comic';
import { NdrcPanel } from './economy';

type Loc = ReturnType<typeof L>;

export function TitleScreen({
  canContinue,
  canLoad,
  unlocked,
  onNew,
  onContinue,
  onLoad,
}: {
  canContinue: boolean;
  canLoad: boolean;
  unlocked: string[];
  onNew: (seed: string) => void;
  onContinue: () => void;
  onLoad: () => void;
}) {
  const [seed, setSeed] = useState('');
  return (
    <main className="title-screen">
      <div className="poster">
        <div className="sunburst" aria-hidden />
        <div className="star" aria-hidden>
          ★
        </div>
        <p className="poster-cn" lang="zh">
          {t('gameTitleCn')}
        </p>
        <h1>{t('gameTitle')}</h1>
        <p className="tagline">{t('tagline')}</p>
        <div className="title-actions">
          {canContinue && (
            <button className="btn gold" onClick={onContinue}>
              {t('continue')}
            </button>
          )}
          <button className="btn gold" onClick={() => onNew(seed.trim())}>
            {t('newGame')}
          </button>
          {canLoad && (
            <button className="btn ghost" onClick={onLoad}>
              {t('loadGame')}
            </button>
          )}
          <label className="seed">
            <span>{t('seedLabel')}</span>
            <input value={seed} onChange={(e) => setSeed(e.target.value)} placeholder={t('seedPlaceholder')} maxLength={40} />
          </label>
        </div>
        <div className="poster-slogan" lang="zh" aria-hidden>
          不忘初心 · 牢记使命
        </div>
      </div>
      <section className="panel how">
        <h3>{t('howToPlay')}</h3>
        <ol>
          {L().ui.howToPlayText.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ol>
        <p className="small">{t('achievementsUnlocked', { n: unlocked.length, total: ACHIEVEMENTS.length })}</p>
        <p className="small muted">{t('disclaimer')}</p>
      </section>
    </main>
  );
}

/** The road to 2012, told in poster panels before the prologue cards. */
export function PrologueStory({ onDone, onSkip }: { onDone: () => void; onSkip: () => void }) {
  const panels = L().prologue as Loc['prologue'];
  const [i, setI] = useState(0);
  const p = panels[i];
  const last = i === panels.length - 1;
  return (
    <main className="story">
      <section className="panel story-panel" key={i}>
        <ComicPanel key={i} index={i} label={`${p.year}: ${p.title}`} caption={p.caption} />
        <div className="story-year">{p.year}</div>
        <h2>{p.title}</h2>
        <p>{p.text}</p>
        <SayingBlock id={p.saying} />
        <div className="story-dots" aria-hidden>
          {panels.map((_, j) => (
            <i key={j} className={j === i ? 'on' : ''} />
          ))}
        </div>
        <div className="row">
          <button className="btn ghost-dark" onClick={onSkip} title={t('skipPrologueHint')}>
            {t('skip')}
          </button>
          <button className="btn primary big" onClick={() => (last ? onDone() : setI(i + 1))} autoFocus>
            {last ? t('beginPrologue') : t('nextPanel')}
          </button>
        </div>
      </section>
    </main>
  );
}

export function PlanScreen({
  state,
  onExecute,
  onFocus,
  onStrike,
  onNameHeir,
  onRemoveHeir,
  onStrait,
  onNdrc,
  onProvince,
}: {
  state: GameState;
  onExecute: (axes: Axes, options: PlanOptions) => void;
  onFocus: (b: BlocKey | null) => void;
  onStrike: (b: BlocKey) => void;
  onNameHeir: (id: string) => void;
  onRemoveHeir: () => void;
  onStrait: (id: string) => void;
  onNdrc: (next: GameState, announce?: boolean) => void;
  onProvince: (next: GameState, quiet?: boolean) => void;
}) {
  const plan = defaultContent.plans[state.planIndex];
  const text = L().plans[plan.id as keyof Loc['plans']];
  const yearsLeft = turnToDate(FINAL_TURN).year - turnToDate(state.turn).year + 1;
  const [axes, setAxes] = useState<Axes>({ ...state.axes });
  const occasion = speechForPlan(plan.id);
  const [speech, setSpeech] = useState(occasion?.options[0].id ?? '');
  const [posture, setPosture] = useState<Posture>(state.strait.posture);
  const [censorship, setCensorship] = useState(state.censorship);
  const [tone, setTone] = useState(dip(state).tone);
  const [russia, setRussia] = useState<RussiaStance>(dip(state).russia);
  const [focus, setFocus] = useState<RegionKey | null>(dip(state).focus);
  const ranges = Object.fromEntries(AXES.map((a) => [a, planAxisRange(state, a)])) as Record<AxisKey, [number, number]>;
  return (
    <section className="plan">
      <div className="panel plan-intro">
        <span className="eyebrow">
          {t('planTitle')} · <span lang="zh">五年规划</span>
        </span>
        <h2>{text.name}</h2>
        <p>{text.blurb}</p>
        <p className="small">{t('planIntro')}</p>
        <p className="small">{t('yearsLeft', { n: yearsLeft })}</p>
        {occasion && <SpeechPicker occasion={occasion} value={speech} onChange={setSpeech} />}
        <button className="btn primary big" onClick={() => onExecute(axes, { speech, posture, censorship, tone, russia, focus })}>
          {t('executePlan')}
        </button>
      </div>
      <AxesPanel state={state} axes={axes} ranges={ranges} onChange={(a, v) => setAxes((x) => ({ ...x, [a]: v }))} />
      <section className="panel statecraft">
        <InfoControl state={state} value={censorship} range={planCensorshipRange(state)} step={40} onChange={setCensorship} />
        <ForeignLine state={state} tone={tone} russia={russia} focus={focus} onTone={setTone} onRussia={setRussia} onFocus={setFocus} />
        <SuccessionControl state={state} onName={onNameHeir} onRemove={onRemoveHeir} />
      </section>
      <TaiwanUsPanel state={state} posture={posture} onPosture={setPosture} onAct={onStrait} />
      <DossierPanel state={state} onFocus={onFocus} onStrike={onStrike} />
      <NdrcPanel state={state} onUpdate={onNdrc} />
      <ProvincesPanel state={state} onAct={(s) => onProvince(s)} onSet={(s) => onProvince(s, true)} />
    </section>
  );
}

/** Ending images that already carry their title in the artwork. */
const TITLED_ART = ['revolt', 'isolation', 'sidelined'];

export function EndScreen({ state, newly, unlocked, onRestart }: { state: GameState; newly: string[]; unlocked: string[]; onRestart: () => void }) {
  const ending = state.ending!;
  const def = defaultContent.endings.find((e) => e.id === ending.id);
  const text = L().endings[ending.id as keyof Loc['endings']];
  const sb = scoreBreakdown(state, defaultContent);
  const last = turnToDate(Math.min(Math.max(state.turn, 0), FINAL_TURN));
  const [artFailed, setArtFailed] = useState(false);
  return (
    <main className="end-screen">
      <section className={`panel ending ${def?.kind}`}>
        {!artFailed && (
          <figure className="comic comic-art ending-art">
            <img src={`./endings/${ending.id}.webp`} alt={text.title} onError={() => setArtFailed(true)} />
          </figure>
        )}
        <span className="eyebrow">{def?.kind === 'win' ? t('victory') : t('gameOver')}</span>
        <h1 className={!artFailed && TITLED_ART.includes(ending.id) ? 'sr-only' : undefined}>{text.title}</h1>
        <p className="ending-text">{text.text}</p>
        <div className="score">
          <span>{t('score')}</span>
          <strong>{ending.score}</strong>
        </div>
        <p className="small">{t('scoreParts', { p: sb.prosperity, b: sb.balance, m: sb.milestones, l: sb.longevity })}</p>
        <p className="small muted">
          {t('endedIn', { date: dateLabel(last.year, last.quarter) })} · {t('choicesMade', { n: state.choicesMade })} · {t('purgesMade', { n: state.purgeCount })} ·{' '}
          {t('seed', { seed: state.seed })}
        </p>
      </section>
      {state.history.length > 1 && (
        <section className="panel">
          <MeterChart state={state} />
        </section>
      )}
      <Verdict state={state} />
      <section className="panel">
        <h3>{t('finalLine')}</h3>
        <DoctrineTag axes={state.axes} />
        {AXES.map((a) => (
          <AxisRow key={a} axis={a} value={state.axes[a]} />
        ))}
      </section>
      <section className="panel">
        <h3>
          {t('achievements')} <span className="small">{t('achievementsUnlocked', { n: unlocked.length, total: ACHIEVEMENTS.length })}</span>
        </h3>
        <ul className="achievements">
          {ACHIEVEMENTS.map((a) => {
            const txt = L().achievements[a.id as keyof Loc['achievements']];
            const have = unlocked.includes(a.id);
            return (
              <li key={a.id} className={have ? 'have' : ''}>
                <span className="medal" aria-hidden>
                  {have ? '★' : '☆'}
                </span>
                <span>
                  <strong>{txt.name}</strong> {newly.includes(a.id) && <em className="new">{t('newAchievement')}</em>}
                  <small>{txt.desc}</small>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <button className="btn primary big" onClick={onRestart}>
        {t('playAgain')}
      </button>
    </main>
  );
}

function Verdict({ state }: { state: GameState }) {
  const v = verdict(state);
  const text = L().verdict;
  return (
    <section className="panel verdict">
      <h3>{t('verdictTitle')}</h3>
      <div className="verdict-cols">
        <article className="verdict-daily">
          <h4>
            <span lang="zh">人民日报</span> {t('verdictDaily')}
          </h4>
          <p>{v.daily.map((k) => text.daily[k as keyof typeof text.daily]).join(' ')}</p>
        </article>
        <article className="verdict-scholar">
          <h4>{t('verdictScholar')}</h4>
          <p>{v.scholar.map((k) => text.scholar[k as keyof typeof text.scholar]).join(' ')}</p>
        </article>
      </div>
    </section>
  );
}
