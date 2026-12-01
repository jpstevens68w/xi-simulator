import { describe, expect, it } from 'vitest';
import { Rng, nextRandom, seedFrom } from '../src/engine/rng';
import { dateToTurn, turnToDate, CONTENT_END_TURN, FINAL_TURN } from '../src/engine/calendar';
import {
  acknowledgeReport, applyEffects, chooseOption, dealHand, endTurn, findEvent, handComplete, isEligible, newGame, runPlan, setPolicy, forecast,
} from '../src/engine/game';
import { defaultContent, withEvents } from '../src/engine/content';
import { chineseDreamScore, pickWinEnding } from '../src/engine/scoring';
import { earnedAchievements } from '../src/engine/achievements';
import { deserialize, loadGame, memoryStore, saveGame, serialize, storeAchievements, loadAchievements } from '../src/engine/save';
import { CHARACTERS } from '../src/content/characters';
import { en } from '../src/i18n/en';
import { METERS } from '../src/engine/types';
import type { GameState } from '../src/engine/types';
import { ambitiousPicker, balancedPlanner, carefulPicker, extremePlanner, keepPolicies, play, randomPicker, recklessPicker } from './strategies';

describe('rng', () => {
  it('is deterministic and in [0,1)', () => {
    const [a, s1] = nextRandom(42);
    const [b] = nextRandom(42);
    expect(a).toBe(b);
    expect(a).toBeGreaterThanOrEqual(0);
    expect(a).toBeLessThan(1);
    expect(nextRandom(s1)[0]).not.toBe(a);
  });
  it('hashes strings to stable seeds', () => {
    expect(seedFrom('hello')).toBe(seedFrom('hello'));
    expect(seedFrom('hello')).not.toBe(seedFrom('world'));
  });
  it('int stays in range', () => {
    const r = new Rng(7);
    for (let i = 0; i < 500; i++) {
      const v = r.int(2, 4);
      expect(v).toBeGreaterThanOrEqual(2);
      expect(v).toBeLessThanOrEqual(4);
    }
  });
});

describe('calendar', () => {
  it('maps turns to quarters', () => {
    expect(turnToDate(0)).toEqual({ year: 2012, quarter: 4 });
    expect(turnToDate(1)).toEqual({ year: 2013, quarter: 1 });
    expect(turnToDate(CONTENT_END_TURN)).toEqual({ year: 2017, quarter: 4 });
    expect(turnToDate(FINAL_TURN)).toEqual({ year: 2035, quarter: 4 });
    expect(dateToTurn(2015, 3)).toBe(11);
  });
});

describe('content integrity', () => {
  const allFlagsSet = new Set(defaultContent.events.flatMap((e) => e.choices.flatMap((c) => [...(c.setFlags ?? []), ...(c.gamble?.successFlags ?? []), ...(c.gamble?.failureFlags ?? [])])));

  it('has around 40+ events with unique ids', () => {
    const ids = defaultContent.events.map((e) => e.id);
    expect(ids.length).toBeGreaterThanOrEqual(40);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const ev of defaultContent.events) {
    it(`event ${ev.id} is complete`, () => {
      const text = en.events[ev.id];
      expect(text, 'locale text').toBeDefined();
      expect(text.title.length).toBeGreaterThan(0);
      expect(CHARACTERS[ev.character], 'character').toBeDefined();
      expect(en.characters[ev.character as keyof typeof en.characters]).toBeDefined();
      expect(ev.from).toBeGreaterThanOrEqual(0);
      expect(ev.to).toBeLessThanOrEqual(CONTENT_END_TURN);
      expect(ev.from).toBeLessThanOrEqual(ev.to);
      expect(ev.choices.length).toBeGreaterThanOrEqual(2);
      expect(ev.choices.length).toBeLessThanOrEqual(3);
      for (const c of ev.choices) {
        expect(text.choices[c.id], `choice ${c.id}`).toBeDefined();
        if (c.gamble) expect(text.choices[c.id].failResult, `failResult ${c.id}`).toBeDefined();
        for (const k of Object.keys(c.effects)) expect(METERS).toContain(k);
      }
      for (const f of ev.requires ?? []) expect(allFlagsSet.has(f), `flag ${f} is set somewhere`).toBe(true);
    });
  }

  it('every locale event has a definition', () => {
    for (const id of Object.keys(en.events)) expect(findEvent(id), id).toBeDefined();
  });

  it('has text for policies, shocks, plans, endings', () => {
    for (const p of defaultContent.policies) expect(en.policies[p.id as keyof typeof en.policies].levels.length).toBe(p.levels.length);
    for (const s of defaultContent.shocks) expect(en.shocks[s.id as keyof typeof en.shocks]).toBeDefined();
    for (const p of defaultContent.plans) expect(en.plans[p.id as keyof typeof en.plans]).toBeDefined();
    for (const e of defaultContent.endings) expect(en.endings[e.id as keyof typeof en.endings]).toBeDefined();
    expect(defaultContent.endings.filter((e) => e.kind === 'win').length).toBe(3);
    for (const m of METERS) expect(defaultContent.endings.find((e) => e.meter === m)).toBeDefined();
  });

  it('plans cover every quarter from 2018 to 2035', () => {
    expect(defaultContent.plans[0].from).toBe(CONTENT_END_TURN + 1);
    for (let i = 1; i < defaultContent.plans.length; i++) expect(defaultContent.plans[i].from).toBe(defaultContent.plans[i - 1].to + 1);
    expect(defaultContent.plans[defaultContent.plans.length - 1].to).toBe(FINAL_TURN);
  });
});

describe('new game', () => {
  it('is deterministic for a seed', () => {
    expect(newGame('abc')).toEqual(newGame('abc'));
    expect(newGame('abc').hand).not.toEqual(newGame('xyz-other').hand.concat('x'));
  });
  it('deals 2-4 cards including the first must events', () => {
    for (let i = 0; i < 30; i++) {
      const g = newGame(i);
      expect(g.hand.length).toBeGreaterThanOrEqual(2);
      expect(g.hand.length).toBeLessThanOrEqual(4);
      expect(g.hand).toContain('eight_points');
    }
  });
});

describe('choices', () => {
  it('apply effects and flags without mutating the input', () => {
    let g = newGame(1);
    g = { ...g, hand: ['tigers_flies'], resolved: {}, seen: { ...g.seen, tigers_flies: 0 } };
    const before = structuredClone(g);
    const next = chooseOption(g, 'tigers_flies', 'both');
    expect(g).toEqual(before);
    expect(next.meters.loyalty).toBe(before.meters.loyalty - 10);
    expect(next.meters.power).toBe(before.meters.power + 8);
    expect(next.flags).toContain('anticorruption');
    expect(next.resolved.tigers_flies).toBe('both');
    expect(() => chooseOption(next, 'tigers_flies', 'both')).toThrow();
  });

  it('gambles are deterministic for a given rng state', () => {
    const g0 = newGame(5);
    const g = { ...g0, hand: ['chinese_dream'], resolved: {} };
    const a = chooseOption(g, 'chinese_dream', 'committee');
    const b = chooseOption(g, 'chinese_dream', 'committee');
    expect(a.outcomes.chinese_dream).toBe(b.outcomes.chinese_dream);
    const outcomes = new Set(Array.from({ length: 40 }, (_, i) => chooseOption({ ...g, rng: i * 7919 }, 'chinese_dream', 'committee').outcomes.chinese_dream));
    expect(outcomes).toEqual(new Set(['success', 'failure']));
  });

  it('clamps meters to 0..100', () => {
    const m = applyEffects({ loyalty: 95, mood: 5, economy: 50, military: 50, international: 50, power: 50 }, { loyalty: 20, mood: -20 });
    expect(m.loyalty).toBe(100);
    expect(m.mood).toBe(0);
  });

  it('chained events need their flags', () => {
    const g = { ...newGame(1), turn: 10 };
    const crash = findEvent('stock_crash')!;
    expect(isEligible(crash, g)).toBe(false);
    expect(isEligible(crash, { ...g, flags: ['bubble'] })).toBe(true);
  });
});

describe('policies', () => {
  it('limits changes per quarter', () => {
    let g = newGame(2);
    g = setPolicy(g, 'internet', 2);
    g = setPolicy(g, 'military', 2);
    const locked = setPolicy(g, 'diplomacy', 2);
    expect(locked.policies.diplomacy).toBe(1);
    expect(g.policyChanges).toBe(2);
  });
  it('forecast responds to policy', () => {
    const g = newGame(2);
    const hawk = setPolicy(g, 'military', 2);
    expect(forecast(hawk).military).toBeGreaterThan(forecast(g).military);
    expect(forecast(hawk).international).toBeLessThan(forecast(g).international);
  });
});

describe('turns', () => {
  it('cannot end a turn with open cards', () => {
    expect(() => endTurn(newGame(3))).toThrow();
  });
  it('advances a quarter and writes a report', () => {
    let g = newGame(3);
    for (const id of g.hand) g = chooseOption(g, id, findEvent(id)!.choices[0].id);
    expect(handComplete(g)).toBe(true);
    const next = endTurn(g);
    expect(next.turn).toBe(1);
    expect(next.history).toHaveLength(2);
    expect(next.report?.news.some((n) => n.kind === 'event')).toBe(true);
    expect(acknowledgeReport(next).report).toBeNull();
    expect(next.hand.length).toBeGreaterThanOrEqual(1);
  });
  it('a meter at zero ends the game with the matching loss', () => {
    let g = newGame(4);
    g = { ...g, meters: { ...g.meters, loyalty: 5 }, hand: ['tigers_flies'], resolved: {} };
    const lost = chooseOption(g, 'tigers_flies', 'both');
    expect(lost.phase).toBe('ended');
    expect(lost.ending?.id).toBe('coup');
  });
  it('switches to Five-Year Plans after 2017', () => {
    const s = play(11, carefulPicker, (x) => x);
    expect(s.history.some((h) => h.turn === CONTENT_END_TURN + 1)).toBe(true);
  });
  it('dealHand never repeats a one-off event', () => {
    let g = newGame(9);
    const seen = new Set<string>(g.hand);
    for (let i = 0; i < CONTENT_END_TURN; i++) {
      for (const id of g.hand) g = chooseOption(g, id, findEvent(id)!.choices[0].id);
      if (g.phase !== 'turn') break;
      g = endTurn(g);
      if (g.phase !== 'turn') break;
      for (const id of g.hand) {
        if (!findEvent(id)!.repeatable) {
          expect(seen.has(id), id).toBe(false);
          seen.add(id);
        }
      }
    }
  });
});

describe('full runs', () => {
  it('a full run reaches 2035 with a win ending', () => {
    const s = play('full', ambitiousPicker, balancedPlanner);
    expect(s.phase).toBe('ended');
    expect(s.turn).toBeGreaterThan(FINAL_TURN);
    expect(defaultContent.endings.find((e) => e.id === s.ending?.id)?.kind).toBe('win');
  });

  it('must events always appear in their window (unconditional ones)', () => {
    const musts = defaultContent.events.filter((e) => e.priority === 'must' && !e.requires && !e.excludes);
    for (let seed = 0; seed < 25; seed++) {
      const s = play(seed, carefulPicker);
      for (const e of musts) if (s.turn > e.to) expect(s.seen[e.id], `${e.id} seed ${seed}`).toBeDefined();
    }
  });

  it('all three win endings and at least one loss are reachable', () => {
    const endings = new Set<string>();
    for (let i = 0; i < 40; i++) {
      endings.add(play(i, ambitiousPicker, balancedPlanner).ending!.id);
      endings.add(play(i, randomPicker(i), keepPolicies).ending!.id);
      endings.add(play(i, recklessPicker('power'), keepPolicies).ending!.id);
      endings.add(play(i, carefulPicker, extremePlanner({ military: 2, diplomacy: 2, internet: 2, propaganda: 2 })).ending!.id);
    }
    expect(endings).toContain('rejuvenation');
    expect(endings).toContain('moderately_prosperous');
    expect(endings).toContain('middle_income_trap');
    const losses = defaultContent.endings.filter((e) => e.kind === 'loss').map((e) => e.id);
    expect([...endings].some((e) => losses.includes(e))).toBe(true);
  });

  it('a loss is reachable during the 2012-2017 events', () => {
    // Always sacrificing Party loyalty brings a coup before the 19th Congress.
    const s = play(3, recklessPicker('loyalty'), keepPolicies, extremePlanner({ anticorruption: 2, propaganda: 2 }));
    expect(s.ending?.id).toBe('coup');
    expect(s.turn).toBeLessThanOrEqual(CONTENT_END_TURN);
  });

  it('runs are reproducible from a seed', () => {
    const a = play('repro', randomPicker(1));
    const b = play('repro', randomPicker(1));
    expect(a.ending).toEqual(b.ending);
    expect(a.history).toEqual(b.history);
  });
});

describe('scoring and achievements', () => {
  it('picks win endings by score', () => {
    const g = newGame(1);
    expect(pickWinEnding(90, g, defaultContent).id).toBe('rejuvenation');
    expect(pickWinEnding(50, g, defaultContent).id).toBe('moderately_prosperous');
    expect(pickWinEnding(5, g, defaultContent).id).toBe('middle_income_trap');
  });
  it('score is 0..100', () => {
    const s = play(8, randomPicker(8));
    const score = chineseDreamScore(s, defaultContent);
    expect(score).toBeGreaterThanOrEqual(0);
    expect(score).toBeLessThanOrEqual(100);
  });
  it('awards achievements', () => {
    const s = play('ach', ambitiousPicker, balancedPlanner);
    const got = earnedAchievements(s);
    expect(got).toContain('long_march');
    expect(got).toContain('all_roads');
  });
});

describe('save and load', () => {
  it('round-trips through storage', () => {
    const store = memoryStore();
    let g = newGame('save');
    g = chooseOption(g, g.hand[0], findEvent(g.hand[0])!.choices[0].id);
    expect(saveGame(store, g)).toBe(true);
    const loaded = loadGame(store) as GameState;
    expect(loaded).toEqual(g);
    // Continuing from a loaded game gives the same result as continuing the original.
    const finish = (s: GameState) => {
      for (const id of s.hand) if (!s.resolved[id]) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
      return endTurn(s);
    };
    expect(finish(loaded)).toEqual(finish(g));
  });
  it('rejects corrupt data', () => {
    expect(deserialize('not json')).toBeNull();
    expect(deserialize('{"version":2}')).toBeNull();
    expect(deserialize(serialize(newGame(1)))).not.toBeNull();
    expect(loadGame(memoryStore())).toBeNull();
  });
  it('merges achievements', () => {
    const store = memoryStore();
    storeAchievements(store, ['a']);
    storeAchievements(store, ['b', 'a']);
    expect(loadAchievements(store).sort()).toEqual(['a', 'b']);
  });
});

describe('extensibility', () => {
  it('accepts generated events with inline text', () => {
    const pack = withEvents(defaultContent, [
      {
        id: 'gen_1', character: 'dr_qian', from: 0, to: 0, priority: 'must', source: 'generated',
        inlineText: { title: 'Generated', text: '...', choices: { a: { label: 'A', result: 'ok' }, b: { label: 'B', result: 'ok' } } },
        choices: [{ id: 'a', effects: { mood: 1 } }, { id: 'b', effects: {} }],
      },
    ]);
    const g = dealHand({ ...newGame(1, pack), hand: [], seen: {} }, pack);
    expect(g.hand).toContain('gen_1');
    const next = chooseOption(g, 'gen_1', 'a', pack);
    expect(next.resolved.gen_1).toBe('a');
  });
  it('runPlan only works in plan phase', () => {
    expect(() => runPlan(newGame(1))).toThrow();
  });
});
