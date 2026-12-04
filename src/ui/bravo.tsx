// Prototype Bravo: the event card seen from your chair at the head of the Standing Committee table.
// The illustration is the whole card. The item arrives as the briefing paper under your hands, the
// options are drafted on an instruction slip and ink in when you sign one, and the six seated members
// are hotspots: whoever is speaking gets the spotlight and a speech bubble, the others react.
// Presentation only: effects and votes come from the same engine calls as Prototype Alpha.
import { useEffect, useRef, useState } from 'react';
import type { BlocKey, Effects, EventDef, GameState, PendingVote } from '../engine/types';
import { analyzeChoice, availableChoices } from '../engine/game';
import { BLOC_DEFS } from '../content/politics';
import { sourceOf } from '../content/sources';
import { L, eventText, t } from '../i18n';
import { BLOC_COLOR, Deltas, METER_COLOR, METER_GLYPH, SayingBlock, choiceMeters, docNumber, meetingOf } from './components';
import { SourceDoc, hash, interjections } from './scene';
import { CardStyleSwitch } from './CardStyleSwitch';

/** The six seated figures in the illustration, left to right: where their heads are (percent of the image). */
const SEATS: { bloc: BlocKey; x: number; y: number }[] = [
  { bloc: 'pla', x: 11.5, y: 36 }, // the general, arms folded
  { bloc: 'security', x: 25, y: 42 }, // heavy-set, hands clasped
  { bloc: 'princelings', x: 35.5, y: 38 }, // chin on hand
  { bloc: 'xi', x: 64, y: 40 }, // taking notes
  { bloc: 'jiang', x: 76, y: 41 }, // older, fingertips together
  { bloc: 'tuanpai', x: 88.5, y: 36 }, // mid-sentence, gesturing
];
/** The microphone in front of you. */
const MIC = { x: 49.5, y: 73 };

type Stance = 'idle' | 'support' | 'oppose' | 'silent';
const stanceOf = (b: BlocKey, vote: PendingVote | null): Stance =>
  !vote ? 'idle' : vote.supporters.includes(b) ? 'support' : vote.opponents.includes(b) ? 'oppose' : 'silent';

/** The seat the presenter speaks from: their own bloc's chair if they sit on the committee, otherwise the man already talking. */
function presenterSeat(ev: EventDef): number {
  const i = SEATS.findIndex((s) => BLOC_DEFS[s.bloc].members.includes(ev.character));
  return i >= 0 ? i : SEATS.length - 1;
}

function Bubble({ seat, tone, who, sub, line, small }: { seat: number; tone?: string; who: string; sub?: string; line: string; small?: boolean }) {
  const s = SEATS[seat];
  const side = s.x < 30 ? 'left' : s.x > 70 ? 'right' : 'mid';
  return (
    <div
      className={`bravo-bubble ${side} ${small ? 'second' : ''}`}
      style={{ ['--x' as string]: `${s.x}%`, ['--y' as string]: `${s.y}%` }}
      role="note"
    >
      <strong style={tone ? { color: tone } : undefined}>{who}</strong>
      {sub && <small>{sub}</small>}
      <p>{line}</p>
    </div>
  );
}

export function BravoCard({
  ev,
  state,
  index,
  total,
  result,
  onChoose,
  onNext,
}: {
  ev: EventDef;
  state: GameState;
  index: number;
  total: number;
  result: { choiceId: string; deltas?: Effects; outcome?: string; passage?: string } | null;
  onChoose: (choiceId: string) => void;
  onNext: () => void;
}) {
  const text = eventText(ev);
  const choices = availableChoices(ev, state);
  const meeting = meetingOf(ev);
  const mtext = L().meetings[meeting];
  const format = sourceOf(ev);
  const phone = format === 'phone';
  const b = L().scene.bravo;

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
  const voices = live && focused && vote ? interjections(state, ev, focused, vote).map((v) => ({ ...v, seat: SEATS.findIndex((s) => s.bloc === v.bloc) })) : [];

  const sign = (id: string) => {
    if (result || inking) return;
    setPicked(id);
    setInking(id);
    timer.current = window.setTimeout(() => onChoose(id), 650);
  };
  const tapNote = (id: string) => (picked === id ? sign(id) : setPicked(id));

  const who = L().characters[ev.character as keyof ReturnType<typeof L>['characters']] ?? { name: ev.character, role: '' };
  const pSeat = presenterSeat(ev);
  const speaking = result ? null : voices.length ? voices[0].seat : focused ? null : pSeat;
  const spot = speaking !== null ? SEATS[speaking] : null;
  const intro = L().scene.intro[format][hash(ev.id) % L().scene.intro[format].length];

  // The window shows the country: smog when the public mood sours or the item is about the air, night for the red phone.
  const smog = ev.id === 'airpocalypse' || ev.id === 'under_the_dome' || state.meters.mood < 35;
  const caption = !live
    ? null
    : voices.length
      ? { who: L().blocs[voices[0].bloc].name, line: voices[0].line, tone: BLOC_COLOR[voices[0].bloc] }
      : focused
        ? { who: '', line: inTurn ? t('sceneNoObjection') : b.prologueQuiet, tone: undefined }
        : { who: who.name, line: intro, tone: undefined };

  return (
    <article className={`card bravo-card fmt-${format} ${phone ? 'phone' : ''}`} aria-live="polite">
      <header className="scene-head">
        <span>
          <strong>{mtext.name}</strong> <span lang="zh">{mtext.cn}</span> · {mtext.place}
        </span>
        <span className="scene-head-right">
          <CardStyleSwitch />
          <span className="card-count">{t('cardOf', { n: index + 1, total })}</span>
        </span>
      </header>

      <div className={`bravo-room ${phone ? 'night' : ''} ${spot ? 'lit' : ''}`} aria-label={t('aroundTable')}>
        <img className="bravo-art" src="./scene/qinzheng-hall.webp" alt={b.alt} draggable={false} />
        <div className={`bravo-window ${smog ? 'smog' : ''} ${phone ? 'night' : ''}`} aria-hidden />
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
                className={`bravo-seat ${st} ${talking ? 'talking' : ''} ${inspect === s.bloc ? 'open' : ''}`}
                style={{ ['--x' as string]: `${s.x}%`, ['--y' as string]: `${s.y}%`, ['--tint' as string]: BLOC_COLOR[s.bloc] }}
                onClick={() => setInspect((cur) => (cur === s.bloc ? null : s.bloc))}
                aria-label={`${L().blocs[s.bloc].name}, ${Math.round(state.blocs[s.bloc].strength)}%`}
              >
                <span className="glow" aria-hidden />
                <span className="react" aria-hidden>
                  {st === 'support' ? t('sceneAgreed') : st === 'oppose' ? '!' : st === 'silent' ? '…' : ''}
                </span>
                <span className="plate">
                  {L().blocs[s.bloc].name} <i>{Math.round(state.blocs[s.bloc].strength)}%</i>
                </span>
                {inspect === s.bloc && (
                  <span className="seat-card">
                    <b style={{ color: BLOC_COLOR[s.bloc] }}>{L().blocs[s.bloc].name}</b>
                    <span>{b.stance[st]}</span>
                  </span>
                )}
              </button>
            );
          })}

        {live && !phone && speaking === pSeat && !focused && <Bubble seat={pSeat} who={who.name} sub={who.role} line={intro} />}
        {live && !phone && voices.map((v, i) => <Bubble key={`${focusId}:${v.bloc}`} seat={v.seat} tone={BLOC_COLOR[v.bloc]} who={L().blocs[v.bloc].name} line={v.line} small={i > 0} />)}
        {phone && live && (
          <div className="bravo-phone-call" role="note">
            <span aria-hidden>☎</span> <strong>{who.name}</strong> <p>{intro}</p>
          </div>
        )}

        {!result && (
          <button
            className={`bravo-mic ${picked && !inking ? 'armed' : ''}`}
            style={{ ['--x' as string]: `${MIC.x}%`, ['--y' as string]: `${MIC.y}%` }}
            disabled={!picked || !!inking}
            onClick={() => picked && sign(picked)}
            aria-label={b.announce}
          >
            <span>{picked ? b.announce : b.micIdle}</span>
          </button>
        )}
      </div>

      {caption && (
        <p className="bravo-caption">
          {caption.who && <strong style={caption.tone ? { color: caption.tone } : undefined}>{caption.who}: </strong>}
          {caption.line}
        </p>
      )}

      <div className="bravo-desk">
        <div className="bravo-brief">
          <SourceDoc ev={ev} state={state} format={format} title={text.title} text={text.text} docNo={docNumber(ev, state.turn)} />
          <SayingBlock id={ev.saying} />
        </div>

        <aside className={`bravo-slip ${result ? 'signed' : ''}`}>
          <header>
            <span lang="zh">批示</span> {b.slip}
          </header>
          {!result && <p className="bravo-slip-hint">{b.hint}</p>}
          <ol>
            {(result ? ev.choices.filter((c) => choices.some((x) => x.id === c.id) || c.id === result.choiceId) : choices).map((c) => {
              const mine = result ? c.id === result.choiceId : picked === c.id;
              const cls = `${mine ? 'mine' : ''} ${inking === c.id || (result && mine) ? 'inked' : ''} ${result && !mine ? 'struck' : ''}`;
              const label = text.choices[c.id]?.label ?? c.id;
              return (
                <li key={c.id} className={cls}>
                  <button
                    className="note"
                    disabled={!!result || !!inking}
                    onClick={() => tapNote(c.id)}
                    onMouseEnter={() => setHover(c.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(c.id)}
                    onBlur={() => setHover(null)}
                  >
                    <span className="note-text">{label}</span>
                    {(result && mine) || inking === c.id ? (
                      <svg className="ring" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
                        <path d="M52 4 C 84 3, 98 11, 97 21 C 96 33, 72 38, 48 37 C 20 36, 3 29, 4 19 C 5 9, 28 3, 62 6" />
                      </svg>
                    ) : null}
                    <span className="hint show" aria-label={t('affects')}>
                      {c.gamble && <i className="gamble">?</i>}
                      {choiceMeters(c).map((k) => (
                        <b key={k} style={{ background: METER_COLOR[k] }} title={L().meters[k].name}>
                          {METER_GLYPH[k]}
                        </b>
                      ))}
                    </span>
                  </button>
                  {!result && mine && !inking && (
                    <button className="sign-btn" onClick={() => sign(c.id)}>
                      ✒ {b.sign}
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
          {result && (
            <span className="bravo-seal" lang="zh" aria-label={b.sealed}>
              圈阅
            </span>
          )}
        </aside>
      </div>

      {result && (
        <div className="result bravo-minutes">
          <header>{b.minutes}</header>
          {result.passage && (
            <span className={`stamp ${result.passage}`}>
              {result.passage === 'forced' ? t('passedForced') : result.passage === 'consensus' ? t('passedConsensus') : t('passedUnopposed')}
            </span>
          )}
          <p>{result.outcome === 'failure' ? (text.choices[result.choiceId]?.failResult ?? text.choices[result.choiceId]?.result) : text.choices[result.choiceId]?.result}</p>
          <Deltas deltas={result.deltas} />
          <button className="btn primary" onClick={onNext} autoFocus>
            {t('next')}
          </button>
        </div>
      )}
    </article>
  );
}
