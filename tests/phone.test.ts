// The red phone as a tool: deals and promises, unanswered calls, intel, wiretaps, incoming plots and military calls.
import { describe, expect, it } from 'vitest';
import { analyzeChoice, appoint, canCall, chooseOption, dealHand, endTurn, findEvent, finishPrologue, newGame, phoneCall, purge, resolveVote, wiretap } from '../src/engine/game';
import { answersPhone, intelTargets, lieChance } from '../src/engine/phone';
import { deserialize, serialize } from '../src/engine/save';
import { defaultContent } from '../src/engine/content';
import { PHONE } from '../src/content/phone';
import { en } from '../src/i18n/en';
import { eventText } from '../src/i18n';
import type { BlocKey, GameState } from '../src/engine/types';

function start(seed: number | string = 1): GameState {
  let s = newGame(seed);
  for (const id of s.hand) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
  return finishPrologue(s);
}

function withCard(s: GameState, id: string): GameState {
  return { ...s, hand: [id], resolved: {}, vote: null, seen: { ...s.seen, [id]: s.turn } };
}

function finishHand(s: GameState): GameState {
  for (const id of s.hand) {
    if (s.phase !== 'turn' || s.resolved[id]) continue;
    s = chooseOption(s, id, findEvent(id)!.choices[0].id);
    if (s.vote) s = resolveVote(s, 'force');
  }
  return s;
}

/** Find a contested option and the bloc that opposes it. */
function contested(s: GameState): { id: string; choice: string; bloc: BlocKey } {
  for (const ev of defaultContent.events) {
    if (ev.meeting === 'prologue' || ev.phone) continue;
    for (const c of ev.choices) {
      const v = analyzeChoice(s, ev.id, c);
      const b = v.opponents.find((x) => x !== 'xi' && answersPhone(s, x));
      if (b) return { id: ev.id, choice: c.id, bloc: b };
    }
  }
  throw new Error('no contested option');
}

describe('deals before a vote', () => {
  it('a pledged bloc stays quiet on this quarter\'s votes, and owes you nothing more', () => {
    const s = start();
    const { id, choice, bloc } = contested(s);
    const c = findEvent(id)!.choices.find((x) => x.id === choice)!;
    expect(analyzeChoice(s, id, c).opponents).toContain(bloc);
    const dealt = phoneCall(s, bloc, 'deal', 'leniency');
    expect(dealt.calls).toBe(s.calls - 1);
    expect(dealt.capital).toBe(s.capital);
    expect(dealt.phone.pledged).toContain(bloc);
    expect(dealt.phone.promises).toEqual([{ bloc, kind: 'leniency', made: s.turn, until: s.turn + PHONE.promiseLength.leniency }]);
    expect(analyzeChoice(dealt, id, c).opponents).not.toContain(bloc);
    // The pledge lapses at the end of the quarter.
    const next = endTurn(finishHand(dealt));
    expect(next.phone.pledged).toEqual([]);
  });

  it('a ministry costs capital and hands over seats', () => {
    const s = { ...start(), capital: 40 };
    const out = phoneCall(s, 'tuanpai', 'deal', 'ministry');
    expect(out.capital).toBe(40 - PHONE.ministryCost);
    expect(out.blocs.tuanpai.strength).toBeGreaterThan(s.blocs.tuanpai.strength);
  });

  it('breaking a promise angers the bloc, worries the rest, and is remembered', () => {
    let s = { ...start(), capital: 60 };
    s.organs = { ...s.organs, ccdi: true };
    s = phoneCall(s, 'jiang', 'deal', 'leniency');
    const before = s;
    const out = purge(s, 'jiang');
    expect(out.phone.grudges.jiang).toBe(1);
    expect(out.phone.broken).toBe(1);
    expect(out.phone.promises).toEqual([]);
    expect(out.blocs.tuanpai.attitude).toBeLessThan(before.blocs.tuanpai.attitude);
    expect(out.pending.some((n) => n.key === 'phone_broken')).toBe(true);
  });

  it('installing a loyalist in an organ a bloc holds breaks a ministry promise', () => {
    let s = { ...start(), capital: 80 };
    s.meters = { ...s.meters, power: 60 };
    s = phoneCall(s, 'security', 'deal', 'ministry');
    const out = appoint(s, 'pap');
    expect(out.phone.grudges.security).toBe(1);
  });

  it('a promise kept to the end earns a little trust', () => {
    let s = phoneCall(start(), 'princelings', 'deal', 'leniency');
    for (let i = 0; i <= PHONE.promiseLength.leniency && s.phase === 'turn'; i++) s = endTurn(finishHand({ ...s, report: null }));
    if (s.phase !== 'turn') return;
    expect(s.phone.promises.filter((p) => p.bloc === 'princelings')).toEqual([]);
    expect(s.phone.grudges.princelings ?? 0).toBe(0);
  });

  it('a bloc that remembers a broken promise will not deal, and two make it stop answering', () => {
    const s = start();
    s.phone.grudges.jiang = 1.6;
    expect(canCall(s, 'deal', 'jiang', 'leniency')).toBe(false);
    expect(answersPhone(s, 'jiang')).toBe(true);
    s.phone.grudges.jiang = 2;
    expect(answersPhone(s, 'jiang')).toBe(false);
    expect(canCall(s, 'warn', 'jiang')).toBe(false);
  });
});

describe('calls go unanswered', () => {
  it('a hostile bloc lets the phone ring, and the quarter report says so', () => {
    const s = start();
    s.blocs.security.attitude = PHONE.ringOut - 10;
    expect(answersPhone(s, 'security')).toBe(false);
    const out = phoneCall(s, 'security', 'deal', 'leniency');
    expect(out).toBe(s);
    const next = endTurn(finishHand(s));
    if (next.phase !== 'turn') return;
    if (!answersPhone(next, 'security')) {
      expect(next.phone.silent).toContain('security');
      expect(next.report!.news.some((n) => n.key === 'phone_rings_out' && n.data?.bloc === 'security')).toBe(true);
    }
  });
});

describe('fishing for intel', () => {
  it('a friendly source answers about a whisper on the agenda, and the planter nearly always lies', () => {
    const rumorCard = defaultContent.events.find((e) => e.intrigue?.truth !== undefined && e.intrigue.subject)!;
    let lies = 0;
    let n = 0;
    for (let seed = 1; seed <= 80; seed++) {
      const s = withCard(start(seed), rumorCard.id);
      const planter: BlocKey = rumorCard.intrigue!.subject === 'jiang' ? 'tuanpai' : 'jiang';
      s.intrigue.rumors[rumorCard.id] = { truth: false, planter, revealed: false };
      s.blocs[planter].attitude = 40;
      expect(intelTargets(s, planter).some((t) => t.kind === 'rumor')).toBe(true);
      expect(lieChance(s, planter, { kind: 'rumor', event: rumorCard.id })).toBe(PHONE.liePlanter);
      const out = phoneCall({ ...s, rng: seed * 7919 }, planter, 'intel', { kind: 'rumor', event: rumorCard.id });
      const tip = out.phone.tips[rumorCard.id];
      expect(tip.from).toBe(planter);
      n += 1;
      if (tip.says === 'true') lies += 1;
    }
    expect(lies / n).toBeGreaterThan(0.6);
  });

  it('a cold bloc tells you nothing', () => {
    const s = start();
    s.blocs.pla.attitude = 0;
    expect(canCall(s, 'intel', 'pla')).toBe(false);
  });

  it('asking about an agenda leaves a tip', () => {
    const s = start();
    s.blocs.princelings.attitude = 50;
    const out = phoneCall(s, 'princelings', 'intel', { kind: 'agenda', bloc: 'pla' });
    expect(out.phone.agendaTips.pla?.from).toBe('princelings');
  });
});

describe('wiretaps', () => {
  it('need the security organs, use a call, and reveal the two least friendly blocs', () => {
    const s = start();
    expect(wiretap(s)).toBe(s);
    s.organs = { ...s.organs, mss: true, pap: true };
    const out = wiretap(s);
    expect(out.calls).toBe(s.calls - 1);
    expect(out.phone.heard?.blocs).toHaveLength(2);
    expect(out.phone.taps).toEqual([s.turn]);
  });

  it('exposure frightens the blocs and raises military whispers', () => {
    let exposed = 0;
    for (let seed = 1; seed <= 40; seed++) {
      const s = { ...start(), rng: seed * 104729 };
      s.organs = { ...s.organs, mss: true, polileg: true };
      const out = wiretap(s);
      if (out.pending.some((n) => n.key === 'phone_tap_exposed')) {
        exposed += 1;
        expect(out.intrigue.unrest).toBeGreaterThan(s.intrigue.unrest);
      }
    }
    expect(exposed).toBeGreaterThan(0);
    expect(exposed).toBeLessThan(25);
  });
});

describe('incoming calls', () => {
  it('replace an optional card and never lengthen a quarter', () => {
    let calls = 0;
    for (let seed = 1; seed <= 30; seed++) {
      let s = start(seed);
      for (let q = 0; q < 30 && s.phase === 'turn'; q++) {
        const incoming = s.hand.filter((id) => findEvent(id)!.phone);
        expect(incoming.length).toBeLessThanOrEqual(1);
        calls += incoming.length;
        expect(s.hand.length).toBeLessThanOrEqual(5);
        // Always taking the first option can lose the game mid-quarter (headwinds), so stop when it does.
        const played = finishHand({ ...s, report: null });
        if (played.phase !== 'turn') break;
        s = endTurn(played);
      }
    }
    expect(calls).toBeGreaterThan(20);
  });

  it('a plot names who called and against whom, and each answer moves both blocs', () => {
    const base = withCard(start(), 'ph_plot');
    base.phone.plot = { by: 'princelings', against: 'jiang' };
    const text = eventText(findEvent('ph_plot')!, { plotter: 'Princelings', target: 'Shanghai' });
    expect(text.text).toContain('Princelings');
    expect(text.choices.join.label).toContain('Shanghai');
    const join = chooseOption(base, 'ph_plot', 'join');
    expect(join.blocs.jiang.attitude).toBeLessThan(base.blocs.jiang.attitude);
    expect(join.blocs.princelings.attitude).toBeGreaterThan(base.blocs.princelings.attitude);
    const report = chooseOption(base, 'ph_plot', 'report');
    expect(report.blocs.jiang.attitude).toBeGreaterThan(base.blocs.jiang.attitude);
    expect(report.blocs.princelings.attitude).toBeLessThan(base.blocs.princelings.attitude);
    const feign = chooseOption(base, 'ph_plot', 'feign');
    expect(feign.blocs.princelings.attitude).toBeLessThan(base.blocs.princelings.attitude);
    expect(['success', 'failure']).toContain(feign.outcomes.ph_plot);
    const news = join.pending.find((n) => n.key === 'ph_plot')!;
    expect(news.data).toMatchObject({ plotter: 'princelings', target: 'jiang' });
  });

  it('every incoming call has text', () => {
    for (const ev of defaultContent.events.filter((e) => e.phone)) {
      const t = en.events[ev.id];
      expect(t, ev.id).toBeDefined();
      for (const c of ev.choices) expect(t.choices[c.id]?.label, `${ev.id}.${c.id}`).toBeTruthy();
    }
  });
});

describe('saves', () => {
  it('old saves without the phone load with an empty one', () => {
    const s = start();
    const raw = JSON.parse(serialize(s));
    delete raw.phone;
    const loaded = deserialize(JSON.stringify(raw))!;
    expect(loaded.phone.promises).toEqual([]);
    expect(dealHand(loaded).hand.length).toBeGreaterThan(0);
  });
});
