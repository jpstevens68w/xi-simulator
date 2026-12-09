// The red phone (红机) as a tool: deals before a vote, fishing for intel, wiretaps, and the calls that come to you
// (a bloc proposing a plot, a general after midnight). Tunables and the incoming-call cards. Engine: engine/phone.ts.
// The generals and officers in these cards are fictional.
import type { EventDef, PromiseKind } from '../engine/types';
import { FINAL_TURN } from '../engine/calendar';

export const PHONE = {
  /** A bloc this hostile lets the phone ring. */
  ringOut: -30,
  /** A bloc that remembers this many broken promises stops picking up. */
  grudgeRingOut: 2,
  /** With this many grudges, a bloc still answers but will not deal. */
  grudgeRefuse: 1.5,
  /** Grudges fade by this much a quarter (one broken promise is forgotten in about five years). */
  grudgeDecay: 0.05,
  /** Attitude gained when a bloc takes a deal. Halved for a bloc that remembers a broken promise. */
  dealAttitude: 3,
  /** Going easy on one of theirs means closing part of their file. */
  leniencyDirt: -8,
  /** A ministry costs political capital and hands the bloc some seats. */
  ministryCost: 8,
  ministryStrength: 1.5,
  /** Quarters each promise binds. */
  promiseLength: { province: 6, ministry: 6, leniency: 6 } as Record<PromiseKind, number>,
  /** Breaking your word: the bloc's anger, everyone else's caution, and fear. */
  breakAttitude: -15,
  breakOthers: -4,
  breakBacklash: 3,
  /** A promise kept to the end. */
  keptAttitude: 3,
  /** Only a chief this friendly tells you anything on the phone. */
  intelFriendly: 10,
  /** Chance a friendly source lies: base, minus attitude/300; the planter of a story nearly always lies, the subject often. */
  lieBase: 0.3,
  lieMin: 0.05,
  liePlanter: 0.85,
  lieSubject: 0.65,
  /** A source with a grudge against a bloc is as likely as not to blacken it. */
  lieGrudge: 0.5,
  /** Exposure on a wiretap: base chance, plus this for each tap in the last `tapWindow` quarters. */
  tapExposure: 0.15,
  tapRepeat: 0.08,
  tapWindow: 8,
  tapDirt: 6,
  /** Two blocs this hostile (combined strength) talking to each other are an alliance forming against you. */
  allianceStrength: 25,
  tapExposedAttitude: -10,
  tapExposedBacklash: 5,
  tapExposedUnrest: 8,
  /** Incoming calls: from 2014, a chance each quarter that one replaces an optional card. Adds no decisions. */
  incomingFrom: 4,
  incomingChance: 0.3,
  /** A bloc proposes a plot only if it is on speaking terms with you. */
  plotMinAttitude: -20,
  /** Pretending to join, then exposing the plotter: chance it works. */
  feignChance: 0.65,
};

const END = FINAL_TURN;

/** Incoming calls. They take an optional card's place in the hand, so they add drama, not length. */
export const EVENTS_PHONE: EventDef[] = [
  // A bloc calls to propose moving against a third bloc together. Who calls and the target are dealt per run
  // (state.phone.plot); the bloc effects are settled by engine/phone.ts resolvePlot.
  {
    id: 'ph_plot', character: 'chief_of_staff', from: 4, to: END, meeting: 'red_phone', repeatable: { cooldown: 8 }, phone: { kind: 'plot' },
    choices: [
      { id: 'join', plot: 'join', effects: { power: 2 } },
      { id: 'feign', plot: 'feign', effects: { power: 1 } },
      { id: 'report', plot: 'report', effects: { mood: 1 } },
    ],
  },
  // Late-night calls from the military. Fictional officers throughout.
  {
    id: 'ph_mil_purge', character: 'general_zhao', from: 6, to: END, meeting: 'red_phone', repeatable: { cooldown: 24 }, phone: { kind: 'military' },
    choices: [
      { id: 'shield', effects: { power: -2 }, blocs: { pla: 8 }, intrigue: { unrest: -4 }, dirt: { pla: 4 } },
      { id: 'press_on', effects: { power: 3, military: -1 }, blocs: { pla: -8 }, intrigue: { unrest: 6 } },
      {
        id: 'names', effects: {},
        gamble: {
          chance: 0.6,
          success: { effects: { power: 2 }, dirt: { pla: 15 } },
          failure: { effects: { military: -2 }, blocs: { pla: -10 }, intrigue: { unrest: 8 } },
        },
      },
    ],
  },
  {
    id: 'ph_mil_tempo', character: 'admiral_shen', from: 12, to: END, meeting: 'red_phone', repeatable: { cooldown: 20 }, phone: { kind: 'military' },
    choices: [
      { id: 'faster', effects: { military: 2, international: -3 }, blocs: { pla: 8 }, strait: { tension: 8, deterrence: 5 } },
      { id: 'hold', blocs: { pla: -3 }, intrigue: { unrest: 3 } },
      { id: 'slower', effects: { international: 2 }, blocs: { pla: -10 }, intrigue: { unrest: 6 }, strait: { tension: -6, deterrence: -3 } },
    ],
  },
  {
    id: 'ph_mil_loyalty', character: 'general_zhao', from: 8, to: END, meeting: 'red_phone', repeatable: { cooldown: 24 }, phone: { kind: 'military' },
    choices: [
      { id: 'promote', effects: { military: 1, power: 1 }, blocs: { pla: 6 }, strength: { xi: 1 }, backlash: 2, intrigue: { unrest: -3 } },
      { id: 'decline', blocs: { pla: -4 } },
      { id: 'report', effects: { power: 2 }, blocs: { pla: -8 }, dirt: { pla: 10 }, intrigue: { unrest: 4 } },
    ],
  },
  {
    id: 'ph_mil_shots', character: 'general_zhao', from: 20, to: END, meeting: 'red_phone', repeatable: { cooldown: 24 }, phone: { kind: 'military' },
    choices: [
      { id: 'cover', effects: { international: -2 }, blocs: { pla: 6 }, intrigue: { unrest: -2 } },
      { id: 'court_martial', effects: { power: 2, international: 1 }, blocs: { pla: -8 }, intrigue: { unrest: 5 } },
    ],
  },
];
