// The Provinces panel: a coloured map, a card per province, appointments, inspections, the issues desk,
// and the dials for the centre against the regions.
import { useState } from 'react';
import { BLOCS } from '../engine/types';
import type { BlocKey, GameState, NewsItem } from '../engine/types';
import {
  SECURITY_LEVELS, appointCost, appointSecretary, bossOf, canAppointSecretary, canInspect, canRespond, canSetShowcase, dialRange,
  growthRate, inspect, inspectCost, localDebt, postsByBloc, prov, reserveCadres, resolveIssue, responseCost, setFiscal, setHongKong,
  setOrders, setSecurity, setShowcase, togglePoverty,
} from '../engine/provinces';
import type { FrontierKey, Issue, ProvinceKey, ResponseKey, ShowcaseKey } from '../engine/provinces';
import { PROV, PROVINCES, PROVINCE_DEFS, RESPONSES, SHOWCASES, cadrePortrait } from '../content/provinces';
import { CHINA_VIEWBOX, OTHER_PATHS, PROVINCE_LABELS, PROVINCE_PATHS } from '../content/chinamap';
import { L, fmt } from '../i18n';
import { BLOC_COLOR, blocName, standingColor } from './components';
import { Portrait } from './Portrait';
import { Bar } from './statecraft';

const r = Math.round;
const P = () => L().provinces;
const U = () => L().provinces.ui;
export const placeName = (p: string) => P().names[p]?.[0] ?? p;
export const cadreName = (id: string) => L().heirs[id]?.name ?? id;

type View = 'stability' | 'growth' | 'debt' | 'faction';
const VIEWS: View[] = ['stability', 'growth', 'debt', 'faction'];
const VIEW_LABEL: Record<View, keyof ReturnType<typeof U>> = { stability: 'viewStability', growth: 'viewGrowth', debt: 'viewDebt', faction: 'viewFaction' };

/** Whether the true figures are known (inspected in the last year). */
function verified(state: GameState, p: ProvinceKey): boolean {
  const at = prov(state).inspected[p];
  return at !== undefined && state.turn - at < 4;
}

function shownGrowth(state: GameState, p: ProvinceKey): number {
  const pr = prov(state).map[p];
  return verified(state, p) ? pr.growth : Math.min(100, pr.growth + pr.gap);
}

function fill(state: GameState, p: ProvinceKey, view: View): string {
  const pr = prov(state).map[p];
  switch (view) {
    case 'stability':
      return standingColor(pr.stability);
    case 'growth':
      return standingColor((shownGrowth(state, p) - 30) * 2);
    case 'debt':
      return standingColor(100 - pr.debt);
    case 'faction':
      return BLOC_COLOR[bossOf(state, p).bloc];
  }
}

function issueName(issue: Issue): string {
  return P().issues[issue.kind]?.name ?? issue.kind;
}

function responseText(kind: string, resp: string) {
  return (kind === 'epidemic' ? P().responsesEpidemic[resp] : undefined) ?? P().responses[resp];
}

/** News lines for provincial play. */
export function provinceNewsText(item: NewsItem): string | null {
  if (!item.key.startsWith('prov_')) return null;
  const d = item.data ?? {};
  const kind = String(d.kind ?? '');
  const fixed = P().fixed[String(d.issue)];
  const vars = {
    place: placeName(String(d.province ?? '')),
    issue: P().issues[kind]?.name.toLowerCase() ?? kind,
    response: P().responseVerb[String(d.response)] ?? String(d.response ?? ''),
    boss: d.boss ? cadreName(String(d.boss)) : '',
    old: d.old ? cadreName(String(d.old)) : '',
    bloc: d.bloc ? blocName(d.bloc as BlocKey) : '',
    gap: Number(d.gap ?? 0).toFixed(1),
    showcase: d.showcase ? P().showcases[String(d.showcase)]?.name ?? '' : '',
  };
  if (item.key === 'prov_issue' && fixed) return fixed;
  if (item.key === 'prov_response') {
    const line = fmt(P().news[d.standing ? 'prov_response_standing' : 'prov_response'], vars);
    return fixed && d.standing ? `${fixed} ${line}` : line;
  }
  return fmt(P().news[item.key] ?? item.key, vars);
}

// ------------------------------------------------------------------ map

function ProvinceMap({ state, view, selected, onSelect }: { state: GameState; view: View; selected: ProvinceKey | null; onSelect: (p: ProvinceKey) => void }) {
  const ps = prov(state);
  const troubled = new Set(ps.issues.map((i) => i.province));
  return (
    <svg className="china-map" viewBox={CHINA_VIEWBOX} role="group" aria-label={U().title}>
      <path d={OTHER_PATHS.taiwan} className="land-other-cn" />
      <path d={OTHER_PATHS.macau} className="land-other-cn" />
      {PROVINCES.map((p) => (
        <path
          key={p}
          d={PROVINCE_PATHS[p]}
          fill={fill(state, p, view)}
          className={`prov ${selected === p ? 'sel' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={placeName(p)}
          onClick={() => onSelect(p)}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelect(p))}
        >
          <title>{placeName(p)}</title>
        </path>
      ))}
      {PROVINCES.filter((p) => p === 'hongkong' || troubled.has(p) || ps.map[p].strongman).map((p) => {
        const [x, y] = PROVINCE_LABELS[p];
        const mark = troubled.has(p) ? '!' : ps.map[p].strongman ? '★' : '';
        return (
          <g key={p} className={`prov-mark ${troubled.has(p) ? 'trouble' : ''}`} transform={`translate(${x} ${y})`} onClick={() => onSelect(p)} aria-hidden>
            <circle r={mark ? 6 : 3.5} />
            {mark && <text dy={2.4}>{mark}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function Legend({ view }: { view: View }) {
  if (view === 'faction') {
    return (
      <ul className="map-key">
        {BLOCS.map((b) => (
          <li key={b}>
            <i style={{ background: BLOC_COLOR[b] }} aria-hidden />
            {blocName(b)}
          </li>
        ))}
      </ul>
    );
  }
  const [lo, hi] = view === 'debt' ? [U().legendDebtHigh, U().legendDebtLow] : [U().legendLow, U().legendHigh];
  return (
    <div className="map-legend" aria-hidden>
      <span>{lo}</span>
      <i style={{ background: `linear-gradient(90deg, ${standingColor(0)}, ${standingColor(50)}, ${standingColor(100)})` }} />
      <span>{hi}</span>
    </div>
  );
}

// ------------------------------------------------------------------ issue responses

function IssueRow({ state, issue, onAct, showPlace }: { state: GameState; issue: Issue; onAct: (s: GameState) => void; showPlace?: boolean }) {
  const fixed = P().fixed[issue.id];
  return (
    <li className="prov-issue">
      <strong>
        {showPlace && `${placeName(issue.province)} · `}
        {issueName(issue)}
      </strong>
      <p className="small">{fixed ?? P().issues[issue.kind]?.desc}</p>
      <div className="sc-actions">
        {(RESPONSES[issue.kind] as readonly ResponseKey[]).map((resp) => {
          const text = responseText(issue.kind, resp);
          const cost = responseCost(issue.kind, resp);
          return (
            <button key={resp} className="btn tiny" title={text?.desc} disabled={!canRespond(state, issue.id, resp)} onClick={() => onAct(resolveIssue(state, issue.id, resp))}>
              {text?.name}
              {cost ? ` (−${cost})` : ''}
            </button>
          );
        })}
      </div>
    </li>
  );
}

// ------------------------------------------------------------------ province card

function ProvinceCard({ state, p, onAct }: { state: GameState; p: ProvinceKey; onAct: (s: GameState) => void }) {
  const ps = prov(state);
  const pr = ps.map[p];
  const def = PROVINCE_DEFS[p];
  const boss = bossOf(state, p);
  const [picking, setPicking] = useState(false);
  const truth = verified(state, p);
  const issues = ps.issues.filter((i) => i.province === p);
  const [name, cn] = P().names[p];
  return (
    <div className="prov-card">
      <header>
        <strong>{name}</strong> <span lang="zh">{cn}</span>
        <span className="small muted"> · {P().zones[def.zone]}</span>
        {def.key && (
          <span className="prov-key" title={U().keyPostHint}>
            {U().keyPost}
          </span>
        )}
      </header>
      <div className="prov-boss">
        <Portrait traits={cadrePortrait(boss)} size={40} label={cadreName(boss.id)} />
        <div>
          <span className="small muted">{p === 'hongkong' ? U().hkBoss : U().secretary}</span>
          <div>
            <strong>{cadreName(boss.id)}</strong> <span lang="zh">{L().heirs[boss.id]?.cn}</span>
          </div>
          <div className="small">
            <i className="dot" style={{ background: BLOC_COLOR[boss.bloc] }} aria-hidden /> {blocName(boss.bloc)} · {fmt(U().tenure, { n: pr.tenure })}
            {pr.strongman && (
              <span className="prov-strongman" title={U().strongmanHint}>
                {' '}
                ★ {U().strongman}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="sc-row">
        <span>{U().growth}</span>
        <Bar value={shownGrowth(state, p)} tone="#3c7a3a" label={U().growth} />
        <strong>{growthRate(shownGrowth(state, p))}%</strong>
      </div>
      {p !== 'hongkong' && <p className="small muted prov-truth">{truth ? fmt(U().trueRate, { t: growthRate(pr.growth) }) : U().unverified}</p>}
      <div className="sc-row">
        <span>{U().debt}</span>
        <Bar value={pr.debt} tone="#9a5a1a" label={U().debt} />
        <strong>{r(pr.debt)}</strong>
      </div>
      <div className="sc-row">
        <span>{U().stability}</span>
        <Bar value={pr.stability} tone="#2b4a7a" label={U().stability} />
        <strong>{r(pr.stability)}</strong>
      </div>
      {pr.cult > 0 && (
        <div className="sc-row">
          <span>{U().cult}</span>
          <Bar value={pr.cult} tone="#b8860b" label={U().cult} />
          <strong>{r(pr.cult)}</strong>
        </div>
      )}
      <h5>{U().issuesHere}</h5>
      {issues.length ? (
        <ul className="prov-issues">
          {issues.map((i) => (
            <IssueRow key={i.id} state={state} issue={i} onAct={onAct} />
          ))}
        </ul>
      ) : (
        <p className="small muted">{U().noIssues}</p>
      )}
      <div className="sc-actions">
        <button className="btn tiny" disabled={!canAppointSecretary(state, p)} onClick={() => setPicking((v) => !v)}>
          {U().replace} (−{appointCost(state, p)})
        </button>
        {p !== 'hongkong' && (
          <button className="btn tiny" disabled={!canInspect(state, p)} onClick={() => onAct(inspect(state, p))}>
            {U().inspect} (−{inspectCost(state)})
          </button>
        )}
      </div>
      <p className="small muted">
        {fmt(U().replaceHint, { n: ps.appointments, cost: appointCost(state, p) })} {fmt(U().inspectHint, { n: ps.inspections, cost: inspectCost(state) })}
      </p>
      {picking && (
        <ul className="cadre-list" aria-label={U().pickCadre}>
          {reserveCadres(state).map((c) => (
            <li key={c.id}>
              <Portrait traits={cadrePortrait(c)} size={28} label={cadreName(c.id)} />
              <span>
                <strong>{cadreName(c.id)}</strong>
                <span className="small">
                  {' '}
                  <i className="dot" style={{ background: BLOC_COLOR[c.bloc] }} aria-hidden /> {blocName(c.bloc)}
                </span>
              </span>
              <button
                className="btn tiny"
                disabled={!canAppointSecretary(state, p, c.id)}
                onClick={() => {
                  setPicking(false);
                  onAct(appointSecretary(state, p, c.id));
                }}
              >
                {U().post}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ dials

function Dial({ title, cn, note, value, range, low, high, onChange }: {
  title: string; cn: string; note: string; value: number; range: [number, number]; low: string; high: string; onChange: (v: number) => void;
}) {
  const [lo, hi] = range;
  return (
    <div className="sc-block">
      <h4>
        {title} <span lang="zh">{cn}</span> <strong className="sc-num">{value}</strong>
      </h4>
      <p className="small muted">{note}</p>
      <div className="sc-slider">
        <input type="range" min={0} max={100} value={value} disabled={lo === hi} aria-label={title} onChange={(e) => onChange(Math.max(lo, Math.min(hi, Number(e.target.value))))} />
        <div className="sc-window" style={{ left: `${lo}%`, width: `${hi - lo}%` }} aria-hidden />
      </div>
      <div className="dial-ends small muted" aria-hidden>
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ panel

export function ProvincesPanel({ state, onAct, onSet }: { state: GameState; onAct: (s: GameState) => void; onSet: (s: GameState) => void }) {
  const ps = prov(state);
  const [view, setView] = useState<View>('stability');
  const [selected, setSelected] = useState<ProvinceKey | null>(null);
  const posts = postsByBloc(state);
  const u = U();
  return (
    <section className="panel statecraft provinces">
      <h3>
        {u.title} <span lang="zh">地方</span>
      </h3>
      <div className="sc-block">
        <p className="small muted">{u.note}</p>
        <div className="seg prov-views" role="radiogroup" aria-label={u.title}>
          {VIEWS.map((v) => (
            <button key={v} role="radio" aria-checked={view === v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>
              {u[VIEW_LABEL[v]]}
            </button>
          ))}
        </div>
        <ProvinceMap state={state} view={view} selected={selected} onSelect={(p) => setSelected((cur) => (cur === p ? null : p))} />
        <Legend view={view} />
        <label className="prov-select small">
          <select value={selected ?? ''} onChange={(e) => setSelected((e.target.value || null) as ProvinceKey | null)}>
            <option value="">{u.choose}</option>
            {[...PROVINCES].sort((a, b) => placeName(a).localeCompare(placeName(b))).map((p) => (
              <option key={p} value={p}>
                {placeName(p)}
                {ps.issues.some((i) => i.province === p) ? ' !' : ''}
              </option>
            ))}
          </select>
        </label>
        {selected && <ProvinceCard state={state} p={selected} onAct={onAct} />}
      </div>

      <div className="sc-block">
        <h4>
          {u.issuesTitle} <span lang="zh">维稳</span>
        </h4>
        {ps.issues.length ? (
          <ul className="prov-issues">
            {ps.issues.map((i) => (
              <IssueRow key={i.id} state={state} issue={i} onAct={onAct} showPlace />
            ))}
          </ul>
        ) : (
          <p className="small muted">{u.issuesNone}</p>
        )}
        <p className="small muted">{u.issuesNote}</p>
        <div className="prov-orders">
          <span className="small">{u.ordersUnrest}</span>
          <div className="seg" role="radiogroup" aria-label={u.ordersUnrest}>
            {(['concede', 'arrest', 'censor'] as const).map((o) => (
              <button key={o} role="radio" aria-checked={ps.orders.unrest === o} className={ps.orders.unrest === o ? 'on' : ''} onClick={() => onSet(setOrders(state, { unrest: o }))}>
                {P().responses[o].name}
              </button>
            ))}
          </div>
          <span className="small">{u.ordersCrisis}</span>
          <div className="seg two" role="radiogroup" aria-label={u.ordersCrisis}>
            {(['mobilize', 'coverup'] as const).map((o) => (
              <button key={o} role="radio" aria-checked={ps.orders.crisis === o} className={ps.orders.crisis === o ? 'on' : ''} onClick={() => onSet(setOrders(state, { crisis: o }))}>
                {P().responses[o].name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sc-block">
        <h4>
          {u.postsTitle} <span lang="zh">人事</span>
        </h4>
        <div className="prov-posts" aria-label={u.postsTitle}>
          {BLOCS.filter((b) => posts[b]).map((b) => (
            <span key={b} style={{ flex: posts[b], background: BLOC_COLOR[b] }} title={`${blocName(b)}: ${posts[b]}`}>
              {posts[b]}
            </span>
          ))}
        </div>
        <p className="small muted">{u.keyPostHint}</p>
      </div>

      <Dial
        title={u.fiscalTitle}
        cn="央地财权"
        note={u.fiscalNote}
        value={ps.fiscal}
        range={dialRange(state, ps.fiscal, ps.fiscalSet)}
        low={u.fiscalLow}
        high={u.fiscalHigh}
        onChange={(v) => onSet(setFiscal(state, v))}
      />
      <div className="sc-row">
        <span>{u.localDebt}</span>
        <Bar value={localDebt(state)} tone="#9a5a1a" label={u.localDebt} />
        <strong>{r(localDebt(state))}</strong>
      </div>

      <Dial
        title={u.hkTitle}
        cn="香港"
        note={u.hkNote}
        value={ps.hongkong}
        range={dialRange(state, ps.hongkong, ps.hongkongSet)}
        low={u.hkLow}
        high={u.hkHigh}
        onChange={(v) => onSet(setHongKong(state, v))}
      />

      <div className="sc-block">
        <h4>
          {u.frontierTitle} <span lang="zh">边疆</span>
        </h4>
        <p className="small muted">{u.frontierNote}</p>
        {(['xinjiang', 'tibet'] as FrontierKey[]).map((f) => (
          <div key={f} className="prov-frontier">
            <span className="small">{placeName(f)}</span>
            <div className="seg" role="radiogroup" aria-label={placeName(f)}>
              {SECURITY_LEVELS.map((lv) => (
                <button key={lv} role="radio" aria-checked={ps.security[f] === lv} className={ps.security[f] === lv ? 'on' : ''} onClick={() => onSet(setSecurity(state, f, lv))}>
                  {u[lv]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="sc-block">
        <h4>
          {u.showcaseTitle} <span lang="zh">示范区</span>
        </h4>
        <p className="small muted">{fmt(u.showcaseNote, { cost: PROV.showcaseCost })}</p>
        <ul className="prov-showcases">
          {(Object.keys(SHOWCASES) as ShowcaseKey[]).map((k) => {
            const sc = P().showcases[k];
            return (
              <li key={k} className={ps.showcase === k ? 'on' : ''}>
                <span>
                  <strong>{sc.name}</strong> <span lang="zh">{sc.cn}</span>
                  <br />
                  <span className="small muted">{sc.desc}</span>
                </span>
                {ps.showcase === k ? (
                  <span className="small">✓</span>
                ) : (
                  <button className="btn tiny" disabled={!canSetShowcase(state, k)} onClick={() => onAct(setShowcase(state, k))}>
                    −{PROV.showcaseCost}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sc-block">
        <h4>
          {u.povertyTitle} <span lang="zh">脱贫攻坚</span>
        </h4>
        <p className="small muted">{fmt(u.povertyNote, { cost: PROV.povertyCost })}</p>
        <div className="sc-row">
          <span>{u.prosperity}</span>
          <Bar value={ps.prosperity} tone="#c8281e" label={u.prosperity} />
          <strong>{r(ps.prosperity)}</strong>
        </div>
        <button className={`btn tiny ${ps.poverty ? 'on' : ''}`} onClick={() => onSet(togglePoverty(state))}>
          {ps.poverty ? u.povertyStop : u.povertyOff}
        </button>
        {ps.poverty && <span className="small"> {u.povertyOn}</span>}
      </div>
    </section>
  );
}

/** Sidebar badge: trouble waiting, or posts to fill. */
export function provincesAlert(state: GameState): 'warn' | 'ready' | null {
  const ps = state.provinces;
  if (!ps) return null;
  if (ps.issues.length) return 'warn';
  return ps.appointments > 1 ? 'ready' : null;
}

