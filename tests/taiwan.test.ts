import { describe, expect, it } from 'vitest';
import { chooseOption, endTurn, findEvent, finishPrologue, newGame } from '../src/engine/game';
import {
  canTakeStraitAction, crisisDamping, flashSuppressed, lossCushion, straitActionsLeft, straitActionStatus, takeStraitAction, taiwanQuarter,
} from '../src/engine/taiwan';
import { deserialize } from '../src/engine/save';
import { STRAIT_ACTIONS, STRAIT_GROUPS, TAIWAN } from '../src/content/taiwan';
import { en } from '../src/i18n/en';
import type { GameState } from '../src/engine/types';

function start(seed: number | string = 1): GameState {
  let s = newGame(seed);
  for (const id of s.hand) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
  s = finishPrologue(s);
  return { ...s, capital: 60 };
}

describe('Taiwan and US actions', () => {
  it('every action has text, a group and news', () => {
    for (const a of STRAIT_ACTIONS) {
      expect(STRAIT_GROUPS).toContain(a.group);
      expect(en.taiwan.actions[a.id as keyof typeof en.taiwan.actions]?.name).toBeTruthy();
      expect((en.news as Record<string, string>)[`strait_${a.id}`]).toBeTruthy();
    }
    for (const g of STRAIT_GROUPS) expect(STRAIT_ACTIONS.some((a) => a.group === g)).toBe(true);
  });

  it('gray-zone pressure raises deterrence more than tension and pleases the PLA', () => {
    const s = start();
    const n = takeStraitAction(s, 'air_incursions');
    expect(n.strait.deterrence - s.strait.deterrence).toBeGreaterThan(n.strait.tension - s.strait.tension);
    expect(n.strait.tension).toBeGreaterThan(s.strait.tension);
    expect(n.blocs.pla.attitude).toBeGreaterThan(s.blocs.pla.attitude);
    expect(n.capital).toBe(s.capital - 1);
    expect(n.pending.at(-1)?.key).toBe('strait_air_incursions');
  });

  it('limits actions per quarter and enforces cooldowns', () => {
    let s = start();
    s = takeStraitAction(s, 'kinmen_patrols');
    expect(straitActionStatus(s, 'kinmen_patrols').block).toBe('cooldown');
    s = takeStraitAction(s, 'trade_perks');
    expect(straitActionsLeft(s)).toBe(0);
    expect(canTakeStraitAction(s, 'hotline')).toBe(false);
    expect(takeStraitAction(s, 'hotline')).toBe(s);
  });

  it('needs enough capital', () => {
    const s = { ...start(), capital: 3 };
    expect(straitActionStatus(s, 'summit').block).toBe('capital');
  });

  it('CIPS can only be built once', () => {
    let s = start();
    s = { ...s, turn: 10 };
    s = takeStraitAction(s, 'cips');
    expect(s.taiwan.resilience).toBeGreaterThan(0);
    expect(straitActionStatus({ ...s, turn: 30 }, 'cips').block).toBe('done');
  });

  it('a back channel and stockpiles damp crises and cushion losses', () => {
    let s = start();
    expect(crisisDamping(s)).toBe(1);
    expect(lossCushion(s)).toBe(0);
    s = takeStraitAction(s, 'summit');
    s = takeStraitAction(s, 'stockpile_oil');
    expect(crisisDamping(s)).toBeLessThan(1);
    expect(lossCushion(s)).toBeGreaterThan(0);
    expect(lossCushion(s)).toBeLessThanOrEqual(TAIWAN.maxCushion);
  });

  it('united front work can be exposed, at a cost in standing', () => {
    let exposed = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const s = structuredClone(start(seed));
      s.taiwan.exposure = 90;
      const before = s.meters.international;
      const news = taiwanQuarter(s);
      if (news.some((n) => n.key === 'front_exposed')) {
        exposed += 1;
        expect(s.meters.international).toBeLessThan(before);
        expect(s.taiwan.exposure).toBe(0);
      }
    }
    expect(exposed).toBeGreaterThan(5);
  });

  it('carrots tip a Taiwanese election, and a friendly result calls off the next flashpoint', () => {
    const vote = TAIWAN.elections.find((e) => e.year === 2024)!;
    const warm = structuredClone(start());
    warm.turn = vote.turn;
    warm.taiwan.lean = 60;
    taiwanQuarter(warm);
    expect(warm.taiwan.elections[2024]).toBe('friendly');
    expect(flashSuppressed(warm, 'lai_2024')).toBe(true);

    const cold = structuredClone(start());
    cold.turn = vote.turn;
    cold.taiwan.lean = -60;
    taiwanQuarter(cold);
    expect(cold.taiwan.elections[2024]).toBe('hostile');
    expect(flashSuppressed(cold, 'lai_2024')).toBe(false);
  });

  it('taking no actions leaves the main dice untouched', () => {
    const s = start();
    const a = endTurn({ ...s, hand: [], resolved: {} });
    const b = endTurn({ ...s, hand: [], resolved: {}, taiwan: { ...s.taiwan, exposure: 0 } });
    expect(a.rng).toBe(b.rng);
  });

  it('older saves get the track', () => {
    const s = start() as Partial<GameState>;
    delete s.taiwan;
    const loaded = deserialize(JSON.stringify(s))!;
    expect(loaded.taiwan.lean).toBe(TAIWAN.leanBase);
  });
});
