// The Foreign Affairs panel: the world map first, then the tone dial, regional moves, ports, blocs,
// the United Nations and the axis of upheaval (the Russia line sits under Russia there).
import { globalSouthPush } from '../engine/hardline';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { REGIONS } from '../engine/types';
import type { GameState, NewsItem, RegionKey } from '../engine/types';
import {
  cooldownLeft, dip, leaseBlock, moveBlock, moveOdds, planToneRange, regionMoveBlock, regionMoveGain, russiaBlock, toneRange, unVotes,
} from '../engine/diplomacy';
import type { ForeignOp } from '../engine/diplomacy';
import { DIPLO, LEASES, MOVES, PARTNERS, PARTNER_PAYOFF, REGION_MOVES, REGION_MOVE_DEFS, RUSSIA_STANCES } from '../content/diplomacy';
import type { DiploSection, PartnerKey, RegionMove, RussiaStance } from '../content/diplomacy';
import { L, fmt, t } from '../i18n';
import { turnToDate } from '../engine/calendar';
import { WorldRegions, standingColor } from './components';
import { Collapsible } from './Collapsible';

const D = () => L().diplomacy;
const r = Math.round;

function Section({ title, cn, note, open = false, children }: { title: string; cn: string; note?: string; open?: boolean; children: ReactNode }) {
  return (
    <Collapsible id={`foreign:${cn}`} title={title} cn={cn} note={note} defaultOpen={open}>
      {children}
    </Collapsible>
  );
}

function costChips(capital?: number, economy?: number): string[] {
  const out: string[] = [];
  if (capital && capital < 0) out.push(fmt(D().costCapital, { n: -capital }));
  if (economy && economy < 0) out.push(fmt(D().costEconomy, { n: -economy }));
  if (economy && economy > 0) out.push(fmt(D().costEconomy, { n: `+${economy}` }));
  return out;
}

function blockWord(block: string | null, state: GameState, id?: string): string | null {
  switch (block) {
    case 'done':
      return D().done;
    case 'cooldown':
      return fmt(D().cooldown, { n: id ? cooldownLeft(state, id) : 0 });
    case 'year':
      return D().notYet;
    case 'slot':
      return D().slotUsed;
    case 'capital':
      return D().noCapital;
    default:
      return null;
  }
}

/** One action button: name, what it does, its costs and odds, and why it is unavailable. */
function MoveButton({
  name,
  desc,
  chips,
  block,
  onClick,
}: {
  name: string;
  desc: string;
  chips: string[];
  block: string | null;
  onClick?: () => void;
}) {
  return (
    <li className={`dip-move ${block ? 'off' : ''}`}>
      <button className="btn small" disabled={!!block || !onClick} onClick={onClick}>
        {name}
      </button>
      <span className="small">
        {desc}
        {(chips.length > 0 || block) && (
          <span className="dip-chips">
            {chips.map((c) => (
              <i key={c}>{c}</i>
            ))}
            {block && <b>{block}</b>}
          </span>
        )}
      </span>
    </li>
  );
}

function SectionMoves({ state, section, onAct }: { state: GameState; section: DiploSection; onAct?: (op: ForeignOp) => void }) {
  return (
    <ul className="dip-moves">
      {MOVES.filter((m) => m.section === section).map((m) => {
        const text = D().moves[m.id];
        const block = moveBlock(state, m.id);
        const chips = costChips(m.outcome.capital, m.outcome.effects?.economy);
        if (m.gamble) chips.push(fmt(D().odds, { n: r(moveOdds(state, m) * 100) }));
        return (
          <MoveButton
            key={m.id}
            name={text.name}
            desc={text.desc}
            chips={chips}
            block={block === 'phase' ? null : blockWord(block, state, m.id)}
            onClick={onAct && !block ? () => onAct({ kind: 'move', id: m.id }) : undefined}
          />
        );
      })}
    </ul>
  );
}

function toneWord(tone: number): string {
  const words = D().toneWords;
  return words[Math.min(words.length - 1, Math.floor(tone / (100 / words.length)))];
}

export function ToneDial({
  state,
  value = dip(state).tone,
  range = toneRange(state),
  step = DIPLO.toneStep,
  onChange,
  foldId,
}: {
  state: GameState;
  value?: number;
  range?: [number, number];
  step?: number;
  onChange?: (v: number) => void;
  /** When set, the dial folds (starts closed) and remembers its state under this id. */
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
          aria-label={D().toneTitle}
          aria-valuetext={toneWord(value)}
          onChange={(e) => onChange?.(Math.max(lo, Math.min(hi, Number(e.target.value))))}
        />
        <div className="sc-window" style={{ left: `${lo}%`, width: `${hi - lo}%` }} aria-hidden />
      </div>
      <div className="axis-ends small">
        <span>{D().toneCharm}</span>
        <span>{D().toneWolf}</span>
      </div>
      <p className="small">{fmt(D().toneNow, { word: toneWord(value) })}</p>
    </>
  );
  if (foldId)
    return (
      <Collapsible id={foldId} className="dip-tone" title={D().toneTitle} cn="外交风格" aside={<strong className="sc-num">{value}</strong>} note={fmt(D().toneNote, { step })}>
        {body}
      </Collapsible>
    );
  return (
    <div className="dip-tone">
      <h4>
        {D().toneTitle} <span lang="zh">外交风格</span> <strong className="sc-num">{value}</strong>
      </h4>
      <p className="small muted">{fmt(D().toneNote, { step })}</p>
      {body}
    </div>
  );
}

function Payoffs({ state }: { state: GameState }) {
  return (
    <Collapsible id="foreign:payoffs" className="dip-payoffs" title={`${D().payoffsTitle} (≥${DIPLO.strong})`}>
      <ul className="small">
        {REGIONS.map((g) => {
          const v = state.regions[g];
          const strong = v >= DIPLO.strong;
          const weak = (g === 'europe' || g === 'americas') && v <= DIPLO.weak;
          return (
            <li key={g} className={strong ? 'on' : weak ? 'warn' : ''}>
              {D().payoffs[g]}
              {strong && <b> · {D().payoffActive}</b>}
              {weak && <b> · {D().payoffWeak}</b>}
            </li>
          );
        })}
      </ul>
    </Collapsible>
  );
}

function RegionalMoves({ state, onAct }: { state: GameState; onAct?: (op: ForeignOp) => void }) {
  const [move, setMove] = useState<RegionMove>('loan');
  const def = REGION_MOVE_DEFS[move];
  const block = regionMoveBlock(state, move);
  const used = dip(state).regionMoves <= 0;
  return (
    <>
      <div className="sc-postures" role="radiogroup" aria-label={D().regionalTitle}>
        {REGION_MOVES.map((m) => (
          <button key={m} role="radio" aria-checked={move === m} className={`btn tiny ${move === m ? 'on' : ''}`} onClick={() => setMove(m)}>
            {D().regionMoves[m].name}
          </button>
        ))}
      </div>
      <p className="small dip-desc">
        {D().regionMoves[move].desc}
        <span className="dip-chips">
          {costChips(def.cost.capital, def.cost.effects?.economy).map((c) => (
            <i key={c}>{c}</i>
          ))}
        </span>
      </p>
      {used ? (
        <p className="small muted">{D().regionalUsed}</p>
      ) : (
        <>
          <p className="small">{D().pickRegion}</p>
          <div className="dip-regions">
            {REGIONS.map((g) => {
              const risk = def.risk?.[g];
              return (
                <button
                  key={g}
                  className="btn small"
                  disabled={!!block || !onAct}
                  onClick={() => onAct?.({ kind: 'region', move, region: g })}
                  title={risk ? fmt(D().odds, { n: r(risk * 100) }) : undefined}
                >
                  <i className="swatch" style={{ background: standingColor(state.regions[g]) }} aria-hidden />
                  {L().regions[g]} <strong>+{r(regionMoveGain(state, move, g))}</strong>
                  {risk ? ' ⚠' : ''}
                </button>
              );
            })}
          </div>
          {block === 'capital' && <p className="small warn">{D().noCapital}</p>}
        </>
      )}
    </>
  );
}

function Leases({ state, onAct }: { state: GameState; onAct?: (op: ForeignOp) => void }) {
  const d = dip(state);
  return (
    <ul className="dip-moves">
      {Object.entries(LEASES).map(([id, def]) => {
        const block = leaseBlock(state, id);
        const signed = d.leases[id];
        const word =
          signed !== undefined
            ? fmt(D().leaseSigned, { year: turnToDate(Math.max(0, signed)).year })
            : block === 'year'
              ? fmt(D().leaseFrom, { year: def.year - 2 })
              : block === 'phase'
                ? null
                : blockWord(block, state);
        return (
          <MoveButton
            key={id}
            name={D().leases[id].name}
            desc={`${D().leases[id].desc} (${L().regions[def.region]})`}
            chips={costChips(def.cost.capital, def.cost.effects?.economy)}
            block={word}
            onClick={onAct && !block ? () => onAct({ kind: 'lease', id }) : undefined}
          />
        );
      })}
    </ul>
  );
}

export function RussiaChoice({
  state,
  value = dip(state).russia,
  onChange,
}: {
  state: GameState;
  value?: RussiaStance;
  onChange?: (s: RussiaStance) => void;
}) {
  const st = D().russiaStances;
  return (
    <>
      <div className="sc-postures" role="radiogroup" aria-label={D().russiaTitle}>
        {RUSSIA_STANCES.map((k) => {
          const block = russiaBlock(state, k);
          return (
            <button
              key={k}
              role="radio"
              aria-checked={value === k}
              className={`btn tiny ${value === k ? 'on' : ''}`}
              disabled={!onChange || (block !== null && block !== 'same' && k !== value)}
              title={st[k].desc}
              onClick={() => onChange?.(k)}
            >
              {st[k].name}
            </button>
          );
        })}
      </div>
      <p className="small">{st[value].desc}</p>
    </>
  );
}

function PartnerRow({ state, p }: { state: GameState; p: PartnerKey }) {
  const v = dip(state).partners[p];
  return (
    <div className="sc-row" title={D().partnerPayoffs[p]}>
      <span>{D().partners[p]}</span>
      <div className="sc-bar" role="meter" aria-label={`${D().relations}: ${D().partners[p]}`} aria-valuenow={r(v)} aria-valuemin={0} aria-valuemax={100}>
        <div style={{ width: `${Math.max(2, v)}%`, background: v >= PARTNER_PAYOFF[p].at ? '#3c5a2a' : p === 'dprk' && v < PARTNER_PAYOFF.dprkUnruly ? '#b8281e' : '#8a6d3b' }} />
      </div>
      <strong>{r(v)}</strong>
    </div>
  );
}

/** The whole Foreign Affairs panel. */
/** On a nationalist line, the Global South props up your standing (engine/hardline.ts). Shown only when it is in play. */
function GlobalSouth({ state }: { state: GameState }) {
  if (state.axes.foreign < 20) return null;
  const v = Math.round(globalSouthPush(state) * 10) / 10;
  return (
    <p className={`small global-south ${v < 0 ? 'bad' : ''}`}>
      <strong>
        {t('globalSouthTitle')} <span lang="zh">全球南方</span>: {v >= 0 ? '+' : '−'}
        {Math.abs(v)}
      </strong>{' '}
      {t('globalSouthNote')}
    </p>
  );
}

export function ForeignPanel({ state, onAct }: { state: GameState; onAct: (op: ForeignOp) => void }) {
  return (
    <section className="panel statecraft foreign">
      <h3>
        {t('tabForeign')} <span lang="zh">外交</span>
      </h3>
      <WorldRegions state={state} />
      <GlobalSouth state={state} />
      <Payoffs state={state} />
      <ToneDial state={state} onChange={(v) => onAct({ kind: 'tone', value: v })} foldId="foreign:tone" />
      <Section title={D().regionalTitle} cn="周边与全球" note={D().regionalNote}>
        <RegionalMoves state={state} onAct={onAct} />
      </Section>
      <Section title={D().leasesTitle} cn="港口" note={D().leasesNote}>
        <Leases state={state} onAct={onAct} />
      </Section>
      <Section title={D().blocsTitle} cn="多边" note={D().blocsNote}>
        <SectionMoves state={state} section="blocs" onAct={onAct} />
      </Section>
      <Section title={D().unTitle} cn="联合国" note={D().unNote}>
        <p className="small">
          <strong>{fmt(D().unVotes, { n: unVotes(state) })}</strong>
        </p>
        <SectionMoves state={state} section="un" onAct={onAct} />
      </Section>
      <Section title={D().axisTitle} cn="动荡轴心" note={D().axisNote}>
        {PARTNERS.map((p) => (
          <Collapsible key={p} id={`foreign:axis:${p}`} className="dip-partner dip-partner-fold" title={D().partners[p]} aside={<strong className="sc-num">{r(dip(state).partners[p])}</strong>}>
            <PartnerRow state={state} p={p} />
            <p className="small muted">{D().partnerPayoffs[p]}</p>
            <SectionMoves state={state} section={p} onAct={onAct} />
            {p === 'russia' && (
              <div className="dip-sub">
                <h5>
                  {D().russiaTitle} <span lang="zh">中俄</span>
                </h5>
                <p className="small muted">{fmt(D().russiaNote, { cost: DIPLO.russiaCost, n: DIPLO.russiaCooldown })}</p>
                <RussiaChoice state={state} onChange={(stance) => onAct({ kind: 'russia', stance })} />
              </div>
            )}
          </Collapsible>
        ))}
      </Section>
    </section>
  );
}

/** Plan-screen block: the tone, Russia line and focus region that hold for a whole Five-Year Plan. */
export function ForeignLine({
  state,
  tone,
  russia,
  focus,
  onTone,
  onRussia,
  onFocus,
}: {
  state: GameState;
  tone: number;
  russia: RussiaStance;
  focus: RegionKey | null;
  onTone: (v: number) => void;
  onRussia: (s: RussiaStance) => void;
  onFocus: (r: RegionKey | null) => void;
}) {
  return (
    <div className="sc-block">
      <h4>
        {D().planTitle} <span lang="zh">外交</span>
      </h4>
      <p className="small muted">{D().planNote}</p>
      <ToneDial state={state} value={tone} range={planToneRange(state)} step={DIPLO.toneStep * 2} onChange={onTone} />
      <p className="small">
        <strong>{D().russiaTitle}</strong>
      </p>
      <RussiaChoice state={state} value={russia} onChange={onRussia} />
      <p className="small">
        <strong>{D().planFocus}</strong>
      </p>
      <div className="sc-postures" role="radiogroup" aria-label={D().planFocus}>
        <button role="radio" aria-checked={focus === null} className={`btn tiny ${focus === null ? 'on' : ''}`} onClick={() => onFocus(null)}>
          {D().planNoFocus}
        </button>
        {REGIONS.map((g) => (
          <button key={g} role="radio" aria-checked={focus === g} className={`btn tiny ${focus === g ? 'on' : ''}`} onClick={() => onFocus(g)}>
            {L().regions[g]}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Ticker and report text for Foreign Affairs news. */
export function diplomacyNewsText(item: NewsItem): string {
  const n = D().news;
  const data = item.data ?? {};
  const region = data.region ? L().regions[data.region as RegionKey] : '';
  switch (item.key) {
    case 'dip_region':
      return fmt(data.result === 'backfire' ? n.dip_region_backfire : n.dip_region_ok, {
        move: D().regionMoves[String(data.move)]?.name ?? '',
        region,
        gain: Number(data.gain ?? 0),
      });
    case 'dip_lease':
      return fmt(n.dip_lease, { lease: D().leases[String(data.id)]?.name ?? '' });
    case 'dip_lease_backlash':
      return fmt(n.dip_lease_backlash, { lease: D().leases[String(data.id)]?.name ?? '', region });
    case 'dip_russia':
      return fmt(n.dip_russia, { stance: D().russiaStances[String(data.stance)]?.name ?? '' });
    case 'dip_move': {
      const name = D().moves[String(data.id)]?.name ?? String(data.id);
      const tmpl = data.result === 'success' ? n.dip_move_success : data.result === 'failure' ? n.dip_move_failure : n.dip_move;
      return fmt(tmpl, { move: name });
    }
    default:
      return (n as Record<string, string>)[item.key] ?? item.key;
  }
}

