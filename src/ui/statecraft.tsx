// Panels for the v3 systems: information control, the Taiwan and US track, succession, dossiers and speeches.
import { BLOCS, POSTURES } from '../engine/types';
import type { BlocKey, GameState, Posture } from '../engine/types';
import { canNameHeir, canRemoveHeir, censorshipRange, strikeRisks } from '../engine/statecraft';
import { canPurge, purgeChance } from '../engine/game';
import { DOSSIER, INFO, SUCCESSION } from '../content/statecraft';
import { CAPITAL } from '../content/politics';
import type { SpeechOccasion } from '../content/speeches';
import { L, t } from '../i18n';
import { BLOC_COLOR, blocName } from './components';

const r = Math.round;

function Bar({ value, tone, label }: { value: number; tone: string; label: string }) {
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
}: {
  state: GameState;
  value?: number;
  range?: [number, number];
  step?: number;
  onChange?: (v: number) => void;
}) {
  const [lo, hi] = range;
  return (
    <div className="sc-block">
      <h4>
        {t('censorship')} <span lang="zh">舆论管控</span> <strong className="sc-num">{value}</strong>
      </h4>
      <p className="small muted">{t('censorshipNote', { step })}</p>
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
  onName?: (b: BlocKey) => void;
  onRemove?: () => void;
}) {
  const sc = state.succession;
  const status =
    sc.status === 'named' && sc.heirBloc
      ? t('successionNamed', { bloc: blocName(sc.heirBloc), power: r(sc.heirPower) })
      : sc.status === 'removed'
        ? t('successionRemoved')
        : t('successionOpen');
  const candidates: BlocKey[] = ['xi', 'tuanpai', 'princelings', 'jiang'];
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
      {sc.status === 'named' && (
        <div className="sc-row">
          <span>{blocName(sc.heirBloc as BlocKey)}</span>
          <Bar value={sc.heirPower} tone={BLOC_COLOR[sc.heirBloc as BlocKey]} label={t('successionTitle')} />
          <strong>{r(sc.heirPower)}</strong>
        </div>
      )}
      {onName && sc.status !== 'named' && (
        <div className="sc-actions" title={t('heirNote', { cost: SUCCESSION.nameCost })}>
          <span className="small">{t('nameHeir')}:</span>
          {candidates.map((b) => (
            <button key={b} className="btn tiny" disabled={!canNameHeir(state)} onClick={() => onName(b)}>
              <i className="dot" style={{ background: BLOC_COLOR[b] }} aria-hidden /> {blocName(b)}
            </button>
          ))}
        </div>
      )}
      {onRemove && sc.status === 'named' && (
        <button className="btn tiny danger" disabled={!canRemoveHeir(state)} onClick={onRemove} title={t('removeNote', { cost: SUCCESSION.removeCost })}>
          {t('removeHeir')} (−{SUCCESSION.removeCost})
        </button>
      )}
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
                <i className="dot" style={{ background: BLOC_COLOR[b] }} aria-hidden />
                <strong>{blocName(b)}</strong>
                <span className={`small ${dirt < DOSSIER.premature ? 'muted' : ''}`}>{fileWord(dirt)}</span>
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
    </section>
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
  onName: (b: BlocKey) => void;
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
