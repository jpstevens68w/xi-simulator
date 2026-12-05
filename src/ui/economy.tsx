// The National Development and Reform Commission panel: standing dials, big projects, hidden pressures and
// the interest groups behind them. All state changes go through src/engine/economy.ts.
import type { BlocKey, GameState } from '../engine/types';
import {
  canSetDial, debtLevel, demographicDrag, econ, launchProject, projectStatus, quartersLeft, resilience, setDumping,
  setGrowthTarget, setProperty, setStimulus, setYouthHidden, stimulusRange,
} from '../engine/economy';
import { GROWTH_TARGETS, GROWTH, INTEREST_GROUPS, PROJECTS, PROPERTY_LINES, SIDE_PROJECTS, STIMULUS, projectDef } from '../content/economy';
import type { InterestGroup } from '../content/economy';
import { perceivedAttitude } from '../engine/game';
import { turnToDate } from '../engine/calendar';
import { L, fmt } from '../i18n';
import { BLOC_COLOR, blocName } from './components';
import { Collapsible } from './Collapsible';

const r = Math.round;

function Bar({ value, tone, label }: { value: number; tone: string; label: string }) {
  return (
    <div className="sc-bar" role="meter" aria-label={label} aria-valuenow={r(value)} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${Math.max(2, Math.min(100, value))}%`, background: tone }} />
    </div>
  );
}

function ProjectRow({ state, id, onUpdate }: { state: GameState; id: string; onUpdate: (next: GameState, announce?: boolean) => void }) {
  const T = L().economy;
  const def = projectDef(id)!;
  const text = T.projectList[id as keyof typeof T.projectList];
  const status = projectStatus(state, id);
  const p = econ(state).projects[id];
  const active = state.phase === 'turn' || state.phase === 'plan';
  let note = '';
  if (status === 'building') note = fmt(T.building, { n: quartersLeft(state, id) });
  else if (status === 'done') note = p?.outcome === 'white_elephant' ? T.whiteElephant : T.done;
  else if (status === 'locked') note = fmt(T.lockedUntil, { year: turnToDate(def.from).year });
  else if (status === 'cooldown') note = T.cooldown;
  const canGo = active && (status === 'available' || status === 'poor');
  return (
    <li className={`ndrc-project ${status}`}>
      <div className="ndrc-project-head">
        <strong>{text.name}</strong>
        <span lang="zh" className="small muted">
          {text.cn}
        </span>
        {canGo ? (
          <button
            className="btn tiny"
            disabled={status !== 'available'}
            title={fmt(T.costCapital, { n: def.capital })}
            onClick={() => onUpdate(launchProject(state, id), true)}
          >
            {p ? T.launchAgain : T.launch} · {def.capital}
          </button>
        ) : (
          <span className={`small ${p?.outcome === 'white_elephant' ? 'warn' : 'muted'}`}>{note}</span>
        )}
      </div>
      <p className="small muted">{text.desc}</p>
    </li>
  );
}

export function NdrcPanel({
  state,
  onUpdate,
  embedded = false,
}: {
  state: GameState;
  /** Receives the next state. `announce` shows the news line as a toast. */
  onUpdate: (next: GameState, announce?: boolean) => void;
  embedded?: boolean;
}) {
  const T = L().economy;
  const e = econ(state);
  const active = state.phase === 'turn' || state.phase === 'plan';
  const [lo, hi] = stimulusRange(state);
  const targetOpen = canSetDial(state, 'target');
  const stimOpen = canSetDial(state, 'stimulus');
  const propOpen = canSetDial(state, 'property');
  const avg = e.yearGrowth.length ? Math.round((e.yearGrowth.reduce((a, b) => a + b, 0) / e.yearGrowth.length) * 10) / 10 : null;
  const fudged = e.growth - e.trueGrowth >= 0.2;
  const drag = demographicDrag(state);
  const ocWord = e.overcapacity < 45 ? T.overcapacityWords.low : e.overcapacity < 65 ? T.overcapacityWords.mid : T.overcapacityWords.high;
  const levWord = e.leverage < 55 ? T.levelWords.low : e.leverage < 75 ? T.levelWords.mid : T.levelWords.high;
  const big = PROJECTS.filter((p) => !SIDE_PROJECTS.includes(p.id));

  return (
    <section className={`panel statecraft ndrc ${embedded ? 'embedded' : ''}`}>
      <h3>
        {T.tab} <span lang="zh">发改委</span>
      </h3>
      <p className="small muted">
        {T.title} · <span lang="zh">{T.cn}</span>
      </p>

      <div className="sc-block ndrc-growth">
        <h4>
          {T.growthNow} <strong className="sc-num">{e.growth.toFixed(1)}%</strong>
        </h4>
        {fudged && (
          <p className="small">
            {fmt(T.growthReported, { g: e.growth.toFixed(1) })}. <span className="warn">{fmt(T.growthReal, { g: e.trueGrowth.toFixed(1) })}</span>
          </p>
        )}
        {avg !== null && <p className="small">{fmt(T.growthYear, { avg: avg.toFixed(1), t: GROWTH.target[e.target] })}</p>}
        <p className="small muted">{fmt(T.record, { hits: e.record.hits, misses: e.record.misses })}</p>
      </div>

      <Collapsible id="ndrc:dials" variant="group" title={T.dials}>
        <div className="sc-block">
          <h4>
            {T.target} <span lang="zh">{T.targetCn}</span>
          </h4>
          <p className="small muted">{T.targetNote}</p>
          <div className="sc-postures" role="radiogroup" aria-label={T.target}>
            {GROWTH_TARGETS.map((k) => (
              <button
                key={k}
                role="radio"
                aria-checked={e.target === k}
                className={`btn tiny ${e.target === k ? 'on' : ''}`}
                disabled={!targetOpen && e.target !== k}
                title={T.targets[k].desc}
                onClick={() => onUpdate(setGrowthTarget(state, k))}
              >
                {T.targets[k].name}
              </button>
            ))}
          </div>
          {active && !targetOpen && <p className="small muted">{T.targetLocked}</p>}
        </div>

        <div className="sc-block">
          <h4>
            {T.stimulus} <span lang="zh">{T.stimulusCn}</span> <strong className="sc-num">{e.stimulus}</strong>
          </h4>
          <p className="small muted">{fmt(T.stimulusNote, { low: STIMULUS.disciplineBelow, step: STIMULUS.step })}</p>
          <div className="sc-slider">
            <input
              type="range"
              min={0}
              max={100}
              step={STIMULUS.step}
              value={e.stimulus}
              disabled={!stimOpen}
              aria-label={T.stimulus}
              onChange={(ev) => onUpdate(setStimulus(state, Math.max(lo, Math.min(hi, Number(ev.target.value)))))}
            />
            {stimOpen && <div className="sc-window" style={{ left: `${lo}%`, width: `${hi - lo}%` }} aria-hidden />}
          </div>
        </div>

        <div className="sc-block">
          <h4>
            {T.property} <span lang="zh">{T.propertyCn}</span>
          </h4>
          <p className="small muted">{T.propertyNote}</p>
          <div className="sc-postures" role="radiogroup" aria-label={T.property}>
            {PROPERTY_LINES.map((k) => (
              <button
                key={k}
                role="radio"
                aria-checked={e.property === k}
                className={`btn tiny ${e.property === k ? 'on' : ''}`}
                disabled={!propOpen && e.property !== k}
                title={T.properties[k].desc}
                onClick={() => onUpdate(setProperty(state, k))}
              >
                {T.properties[k].name}
              </button>
            ))}
          </div>
          <p className="small">
            {T.leverage}: <strong className={e.leverage >= 75 ? 'warn' : ''}>{levWord}</strong>
          </p>
        </div>

        <div className="sc-block ndrc-pile">
          <h4>
            {T.pile} <span lang="zh">{T.pileCn}</span>
          </h4>
          <p className="small muted">{T.pileNote}</p>
          <p className="small">
            {T.pile}: <strong className={e.localDebt >= 45 ? 'warn' : ''}>{T.pileWords[debtLevel(e.localDebt)]}</strong>
          </p>
          <ul className="ndrc-projects">
            <ProjectRow state={state} id="debt_swap" onUpdate={onUpdate} />
          </ul>
        </div>

      </Collapsible>

      <Collapsible id="ndrc:projects" variant="group" title={T.projects} note={T.projectsNote}>
        <ul className="ndrc-projects">
          {big.map((p) => (
            <ProjectRow key={p.id} state={state} id={p.id} onUpdate={onUpdate} />
          ))}
        </ul>
      </Collapsible>

      <Collapsible id="ndrc:pressures" variant="group" title={T.pressures}>
        <div className="sc-block">
          <h4>
            {T.youth} <span lang="zh">{T.youthCn}</span>{' '}
            <strong className={`sc-num ${e.youth >= 18 ? 'warn' : ''}`}>{e.youthHidden ? '—' : `${e.youth.toFixed(1)}%`}</strong>
          </h4>
          <p className="small muted">{T.youthNote}</p>
          {e.youthHidden && <p className="small">{T.youthUnpublished}</p>}
          {active && (
            <div className="sc-actions">
              <button className="btn tiny" onClick={() => onUpdate(setYouthHidden(state, !e.youthHidden), true)}>
                {e.youthHidden ? T.youthShow : T.youthHide}
              </button>
            </div>
          )}
        </div>
        <div className="sc-block">
          <h4>
            {T.overcapacity} <span lang="zh">{T.overcapacityCn}</span>
          </h4>
          <p className="small muted">{T.overcapacityNote}</p>
          <div className="sc-row">
            <span>{ocWord}</span>
            <Bar value={e.overcapacity} tone="#8a6d3b" label={T.overcapacity} />
            <strong>{r(e.overcapacity)}</strong>
          </div>
          {active && (
            <div className="sc-actions">
              <button className={`btn tiny ${e.dumping ? 'on' : ''}`} aria-pressed={e.dumping} onClick={() => onUpdate(setDumping(state, !e.dumping))}>
                {e.dumping ? T.dumpOff : T.dumpOn}
              </button>
            </div>
          )}
        </div>
        <div className="sc-block">
          <h4>
            {T.demographics} <span lang="zh">{T.demographicsCn}</span>
          </h4>
          <p className="small muted">{T.demographicsNote}</p>
          <p className="small">{drag > 0 ? fmt(T.demographicsDrag, { n: drag.toFixed(1) }) : T.demographicsNone}</p>
          <ul className="ndrc-projects">
            <ProjectRow state={state} id="three_child" onUpdate={onUpdate} />
          </ul>
        </div>
        <div className="sc-block">
          <div className="sc-row" title={T.resilienceNote}>
            <span>{T.resilience}</span>
            <Bar value={resilience(state) * 125} tone="#3c5a2a" label={T.resilience} />
            <strong>{r(resilience(state) * 100)}%</strong>
          </div>
          <div className="sc-row">
            <span>{T.commonProsperity}</span>
            <Bar value={e.commonProsperity} tone="#b8281e" label={T.commonProsperity} />
            <strong>{r(e.commonProsperity)}</strong>
          </div>
        </div>

      </Collapsible>

      <Collapsible id="ndrc:groups" variant="group" title={T.groups} note={T.groupsNote}>
        <ul className="ndrc-groups">
          {(Object.keys(INTEREST_GROUPS) as InterestGroup[]).map((g) => {
            const bloc: BlocKey = INTEREST_GROUPS[g];
            const att = perceivedAttitude(state, bloc);
            const mid = (att.low + att.high) / 2;
            return (
              <li key={g}>
                <div className="bloc-head">
                  <i style={{ background: BLOC_COLOR[bloc] }} aria-hidden />
                  <strong>{T.groupList[g].name}</strong>
                  <span className="small muted">{blocName(bloc)}</span>
                </div>
                <p className="small muted">{T.groupList[g].wants}</p>
                <div className="att">
                  <div className="att-track">
                    <div className="att-zero" />
                    <div
                      className={`att-range ${mid < -20 ? 'hostile' : mid > 20 ? 'loyal' : ''}`}
                      style={{ left: `${(att.low + 100) / 2}%`, width: `${Math.max(2, (att.high - att.low) / 2)}%` }}
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Collapsible>
    </section>
  );
}
