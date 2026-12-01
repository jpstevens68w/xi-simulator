import { useState } from 'react';
import type { GameState } from '../engine/types';
import { turnToDate, FINAL_TURN } from '../engine/calendar';
import { defaultContent } from '../engine/content';
import { scoreBreakdown } from '../engine/scoring';
import { ACHIEVEMENTS } from '../engine/achievements';
import { L, dateLabel, t } from '../i18n';
import { MeterChart, PolicyPanel } from './components';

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
        <div className="star" aria-hidden>★</div>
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

export function PlanScreen({ state, onPolicy, onExecute }: { state: GameState; onPolicy: (id: string, level: number) => void; onExecute: () => void }) {
  const plan = defaultContent.plans[state.planIndex];
  const text = L().plans[plan.id as keyof ReturnType<typeof L>['plans']];
  const yearsLeft = turnToDate(FINAL_TURN).year - turnToDate(state.turn).year + 1;
  return (
    <section className="plan">
      <div className="panel plan-intro">
        <span className="eyebrow">{t('planTitle')}</span>
        <h2>{text.name}</h2>
        <p>{text.blurb}</p>
        <p className="small">{t('planIntro')}</p>
        <p className="small">{t('legacyNote')}</p>
        <p className="small">{t('yearsLeft', { n: yearsLeft })}</p>
        <button className="btn primary big" onClick={onExecute}>
          {t('executePlan')}
        </button>
      </div>
      <PolicyPanel state={state} onChange={onPolicy} unlimited />
    </section>
  );
}

export function EndScreen({ state, newly, unlocked, onRestart }: { state: GameState; newly: string[]; unlocked: string[]; onRestart: () => void }) {
  const ending = state.ending!;
  const def = defaultContent.endings.find((e) => e.id === ending.id);
  const text = L().endings[ending.id as keyof ReturnType<typeof L>['endings']];
  const sb = scoreBreakdown(state, defaultContent);
  const last = turnToDate(Math.min(state.turn, FINAL_TURN));
  return (
    <main className="end-screen">
      <section className={`panel ending ${def?.kind}`}>
        <span className="eyebrow">{def?.kind === 'win' ? t('victory') : t('gameOver')}</span>
        <h1>{text.title}</h1>
        <p className="ending-text">{text.text}</p>
        <div className="score">
          <span>{t('score')}</span>
          <strong>{ending.score}</strong>
        </div>
        <p className="small">{t('scoreParts', { p: sb.prosperity, b: sb.balance, m: sb.milestones, l: sb.longevity })}</p>
        <p className="small muted">
          {t('endedIn', { date: dateLabel(last.year, last.quarter) })} · {t('choicesMade', { n: state.choicesMade })} · {t('seed', { seed: state.seed })}
        </p>
      </section>
      <section className="panel">
        <MeterChart state={state} />
      </section>
      <section className="panel">
        <h3>
          {t('achievements')} <span className="small">{t('achievementsUnlocked', { n: unlocked.length, total: ACHIEVEMENTS.length })}</span>
        </h3>
        <ul className="achievements">
          {ACHIEVEMENTS.map((a) => {
            const txt = L().achievements[a.id as keyof ReturnType<typeof L>['achievements']];
            const have = unlocked.includes(a.id);
            return (
              <li key={a.id} className={have ? 'have' : ''}>
                <span className="medal" aria-hidden>{have ? '★' : '☆'}</span>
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
