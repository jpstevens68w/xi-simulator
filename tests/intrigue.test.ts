// The rumor mill: per-run decks and agendas, hidden truths, chained comebacks, Beidaihe, the elders and the rival.
import { describe, expect, test } from 'vitest';
import { chooseOption, coupRisk, endTurn, newGame, resolveVote, skipPrologue } from '../src/engine/game';
import { defaultContent } from '../src/engine/content';
import { dateToTurn, turnToDate } from '../src/engine/calendar';
import { intrigueQuarter } from '../src/engine/intrigue';
import { deserialize, serialize } from '../src/engine/save';
import { BEIDAIHE_THEMES, SLOT_IDS } from '../src/content/intrigue';
import type { GameState } from '../src/engine/types';
import { en } from '../src/i18n/en';
import { eventText } from '../src/i18n';
import { carefulPicker, play } from './strategies';

/** Put a card in hand with a chosen hidden answer, as if dealt this quarter. */
function deal(s: GameState, id: string, truth: boolean, planter: GameState['intrigue']['rumors'][string]['planter'] = null): GameState {
  const out = structuredClone(s);
  out.hand = [id];
  out.resolved = {};
  out.seen[id] = out.turn;
  out.intrigue.rumors[id] = { truth, planter, revealed: false };
  return out;
}
const pick = (s: GameState, id: string, choice: string) => {
  const t = chooseOption(s, id, choice);
  return t.vote ? resolveVote({ ...t, capital: 999 }, 'consensus') : t;
};
const started = () => {
  const s = skipPrologue(newGame(42));
  s.turn = 10;
  return s;
};

describe('per-run variety', () => {
  test('the same seed gives the same deck and agendas; different seeds differ', () => {
    expect(newGame(5).intrigue).toEqual(newGame(5).intrigue);
    const decks = new Set(Array.from({ length: 12 }, (_, i) => newGame(i).intrigue.deck.join(',')));
    const agendas = new Set(Array.from({ length: 12 }, (_, i) => JSON.stringify(newGame(i).intrigue.agendas)));
    expect(decks.size).toBeGreaterThan(8);
    expect(agendas.size).toBeGreaterThan(8);
  });

  test('the deck is a share of the slot cards, and every rival bloc has an agenda', () => {
    const s = newGame(9);
    expect(s.intrigue.deck.length).toBeGreaterThan(SLOT_IDS.length * 0.4);
    expect(s.intrigue.deck.length).toBeLessThan(SLOT_IDS.length);
    for (const b of ['tuanpai', 'jiang', 'princelings', 'security', 'pla'] as const) expect(en.intrigue.agendas[s.intrigue.agendas[b]!.split(':')[0]]).toBeDefined();
  });

  test('intrigue cards turn up in a full game', () => {
    const s = play(3, carefulPicker);
    const seen = Object.keys(s.seen);
    expect(seen.filter((id) => SLOT_IDS.includes(id)).length).toBeGreaterThan(10);
  });
});

describe('hidden truths', () => {
  test('probing a planted story exposes the planter and their agenda', () => {
    let s = deal(started(), 'ig_r_villa', false, 'security');
    const dirt = s.blocs.security.dirt;
    s = pick(s, 'ig_r_villa', 'probe');
    expect(s.intrigue.rumors.ig_r_villa.revealed).toBe(true);
    expect(s.blocs.security.dirt).toBeGreaterThan(dirt);
    expect(s.intrigue.known).toContain('security');
    expect(s.pending.some((n) => n.key === 'agenda_revealed')).toBe(true);
  });

  test('probing a true story adds evidence on the subject', () => {
    let s = deal(started(), 'ig_r_villa', true);
    const dirt = s.blocs.jiang.dirt;
    s = pick(s, 'ig_r_villa', 'probe');
    expect(s.blocs.jiang.dirt).toBeGreaterThanOrEqual(dirt + 15);
  });

  test('striking on a planted story backfires', () => {
    const base = deal(started(), 'ig_r_toast', true);
    const right = pick(base, 'ig_r_toast', 'strike');
    const wrong = pick(deal(started(), 'ig_r_toast', false, 'jiang'), 'ig_r_toast', 'strike');
    expect(wrong.meters.power).toBeLessThan(right.meters.power);
    expect(wrong.backlash).toBeGreaterThan(right.backlash);
  });

  test('a true story you vouch for always comes back, and the comeback is dealt when due', () => {
    let s = deal(started(), 'ig_v_minister', true);
    s = pick(s, 'ig_v_minister', 'reinstate');
    const chain = s.intrigue.chains.find((c) => c.event === 'ig_cb_v_minister');
    expect(chain).toBeDefined();
    s.turn = chain!.due - 1;
    s = endTurn(s);
    // Items due this very quarter go first; the comeback follows within a quarter or two.
    for (let i = 0; i < 3 && !s.hand.includes('ig_cb_v_minister'); i++) {
      for (const id of s.hand) s = pick(s, id, defaultContent.events.find((e) => e.id === id)!.choices[0].id);
      s = endTurn({ ...s, report: null });
    }
    expect(s.hand).toContain('ig_cb_v_minister');
    expect(eventText(defaultContent.events.find((e) => e.id === 'ig_cb_v_minister')!).text).toContain(en.events.ig_v_minister.title);
  });

  test('a planted story you ignore never comes back', () => {
    let s = deal(started(), 'ig_r_villa', false, 'pla');
    s = pick(s, 'ig_r_villa', 'ignore');
    expect(s.intrigue.chains).toEqual([]);
  });
});

describe('Beidaihe', () => {
  test('every summer from 2013 to 2035 has a Beidaihe card', () => {
    for (let y = 2013; y <= 2035; y++) {
      expect(BEIDAIHE_THEMES[y], String(y)).toBeDefined();
      expect(defaultContent.events.some((e) => e.id === `ig_bd_${y}` && e.meeting === 'beidaihe')).toBe(true);
    }
  });

  test('the Beidaihe card is dealt in Q3 even on a crowded agenda', () => {
    for (const seed of [1, 2, 5, 8]) {
      const s = play(seed, carefulPicker);
      for (let y = 2013; y <= 2035; y++) if (s.turn > dateToTurn(y, 3)) expect(s.seen[`ig_bd_${y}`], `${y} seed ${seed}`).toBe(dateToTurn(y, 3));
    }
    expect(turnToDate(dateToTurn(2020, 3)).quarter).toBe(3);
  });
});

describe('elders, the army and the rival', () => {
  test('ignoring the elders long enough brings an ultimatum', () => {
    const s = started();
    s.blocs.elders.attitude = -50;
    intrigueQuarter(s);
    expect(s.flags).toContain('elders_restless');
    const next = endTurn({ ...s, hand: [], resolved: {} });
    expect(next.hand).toContain('ig_e_ultimatum');
  });

  test('military whispers raise coup risk and fade', () => {
    const s = started();
    const before = coupRisk(s);
    s.intrigue.unrest = 40;
    expect(coupRisk(s)).toBeGreaterThan(before);
    intrigueQuarter(s);
    expect(s.intrigue.unrest).toBeLessThan(40);
  });

  test('an unchecked rival grows, drains power and reaches the next stage', () => {
    let s = deal(started(), 'ig_rv_rise', true);
    s = pick(s, 'ig_rv_rise', 'let_be');
    expect(s.flags).toContain('rival_rising');
    const power = s.meters.power;
    for (let i = 0; i < 12; i++) intrigueQuarter(s);
    expect(s.intrigue.rival).toBeGreaterThan(30);
    expect(s.flags).toContain('rival_stage_1');
    expect(s.meters.power).toBeLessThan(power);
  });
});

test('old saves get a rumor mill', () => {
  const raw = JSON.parse(serialize(skipPrologue(newGame(3))));
  delete raw.intrigue;
  const loaded = deserialize(JSON.stringify(raw))!;
  expect(loaded.intrigue.deck.length).toBeGreaterThan(0);
  expect(loaded.intrigue.chains).toEqual([]);
});
