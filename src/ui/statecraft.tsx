// Panels for the v3 systems: information control, the Taiwan and US track, succession, dossiers and speeches.
import { BLOCS, POSTURES } from '../engine/types';
import type { BlocKey, GameState, Posture } from '../engine/types';
import { canNameHeir, canRemoveHeir, censorshipRange, dossierAccess, heirChoices, nextNoteIn, notesOpen, publicEntries, strikeRisks } from '../engine/statecraft';
import type { DossierSection } from '../engine/statecraft';
import { heirCandidate } from '../content/heirs';
import { CharacterFace } from './Portrait';
import { Collapsible } from './Collapsible';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { canPurge, purgeChance } from '../engine/game';
import { DOSSIER, INFO, SUCCESSION } from '../content/statecraft';
import { CAPITAL } from '../content/politics';
import type { SpeechOccasion } from '../content/speeches';
import { L, fmt, t } from '../i18n';
import { agendaId, grudgeTarget } from '../engine/intrigue';
import { AgendaTip } from './phone';
import { BLOC_COLOR, blocName } from './components';

const r = Math.round;

export function Bar({ value, tone, label }: { value: number; tone: string; label: string }) {
  return (
    <div className="sc-bar" role="meter" aria-label={label} aria-valuenow={r(value)} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${Math.max(2, value)}%`, background: tone }} />
    </div>
  );
}

export function hiddenWord(hidden: number): string {
  return hidden < 12 ? t('hiddenLow') : hidden < 35 ? t('hiddenMid') : t('hiddenHigh');
}

/** Censorship control. `value`/`range` let the plan screen hold its own pending value. */
export function InfoControl({
  state,
  value = state.censorship,
  range = censorshipRange(state),
  step = INFO.step,
  onChange,
  foldId,
}: {
  state: GameState;
  value?: number;
  range?: [number, number];
  step?: number;
  onChange?: (v: number) => void;
  /** When set, the block folds (starts closed) and remembers its state under this id. */
  foldId?: string;
}) {
  const [lo, hi] = range;
  const body = (
    <>
      <div className="sc-slider">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          disabled={!onChange || lo === hi}
          aria-label={t('censorship')}
          onChange={(e) => onChange?.(Math.max(lo, Math.min(hi, Number(e.target.value))))}
        />
        <div className="sc-window" style={{ left: `${lo}%`, width: `${hi - lo}%` }} aria-hidden />
      </div>
      <p className="small" title={t('hiddenHint')}>
        {t('hiddenProblems')}: <strong className={state.hidden >= 35 ? 'warn' : ''}>{hiddenWord(state.hidden)}</strong>
      </p>
    </>
  );
  if (foldId)
    return (
      <Collapsible id={foldId} title={t('censorship')} cn="舆论管控" aside={<strong className="sc-num">{value}</strong>} note={t('censorshipNote', { step })}>
        {body}
      </Collapsible>
    );
  return (
    <div className="sc-block">
      <h4>
        {t('censorship')} <span lang="zh">舆论管控</span> <strong className="sc-num">{value}</strong>
      </h4>
      <p className="small muted">{t('censorshipNote', { step })}</p>
      {body}
    </div>
  );
}

export function StraitControl({
  state,
  posture = state.strait.posture,
  onPosture,
}: {
  state: GameState;
  posture?: Posture;
  onPosture?: (p: Posture) => void;
}) {
  const p = L().postures;
  return (
    <div className="sc-block">
      <h4>
        {t('straitTitle')} <span lang="zh">台海</span>
      </h4>
      <p className="small muted">{t('straitNote')}</p>
      <div className="sc-row">
        <span>{t('tension')}</span>
        <Bar value={state.strait.tension} tone="#b8281e" label={t('tension')} />
        <strong>{r(state.strait.tension)}</strong>
      </div>
      <div className="sc-row">
        <span>{t('deterrence')}</span>
        <Bar value={state.strait.deterrence} tone="#3c5a2a" label={t('deterrence')} />
        <strong>{r(state.strait.deterrence)}</strong>
      </div>
      <div className="sc-postures" role="radiogroup" aria-label={t('posture')}>
        {POSTURES.map((k) => (
          <button
            key={k}
            role="radio"
            aria-checked={posture === k}
            className={`btn tiny ${posture === k ? 'on' : ''}`}
            disabled={!onPosture}
            title={p[k].desc}
            onClick={() => onPosture?.(k)}
          >
            {p[k].name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SuccessionControl({
  state,
  onName,
  onRemove,
}: {
  state: GameState;
  onName?: (id: string) => void;
  onRemove?: () => void;
}) {
  const sc = state.succession;
  const [picking, setPicking] = useState(false);
  const heirText = L().heirs;
  const named = heirCandidate(sc.heirId);
  const status =
    sc.status === 'named' && sc.heirBloc
      ? t('successionNamed', { heir: named ? heirText[named.id].name : '', bloc: blocName(sc.heirBloc), power: r(sc.heirPower) })
      : sc.status === 'removed'
        ? t('successionRemoved')
        : t('successionOpen');
  return (
    <div className="sc-block">
      <h4>
        {t('successionTitle')} <span lang="zh">接班人</span>
      </h4>
      <p className="small">{status}</p>
      {sc.status !== 'named' && (
        <div className="sc-row">
          <span>{t('anxiety')}</span>
          <Bar value={sc.anxiety} tone="#c9962a" label={t('anxiety')} />
          <strong>{r(sc.anxiety)}</strong>
        </div>
      )}
      {sc.status === 'named' && named && (
        <>
          <HeirCard id={named.id} />
          <div className="sc-row">
            <span>{t('successionFollowing')}</span>
            <Bar value={sc.heirPower} tone={BLOC_COLOR[named.bloc]} label={t('successionFollowing')} />
            <strong>{r(sc.heirPower)}</strong>
          </div>
        </>
      )}
      {onName && sc.status !== 'named' && (
        <>
          <p className="small muted">{t('heirNote', { cost: SUCCESSION.nameCost })}</p>
          <button className="heir-slot" onClick={() => setPicking(true)}>
            <span className="heir-slot-face" aria-hidden>
              ?
            </span>
            <span>
              <strong>{t('heirSlot')}</strong>
              <small>{t('heirSlotHint', { n: heirChoices(state).length })}</small>
            </span>
          </button>
          {picking && (
            <HeirPicker
              state={state}
              onClose={() => setPicking(false)}
              onName={(id) => {
                setPicking(false);
                onName(id);
              }}
            />
          )}
        </>
      )}
      {onRemove && sc.status === 'named' && (
        <button className="btn tiny danger" disabled={!canRemoveHeir(state)} onClick={onRemove} title={t('removeNote', { cost: SUCCESSION.removeCost })}>
          {t('removeHeir')} (−{SUCCESSION.removeCost})
        </button>
      )}
    </div>
  );
}

function HeirPicker({ state, onName, onClose }: { state: GameState; onName: (id: string) => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('heirCandidates')} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal heir-picker" ref={ref} tabIndex={-1}>
        <header>
          <h2>
            {t('heirCandidates')} <span lang="zh">接班人</span>
          </h2>
          <p className="small muted">{t('heirNote', { cost: SUCCESSION.nameCost })}</p>
        </header>
        <ul className="heir-list">
          {heirChoices(state).map((c) => (
            <li key={c.id}>
              <HeirCard id={c.id}>
                <button className="btn tiny" disabled={!canNameHeir(state, c.id)} onClick={() => onName(c.id)}>
                  {t('nameThisHeir')} (−{SUCCESSION.nameCost})
                </button>
              </HeirCard>
            </li>
          ))}
        </ul>
        <footer>
          <span />
          <button className="btn" onClick={onClose}>
            {t('heirPickerClose')}
          </button>
        </footer>
      </div>
    </div>
  );
}

function HeirCard({ id, children }: { id: string; children?: ReactNode }) {
  const c = heirCandidate(id);
  const text = L().heirs[id];
  if (!c || !text) return null;
  return (
    <div className="heir-card">
      <CharacterFace id={id} traits={c.portrait} size={46} label={text.name} />
      <div className="heir-body">
        <div className="heir-head">
          <strong>{text.name}</strong> <span lang="zh">{text.cn}</span>
        </div>
        <div className="heir-meta">
          <i className="dot" style={{ background: BLOC_COLOR[c.bloc] }} aria-hidden /> {blocName(c.bloc)} · {text.tagline}
        </div>
        <p className="heir-bio">{text.bio}</p>
        {children}
      </div>
    </div>
  );
}

function fileWord(dirt: number): string {
  return dirt < DOSSIER.premature ? t('dossierThin') : dirt < 70 ? t('dossierSolid') : t('dossierThick');
}

export function DossierPanel({
  state,
  onFocus,
  onStrike,
}: {
  state: GameState;
  onFocus: (b: BlocKey | null) => void;
  onStrike: (b: BlocKey) => void;
}) {
  const [reading, setReading] = useState<BlocKey | null>(null);
  return (
    <section className="panel dossiers">
      <h3>
        {t('dossiers')} <span lang="zh">档案</span>
      </h3>
      <p className="small muted">{t('dossierNote')}</p>
      <ul className="dossier-list">
        {BLOCS.filter((b) => b !== 'xi').map((b) => {
          const dirt = state.blocs[b].dirt;
          const risks = strikeRisks(state, b);
          const warn = [risks.premature && t('strikeWarnPremature'), risks.tooSoon && t('strikeWarnSoon')].filter(Boolean).join(' ');
          const focused = state.dossierFocus === b;
          return (
            <li key={b} className={focused ? 'focused' : ''}>
              <div className="dossier-head">
                <button className="dossier-icon" onClick={() => setReading(b)} title={t('dossierOpen')} aria-label={`${t('dossierOpen')}: ${blocName(b)}`}>
                  📁
                </button>
                <i className="dot" style={{ background: BLOC_COLOR[b] }} aria-hidden />
                <strong>{blocName(b)}</strong>
                <span className={`small ${dirt < DOSSIER.premature ? 'muted' : ''}`}>{fileWord(dirt)}</span>
                <span className="small muted dossier-notes-count" title={t('dossierNotes')}>
                  📝 {Math.min(notesOpen(state, b), L().dossiers[b]?.notes.length ?? 0)}/{L().dossiers[b]?.notes.length ?? 0}
                </span>
              </div>
              <Bar value={dirt} tone="#6b4e2e" label={`${t('dossiers')}: ${blocName(b)}`} />
              <div className="bloc-actions">
                <button className={`btn tiny ${focused ? 'on' : ''}`} aria-pressed={focused} onClick={() => onFocus(focused ? null : b)} title={t('dossierFocus')}>
                  🔍 {t('dossierFocus')}
                </button>
                <button
                  className={`btn tiny danger ${warn ? 'risky' : ''}`}
                  disabled={!canPurge(state, b)}
                  onClick={() => onStrike(b)}
                  title={`${t('purgeNote', { cost: CAPITAL.purgeCost, chance: r(purgeChance(state, b) * 100) })}${warn ? ` ${warn}` : ''}`}
                >
                  {t('purge')} {state.organs.ccdi ? `${r(purgeChance(state, b) * 100)}%` : ''} {warn ? '⚠' : ''}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {reading && <DossierModal state={state} bloc={reading} onClose={() => setReading(null)} />}
    </section>
  );
}

function Redacted({ hint }: { hint: string }) {
  return (
    <div className="redacted">
      <span className="redact-bar" style={{ width: '92%' }} />
      <span className="redact-bar" style={{ width: '78%' }} />
      <span className="redact-bar" style={{ width: '85%' }} />
      <p className="small muted">{hint}</p>
    </div>
  );
}

const SEEN_KEY = 'xi-sim-notes-seen';
function readSeen(seed: number, bloc: BlocKey): number {
  try {
    const all = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '{}');
    return all.seed === seed ? Number(all[bloc] ?? 0) : 0;
  } catch {
    return 0;
  }
}
function writeSeen(seed: number, bloc: BlocKey, n: number) {
  try {
    const stored = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '{}');
    const all = stored.seed === seed ? stored : { seed };
    all[bloc] = Math.max(Number(all[bloc] ?? 0), n);
    localStorage.setItem(SEEN_KEY, JSON.stringify(all));
  } catch {
    /* storage unavailable: every note just shows as read */
  }
}

const LOCK_HINT: Record<DossierSection, 'dossierLockedFigures' | 'dossierLockedCases' | 'dossierLockedNotes'> = {
  figures: 'dossierLockedFigures',
  cases: 'dossierLockedCases',
  notes: 'dossierLockedNotes',
};

/** Military whispers and the rival in the provinces, both feeding coup risk. Hidden while both are quiet. */
export function IntrigueReadout({ state }: { state: GameState }) {
  const i = state.intrigue;
  const ui = L().intrigue;
  const rival = state.flags.includes('rival_rising') ? i?.rival ?? 0 : 0;
  if (!i || (i.unrest < 1 && rival < 1)) return null;
  return (
    <div className="intrigue-readout">
      <h4>
        {ui.intrigueTitle} <span lang="zh">小道消息</span>
      </h4>
      {i.unrest >= 1 && (
        <div className="sc-row">
          <span>{ui.unrestLabel}</span>
          <Bar value={i.unrest} tone="#3c5a2a" label={ui.unrestLabel} />
          <strong>{r(i.unrest)}</strong>
        </div>
      )}
      {rival >= 1 && (
        <div className="sc-row">
          <span>{ui.rivalLabel}</span>
          <Bar value={rival} tone="#8f1d14" label={ui.rivalLabel} />
          <strong>{r(rival)}</strong>
        </div>
      )}
      <p className="small muted">{ui.intrigueHint}</p>
    </div>
  );
}

/** The faction's secret aim this game, once the inspectors have worked it out (engine/intrigue.ts). */
export function agendaText(state: GameState, bloc: BlocKey): { name: string; desc: string } | null {
  const agenda = state.intrigue?.agendas[bloc];
  const def = L().intrigue.agendas[agendaId(agenda)];
  if (!def) return null;
  const target = grudgeTarget(agenda);
  const vars = { target: target ? blocName(target) : '' };
  return { name: fmt(def.name, vars), desc: fmt(def.desc, vars) };
}

function AgendaSection({ state, bloc }: { state: GameState; bloc: BlocKey }) {
  const known = state.intrigue?.known.includes(bloc);
  const a = known ? agendaText(state, bloc) : null;
  const ui = L().intrigue;
  return (
    <section className="dossier-agenda">
      <h3>
        {ui.agendaTitle} <span lang="zh">隐秘意图</span>
      </h3>
      {a ? (
        <p>
          <strong>{a.name}.</strong> {a.desc}
        </p>
      ) : (
        <Redacted hint={ui.agendaLocked} />
      )}
      <AgendaTip state={state} bloc={bloc} />
    </section>
  );
}

/** A faction's file, read in a folder. Sections open as evidence and investigations build up. */
export function DossierModal({ state, bloc, onClose }: { state: GameState; bloc: BlocKey; onClose: () => void }) {
  const file = L().dossiers[bloc];
  const access = dossierAccess(state, bloc);
  const fileRef = useRef<HTMLElement>(null);
  useEffect(() => {
    fileRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const openNotes = Math.min(notesOpen(state, bloc), file?.notes.length ?? 0);
  // Notes opened since you last read this file are marked new. Remembered per game, in this browser only.
  const [seenNotes] = useState(() => readSeen(state.seed, bloc));
  useEffect(() => writeSeen(state.seed, bloc, openNotes), [state.seed, bloc, openNotes]);
  if (!file) return null;
  const dirt = state.blocs[bloc].dirt;
  const n = state.investigations?.[bloc] ?? 0;
  const figures = publicEntries(state, file.figures);
  const cases = publicEntries(state, file.cases);
  const notes = file.notes.slice(0, openNotes);
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={file.codename} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <article className="dossier-file" ref={fileRef} tabIndex={-1}>
        <div className="dossier-tab" aria-hidden>
          {blocName(bloc)}
        </div>
        <header>
          <span className="dossier-stamp" lang="zh">
            绝密 <small>{t('dossierStamp')}</small>
          </span>
          <p className="dossier-code">{file.codename}</p>
          <h2>{blocName(bloc)}</h2>
          <div className="sc-row">
            <span>{t('dossierEvidence')}</span>
            <Bar value={dirt} tone="#6b4e2e" label={t('dossierEvidence')} />
            <strong>{fileWord(dirt)}</strong>
          </div>
          <p className="small">{t('dossierInvestigations', { n })}</p>
        </header>
        <section>
          <h3>{t('dossierOverview')}</h3>
          <p>{file.overview}</p>
        </section>
        <section>
          <h3>{t('dossierFigures')}</h3>
          {access.figures ? (
            <ul>{figures.map((f, i) => <li key={i}>{f.text}</li>)}</ul>
          ) : (
            <Redacted hint={t(LOCK_HINT.figures)} />
          )}
        </section>
        <section>
          <h3>{t('dossierCases')}</h3>
          {!access.cases ? (
            <Redacted hint={t(LOCK_HINT.cases)} />
          ) : cases.length ? (
            <ul className="dossier-cases">{cases.map((c, i) => <li key={i}>{c.text}</li>)}</ul>
          ) : (
            <p className="small muted">{t('dossierNothingYet')}</p>
          )}
        </section>
        {bloc !== 'xi' && bloc !== 'elders' && <AgendaSection state={state} bloc={bloc} />}
        <section>
          <h3>{t('dossierNotes')}</h3>
          {access.notes ? (
            <>
              <p className="small muted">{t('dossierNotesCount', { open: openNotes, total: file.notes.length })}</p>
              <ol className="dossier-notes">
                {notes.map((x, i) => (
                  <li key={i} className={i >= seenNotes ? 'fresh' : ''}>
                    <span className="note-label">
                      {t('dossierNoteLabel', { n: i + 1 })}
                      {i >= seenNotes && <b className="note-new">{t('dossierNotesNew')}</b>}
                    </span>
                    {x}
                  </li>
                ))}
              </ol>
              {notes.length < file.notes.length ? (
                <Redacted hint={t('dossierNotesMore', { k: file.notes.length - notes.length, q: Math.max(1, Math.ceil((nextNoteIn(state, bloc) ?? 0) / (state.organs.ccdi ? DOSSIER.sweep + DOSSIER.focus : DOSSIER.focusNoCcdi))) })} />
              ) : (
                <p className="small muted">{t('dossierNotesDone')}</p>
              )}
            </>
          ) : (
            <Redacted hint={t(LOCK_HINT.notes)} />
          )}
        </section>
        <footer>
          <p className="small muted">{t('dossierSourcing')}</p>
          <button className="btn" onClick={onClose}>
            {t('dossierClose')}
          </button>
        </footer>
      </article>
    </div>
  );
}

/** Taiwan, censorship and succession together, for the quarter sidebar. */
export function StatecraftPanel({
  state,
  onCensorship,
  onPosture,
  onName,
  onRemove,
}: {
  state: GameState;
  onCensorship: (v: number) => void;
  onPosture: (p: Posture) => void;
  onName: (id: string) => void;
  onRemove: () => void;
}) {
  return (
    <section className="panel statecraft">
      <InfoControl state={state} onChange={onCensorship} />
      <StraitControl state={state} onPosture={onPosture} />
      <SuccessionControl state={state} onName={onName} onRemove={onRemove} />
    </section>
  );
}

export function SpeechPicker({ occasion, value, onChange }: { occasion: SpeechOccasion; value: string; onChange: (id: string) => void }) {
  return (
    <div className="sc-block speech-picker">
      <h4>
        {t('speechTitle')} <span lang="zh">讲话</span>
      </h4>
      <p className="small muted">{t('speechNote')}</p>
      <div className="speech-options" role="radiogroup" aria-label={t('speechTitle')}>
        {occasion.options.map((f) => (
          <button key={f.id} role="radio" aria-checked={value === f.id} className={`speech-option ${value === f.id ? 'on' : ''}`} onClick={() => onChange(f.id)}>
            <span lang="zh" className="speech-cn">
              {f.cn}
            </span>
            <span className="speech-en">“{f.en}”</span>
            <small>
              {f.year} · {f.occasion}
            </small>
          </button>
        ))}
      </div>
    </div>
  );
}
