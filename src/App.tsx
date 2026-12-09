import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BlocKey, Effects, GameState, OrganKey, Posture } from './engine/types';
import {
  acknowledgeReport,
  appoint,
  cancelVote,
  chooseOption,
  endTurn,
  findEvent,
  finishPrologue,
  skipPrologue,
  handComplete,
  newGame,
  continueTo2035,
  phoneCall,
  purge,
  wiretap,
  resolveVote,
} from './engine/game';
import { nameHeir, removeHeir, setCensorship, setDossierFocus, setPosture } from './engine/statecraft';
import { Sidebar } from './ui/sidebar';
import { foreignAction } from './engine/diplomacy';
import type { ForeignOp } from './engine/diplomacy';
import { takeStraitAction } from './engine/taiwan';
import { endYearOf, finalTurn, turnToDate, START_YEAR } from './engine/calendar';
import type { EndYear } from './engine/calendar';
import { earnedAchievements } from './engine/achievements';
import { AUTOSAVE_KEY, SAVE_KEY, clearSave, loadAchievements, loadGame, saveGame, storeAchievements } from './engine/save';
import type { KeyValueStore } from './engine/save';
import { L, dateLabel, t } from './i18n';
import { audio } from './audio/audio';
import { AxesPanel, EventCard, MeterBar, ReportModal, SayingBlock, StatusStrip, Ticker, Toast, VoteModal, newsText } from './ui/components';
import { EndScreen, PrologueStory, TitleScreen } from './ui/screens';
import { ComicPanel } from './ui/Comic';
import { withHeadlines } from './ui/headlines';
import type { PhoneAct } from './ui/phone';

/** The game length picked last time on the title screen. First-time players start with the short game. */
const END_YEAR_KEY = 'xi-sim/end-year';
function savedEndYear(): EndYear {
  try {
    return window.localStorage.getItem(END_YEAR_KEY) === '2035' ? 2035 : 2022;
  } catch {
    return 2022;
  }
}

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
  // On phones, Your Line and the meeting's saying fold away behind a button (see .line-folded in index.css).
  const [lineOpen, setLineOpen] = useState(false);
  const [muted, setMuted] = useState(() => storage.getItem(MUTE_KEY) === '1');
  const [unlocked, setUnlocked] = useState<string[]>(() => loadAchievements(storage));
  const [newly, setNewly] = useState<string[]>([]);
  const [confirmNew, setConfirmNew] = useState(false);
  const [ticker, setTicker] = useState<string[]>([]);
  const [story, setStory] = useState(false);
  const [, force] = useState(0);

  // Audio: unlock on first gesture, keep mute in sync.
  useEffect(() => {
    audio.setMuted(muted);
    storage.setItem(MUTE_KEY, muted ? '1' : '0');
  }, [muted]);
  useEffect(() => {
    const unlock = () => audio.unlock();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Music follows the scene: anthem-like on the title, the Internationale at congresses, guzheng in meetings.
  const scene = !game || game.phase === 'ended' || game.phase === 'prologue' ? 'title' : 'meeting';
  useEffect(() => {
    audio.setScene(scene);
  }, [scene]);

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

  const start = (seed: string, endYear: EndYear) => {
    audio.play('turn');
    try {
      window.localStorage.setItem(END_YEAR_KEY, String(endYear));
    } catch {
      /* ignore */
    }
    setGame(newGame(seed || Date.now(), undefined, endYear));
    setStory(true);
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
    setStory(false);
    // Results for cards already answered do not need to be shown again.
    setAcked(Object.keys(g.resolved));
    setFlash(undefined);
    if (msg) setToast(msg);
  };

  const current = useMemo(() => {
    if (!game) return null;
    const id = game.hand.find((h) => !acked.includes(h));
    return id ? findEvent(id) ?? null : null;
  }, [game, acked]);

  const choose = (choiceId: string) => {
    if (!game || !current) return;
    const next = chooseOption(game, current.id, choiceId);
    if (next.vote) {
      audio.play('click');
      setGame(next);
      return;
    }
    settle(next);
  };

  const settle = (next: GameState) => {
    const item = next.pending[next.pending.length - 1];
    setFlash(item?.deltas);
    const total = Object.values(item?.deltas ?? {}).reduce((a, b) => a + (b ?? 0), 0);
    audio.play(next.phase === 'ended' ? 'end' : total >= 0 ? 'choose' : 'bad');
    setGame(next);
  };

  const vote = (mode: 'consensus' | 'force') => {
    if (!game?.vote) return;
    settle(resolveVote(game, mode));
  };

  const takeOffice = () => {
    if (!game) return;
    audio.play('turn');
    setAcked([]);
    setFlash(undefined);
    setGame(finishPrologue(game));
  };

  // Skip on the story panels skips 2012 too: the four cards take their historical answers and the term begins.
  const skipToOffice = () => {
    if (!game) return;
    audio.play('turn');
    setStory(false);
    setAcked([]);
    setFlash(undefined);
    setGame(skipPrologue(game));
  };

  const act = (next: GameState) => {
    if (!game || next === game) return;
    const item = next.pending[next.pending.length - 1];
    if (item) setToast(newsText(item));
    if (item?.deltas) setFlash(item.deltas);
    audio.play(item?.key.includes('fail') || item?.key.includes('backfire') ? 'bad' : 'choose');
    setGame(next);
  };
  const call = (b: BlocKey, a: PhoneAct) => game && act(phoneCall(game, b, a.kind, a.kind === 'deal' ? a.offer : a.kind === 'intel' ? a.target : undefined));
  const tap = () => game && act(wiretap(game));
  const install = (o: OrganKey) => game && act(appoint(game, o));
  const investigate = (b: BlocKey) => game && act(purge(game, b));
  const censor = (v: number) => game && setGame(setCensorship(game, v));
  const posture = (p: Posture) => game && setGame(setPosture(game, p));
  const focus = (b: BlocKey | null) => game && setGame(setDossierFocus(game, b));
  const appointHeir = (id: string) => game && act(nameHeir(game, id));
  const dropHeir = () => game && act(removeHeir(game));
  const foreign = (op: ForeignOp) => {
    if (!game) return;
    const next = foreignAction(game, op);
    if (op.kind === 'tone') setGame(next);
    else act(next);
  };
  const straitAct = (id: string) => game && act(takeStraitAction(game, id));
  const ndrc = (next: GameState, announce?: boolean) => game && (announce ? act(next) : next !== game && setGame(next));
  const province = (next: GameState, quiet?: boolean) => game && (quiet ? next !== game && setGame(next) : act(next));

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
    if (next.report) setTicker(withHeadlines(next, next.report.news.filter((n) => n.kind !== 'axes').map(newsText)));
    setAcked([]);
    setGame(next);
    if (next.phase === 'ended') audio.play('end');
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

  const brand = (
    <div className="brand">
      <span className="brand-star" aria-hidden>
        ★
      </span>
      <span className="brand-name">{t('gameTitle')}</span>
    </div>
  );
  const dateBlock = game && (
    <div className="date">
      <strong>{game.turn < 0 ? '2012' : dateLabel(turnToDate(Math.min(game.turn, finalTurn(game))).year, turnToDate(Math.min(game.turn, finalTurn(game))).quarter)}</strong>
      <div className="progress" aria-hidden>
        <div style={{ width: `${Math.max(0, Math.min(100, (game.turn / finalTurn(game)) * 100))}%` }} />
      </div>
      <small>
        {START_YEAR} → {endYearOf(game)}
      </small>
    </div>
  );
  const tools = (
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
  );
  const header = (
    <header className="topbar">
      {brand}
      {dateBlock}
      {tools}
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
          endYear={savedEndYear()}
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
  const result =
    current && game.resolved[current.id]
      ? {
          choiceId: game.resolved[current.id],
          deltas: game.pending.find((p) => p.key === current.id)?.deltas,
          outcome: game.outcomes[current.id],
          passage: game.phase === 'prologue' ? undefined : game.passage[current.id],
        }
      : null;
  const prologue = game.phase === 'prologue';
  // The quarter board folds the header into its left column (title, tools, date), so the meters can sit at the very top.
  const withLine = !showEnd && game.phase !== 'plan' && !prologue;

  if (prologue && story) {
    return (
      <div className="app">
        {header}
        <PrologueStory onDone={() => setStory(false)} onSkip={skipToOffice} />
        <Toast message={toast} onDone={() => setToast(null)} />
      </div>
    );
  }

  return (
    <div className="app">
      {!withLine && header}
      {/* In the quarter board the meters sit in the centre column (see .board > .dashboard), so both side columns start at the top. */}
      {!showEnd && prologue && (
        <div className="dashboard">
          <MeterBar meters={game.meters} flash={flash} />
          {!prologue && <StatusStrip state={game} />}
        </div>
      )}
      {showEnd ? (
        <EndScreen
          state={game}
          newly={newly}
          unlocked={unlocked}
          onRestart={() => {
            setGame(null);
            setTicker([]);
          }}
          onContinue={() => {
            setGame(continueTo2035(game));
            setNewly([]);
          }}
        />
      ) : (
        <main className={`board ${prologue ? 'prologue' : 'with-line'} ${lineOpen ? '' : 'line-folded'}`}>
          {!prologue && (
            <div className="dashboard">
              <MeterBar meters={game.meters} flash={flash} />
              <StatusStrip state={game} />
            </div>
          )}
          {!prologue && (
            <aside className="side-line" aria-label={t('tabLine')}>
              <header className="side-head">
                {brand}
                {tools}
              </header>
              <div className="panel date-panel">
                {dateBlock}
                <button className="btn small line-toggle" aria-expanded={lineOpen} onClick={() => {
                    setLineOpen(!lineOpen);
                    // On a phone Your Line sits under the card, so bring it into view when it opens.
                    if (!lineOpen) requestAnimationFrame(() => document.querySelector('.side-line .axes-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
                  }}>
                  {t('tabLine')} <span lang="zh">路线</span> {lineOpen ? '▴' : '▾'}
                </button>
              </div>
              <AxesPanel state={game} showWorld={false} />
              {current?.saying && (
                <div className="panel line-saying">
                  <SayingBlock id={current.saying} />
                </div>
              )}
            </aside>
          )}
          <div className="stage">
            {prologue && (
              <div className="panel prologue-intro">
                <span className="eyebrow">
                  {L().meetings.prologue.name} · <span lang="zh">{L().meetings.prologue.cn}</span>
                </span>
                <h2>{t('prologueTitle')}</h2>
                <p className="small">{t('prologueIntro')}</p>
              </div>
            )}
            {current ? (
              <EventCard key={current.id} ev={current} showSaying={prologue} state={game} index={cardIndex} total={game.hand.length} result={result} onChoose={choose} onNext={nextCard} />
            ) : prologue ? (
              <div className="panel quarter-done">
                <ComicPanel
                  index={L().prologue.length - 1}
                  label={`${L().prologue[L().prologue.length - 1].year}: ${L().prologue[L().prologue.length - 1].title}`}
                  caption={L().prologue[L().prologue.length - 1].caption}
                />
                <h2>{L().prologue[L().prologue.length - 1].year}</h2>
                <p>{L().prologue[L().prologue.length - 1].text}</p>
                <button className="btn primary big" onClick={takeOffice} autoFocus>
                  {t('beginTerm')}
                </button>
              </div>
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
          {!prologue && (
            <aside className="side">
              <Sidebar
                state={game}
                onCall={call}
                onTap={tap}
                onCensorship={censor}
                onPosture={posture}
                onName={appointHeir}
                onRemove={dropHeir}
                onFocus={focus}
                onStrike={investigate}
                onAppoint={install}
                onForeign={foreign}
                onStrait={straitAct}
                onNdrc={ndrc}
                onProvince={province}
              />
            </aside>
          )}
        </main>
      )}
      {!showEnd && <Ticker items={ticker} />}
      {game.report && <ReportModal report={game.report} title={t('communique')} onClose={closeReport} />}
      {game.vote && game.phase === 'turn' && (
        <VoteModal state={game} onConsensus={() => vote('consensus')} onForce={() => vote('force')} onCancel={() => setGame(cancelVote(game))} />
      )}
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
