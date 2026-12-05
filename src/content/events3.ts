import type { EventDef } from '../engine/types';
import { dateToTurn } from '../engine/calendar';
import { SPEECH_EVENTS } from './speeches';

// v3 events: the Taiwan and US track, information control, and speech readouts.
// Text is in src/i18n/en/events3.ts. Historical facts follow major press reporting; choices are counterfactual.

export const EVENTS_V3: EventDef[] = [
  {
    id: 'strait_tsai', character: 'wang_yi', from: dateToTurn(2016, 2), to: dateToTurn(2016, 2), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'suspend', effects: { international: -1, power: 2 }, strait: { tension: 6, deterrence: 5 }, posture: 'deterrence', axes: { foreign: 3 } },
      { id: 'drills', effects: { military: 3, international: -5, mood: 2 }, strait: { tension: 16, deterrence: 10 }, posture: 'escalation', axes: { foreign: 8 }, blocs: { pla: 6, tuanpai: -3 } },
      { id: 'wait', effects: { international: 3 }, strait: { tension: -6, deterrence: -5 }, posture: 'patience', axes: { foreign: -5 }, blocs: { pla: -5 } },
    ],
  },
  {
    id: 'strait_call', character: 'wang_yi', from: dateToTurn(2016, 4), to: dateToTurn(2017, 1), priority: 'must', meeting: 'psc',
    choices: [
      { id: 'petty_trick', effects: { international: 2 }, strait: { tension: -3 } },
      { id: 'carrier', effects: { military: 2, international: -3, mood: 2 }, strait: { tension: 10, deterrence: 8 }, blocs: { pla: 5 } },
      { id: 'pressure', effects: { economy: -3, international: -4, power: 2 }, strait: { tension: 8, deterrence: 3 }, regions: { americas: -6 } },
    ],
  },
  {
    id: 'cyber_law', character: 'director_bai', from: dateToTurn(2017, 2), to: dateToTurn(2017, 2), priority: 'must', meeting: 'politburo',
    choices: [
      { id: 'strict', effects: { power: 3, international: -2, economy: -1 }, censorship: 15, axes: { politics: 5 }, blocs: { security: 4 } },
      { id: 'light', effects: { economy: 2, international: 2 }, censorship: -10, axes: { politics: -3 }, blocs: { security: -4 } },
    ],
  },
  ...SPEECH_EVENTS,
];
