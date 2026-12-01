import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Effects, GameState } from './engine/types';
import { acknowledgeReport, chooseOption, endTurn, findEvent, handComplete, newGame, runPlan, setPolicy } from './engine/game';
import { turnToDate, FINAL_TURN, START_YEAR } from './engine/calendar';
import { earnedAchievements } from './engine/achievements';
import { AUTOSAVE_KEY, SAVE_KEY, clearSave, loadAchievements, loadGame, saveGame, storeAchievements } from './engine/save';
import type { KeyValueStore } from './engine/save';
import { dateLabel, t } from './i18n';
import { audio } from './audio/audio';
import { EventCard, MeterBar, PolicyPanel, ReportModal, Ticker, Toast, newsText } from './ui/components';
import { EndScreen, PlanScreen, TitleScreen } from './ui/screens';

// localStorage can throw (private mode, blocked storage); every access goes through this wrapper.
const storage: KeyValueStore = {
  getItem: (k) => {
    try {
      return window.localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  setItem: (k, v) => {
    try {
      window.localStorage.setItem(k, v);
    } catch {
      /* ignore */
    }
  },
  removeItem: (k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      /* ignore */
    }
  },
};

const MUTE_KEY = 'xi-sim/muted';

export default function App() {
  const [game, setGame] = useState<GameState | null>(null);
  const [acked, setAcked] = useState<string[]>([]);
  const [flash, setFlash] = useState<Effects | undefined>();
  const [toast, setToast] = useState<string | null>(null);
  const [muted, setMuted] = useState(() => storage.getItem(MUTE_KEY) === '1');
  const [unlocked, setUnlocked] = useState<string[]>(() => loadAchievements(storage));
  const [newly, setNewly] = useState<string[]>([]);
  const [confirmNew, setConfirmNew] = useState(false);
  const [ticker, setTicker] = useState<string[]>([]);
  const [, force] = useState(0);

  // Audio: unlock on first gesture, keep mute in sync.
  useEffect(() => {
    audio.setMuted(muted);
    storage.setItem(MUTE_KEY, muted ? '1' : '0');
  }, [muted]);
  useEffect(() => {
    const unlock = () => audio.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Autosave after every change; clear it when a game ends.
  useEffect(() => {
    if (!game) return;
    if (game.phase === 'ended') clearSave(storage, AUTOSAVE_KEY);
    else saveGame(storage, game, AUTOSAVE_KEY);
  }, [game]);

  // Record achievements once per finished game.
  useEffect(() => {
    if (game?.phase !== 'ended' || !game.ending) return;
    const earned = earnedAchievements(game);
    const before = loadAchievements(storage);
    setNewly(earned.filter((a) => !before.includes(a)));
    setUnlocked(storeAchievements(storage, earned));
  }, [game?.phase, game?.ending]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = (seed: string) => {
    audio.play('turn');
    setGame(newGame(seed || Date.now()));
    setAcked([]);
    setFlash(undefined);
    setTicker([]);
    setNewly([]);
  };

  const resume = (g: GameState | null, msg?: string) => {
    if (!g) {
      setToast(t('noSave'));
      return;
    }
    setGame(g);
    // Results for cards already answered do not need to be shown again.
    setAcked(Object.keys(g.resolved));
    setFlash(undefined);
    if (msg) setToast(msg);
  };

  const current = useMemo(() => {
    if (!game || game.phase !== 'turn' && game.phase !== 'ended') return null;
    const id = game.hand.find((h) => !acked.includes(h));
    return id ? findEvent(id) ?? null : null;
  }, [game, acked]);

  const choose = (choiceId: string) => {
    if (!game || !current) return;
    const next = chooseOption(game, current.id, choiceId);
    const item = next.pending[next.pending.length - 1];
    setFlash(item?.deltas);
    const total = Object.values(item?.deltas ?? {}).reduce((a, b) => a + (b ?? 0), 0);
    audio.play(next.phase === 'ended' ? 'end' : total >= 0 ? 'choose' : 'bad');
    setGame(next);
  };

  const nextCard = () => {
    if (!current) return;
    audio.play('click');
    setAcked((a) => [...a, current.id]);
  };

  const finishQuarter = () => {
    if (!game) return;
    audio.play('turn');
    const next = endTurn(game);
    setFlash(next.report ? diff(next.report.before, next.report.after) : undefined);
    if (next.report) setTicker(next.report.news.filter((n) => n.kind !== 'policy').map(newsText));
    setAcked([]);
    setGame(next);
    if (next.phase === 'ended') audio.play('end');
  };

  const executePlan = () => {
    if (!game) return;
    audio.play('turn');
    const next = runPlan(game);
    setFlash(next.report ? diff(next.report.before, next.report.after) : undefined);
    if (next.report) setTicker(next.report.news.map(newsText));
    setGame(next);
    if (next.phase === 'ended') audio.play(next.ending && next.turn > FINAL_TURN ? 'good' : 'end');
  };

  const changePolicy = (id: string, level: number) => {
    if (!game) return;
    audio.play('click');
    setGame(setPolicy(game, id, level));
  };

  const closeReport = useCallback(() => {
    audio.play('click');
    setGame((g) => (g ? acknowledgeReport(g) : g));
  }, []);

  const doSave = () => {
    if (!game) return;
    setToast(saveGame(storage, game, SAVE_KEY) ? t('saved') : t('noSave'));
  };
  const doLoad = () => resume(loadGame(storage, SAVE_KEY), t('loaded'));

  const toggleMute = () => {
    audio.unlock();
    setMuted((m) => !m);
    force((n) => n + 1);
  };

  const header = (
    <header className="topbar">
      <div className="brand">
        <span className="brand-star" aria-hidden>
          ★
        </span>
        <span className="brand-name">{t('gameTitle')}</span>
      </div>
      {game && (
        <div className="date">
          <strong>{dateLabel(turnToDate(Math.min(game.turn, FINAL_TURN)).year, turnToDate(Math.min(game.turn, FINAL_TURN)).quarter)}</strong>
          <div className="progress" aria-hidden>
            <div style={{ width: `${Math.min(100, (game.turn / FINAL_TURN) * 100)}%` }} />
          </div>
          <small>
            {START_YEAR} → 2035
          </small>
        </div>
      )}
      <nav className="tools">
        {game && game.phase !== 'ended' && (
          <>
            <button className="btn small" onClick={doSave}>
              {t('save')}
            </button>
            <button className="btn small" onClick={doLoad}>
              {t('load')}
            </button>
            <button className="btn small" onClick={() => setConfirmNew(true)}>
              {t('menu')}
            </button>
          </>
        )}
        <button className="btn small icon" onClick={toggleMute} aria-label={muted ? t('unmute') : t('mute')} title={muted ? t('unmute') : t('mute')}>
          {muted ? '🔇' : '🔊'}
        </button>
      </nav>
    </header>
  );

  if (!game) {
    return (
      <div className="app">
        {header}
        <TitleScreen
          canContinue={!!loadGame(storage, AUTOSAVE_KEY)}
          canLoad={!!loadGame(storage, SAVE_KEY)}
          unlocked={unlocked}
          onNew={start}
          onContinue={() => resume(loadGame(storage, AUTOSAVE_KEY))}
          onLoad={doLoad}
        />
        <Toast message={toast} onDone={() => setToast(null)} />
      </div>
    );
  }

  const showEnd = game.phase === 'ended' && !current && !game.report;
  const cardIndex = current ? game.hand.indexOf(current.id) : 0;
  const result = current && game.resolved[current.id] ? { choiceId: game.resolved[current.id], deltas: game.pending.find((p) => p.key === current.id)?.deltas, outcome: game.outcomes[current.id] } : null;

  return (
    <div className="app">
      {header}
      {!showEnd && <MeterBar meters={game.meters} flash={flash} />}
      {showEnd ? (
        <EndScreen
          state={game}
          newly={newly}
          unlocked={unlocked}
          onRestart={() => {
            setGame(null);
            setTicker([]);
          }}
        />
      ) : game.phase === 'plan' ? (
        <PlanScreen state={game} onPolicy={changePolicy} onExecute={executePlan} />
      ) : (
        <main className="board">
          <div className="stage">
            {current ? (
              <EventCard key={current.id} ev={current} state={game} index={cardIndex} total={game.hand.length} result={result} onChoose={choose} onNext={nextCard} />
            ) : (
              <div className="panel quarter-done">
                <h2>{dateLabel(turnToDate(game.turn).year, turnToDate(game.turn).quarter)}</h2>
                <p>{t('quarterDone')}</p>
                <button className="btn primary big" onClick={finishQuarter} disabled={!handComplete(game)}>
                  {t('endQuarter')}
                </button>
              </div>
            )}
          </div>
          <aside className="side">
            <PolicyPanel state={game} onChange={changePolicy} />
            <button className="btn primary wide" onClick={finishQuarter} disabled={!handComplete(game) || !!current}>
              {handComplete(game) && !current ? t('endQuarter') : t('resolveFirst')}
            </button>
          </aside>
        </main>
      )}
      {!showEnd && <Ticker items={ticker} />}
      {game.report && <ReportModal report={game.report} title={game.report.toTurn - game.report.fromTurn > 1 ? t('planReport') : t('quarterReport')} onClose={closeReport} />}
      {confirmNew && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal confirm">
            <p>{t('newGameConfirm')}</p>
            <div className="row">
              <button
                className="btn primary"
                onClick={() => {
                  setConfirmNew(false);
                  setGame(null);
                }}
              >
                {t('yes')}
              </button>
              <button className="btn" onClick={() => setConfirmNew(false)}>
                {t('no')}
              </button>
            </div>
          </div>
        </div>
      )}
      <Toast message={toast} onDone={() => setToast(null)} />
    </div>
  );
}

function diff(a: GameState['meters'], b: GameState['meters']): Effects {
  const out: Effects = {};
  for (const k of Object.keys(a) as (keyof typeof a)[]) out[k] = Math.round(b[k] - a[k]);
  return out;
}
