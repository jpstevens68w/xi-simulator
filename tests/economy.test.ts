import { describe, expect, it } from 'vitest';
import { chooseOption, endTurn, findEvent, finishPrologue, newGame } from '../src/engine/game';
import {
  addLocalDebt, canLaunch, economyDefaults, economyQuarter, launchProject, projectStatus, setDumping, setGrowthTarget, setProperty,
  setStimulus, setYouthHidden, stimulusRange, targetMet, trendGrowth,
} from '../src/engine/economy';
import { Rng } from '../src/engine/rng';
import { dateToTurn } from '../src/engine/calendar';
import { GROWTH, LOCAL_DEBT, PROJECTS, STIMULUS } from '../src/content/economy';
import { deserialize, serialize } from '../src/engine/save';
import { newsText } from '../src/ui/components';
import { en } from '../src/i18n/en';
import type { GameState } from '../src/engine/types';

function start(seed: number | string = 1): GameState {
  let s = newGame(seed);
  for (const id of s.hand) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
  return finishPrologue(s);
}

/** A state at a given turn, for testing the quarter in isolation. */
function at(turn: number, s = start()): GameState {
  return { ...structuredClone(s), turn };
}

describe('NDRC dials', () => {
  it('starts with defaults and survives a save round trip, including older saves without it', () => {
    const s = start();
    expect(s.economy.target).toBe('around5');
    expect(deserialize(serialize(s))!.economy).toEqual(s.economy);
    const old = JSON.parse(serialize(s));
    delete old.economy;
    expect(deserialize(JSON.stringify(old))!.economy).toEqual(economyDefaults());
  });

  it('only announces the growth target in Q1', () => {
    const s = start(); // Q4 2012
    expect(setGrowthTarget(s, 'high')).toBe(s);
    const q1 = at(dateToTurn(2013, 1), s);
    const next = setGrowthTarget(q1, 'high');
    expect(next.economy.target).toBe('high');
    expect(next.blocs.tuanpai.attitude).toBeGreaterThan(q1.blocs.tuanpai.attitude);
  });

  it('moves stimulus one step from where the quarter began, and changing your mind nets out', () => {
    const s = start();
    const [lo, hi] = stimulusRange(s);
    expect(hi - s.economy.stimulus).toBe(STIMULUS.step);
    expect(s.economy.stimulus - lo).toBe(STIMULUS.step);
    const up = setStimulus(s, 100);
    expect(up.economy.stimulus).toBe(s.economy.stimulus + STIMULUS.step);
    expect(up.blocs.tuanpai.attitude).toBeGreaterThan(s.blocs.tuanpai.attitude);
    expect(stimulusRange(up)).toEqual([lo, hi]);
    const back = setStimulus(up, s.economy.stimulus);
    expect(back.economy.stimulus).toBe(s.economy.stimulus);
    expect(back.blocs).toEqual(s.blocs);
    expect(back.axes).toEqual(s.axes);
  });

  it('property: red lines anger the provinces and shift the economic axis left', () => {
    const s = start();
    const next = setProperty(s, 'redlines');
    expect(next.blocs.tuanpai.attitude).toBeLessThan(s.blocs.tuanpai.attitude);
    expect(next.axes.economics).toBeGreaterThan(s.axes.economics);
    expect(setProperty(next, 'prop').blocs).toEqual(s.blocs);
  });
});

describe('the economic quarter', () => {
  it('local officials borrow to hit an ambitious target, and the debt piles up', () => {
    const s = at(dateToTurn(2028, 2));
    s.economy.target = 'high';
    const before = s.economy.localDebt;
    economyQuarter(s, new Rng(1));
    expect(s.economy.growth).toBeGreaterThan(s.economy.trueGrowth);
    expect(s.economy.localDebt).toBeGreaterThan(before);
  });

  it('judges the target at year end: hit gains power, miss loses face', () => {
    const q4 = dateToTurn(2014, 4);
    const hit = at(q4);
    hit.economy.target = 'around5';
    hit.economy.yearGrowth = [7, 7, 7];
    const p0 = hit.meters.power;
    const news = economyQuarter(hit, new Rng(3));
    expect(news.some((n) => n.key === 'growth_hit')).toBe(true);
    expect(hit.economy.record.hits).toBe(1);
    expect(hit.meters.power).toBeGreaterThanOrEqual(Math.min(100, p0));
    expect(targetMet('high', 7)).toBe(false);
    expect(targetMet('around5', 4.6)).toBe(true);
  });

  it('a big local-debt pile bursts as an LGFV crisis and shrinks', () => {
    const s = at(dateToTurn(2020, 2));
    s.economy.localDebt = LOCAL_DEBT.forced + 2;
    const econ0 = s.meters.economy;
    const news = economyQuarter(s, new Rng(5));
    expect(news.some((n) => n.key === 'lgfv_crisis')).toBe(true);
    expect(s.economy.localDebt).toBeLessThan(50);
    expect(s.meters.economy).toBeLessThan(econ0);
    expect(newsText(news.find((n) => n.key === 'lgfv_crisis')!)).toContain('financing vehicle');
  });

  it('stimulus below the discipline line pays debt down', () => {
    const s = at(dateToTurn(2016, 2));
    s.economy.stimulus = 0;
    s.economy.localDebt = 25;
    economyQuarter(s, new Rng(2));
    expect(s.economy.localDebt).toBeLessThan(25);
  });

  it('hiding youth unemployment moves the anger onto the censors’ pile', () => {
    const base = at(dateToTurn(2030, 2));
    base.economy.youth = 25;
    base.economy.stimulus = 40;
    const shown = structuredClone(base);
    const hidden = setYouthHidden({ ...structuredClone(base), phase: 'turn' }, true);
    economyQuarter(shown, new Rng(9));
    economyQuarter(hidden, new Rng(9));
    expect(hidden.hidden).toBeGreaterThan(shown.hidden);
    expect(hidden.meters.mood).toBeGreaterThan(shown.meters.mood);
  });

  it('dumping overcapacity abroad shrinks the glut', () => {
    const s = setDumping(at(dateToTurn(2024, 2)), true);
    s.economy.overcapacity = 70;
    economyQuarter(s, new Rng(4));
    expect(s.economy.overcapacity).toBeLessThan(70);
  });

  it('addLocalDebt is the single entry point and stays within 0..100', () => {
    const s = start();
    addLocalDebt(s, 500, 'guizhou');
    expect(s.economy.localDebt).toBe(100);
    addLocalDebt(s, -500);
    expect(s.economy.localDebt).toBe(0);
  });

  it('trend growth falls over time to a floor', () => {
    expect(trendGrowth(0)).toBeCloseTo(GROWTH.trendStart);
    expect(trendGrowth(dateToTurn(2035, 4))).toBeLessThan(trendGrowth(dateToTurn(2020, 1)));
    expect(trendGrowth(10000)).toBe(GROWTH.trendFloor);
  });
});

describe('big projects', () => {
  it('respects dates, capital and one launch each', () => {
    const s = start();
    expect(projectStatus(s, 'mic2025')).toBe('locked');
    const later = at(dateToTurn(2015, 3), s);
    later.capital = 50;
    expect(canLaunch(later, 'mic2025')).toBe(true);
    const launched = launchProject(later, 'mic2025');
    expect(launched.capital).toBe(50 - PROJECTS.find((p) => p.id === 'mic2025')!.capital);
    expect(launched.regions.europe).toBeLessThan(later.regions.europe);
    expect(projectStatus(launched, 'mic2025')).toBe('building');
    expect(launchProject(launched, 'mic2025')).toBe(launched);
    expect(launched.pending.at(-1)?.key).toBe('ndrc_mic2025');
    expect(newsText(launched.pending.at(-1)!)).toContain('Made in China 2025');
  });

  it('pays off years later, as a success or a white elephant', () => {
    let s = at(dateToTurn(2014, 1));
    s.capital = 50;
    s = launchProject(s, 'hsr');
    for (let i = 0; i < 8; i++) {
      economyQuarter(s, new Rng(100 + i));
      s.turn += 1;
    }
    expect(s.economy.projects.hsr.done).toBe(true);
    expect(['success', 'white_elephant']).toContain(s.economy.projects.hsr.outcome);
  });

  it('the debt swap shrinks the pile and can be repeated after a cooldown', () => {
    let s = at(dateToTurn(2016, 1));
    s.capital = 60;
    s.economy.localDebt = 50;
    s = launchProject(s, 'debt_swap');
    expect(s.economy.localDebt).toBe(30);
    expect(projectStatus(s, 'debt_swap')).toBe('cooldown');
    expect(projectStatus({ ...s, turn: s.turn + 12 }, 'debt_swap')).toBe('available');
  });

  it('every project and news key has English text', () => {
    for (const p of PROJECTS) {
      expect(en.economy.projectList[p.id as keyof typeof en.economy.projectList]).toBeDefined();
      expect(en.economy.news[`ndrc_${p.id}`]).toBeDefined();
      if (p.build > 0) expect(en.economy.news[`ndrc_${p.id}_done`]).toBeDefined();
      if (p.whiteElephant) expect(en.economy.news[`ndrc_${p.id}_white_elephant`]).toBeDefined();
    }
  });
});

describe('a full quarter', () => {
  it('runs the economy as part of endTurn', () => {
    let s = start();
    for (const id of s.hand) {
      s = chooseOption(s, id, findEvent(id)!.choices[0].id);
      if (s.vote) s = { ...s, vote: null, resolved: { ...s.resolved, [id]: findEvent(id)!.choices[0].id } };
    }
    const next = endTurn(s);
    expect(next.economy.yearGrowth.length + next.economy.record.hits + next.economy.record.misses).toBeGreaterThan(0);
  });
});
