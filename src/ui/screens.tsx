import { useState } from 'react';
import { AXES } from '../engine/types';
import type { GameState } from '../engine/types';
import { END_YEARS, endYearOf, finalTurn, turnToDate } from '../engine/calendar';
import type { EndYear } from '../engine/calendar';
import { defaultContent } from '../engine/content';
import { scoreBreakdown } from '../engine/scoring';
import { ACHIEVEMENTS } from '../engine/achievements';
import { verdict } from '../engine/verdict';
import { L, dateLabel, fmt, t } from '../i18n';
import { AxisRow, DoctrineTag, MeterChart, SayingBlock } from './components';
import { ComicPanel } from './Comic';

type Loc = ReturnType<typeof L>;

export function TitleScreen({
  canContinue,
  canLoad,
  unlocked,
  endYear: initialEndYear,
  onNew,
  onContinue,
  onLoad,
}: {
  canContinue: boolean;
  canLoad: boolean;
  unlocked: string[];
  /** The game length picked last time. */
  endYear: EndYear;
  onNew: (seed: string, endYear: EndYear) => void;
  onContinue: () => void;
  onLoad: () => void;
}) {
  const [seed, setSeed] = useState('');
  const [endYear, setEndYear] = useState<EndYear>(initialEndYear);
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
          <fieldset className="length-pick">
            <legend>{t('lengthLabel')}</legend>
            {END_YEARS.map((y) => (
              <label key={y} className={endYear === y ? 'on' : undefined}>
                <input type="radio" name="end-year" value={y} checked={endYear === y} onChange={() => setEndYear(y)} />
                <strong>{t(y === 2022 ? 'length2022' : 'length2035')}</strong>
                <small>{t(y === 2022 ? 'length2022Note' : 'length2035Note')}</small>
              </label>
            ))}
          </fieldset>
          <button className="btn gold" onClick={() => onNew(seed.trim(), endYear)}>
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

/** Ending images that already carry their title in the artwork. */
const TITLED_ART = ['revolt', 'isolation', 'sidelined'];

export function EndScreen({
  state,
  newly,
  unlocked,
  onRestart,
  onContinue,
}: {
  state: GameState;
  newly: string[];
  unlocked: string[];
  onRestart: () => void;
  /** Offered after winning the short game: play on to 2035. */
  onContinue?: () => void;
}) {
  const ending = state.ending!;
  const def = defaultContent.endings.find((e) => e.id === ending.id);
  const year = endYearOf(state);
  const shortWin = def?.kind === 'win' && year === 2022;
  const text = (shortWin && L().endingsShort[ending.id as keyof Loc['endingsShort']]) || L().endings[ending.id as keyof Loc['endings']];
  const sb = scoreBreakdown(state, defaultContent);
  const last = turnToDate(Math.min(Math.max(state.turn, 0), finalTurn(state)));
  const [artFailed, setArtFailed] = useState(false);
  return (
    <main className="end-screen">
      <section className={`panel ending ${def?.kind}`}>
        {!artFailed && (
          <figure className="comic comic-art ending-art">
            <img src={`./endings/${ending.id}.webp`} alt={text.title} onError={() => setArtFailed(true)} />
          </figure>
        )}
        <span className="eyebrow">{def?.kind === 'win' ? t('victory', { year }) : t('gameOver')}</span>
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
      <div className="end-actions">
        {shortWin && onContinue && (
          <div className="continue-on">
            <button className="btn gold big" onClick={onContinue}>
              {t('continueTo2035')}
            </button>
            <p className="small">{t('continueTo2035Note')}</p>
          </div>
        )}
        <button className="btn primary big" onClick={onRestart}>
          {t('playAgain')}
        </button>
      </div>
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
          <p>{v.daily.map((k) => text.daily[k as keyof typeof text.daily] ?? (k.startsWith('open_') ? text.daily.open_loss : '')).join(' ')}</p>
        </article>
        <article className="verdict-scholar">
          <h4>{t('verdictScholar')}</h4>
          <p>{v.scholar.map((k) => fmt(text.scholar[k as keyof typeof text.scholar] ?? (k.startsWith('open_') ? text.scholar.open_loss : ''), { year: endYearOf(state) })).join(' ')}</p>
        </article>
      </div>
    </section>
  );
}
