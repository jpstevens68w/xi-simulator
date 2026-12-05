// Every bloc in the room with a stake in an option says something about it on the event card.
import { describe, expect, test } from 'vitest';
import { defaultContent } from '../src/engine/content';
import { analyzeChoice, blocStance, newGame } from '../src/engine/game';
import type { BlocKey, Choice } from '../src/engine/types';
import { en } from '../src/i18n/en';
import { roomVoices } from '../src/ui/scene';
import { quarterHeadlines, withHeadlines } from '../src/ui/headlines';

const ROOM: BlocKey[] = ['xi', 'tuanpai', 'jiang', 'princelings', 'security', 'pla'];
const events = defaultContent.events.filter((ev) => ev.meeting !== 'prologue');
const explicit = (c: Choice, b: BlocKey) => {
  const e = c.blocs ?? {};
  return (e[b] ?? 0) + (b !== 'xi' ? (e.others ?? 0) : 0) + (e.all ?? 0);
};

describe('faction quips', () => {
  const start = newGame(1);

  test('every non-zero bloc reaction, and every side a bloc takes at the start, has a written line', () => {
    const missing: string[] = [];
    for (const ev of events) {
      const key = ev.textKey ?? ev.id;
      for (const c of ev.choices) {
        const q = (en.quips[key]?.[c.id] ?? {}) as Record<string, unknown>;
        for (const b of ROOM) {
          const stake = explicit(c, b) !== 0 || Math.abs(blocStance(start, c, b)) >= 3;
          if (stake && typeof q[b] !== 'string') missing.push(`${key}.${c.id}.${b}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  test('quips only name events, options and blocs that exist', () => {
    const keys = new Map(events.map((ev) => [ev.textKey ?? ev.id, ev]));
    const stray: string[] = [];
    for (const [key, choices] of Object.entries(en.quips)) {
      const ev = keys.get(key);
      if (!ev) {
        stray.push(key);
        continue;
      }
      for (const [cid, q] of Object.entries(choices)) {
        if (!ev.choices.some((c) => c.id === cid)) stray.push(`${key}.${cid}`);
        for (const b of [...Object.keys(q), ...Object.keys(q.aside ?? {})]) if (b !== 'aside' && !ROOM.includes(b as BlocKey)) stray.push(`${key}.${cid}.${b}`);
      }
    }
    expect(stray).toEqual([]);
  });

  test('in any state, every bloc that supports or opposes an option speaks, and asides come only from blocs that do not care', () => {
    // A few states with the axes pushed around, so stances move away from the written ones.
    const states = [newGame(1), newGame(2), newGame(3)].map((s, i) => {
      s.phase = 'turn';
      s.axes = [{ politics: 80, economics: 60, foreign: 90 }, { politics: -60, economics: -70, foreign: -50 }, s.axes][i];
      return s;
    });
    for (const s of states)
      for (const ev of events)
        for (const c of ev.choices) {
          const vote = analyzeChoice(s, ev.id, c);
          const voices = roomVoices(s, ev, c, vote);
          for (const b of [...vote.supporters, ...vote.opponents]) {
            const v = voices.find((x) => x.bloc === b);
            expect(v?.line, `${ev.id}.${c.id}.${b}`).toBeTruthy();
            expect(v?.stance).toBe(vote.supporters.includes(b) ? 'support' : 'oppose');
          }
          for (const v of voices.filter((x) => x.stance === 'aside')) expect(vote.supporters.includes(v.bloc) || vote.opponents.includes(v.bloc)).toBe(false);
        }
  });
});

describe('ticker headlines', () => {
  test('a quarter gets three different headlines, the same ones every time', () => {
    const s = newGame(7);
    s.turn = 10;
    const a = quarterHeadlines(s);
    expect(a).toHaveLength(3);
    expect(new Set(a).size).toBe(3);
    expect(quarterHeadlines(s)).toEqual(a);
  });

  test('the real news comes first and keeps its order', () => {
    const s = newGame(7);
    s.turn = 30;
    const out = withHeadlines(s, ['one', 'two']);
    expect(out.filter((x) => x === 'one' || x === 'two')).toEqual(['one', 'two']);
    expect(out[0]).toBe('one');
    expect(out).toHaveLength(5);
  });

  test('a low meter brings a headline about it', () => {
    const s = newGame(7);
    s.turn = 12;
    s.meters.economy = 20;
    expect(en.headlines.meters.economy.low).toContain(quarterHeadlines(s)[0]);
  });
});
