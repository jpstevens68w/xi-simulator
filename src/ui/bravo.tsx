// The event card (Prototype Bravo): seen from your chair at the head of the Standing Committee table.
// The illustration is the whole card. The item arrives as the briefing paper under your hands, the
// options are drafted on an instruction slip and ink in when you sign one, and the six seated members
// are hotspots: hovering an option dims the room around the blocs that speak to it, the others react. The presenter's
// words come on a routing slip clipped to the paper, so no named person is pinned on a generic figure.
// Presentation only: effects and votes come from the engine.
import { useEffect, useRef, useState } from 'react';
import type { BlocKey, Effects, EventDef, GameState, PendingVote } from '../engine/types';
import { analyzeChoice, availableChoices } from '../engine/game';
import { sourceOf } from '../content/sources';
import { L, eventText, fmt, t } from '../i18n';
import { marginNote } from '../engine/intrigue';
import { BLOC_COLOR, Deltas, blocName, METER_COLOR, METER_GLYPH, SayingBlock, choiceMeterDirs, DIR_ARROW, docNumber, meetingOf } from './components';
import { PhoneTip, plotVars } from './phone';
import { SourceDoc, hash, roomVoices } from './scene';
import type { Voice } from './scene';
import './quips.css';
import { CharacterFace } from './Portrait';

type Seat = { bloc: BlocKey; x: number; y: number; plateUp?: boolean; plateLow?: boolean };
/** `proxy`: the people at the table are not the blocs themselves but speak for them (the Beidaihe elders). */
type Room = { military?: boolean; crowd?: boolean; proxy?: boolean; art: string; seats: Seat[]; mic: { x: number; y: number }; window: { x: number; y: number; w: number; h: number }; speaker: number };

/** From 15 November 2012: your chair at the head of the table. Seat positions are where heads are, in percent of the image. */
const HEAD_OF_TABLE: Room = {
  art: './scene/qinzheng-hall.webp',
  seats: [
    { bloc: 'pla', x: 11.5, y: 36 }, // the general, arms folded
    { bloc: 'security', x: 25, y: 42 }, // heavy-set, hands clasped
    { bloc: 'princelings', x: 35.5, y: 38 }, // chin on hand
    { bloc: 'xi', x: 64, y: 40 }, // taking notes
    { bloc: 'jiang', x: 76, y: 41 }, // older, fingertips together
    { bloc: 'tuanpai', x: 88.5, y: 36 }, // mid-sentence, gesturing
  ],
  mic: { x: 49.5, y: 73 },
  window: { x: 86.5, y: 2, w: 13.5, h: 40 },
  speaker: 5,
};

/** 2012, before you take office: a seat partway down the table, with the outgoing General Secretary in the chair. */
const CAN_HOVER = typeof window !== 'undefined' && !!window.matchMedia?.('(hover: hover)').matches;

const SIDE_SEAT: Room = {
  art: './scene/qinzheng-hall-2012.webp',
  seats: [
    { bloc: 'security', x: 17.5, y: 35 },
    { bloc: 'pla', x: 25.5, y: 34, plateUp: true }, // in uniform
    { bloc: 'princelings', x: 32, y: 37 },
    { bloc: 'tuanpai', x: 72, y: 37 }, // beside the chair
    { bloc: 'jiang', x: 85, y: 36 }, // chin on hand
    { bloc: 'xi', x: 95.5, y: 40 }, // writing
  ],
  mic: { x: 55, y: 51 },
  window: { x: 87, y: 2, w: 13, h: 46 },
  speaker: 3,
};
/** The Central Military Commission, August 1st Building: six officers, the speaker already on his feet in spirit. */
const CMC: Room = {
  military: true,
  art: './scene/cmc.webp',
  seats: [
    { bloc: 'pla', x: 12.5, y: 35 }, // army, mid-argument
    { bloc: 'princelings', x: 21.5, y: 38 }, // grey-haired, arms folded
    { bloc: 'xi', x: 31, y: 37 }, // navy
    { bloc: 'security', x: 69, y: 42 }, // grey-haired, chin on hand
    { bloc: 'jiang', x: 81, y: 39 }, // air force
    { bloc: 'tuanpai', x: 93, y: 37 }, // army, writing
  ],
  mic: { x: 50, y: 70 },
  window: { x: 0, y: 0, w: 0, h: 0 },
  speaker: 0,
};

/** The Jingxi Hotel: plenums and the Central Economic Work Conference, a working room in a Beijing winter. */
const JINGXI: Room = {
  art: './scene/jingxi.webp',
  seats: [
    { bloc: 'tuanpai', x: 11, y: 36 }, // mid-sentence
    { bloc: 'princelings', x: 23, y: 39, plateLow: true }, // chin on hand
    { bloc: 'pla', x: 31, y: 40 }, // in uniform
    { bloc: 'jiang', x: 70, y: 41 }, // grey-haired
    { bloc: 'xi', x: 81, y: 40, plateLow: true }, // writing
    { bloc: 'security', x: 92, y: 37 }, // hands clasped
  ],
  mic: { x: 49.5, y: 73 },
  window: { x: 79, y: 2, w: 21, h: 40 },
  speaker: 0,
};

/**
 * Beidaihe, the summer retreat by the sea (Joe's art): seven retired elders around a lacquered table, the sea
 * behind them, your notebook open in front of you. Six of them are seats for the blocs; the elder in the middle
 * speaks for the elders as a whole and holds no seat. Figures are generic retired cadres, never named people.
 */
const BEIDAIHE: Room = {
  proxy: true,
  art: './scene/beidaihe.webp',
  seats: [
    { bloc: 'security', x: 7, y: 40 }, // far left, glasses, hands folded
    { bloc: 'pla', x: 19, y: 36 }, // in uniform
    { bloc: 'princelings', x: 31, y: 33 }, // cardigan, hand to chin
    { bloc: 'jiang', x: 67, y: 35 }, // maroon jacket, smiling
    { bloc: 'tuanpai', x: 80, y: 36 }, // glasses, dark suit
    { bloc: 'xi', x: 94, y: 40 }, // beige jacket, far right
  ],
  mic: { x: 50, y: 74 },
  window: { x: 52, y: 4, w: 44, h: 30 },
  speaker: 2,
};

/** The Great Hall of the People, from the rostrum: blocs are sections of the front rows, not single people. */
const GREAT_HALL: Room = {
  crowd: true,
  art: './scene/great-hall.webp',
  seats: [
    { bloc: 'tuanpai', x: 15, y: 64 },
    { bloc: 'pla', x: 30, y: 64 }, // the delegate in uniform
    { bloc: 'princelings', x: 45, y: 63 },
    { bloc: 'xi', x: 60, y: 63 },
    { bloc: 'jiang', x: 75, y: 63 },
    { bloc: 'security', x: 89, y: 63 },
  ],
  mic: { x: 50, y: 72 },
  window: { x: 0, y: 0, w: 0, h: 0 },
  speaker: 2,
};

/** The red phone: your office after midnight. Nobody else is in the room; the handset is where you answer. */
const RED_PHONE: Room = {
  art: './scene/red-phone.webp',
  seats: [],
  mic: { x: 37, y: 64 },
  window: { x: 83, y: 0, w: 17, h: 42 },
  speaker: 0,
};
/** The chair at the head of the table in the 2012 image. */
const CHAIR = { x: 46, y: 34 };

/** Play the take-your-seat move once per page load, on the first card after you take office. */

type Stance = 'idle' | 'support' | 'oppose' | 'silent';
const stanceOf = (b: BlocKey, vote: PendingVote | null): Stance =>
  !vote ? 'idle' : vote.supporters.includes(b) ? 'support' : vote.opponents.includes(b) ? 'oppose' : 'silent';

/** The cover note (呈批件) clipped to the briefing paper: who sent the item up, and what they said as they did. */
function RoutingSlip({ id, name, role, line }: { id: string; name: string; role: string; line: string }) {
  return (
    <aside className="bravo-routing">
      <span className="clip" aria-hidden />
      <div className="routing-face">
        <CharacterFace id={id} size={64} label={name} />
      </div>
      <div className="routing-text">
        <header>
          <span lang="zh">呈批件</span> {L().scene.bravo.routing}
        </header>
        <strong>{name}</strong>
        <small>{role}</small>
        <p>“{line}”</p>
      </div>
    </aside>
  );
}

function Bubble({ at, tone, who, sub, line, small, free, aside }: { at: { x: number; y: number }; tone?: string; who: string; sub?: string; line: string; small?: boolean; free?: boolean; aside?: boolean }) {
  const s = at;
  const side = s.x < 30 ? 'left' : s.x > 70 ? 'right' : 'mid';
  return (
    <div
      className={`bravo-bubble ${side} ${small ? 'second' : ''} ${free ? 'free' : ''} ${aside ? 'aside' : ''}`}
      style={{ ['--x' as string]: `${s.x}%`, ['--y' as string]: `${s.y}%` }}
      role="note"
    >
      <strong style={tone ? { color: tone } : undefined}>{who}</strong>
      {sub && <small>{sub}</small>}
      <p>{line}</p>
    </div>
  );
}

/** The small tag after a bloc's name: for, against, or an aside. */
const stanceTag = (v: Voice) => L().scene.voice[v.stance];

/** Gossip is stamped as such; with a deep enough file, the inspectors pencil in their own view. */
function IntrigueTags({ ev, state }: { ev: EventDef; state: GameState }) {
  const ui = L().intrigue;
  const margin = marginNote(state, ev);
  const tip = state.phone?.tips[ev.id];
  if (!ev.intrigue?.unverified && !margin && !tip) return null;
  return (
    <div className="intrigue-tags">
      {ev.intrigue?.unverified && (
        <span className="unverified-stamp" title={ui.unverifiedHint}>
          <span lang="zh">{ui.unverifiedCn}</span> {ui.unverified}
        </span>
      )}
      {margin && ev.intrigue?.subject && <p className="margin-note">{fmt(ui.margin[margin], { bloc: blocName(ev.intrigue.subject) })}</p>}
      <PhoneTip state={state} ev={ev} />
    </div>
  );
}

/** After you sign a whisper: what you learned, if anything, about whether it was true. */
function IntrigueReveal({ ev, state, choiceId }: { ev: EventDef; state: GameState; choiceId: string }) {
  const r = state.intrigue?.rumors[ev.id];
  const play = ev.choices.find((c) => c.id === choiceId)?.play;
  const subject = ev.intrigue?.subject;
  if (!r || !play || !subject) return null;
  const ui = L().intrigue.reveal;
  const vars = { bloc: blocName(subject), planter: r.planter ? blocName(r.planter) : '' };
  const line =
    play === 'probe' ? (r.truth ? ui.probeTrue : ui.probePlanted) : play === 'strike' ? (r.truth ? ui.strikeTrue : ui.strikePlanted) : ui.unknown;
  return <p className={`intrigue-reveal ${r.revealed || play === 'strike' ? 'known' : ''}`}>{fmt(line, vars)}</p>;
}

/** Circled numbers for the options on the instruction slip, as on a typed draft. */
const NOTE_NUMS = ['①', '②', '③', '④', '⑤', '⑥'];

export function BravoCard({
  ev,
  state,
  index,
  total,
  result,
  onChoose,
  onNext,
  showSaying = true,
}: {
  ev: EventDef;
  state: GameState;
  index: number;
  total: number;
  result: { choiceId: string; deltas?: Effects; outcome?: string; passage?: string } | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
  showSaying?: boolean;
}) {
  const text = eventText(ev, plotVars(state, ev));
  const choices = availableChoices(ev, state);
  const meeting = meetingOf(ev);
  const mtext = L().meetings[meeting];
  const format = sourceOf(ev);
  const phone = format === 'phone';
  const b = L().scene.bravo;
  // Before you take office you advise from a side seat; afterwards the chair is yours.
  const advising = state.phase === 'prologue' || ev.meeting === 'prologue';
  const room = advising ? SIDE_SEAT : phone ? RED_PHONE : meeting === 'cmc' ? CMC : meeting === 'beidaihe' ? BEIDAIHE : meeting === 'plenum' || meeting === 'cewc' ? JINGXI : meeting === 'congress' || meeting === 'two_sessions' ? GREAT_HALL : HEAD_OF_TABLE;
  const SEATS = room.seats;
  // Tap (or hover, or focus) an option to hear the room; tap it again, press Sign, or press the microphone to decide.
  const [picked, setPicked] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [inking, setInking] = useState<string | null>(null);
  const [inspect, setInspect] = useState<BlocKey | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const focusId = result ? result.choiceId : (inking ?? hover ?? picked);
  const focused = focusId ? ev.choices.find((c) => c.id === focusId) : undefined;
  const inTurn = state.phase === 'turn';
  const vote = inTurn && focused ? analyzeChoice(state, ev.id, focused) : null;
  const live = !result && !inking;
  const voices = live && focused && vote ? roomVoices(state, ev, focused, vote).map((v) => ({ ...v, seat: SEATS.findIndex((s) => s.bloc === v.bloc) })).filter((v) => v.seat >= 0) : [];

  const sign = (id: string) => {
    if (result || inking) return;
    setPicked(id);
    setInking(id);
    timer.current = window.setTimeout(() => onChoose(id), 650);
  };
  const tapNote = (id: string) => (picked === id ? sign(id) : setPicked(id));

  const plot = plotVars(state, ev);
  const who = plot
    ? { name: fmt(L().phone.callerPlot, { bloc: plot.plotter }), role: '' }
    : (L().characters[ev.character as keyof ReturnType<typeof L>['characters']] ?? { name: ev.character, role: '' });
    // Only blocs speak in the room; the presenter's words travel on the routing slip clipped to the paper.
  const speaking = result || phone ? null : voices.length ? voices[0].seat : null;
  const spot = advising && result ? CHAIR : phone && live ? { x: room.mic.x, y: room.mic.y - 20 } : null;
  // Hovering an option dims the room and lights every bloc that has something to say about it.
  // Touch screens cannot hover, so there the tapped option does the same.
  const dimOn = live && !phone && voices.length > 0 && (hover !== null || !CAN_HOVER);
  const holes = voices.map((v) => `radial-gradient(circle at ${SEATS[v.seat].x}% ${SEATS[v.seat].y + 6}%, transparent 0, transparent 6cqw, #000 11cqw)`).join(', ');
  const introPool = meeting === 'beidaihe' ? L().intrigue.beidaiheIntro : L().scene.intro[format];
  const intro = introPool[hash(ev.id) % introPool.length];

  // The window shows the country: smog when the public mood sours or the item is about the air, night for the red phone.
  const smog = ev.id === 'airpocalypse' || ev.id === 'under_the_dome' || state.meters.mood < 35;
  // With three or more voices the bubbles gather in two columns, one per side of the table, so none overlap.
  const chorus = voices.length > 2;
  const caption = !live
    ? advising && result
      ? { who: b.advise.chair, line: b.advise.chairLine, tone: undefined }
      : null
    : voices.length
      ? null
      : focused
        ? { who: '', line: inTurn ? t('sceneNoObjection') : b.advise.quiet, tone: undefined }
        : { who: '', line: b.roomHint, tone: undefined };
  const sayingOf = (bloc: BlocKey) => voices.find((v) => v.bloc === bloc);

  return (
    <article className={`card bravo-card fmt-${format} ${phone ? 'phone' : ''}`} aria-live="polite">
      <header className="scene-head">
        <span>
          <strong>{mtext.name}</strong> <span lang="zh">{mtext.cn}</span> · {mtext.place}
        </span>
        <span className="card-count">{t('cardOf', { n: index + 1, total })}</span>
      </header>

      <div className={`bravo-room ${phone ? 'office' : ''} ${spot ? 'lit' : ''} ${advising ? 'advising' : ''} ${room.crowd ? 'crowd' : ''}`} aria-label={t('aroundTable')}>
        <img className="bravo-art" src={room.art} alt={advising ? b.advise.alt : phone ? b.phone.alt : meeting === 'cmc' ? b.cmcAlt : meeting === 'beidaihe' ? L().intrigue.beidaiheAlt : meeting === 'plenum' || meeting === 'cewc' ? b.jingxiAlt : meeting === 'congress' || meeting === 'two_sessions' ? b.hallAlt : b.alt} draggable={false} />
        <div
          className={`bravo-window ${smog ? 'smog' : ''}`}
          aria-hidden
          style={{ left: `${room.window.x}%`, top: `${room.window.y}%`, width: `${room.window.w}%`, height: `${room.window.h}%` }}
        />
        <div
          className={`bravo-dim ${dimOn ? 'on' : ''}`}
          aria-hidden
          style={holes ? { maskImage: holes, WebkitMaskImage: holes } : undefined}
        />
        <div
          className="bravo-spot"
          aria-hidden
          style={spot ? { ['--x' as string]: `${spot.x}%`, ['--y' as string]: `${spot.y + 6}%` } : undefined}
        />

        {!phone &&
          SEATS.map((s, i) => {
            const st = stanceOf(s.bloc, vote);
            const talking = speaking === i || voices.some((v) => v.seat === i);
            return (
              <button
                key={s.bloc}
                className={`bravo-seat ${st} ${talking ? 'talking' : ''} ${inspect === s.bloc ? 'open' : ''} ${s.plateUp ? 'plate-up' : ''} ${s.plateLow ? 'plate-low' : ''} ${s.x > 92 ? 'edge-r' : ''}`}
                style={{ ['--x' as string]: `${s.x}%`, ['--y' as string]: `${s.y}%`, ['--tint' as string]: BLOC_COLOR[s.bloc] }}
                onClick={() => setInspect((cur) => (cur === s.bloc ? null : s.bloc))}
                aria-label={`${L().blocs[s.bloc].name}, ${Math.round(state.blocs[s.bloc].strength)}%`}
              >
                <span className="glow" aria-hidden />
                <span className="react" aria-hidden>
                  {st === 'support' ? t('sceneAgreed') : st === 'oppose' ? '!' : st === 'silent' ? '…' : ''}
                </span>
                <span className="plate">
                  {room.proxy && <small className="plate-for">{t('sceneSpeaksFor')}</small>}
                  {L().blocs[s.bloc].name} <i>{Math.round(state.blocs[s.bloc].strength)}%</i>
                </span>
                {inspect === s.bloc && (
                  <span className="seat-card">
                    <b style={{ color: BLOC_COLOR[s.bloc] }}>{L().blocs[s.bloc].name}</b>
                    <span>{sayingOf(s.bloc) ? `“${sayingOf(s.bloc)!.line}”` : b.stance[st]}</span>
                  </span>
                )}
              </button>
            );
          })}

        {advising && result && <Bubble at={CHAIR} who={b.advise.chair} sub={b.advise.chairRole} line={b.advise.chairLine} />}
        {live && !phone && !chorus && voices.map((v, i) => <Bubble key={`${focusId}:${v.bloc}`} at={SEATS[v.seat]} tone={BLOC_COLOR[v.bloc]} who={L().blocs[v.bloc].name} sub={stanceTag(v)} line={v.line} small={i > 0} aside={v.stance === 'aside'} />)}
        {live && !phone && chorus && (
          <>
            {(['left', 'right'] as const).map((side) => (
              <div key={side} className={`bravo-chorus ${side}`} role="note">
                {voices
                  .filter((v) => (SEATS[v.seat].x < 50) === (side === 'left'))
                  .map((v, i) => (
                    <p key={`${focusId}:${v.bloc}`} className={`chorus-line ${v.stance}`} style={{ animationDelay: `${i * 0.12}s` }}>
                      <strong style={{ color: BLOC_COLOR[v.bloc] }}>{L().blocs[v.bloc].name}</strong>
                      <small>{stanceTag(v)}</small>
                      <span>{v.line}</span>
                    </p>
                  ))}
              </div>
            ))}
          </>
        )}
        {phone && live && (
          <div className="bravo-phone-call" role="note" style={{ ['--x' as string]: `${room.mic.x}%` }}>
            <span aria-hidden>☎</span> <strong>{who.name}</strong> <p>{intro}</p>
          </div>
        )}

        {!result && advising && (
          <span className="bravo-mic not-yours" style={{ ['--x' as string]: `${room.mic.x}%`, ['--y' as string]: `${room.mic.y}%` }}>
            <span>{b.advise.mic}</span>
          </span>
        )}
        {!result && !advising && (
          <button
            className={`bravo-mic ${picked && !inking ? 'armed' : ''}`}
            style={{ ['--x' as string]: `${room.mic.x}%`, ['--y' as string]: `${room.mic.y}%` }}
            disabled={!picked || !!inking}
            onClick={() => picked && sign(picked)}
            aria-label={phone ? b.phone.answer : b.announce}
          >
            <span>{phone ? (picked ? b.phone.answer : b.phone.idle) : picked ? b.announce : b.micIdle}</span>
          </button>
        )}

      </div>

      {caption && (
        <p className="bravo-caption">
          {caption.who && <strong style={caption.tone ? { color: caption.tone } : undefined}>{caption.who}: </strong>}
          {caption.line}
        </p>
      )}
      {!phone && voices.length > 0 && (
        <ul className="bravo-caption bravo-voices">
          {voices.map((v) => (
            <li key={`${focusId}:${v.bloc}`} className={v.stance}>
              <strong style={{ color: BLOC_COLOR[v.bloc] }}>{L().blocs[v.bloc].name}</strong> <small>{stanceTag(v)}</small> {v.line}
            </li>
          ))}
        </ul>
      )}

      <div className="bravo-desk">
        <div className="bravo-brief">
          {!phone && <RoutingSlip id={ev.character} name={who.name} role={who.role} line={intro} />}
          <IntrigueTags ev={ev} state={state} />
          <SourceDoc ev={ev} state={state} format={format} title={text.title} text={text.text} docNo={docNumber(ev, state.turn)} />
          {showSaying && <SayingBlock id={ev.saying} />}
        </div>

        {result ? (
          // Once signed, the minutes take the slip's place: your instruction, the outcome, and Next.
          <aside className={`bravo-slip signed bravo-minutes result ${advising ? 'pencil' : ''}`}>
            <header>
              <span lang="zh">纪要</span> {advising ? b.advise.minutes : b.minutes}
            </header>
            <p className="minutes-choice">
              <span className="note-num" aria-hidden>
                {NOTE_NUMS[choices.findIndex((c) => c.id === result.choiceId)] ?? ''}
              </span>
              <span className="note-text">{text.choices[result.choiceId]?.label ?? result.choiceId}</span>
            </p>
            {result.passage && !advising && (
              <span className={`stamp ${result.passage}`}>
                {result.passage === 'forced' ? t('passedForced') : result.passage === 'consensus' ? t('passedConsensus') : t('passedUnopposed')}
              </span>
            )}
            <p>{result.outcome === 'failure' ? (text.choices[result.choiceId]?.failResult ?? text.choices[result.choiceId]?.result) : text.choices[result.choiceId]?.result}</p>
            <IntrigueReveal ev={ev} state={state} choiceId={result.choiceId} />
            <Deltas deltas={result.deltas} />
            <button className="btn primary" onClick={onNext} autoFocus>
              {t('next')}
            </button>
            {!advising && (
              <span className="bravo-seal" lang="zh" aria-label={b.sealed}>
                圈阅
              </span>
            )}
          </aside>
        ) : (
          <aside className={`bravo-slip ${advising ? 'pencil' : ''}`}>
            <header>
              {advising ? (
                <>
                  <span lang="zh">建议</span> {b.advise.slip}
                </>
              ) : (
                <>
                  <span lang="zh">批示</span> {b.slip}
                </>
              )}
            </header>
            <p className="bravo-slip-hint">{advising ? b.advise.hint : phone ? b.phone.hint : b.hint}</p>
            <ol>
              {choices.map((c, i) => {
                const mine = picked === c.id;
                const cls = `${mine ? 'mine' : ''} ${inking === c.id ? 'inked' : ''}`;
                const label = text.choices[c.id]?.label ?? c.id;
                return (
                  <li key={c.id} className={cls}>
                    <button
                      className="note"
                      disabled={!!inking}
                      onClick={() => tapNote(c.id)}
                      onMouseEnter={() => setHover(c.id)}
                      onMouseLeave={() => setHover(null)}
                      onFocus={() => setHover(c.id)}
                      onBlur={() => setHover(null)}
                    >
                      <span className="note-line">
                        <span className="note-num" aria-hidden>
                          {NOTE_NUMS[i] ?? `${i + 1}.`}
                        </span>
                        <span className="note-text">{label}</span>
                      </span>
                      {!advising && inking === c.id ? (
                        <svg className="ring" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
                          <path d="M52 4 C 84 3, 98 11, 97 21 C 96 33, 72 38, 48 37 C 20 36, 3 29, 4 19 C 5 9, 28 3, 62 6" />
                        </svg>
                      ) : null}
                      <span className="hint show" aria-label={t('affects')}>
                        {c.gamble && <i className="gamble">?</i>}
                        {choiceMeterDirs(c).map(({ key: k, dir }) => {
                          const label = `${L().meters[k].name} ${t(dir === 'up' ? 'meterUp' : dir === 'down' ? 'meterDown' : 'meterMixed')}`;
                          return (
                            <b key={k} className={`dir-${dir}`} style={{ background: METER_COLOR[k] }} title={label} aria-label={label}>
                              {METER_GLYPH[k]}
                              <i className="dir" aria-hidden>
                                {DIR_ARROW[dir]}
                              </i>
                            </b>
                          );
                        })}
                      </span>
                    </button>
                    {mine && !inking && (
                      <button className="sign-btn" onClick={() => sign(c.id)}>
                        {advising ? `✎ ${b.advise.sign}` : `✒ ${b.sign}`}
                      </button>
                    )}
                  </li>
                );
              })}
            </ol>
          </aside>
        )}
      </div>

    </article>
  );
}
