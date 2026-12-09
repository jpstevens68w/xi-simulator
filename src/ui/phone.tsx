// The red phone (红机) in the Factions panel: who still answers, deals and promises, intel calls and wiretaps.
// Also the phone's marks elsewhere: the tip on a whisper card, the tip in a dossier, and its news lines.
import { useState } from 'react';
import type { BlocKey, EventDef, GameState, NewsItem, PromiseKind } from '../engine/types';
import { canCall } from '../engine/game';
import { answersPhone, canWiretap, grudgeOf, intelBlock, intelTargets, offerBlock, ph, tapExposureChance } from '../engine/phone';
import type { IntelTarget } from '../engine/phone';
import { agendaId, grudgeTarget } from '../engine/intrigue';
import { postsByBloc } from '../engine/provinces';
import { findEvent } from '../engine/game';
import { turnToDate } from '../engine/calendar';
import { PHONE } from '../content/phone';
import { L, dateLabel, eventText, fmt } from '../i18n';
import { blocName } from './components';

const OFFERS: PromiseKind[] = ['province', 'ministry', 'leniency'];

export type PhoneAct = { kind: 'deal'; offer: PromiseKind } | { kind: 'intel'; target: IntelTarget } | { kind: 'warn' };

/** Who is plotting against whom, for a plot card's text. */
export function plotVars(state: GameState, ev: EventDef): Record<string, string> | undefined {
  const plot = ev.phone?.kind === 'plot' ? state.phone?.plot : null;
  return plot ? { plotter: blocName(plot.by), target: blocName(plot.against) } : undefined;
}

const storyTitle = (id: string) => {
  const ev = findEvent(id);
  return ev ? eventText(ev).title : id;
};

function agendaName(agenda: string): string {
  const def = L().intrigue.agendas[agendaId(agenda)];
  const target = grudgeTarget(agenda);
  if (!def) return agenda;
  const name = fmt(def.name, { target: target ? blocName(target) : '' });
  return name.charAt(0).toLowerCase() + name.slice(1);
}

export function phoneNewsText(item: NewsItem): string {
  const ui = L().phone;
  const d = item.data ?? {};
  const offer = d.offer ? ui.offers[String(d.offer)]?.short ?? '' : '';
  const agenda = d.agenda ? agendaName(d.grudge ? `grudge:${d.grudge}` : String(d.agenda)) : '';
  return fmt(ui.news[item.key] ?? item.key, {
    bloc: d.bloc ? blocName(d.bloc as BlocKey) : '',
    other: d.other ? blocName(d.other as BlocKey) : '',
    target: d.target ? blocName(d.target as BlocKey) : '',
    story: d.event ? storyTitle(String(d.event)) : '',
    offer,
    agenda,
  });
}

/** The phone's header: calls left, the wiretap, and what it last picked up. */
export function PhoneLine({ state, onTap }: { state: GameState; onTap: () => void }) {
  const ui = L().phone;
  const heard = ph(state).heard;
  const active = state.phase === 'turn';
  const tapOk = canWiretap(state);
  const tapTitle = state.organs.mss && (state.organs.pap || state.organs.polileg) ? fmt(ui.wiretapHint, { pct: Math.round(tapExposureChance(state) * 100) }) : ui.wiretapLocked;
  return (
    <>
      <div className="phone-line">
        <span className="phone-icon" aria-hidden>
          ☎
        </span>
        <strong>{L().ui.redPhone}</strong> <span lang="zh">{L().ui.redPhoneCn}</span>
        <span className="small">{fmt(L().ui.callsLeft, { n: state.calls })}</span>
        {active && (
          <button className="btn tiny tap-btn" disabled={!tapOk} onClick={onTap} title={tapTitle}>
            🎧 {ui.wiretap}
          </button>
        )}
      </div>
      {heard && heard.turn === state.turn && (
        <p className={`phone-heard small ${heard.against ? 'alarm' : ''}`}>
          {fmt(ui.heard, {
            a: blocName(heard.blocs[0]),
            b: blocName(heard.blocs[1]),
            x: heard.attitudes[0],
            y: heard.attitudes[1],
            verdict: heard.against ? ui.heardAlliance : ui.heardQuiet,
          })}
        </p>
      )}
    </>
  );
}

/** A faction's line: status chips, and the call sheet when you pick up the phone. */
export function BlocPhone({ state, bloc, onCall }: { state: GameState; bloc: BlocKey; onCall: (b: BlocKey, act: PhoneAct) => void }) {
  const ui = L().phone;
  const [open, setOpen] = useState(false);
  const p = ph(state);
  const answers = answersPhone(state, bloc);
  const grudge = Math.ceil(grudgeOf(state, bloc) - 0.001);
  const promises = p.promises.filter((x) => x.bloc === bloc);
  const active = state.phase === 'turn';
  const posts = postsByBloc(state)[bloc] ?? 0;
  const targets = intelTargets(state, bloc);
  const intelWhy = intelBlock(state, bloc);
  const until = (turn: number) => {
    const d = turnToDate(turn);
    return dateLabel(d.year, d.quarter);
  };
  const act = (a: PhoneAct) => {
    setOpen(false);
    onCall(bloc, a);
  };
  return (
    <div className="bloc-phone">
      <div className="phone-chips">
        {!answers && (
          <span className="chip rings-out" title={ui.ringsOutHint}>
            ☎ {ui.ringsOut}
          </span>
        )}
        {p.pledged.includes(bloc) && (
          <span className="chip pledged" title={ui.pledgedHint}>
            ✓ {ui.pledged}
          </span>
        )}
        {promises.map((x) => (
          <span key={`${x.kind}${x.made}`} className="chip promise">
            {fmt(ui.promise, { offer: ui.offers[x.kind].short, date: until(x.until) })}
          </span>
        ))}
        {grudge > 0 && (
          <span className="chip grudge" title={ui.grudgeHint}>
            {fmt(ui.grudge, { n: grudge })}
          </span>
        )}
        {active && (
          <button className="btn tiny call-btn" disabled={state.calls <= 0 || !answers} onClick={() => setOpen((o) => !o)} aria-expanded={open} title={answers ? undefined : ui.ringsOutHint}>
            ☎ {open ? ui.hangUp : ui.call}
          </button>
        )}
      </div>
      {open && active && (
        <div className="call-sheet">
          <h5>{ui.dealTitle}</h5>
          <p className="small muted">{ui.dealNote}</p>
          {OFFERS.map((o) => {
            const why = offerBlock(state, bloc, o, posts);
            return (
              <button key={o} className="btn tiny offer" disabled={!!why || !canCall(state, 'deal', bloc, o)} onClick={() => act({ kind: 'deal', offer: o })}>
                {ui.offers[o].label}
                <small>{why ? ui.blocked[why] : fmt(ui.offers[o].note, { cost: PHONE.ministryCost })}</small>
              </button>
            );
          })}
          <h5>{ui.intelTitle}</h5>
          <p className="small muted">{intelWhy === 'cold' ? ui.intelCold : targets.length ? ui.intelNote : ui.intelNone}</p>
          {!intelWhy &&
            targets.map((tg) => (
              <button key={tg.kind === 'rumor' ? tg.event : tg.bloc} className="btn tiny offer" onClick={() => act({ kind: 'intel', target: tg })}>
                {tg.kind === 'rumor' ? fmt(ui.askRumor, { story: storyTitle(tg.event) }) : fmt(ui.askAgenda, { bloc: blocName(tg.bloc) })}
              </button>
            ))}
          <h5>{ui.warnTitle}</h5>
          <button className="btn tiny offer" onClick={() => act({ kind: 'warn' })}>
            {L().ui.callWarn}
            <small>{ui.warnNote}</small>
          </button>
        </div>
      )}
    </div>
  );
}

/** On a whisper card: what your source said on the phone, if you asked. */
export function PhoneTip({ state, ev }: { state: GameState; ev: EventDef }) {
  const tip = state.phone?.tips[ev.id];
  if (!tip || tip.turn !== state.turn) return null;
  const ui = L().phone;
  return <p className="margin-note phone-tip">☎ {fmt(ui.tipCard, { bloc: blocName(tip.from), says: tip.says === 'true' ? ui.tipTrue : ui.tipPlanted })}</p>;
}

/** In a dossier: what a source said this bloc is after, and, once the inspectors know, whether the source lied. */
export function AgendaTip({ state, bloc }: { state: GameState; bloc: BlocKey }) {
  const tip = state.phone?.agendaTips[bloc];
  if (!tip) return null;
  const ui = L().phone;
  const known = state.intrigue?.known.includes(bloc);
  const lied = known && tip.says !== state.intrigue.agendas[bloc];
  if (known && !lied) return null;
  return (
    <p className={`agenda-tip small ${lied ? 'lied' : ''}`}>
      ☎ {lied ? fmt(ui.agendaTipWrong, { bloc: blocName(tip.from) }) : fmt(ui.agendaTip, { bloc: blocName(tip.from), agenda: agendaName(tip.says) })}
    </p>
  );
}
