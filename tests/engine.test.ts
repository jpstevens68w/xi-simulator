import { describe, expect, it } from 'vitest';
import { Rng, nextRandom, seedFrom } from '../src/engine/rng';
import { dateToTurn, turnToDate, CONTENT_END_TURN, FINAL_TURN } from '../src/engine/calendar';
import {
  acknowledgeReport, analyzeChoice, appoint, applyEffects, canAppoint, canPurge, cancelVote, chooseOption, coupRisk, dealHand, endTurn, findEvent,
  finishPrologue, skipPrologue, PROLOGUE_DEFAULTS, forecast, handComplete, isEligible, newGame, perceivedAttitude, phoneCall, planAxisRange, purge, purgeChance, resolveVote, runPlan,
} from '../src/engine/game';
import { defaultContent, withEvents } from '../src/engine/content';
import { chineseDreamScore, pickWinEnding } from '../src/engine/scoring';
import { earnedAchievements } from '../src/engine/achievements';
import { deserialize, loadGame, memoryStore, saveGame, serialize, storeAchievements, loadAchievements } from '../src/engine/save';
import { CHARACTERS } from '../src/content/characters';
import { SAYINGS } from '../src/content/sayings';
import { BLOC_DEFS, CAPITAL } from '../src/content/politics';
import { en } from '../src/i18n/en';
import { AXES, BLOCS, METERS, ORGANS } from '../src/engine/types';
import type { GameState, Outcome } from '../src/engine/types';
import {
  alwaysForce, ambitiousPicker, axisPicker, balancedPlanner, carefulPicker, keepAxes, play, pushPlanner, randomPicker, shrewdActor,
} from './strategies';

/** A game past the prologue, at Q4 2012. */
function start(seed: number | string = 1): GameState {
  let s = newGame(seed);
  for (const id of s.hand) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
  return finishPrologue(s);
}

/** Put one card in hand, unresolved. */
function withCard(s: GameState, id: string): GameState {
  return { ...s, hand: [id], resolved: {}, vote: null, seen: { ...s.seen, [id]: s.turn } };
}

/** Resolve the whole hand with the first choice, forcing any contested vote. */
function resolveHand(s: GameState): GameState {
  for (const id of s.hand) {
    if (s.phase !== 'turn' || s.resolved[id]) continue;
    s = chooseOption(s, id, findEvent(id)!.choices[0].id);
    if (s.vote) s = resolveVote(s, 'force');
  }
  return s;
}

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
  const outcomes = (o: Outcome & { gamble?: { success: Outcome; failure: Outcome } }) => [o, ...(o.gamble ? [o.gamble.success, o.gamble.failure] : [])];
  const allFlagsSet = new Set(defaultContent.events.flatMap((e) => e.choices.flatMap((c) => outcomes(c).flatMap((o) => o.setFlags ?? []))));

  it('has 60+ events with unique ids', () => {
    const ids = defaultContent.events.map((e) => e.id);
    expect(ids.length).toBeGreaterThanOrEqual(60);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const ev of defaultContent.events) {
    it(`event ${ev.id} is complete`, () => {
      const text = en.events[(ev.textKey ?? ev.id) as keyof typeof en.events];
      expect(text, 'locale text').toBeDefined();
      expect(text.title.length).toBeGreaterThan(0);
      expect(CHARACTERS[ev.character], 'character').toBeDefined();
      expect(en.characters[ev.character as keyof typeof en.characters]).toBeDefined();
      expect(ev.from).toBeGreaterThanOrEqual(-1);
      expect(ev.to).toBeLessThanOrEqual(CONTENT_END_TURN);
      expect(ev.from).toBeLessThanOrEqual(ev.to);
      expect(ev.choices.length).toBeGreaterThanOrEqual(2);
      expect(ev.choices.length).toBeLessThanOrEqual(3);
      if (ev.saying) expect(SAYINGS[ev.saying], `saying ${ev.saying}`).toBeDefined();
      if (ev.meeting) expect(en.meetings[ev.meeting]).toBeDefined();
      for (const c of ev.choices) {
        expect(text.choices[c.id], `choice ${c.id}`).toBeDefined();
        if (c.gamble) expect(text.choices[c.id].failResult, `failResult ${c.id}`).toBeDefined();
        for (const o of outcomes(c)) {
          for (const k of Object.keys(o.effects ?? {})) expect(METERS).toContain(k);
          for (const k of Object.keys(o.axes ?? {})) expect(AXES).toContain(k);
          for (const k of Object.keys(o.blocs ?? {})) expect([...BLOCS, 'others', 'all']).toContain(k);
          for (const k of Object.keys(o.organs ?? {})) expect(ORGANS).toContain(k);
        }
      }
      for (const f of ev.requires ?? []) expect(allFlagsSet.has(f), `flag ${f} is set somewhere`).toBe(true);
    });
  }

  it('every locale event is used', () => {
    const keys = new Set(defaultContent.events.map((e) => e.textKey ?? e.id));
    for (const id of Object.keys(en.events)) expect(keys.has(id), id).toBe(true);
  });

  it('has text for blocs, organs, meetings, shocks, plans, endings and achievements', () => {
    for (const b of BLOCS) expect(en.blocs[b]).toBeDefined();
    for (const b of BLOCS) for (const m of BLOC_DEFS[b].members) expect(CHARACTERS[m], m).toBeDefined();
    for (const o of ORGANS) expect(en.organs[o]).toBeDefined();
    for (const s of defaultContent.shocks) expect(en.shocks[s.id as keyof typeof en.shocks]).toBeDefined();
    for (const p of defaultContent.plans) expect(en.plans[p.id as keyof typeof en.plans]).toBeDefined();
    for (const e of defaultContent.endings) expect(en.endings[e.id as keyof typeof en.endings]).toBeDefined();
    expect(defaultContent.endings.filter((e) => e.kind === 'win').length).toBe(3);
    for (const m of [...METERS, 'coup']) expect(defaultContent.endings.find((e) => e.cause === m), m).toBeDefined();
    for (const p of en.prologue) expect(SAYINGS[p.saying], p.saying).toBeDefined();
  });

  it('plans cover every quarter from 2018 to 2035', () => {
    expect(defaultContent.plans[0].from).toBe(CONTENT_END_TURN + 1);
    for (let i = 1; i < defaultContent.plans.length; i++) expect(defaultContent.plans[i].from).toBe(defaultContent.plans[i - 1].to + 1);
    expect(defaultContent.plans[defaultContent.plans.length - 1].to).toBe(FINAL_TURN);
  });
});

describe('prologue', () => {
  it('starts in 2012 with the four prologue cards', () => {
    const g = newGame('abc');
    expect(g).toEqual(newGame('abc'));
    expect(g.phase).toBe('prologue');
    expect(g.turn).toBe(-1);
    expect([...g.hand].sort()).toEqual(['pro_bo', 'pro_family', 'pro_handover', 'pro_ling']);
  });
  it('is never contested and must be finished before taking office', () => {
    let g = newGame(1);
    expect(() => finishPrologue(g)).toThrow();
    for (const id of g.hand) {
      g = chooseOption(g, id, findEvent(id)!.choices[0].id);
      expect(g.vote).toBeNull();
    }
    const s = finishPrologue(g);
    expect(s.phase).toBe('turn');
    expect(s.turn).toBe(0);
    expect(s.hand).toContain('eight_points');
    expect(s.history).toHaveLength(1);
  });
});

describe('skipping the prologue', () => {
  it('goes straight to the first quarter with the historical 2012 answers', () => {
    const s = skipPrologue(newGame('skip'));
    expect(s.phase).toBe('turn');
    expect(s.turn).toBe(0);
    expect(s.hand).toContain('eight_points');
    expect(s.history).toHaveLength(1);
    expect(s.flags).toContain('bo_public');
    expect(s.flags).toContain('family_divest');
  });
  it('matches answering the same cards by hand, and keeps answers already given', () => {
    let g = newGame(7);
    for (const id of g.hand) g = chooseOption(g, id, PROLOGUE_DEFAULTS[id]);
    expect(skipPrologue(newGame(7))).toEqual(finishPrologue(g));
    const partial = chooseOption(newGame(7), 'pro_bo', 'quiet');
    const skipped = skipPrologue(partial);
    expect(skipped.flags).not.toContain('bo_public');
  });
  it('every default names a real prologue choice', () => {
    for (const [id, choice] of Object.entries(PROLOGUE_DEFAULTS)) expect(findEvent(id)!.choices.map((c) => c.id)).toContain(choice);
  });
});

describe('choices and votes', () => {
  it('apply effects, blocs, organs and flags without mutating the input', () => {
    const g = withCard(start(1), 'tigers_flies');
    const before = structuredClone(g);
    let next = chooseOption(g, 'tigers_flies', 'both');
    expect(g).toEqual(before);
    expect(next.vote).not.toBeNull();
    expect(next.vote!.opponents).toContain('security');
    next = resolveVote(next, 'force');
    expect(next.flags).toContain('anticorruption');
    expect(next.organs.ccdi).toBe(true);
    expect(next.resolved.tigers_flies).toBe('both');
    expect(next.passage.tigers_flies).toBe('forced');
    expect(next.axes.politics).toBe(g.axes.politics + 12);
    expect(next.blocs.security.attitude).toBeLessThan(g.blocs.security.attitude - 20);
    expect(() => chooseOption(next, 'tigers_flies', 'both')).toThrow();
  });

  it('consensus costs capital and spares the opponents; reconsider cancels', () => {
    const g = { ...withCard(start(1), 'tigers_flies'), capital: 100 };
    const pending = chooseOption(g, 'tigers_flies', 'both');
    const cost = pending.vote!.consensusCost;
    expect(cost).toBeGreaterThan(0);
    const forced = resolveVote(pending, 'force');
    const agreed = resolveVote(pending, 'consensus');
    expect(agreed.capital).toBe(100 - cost);
    expect(agreed.passage.tigers_flies).toBe('consensus');
    expect(agreed.blocs.security.attitude).toBeGreaterThan(forced.blocs.security.attitude);
    expect(cancelVote(pending).vote).toBeNull();
    expect(cancelVote(pending).resolved.tigers_flies).toBeUndefined();
    expect(() => resolveVote({ ...pending, capital: 0 }, 'consensus')).toThrow();
  });

  it('stances follow the blocs\' ideology', () => {
    const g = start(1);
    const leninist = analyzeChoice(g, 'x', { id: 'x', axes: { politics: 30 } });
    const reform = analyzeChoice(g, 'x', { id: 'x', axes: { politics: -30 } });
    expect(leninist.supporters).toContain('security');
    expect(leninist.opponents).toContain('tuanpai');
    expect(reform.supporters).toContain('tuanpai');
    expect(reform.opponents).toContain('security');
  });

  it('gambles are deterministic for a given rng state', () => {
    const g = withCard(start(5), 'chinese_dream');
    const pick = (s: GameState) => {
      const n = chooseOption(s, 'chinese_dream', 'committee');
      return n.vote ? resolveVote(n, 'force') : n;
    };
    expect(pick(g).outcomes.chinese_dream).toBe(pick(g).outcomes.chinese_dream);
    const seen = new Set(Array.from({ length: 40 }, (_, i) => pick({ ...g, rng: i * 7919 }).outcomes.chinese_dream));
    expect(seen).toEqual(new Set(['success', 'failure']));
  });

  it('clamps meters to 0..100', () => {
    const m = applyEffects({ mood: 5, economy: 95, military: 50, international: 50, power: 50 }, { economy: 20, mood: -20 });
    expect(m.economy).toBe(100);
    expect(m.mood).toBe(0);
  });

  it('chained events need their flags', () => {
    const g = { ...start(1), turn: 10 };
    const crash = findEvent('stock_crash')!;
    expect(isEligible(crash, g)).toBe(false);
    expect(isEligible(crash, { ...g, flags: ['bubble'] })).toBe(true);
  });
});

describe('elite politics', () => {
  it('coup risk rises with hostile blocs and backlash, falls with organs', () => {
    const g = start(1);
    const base = coupRisk(g);
    const hostile = structuredClone(g);
    hostile.blocs.jiang.attitude = -100;
    expect(coupRisk(hostile)).toBeGreaterThan(base);
    expect(coupRisk({ ...g, backlash: 20 })).toBeGreaterThan(base);
    expect(coupRisk({ ...g, organs: { ...g.organs, pap: true, mss: true } })).toBeLessThan(base);
  });

  it('a coup risk of 100 ends the game', () => {
    const g = withCard({ ...start(2), backlash: 200 }, 'tigers_flies');
    const s = resolveVote(chooseOption(g, 'tigers_flies', 'both'), 'force');
    expect(s.phase).toBe('ended');
    expect(s.ending?.id).toBe('coup');
  });

  it('red phone: deals cost capital, warnings depend on dirt', () => {
    const g = start(1);
    const deal = phoneCall(g, 'tuanpai', 'deal');
    expect(deal.capital).toBe(g.capital - CAPITAL.callCost);
    expect(deal.blocs.tuanpai.attitude).toBeGreaterThan(g.blocs.tuanpai.attitude);
    expect(deal.calls).toBe(g.calls - 1);
    const dirty = structuredClone(g);
    dirty.blocs.jiang.dirt = 80;
    expect(phoneCall(dirty, 'jiang', 'warn').blocs.jiang.attitude).toBeGreaterThan(dirty.blocs.jiang.attitude);
    const clean = structuredClone(g);
    clean.blocs.tuanpai.dirt = 10;
    expect(phoneCall(clean, 'tuanpai', 'warn').blocs.tuanpai.attitude).toBeLessThan(clean.blocs.tuanpai.attitude);
    let out = g;
    for (let i = 0; i < 5; i++) out = phoneCall(out, 'tuanpai', 'warn');
    expect(out.calls).toBe(0);
  });

  it('appointments need capital and power, and anger the organ\'s owner', () => {
    const g = { ...start(1), capital: 50, meters: { ...start(1).meters, power: 50 } };
    expect(canAppoint(g, 'pap')).toBe(true);
    const s = appoint(g, 'pap');
    expect(s.organs.pap).toBe(true);
    expect(s.blocs.security.attitude).toBeLessThan(g.blocs.security.attitude);
    expect(canAppoint(s, 'mss')).toBe(false);
    expect(canAppoint({ ...g, meters: { ...g.meters, power: 20 } }, 'pap')).toBe(false);
  });

  it('purges need the discipline commission; the odds follow the dirt', () => {
    const g = { ...start(1), capital: 60 };
    expect(canPurge(g, 'security')).toBe(false);
    const armed = { ...g, organs: { ...g.organs, ccdi: true } };
    expect(canPurge(armed, 'security')).toBe(true);
    expect(canPurge(armed, 'xi')).toBe(false);
    expect(purgeChance(armed, 'security')).toBeGreaterThan(purgeChance(armed, 'tuanpai'));
    const results = new Set<string>();
    for (let i = 0; i < 30; i++) {
      const s = purge({ ...armed, rng: i * 104729 }, 'jiang');
      expect(s.capital).toBe(armed.capital - CAPITAL.purgeCost);
      expect(s.backlash).toBeGreaterThan(armed.backlash);
      results.add(s.purgeCount > armed.purgeCount ? 'success' : 'failure');
    }
    expect(results).toEqual(new Set(['success', 'failure']));
  });

  it('high power fogs and flatters your view of the blocs', () => {
    const g = start(1);
    const clear = perceivedAttitude(g, 'jiang');
    expect(clear.low).toBe(g.blocs.jiang.attitude);
    expect(clear.high).toBe(g.blocs.jiang.attitude);
    const fog = perceivedAttitude({ ...g, meters: { ...g.meters, power: 95 } }, 'jiang');
    expect(fog.high - fog.low).toBeGreaterThan(10);
    expect((fog.high + fog.low) / 2).toBeGreaterThan(g.blocs.jiang.attitude);
  });

  it('the axes push the forecast', () => {
    const g = start(2);
    const hawk = { ...g, axes: { ...g.axes, foreign: 90 } };
    expect(forecast(hawk).military).toBeGreaterThan(forecast(g).military);
    expect(forecast(hawk).international).toBeLessThan(forecast(g).international);
  });
});

describe('turns', () => {
  it('cannot end a turn with open cards', () => {
    expect(() => endTurn(start(3))).toThrow();
  });
  it('advances a quarter and writes a report', () => {
    const g = resolveHand(start(3));
    expect(handComplete(g)).toBe(true);
    const next = endTurn(g);
    expect(next.turn).toBe(1);
    expect(next.history).toHaveLength(2);
    expect(next.report?.news.some((n) => n.kind === 'event')).toBe(true);
    expect(acknowledgeReport(next).report).toBeNull();
    expect(next.hand.length).toBeGreaterThanOrEqual(1);
    expect(next.calls).toBeGreaterThan(0);
  });
  it('Beidaihe judges you every third quarter', () => {
    let g = start(4);
    while (g.phase === 'turn' && turnToDate(g.turn).quarter !== 3) g = endTurn(resolveHand(acknowledgeReport(g)));
    const next = endTurn(resolveHand(acknowledgeReport(g)));
    expect(next.report?.news.some((n) => n.kind === 'beidaihe')).toBe(true);
  });
  it('a meter at zero ends the game with the matching loss', () => {
    const g = withCard({ ...start(4), meters: { ...start(4).meters, power: 3 } }, 'tigers_flies');
    let lost = chooseOption(g, 'tigers_flies', 'committee');
    if (lost.vote) lost = resolveVote(lost, 'consensus');
    expect(lost.phase).toBe('ended');
    expect(lost.ending?.id).toBe('sidelined');
  });
  it('switches to Five-Year Plans after 2017', () => {
    const s = play(11, carefulPicker, keepAxes);
    expect(s.history.some((h) => h.turn === CONTENT_END_TURN + 1)).toBe(true);
  });
  it('plans can move each axis only so far', () => {
    const g = { ...start(1), axes: { politics: 0, economics: 0, foreign: 0 } };
    expect(planAxisRange(g, 'politics')).toEqual([-30, 30]);
    expect(() => runPlan(start(1))).toThrow();
  });
  it('dealHand never repeats a one-off event', () => {
    let g = start(9);
    const seen = new Set<string>(g.hand);
    for (let i = 0; i < CONTENT_END_TURN; i++) {
      g = resolveHand(acknowledgeReport(g));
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
    const s = play('full', carefulPicker, balancedPlanner);
    expect(s.phase).toBe('ended');
    expect(s.turn).toBeGreaterThan(FINAL_TURN);
    expect(defaultContent.endings.find((e) => e.id === s.ending?.id)?.kind).toBe('win');
  });

  it('must events always appear in their window (unconditional ones)', () => {
    const musts = defaultContent.events.filter((e) => e.priority === 'must' && !e.requires && !e.excludes && e.from >= 0);
    for (let seed = 0; seed < 20; seed++) {
      const s = play(seed, carefulPicker);
      for (const e of musts) if (s.turn > e.to) expect(s.seen[e.id], `${e.id} seed ${seed}`).toBeDefined();
    }
  });

  it('all three win endings and a coup are reachable', () => {
    const endings = new Set<string>();
    for (let i = 0; i < 30; i++) {
      endings.add(play(i, ambitiousPicker, balancedPlanner, undefined, shrewdActor).ending!.id);
      endings.add(play(i, randomPicker(i), keepAxes).ending!.id);
      endings.add(play(i, axisPicker('politics'), pushPlanner({ politics: 30, economics: 30 }), alwaysForce).ending!.id);
    }
    expect(endings).toContain('rejuvenation');
    expect(endings).toContain('moderately_prosperous');
    expect(endings).toContain('middle_income_trap');
    expect(endings).toContain('coup');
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
    const g = start(1);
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
    if (s.turn > FINAL_TURN) expect(got).toContain('long_march');
    expect(earnedAchievements({ ...s, purgeCount: 5 })).toContain('night_of_long_knives');
    expect(earnedAchievements({ ...s, organs: Object.fromEntries(ORGANS.map((o) => [o, true])) as GameState['organs'] })).toContain('gun_and_knife');
    expect(earnedAchievements({ ...s, axes: { politics: 75, economics: 55, foreign: 70 } })).toContain('rudds_xi');
  });
});

describe('save and load', () => {
  it('round-trips through storage', () => {
    const store = memoryStore();
    let g = start('save');
    g = chooseOption(g, g.hand[0], findEvent(g.hand[0])!.choices[0].id);
    if (g.vote) g = resolveVote(g, 'force');
    expect(saveGame(store, g)).toBe(true);
    const loaded = loadGame(store) as GameState;
    expect(loaded).toEqual(g);
    // Continuing from a loaded game gives the same result as continuing the original.
    const finish = (s: GameState) => endTurn(resolveHand(s));
    expect(finish(loaded)).toEqual(finish(g));
  });
  it('rejects corrupt and old data', () => {
    expect(deserialize('not json')).toBeNull();
    expect(deserialize('{"version":2}')).toBeNull();
    expect(deserialize(JSON.stringify({ ...newGame(1), version: 1 }))).toBeNull();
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
    const g = dealHand({ ...start(1), hand: [], seen: {} }, pack);
    expect(g.hand).toContain('gen_1');
    const next = chooseOption(g, 'gen_1', 'a', pack);
    expect(next.resolved.gen_1).toBe('a');
  });
});

describe('doctrine labels', async () => {
  const { doctrineOf } = await import('../src/ui/doctrine');
  it('names the line from the axes', () => {
    expect(doctrineOf({ politics: 0, economics: -10, foreign: -25 })).toBe('consensus');
    expect(doctrineOf({ politics: 75, economics: 55, foreign: 70 })).toBe('mln');
    expect(doctrineOf({ politics: -60, economics: -60, foreign: -40 })).toBe('reform');
    expect(doctrineOf({ politics: 60, economics: -50, foreign: -10 })).toBe('singapore');
  });
});
