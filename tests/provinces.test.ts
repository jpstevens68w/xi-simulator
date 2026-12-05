import { describe, expect, it } from 'vitest';
import { chooseOption, coupRisk, endTurn, findEvent, finishPrologue, newGame, runPlan } from '../src/engine/game';
import {
  addProvincialDebt, appointSecretary, canAppointSecretary, inspect, localDebt, provincesCoupTerm, provincialHeirs, reserveCadres, resolveIssue,
  setFiscal, setHongKong, setShowcase, canSetShowcase, standingResponse,
} from '../src/engine/provinces';
import { heirChoices } from '../src/engine/statecraft';
import { addLocalDebt } from '../src/engine/economy';
import { LOCAL_DEBT } from '../src/content/economy';
import { deserialize, serialize } from '../src/engine/save';
import { CADRES, FIXED_ISSUES, PROV, PROVINCES, PROVINCE_DEFS } from '../src/content/provinces';
import { PROVINCE_PATHS, PROVINCE_LABELS } from '../src/content/chinamap';
import { provinceNewsText } from '../src/ui/provinces';
import { en } from '../src/i18n/en';
import type { GameState } from '../src/engine/types';

function start(seed: number | string = 1): GameState {
  let s = newGame(seed);
  for (const id of s.hand) s = chooseOption(s, id, findEvent(id)!.choices[0].id);
  return finishPrologue(s);
}

function quarter(s: GameState): GameState {
  for (const id of s.hand) {
    if (s.resolved[id]) continue;
    s = chooseOption(s, id, findEvent(id)!.choices[0].id);
    if (s.vote) s = { ...s, vote: null, resolved: { ...s.resolved, [id]: findEvent(id)!.choices[0].id } };
  }
  return endTurn(s);
}

describe('provinces: content', () => {
  it('has a map outline, label, name and boss for every province', () => {
    const bosses = new Set<string>();
    for (const p of PROVINCES) {
      expect(PROVINCE_PATHS[p]).toMatch(/^M/);
      expect(PROVINCE_LABELS[p]).toHaveLength(2);
      expect(en.provinces.names[p]).toBeTruthy();
      bosses.add(PROVINCE_DEFS[p].boss);
    }
    expect(bosses.size).toBe(PROVINCES.length);
  });

  it('names every cadre and every fixed issue', () => {
    for (const c of CADRES) expect(en.heirs[c.id]?.name).toBeTruthy();
    for (const f of FIXED_ISSUES) expect(en.provinces.fixed[f.id]).toBeTruthy();
  });
});

describe('provinces: appointments', () => {
  it('posts a loyalist, costs capital, and angers the outgoing network', () => {
    let s = start();
    s = { ...s, capital: 50 };
    const loyal = reserveCadres(s).find((c) => c.bloc === 'xi')!;
    const before = s.blocs.jiang.attitude;
    const next = appointSecretary(s, 'shanghai', loyal.id);
    expect(next.provinces.map.shanghai.boss).toBe(loyal.id);
    expect(next.capital).toBe(50 - PROV.appointCost);
    expect(next.blocs.jiang.attitude).toBeLessThan(before);
    expect(canAppointSecretary(next, 'beijing')).toBe(s.provinces.appointments > 1);
  });

  it('gives extra posts in a Party Congress quarter', () => {
    let s = start();
    while (s.turn < 20 && s.phase === 'turn') s = quarter(s);
    if (s.turn === 20 && s.phase === 'turn') expect(s.provinces.appointments).toBe(PROV.congressAppointments);
  });

  it('puts long-serving key-post holders in the heir pool', () => {
    let s = start();
    s = { ...s, capital: 50 };
    const loyal = reserveCadres(s).find((c) => c.bloc === 'xi')!;
    s = appointSecretary(s, 'guangdong', loyal.id);
    expect(provincialHeirs(s).some((c) => c.id === loyal.id)).toBe(false);
    s = { ...s, provinces: { ...s.provinces, map: { ...s.provinces.map, guangdong: { ...s.provinces.map.guangdong, tenure: PROV.heirTenure } } } };
    expect(heirChoices(s).some((c) => c.id === loyal.id)).toBe(true);
  });
});

describe('provinces: the centre and the regions', () => {
  it('inspectors reveal padded figures and add to the dossier', () => {
    let s = start();
    s = { ...s, capital: 50 };
    s.provinces.map.liaoning.gap = 12;
    const bloc = 'princelings';
    const dirt = s.blocs[bloc].dirt;
    const next = inspect(s, 'liaoning');
    expect(next.provinces.map.liaoning.gap).toBe(0);
    expect(next.blocs[bloc].dirt).toBeGreaterThan(dirt);
    expect(provinceNewsText(next.pending[next.pending.length - 1])).toContain('Liaoning');
  });

  it('moves the fiscal and Hong Kong dials one step per quarter', () => {
    const s = start();
    const f = setFiscal(s, 0);
    expect(f.provinces.fiscal).toBe(PROV.fiscalStart - PROV.dialStep);
    expect(setFiscal(f, 100).provinces.fiscal).toBe(f.provinces.fiscal);
    expect(setHongKong(s, 100).provinces.hongkong).toBe(PROV.hongkongStart + PROV.dialStep);
  });

  it('exposes local debt for other systems', () => {
    const s = start();
    const base = localDebt(s);
    const next = structuredClone(s);
    addProvincialDebt(next, 10);
    expect(localDebt(next)).toBeCloseTo(base + 10, 0);
  });

  it('allows one showcase per Five-Year Plan', () => {
    let s = start();
    s = { ...s, capital: 50 };
    s = setShowcase(s, 'yangtze');
    expect(s.provinces.showcase).toBe('yangtze');
    expect(canSetShowcase(s, 'gba')).toBe(false);
  });
});

describe('provinces: flashpoints and strongmen', () => {
  it('raises fixed flashpoints and lets you answer them', () => {
    let s = start();
    while (s.phase === 'turn' && !s.provinces.issues.some((i) => i.id === 'tianjin_2015')) s = quarter(s);
    expect(s.provinces.issues.some((i) => i.id === 'tianjin_2015')).toBe(true);
    const hidden = s.hidden;
    const next = resolveIssue(s, 'tianjin_2015', 'coverup');
    expect(next.provinces.issues.some((i) => i.id === 'tianjin_2015')).toBe(false);
    expect(next.hidden).toBeGreaterThan(hidden);
  });

  it('handles unanswered trouble under standing orders', () => {
    const s = start();
    expect(standingResponse(s, 'protest')).toBe(s.provinces.orders.unrest);
    expect(standingResponse({ ...s, capital: 0 }, 'lgfv')).toBe('default');
  });

  it('turns a big local following into coup risk', () => {
    const s = start();
    const calm = coupRisk(s);
    const t = structuredClone(s);
    t.provinces.map.chongqing.cult = 95;
    expect(provincesCoupTerm(t)).toBeGreaterThan(0);
    expect(coupRisk(t)).toBeGreaterThanOrEqual(calm);
  });

  it('plays through the Five-Year Plans with provinces in place', () => {
    let s = start(7);
    while (s.phase === 'turn') s = quarter(s);
    while (s.phase === 'plan') s = runPlan(s);
    expect(s.phase).toBe('ended');
    for (const p of PROVINCES) {
      const pr = s.provinces.map[p];
      for (const v of [pr.growth, pr.debt, pr.stability, pr.cult]) expect(v).toBeGreaterThanOrEqual(0);
    }
  });

  it('survives a save round trip and fills in older saves', () => {
    const s = start();
    expect(deserialize(serialize(s))!.provinces.map.beijing.boss).toBe(s.provinces.map.beijing.boss);
    const old = JSON.parse(serialize(s));
    delete old.provinces;
    expect(deserialize(JSON.stringify(old))!.provinces.fiscal).toBe(PROV.fiscalStart);
  });
});

describe('provinces: one local debt with the NDRC panel', () => {
  it('spreads national borrowing across the provinces', () => {
    const s = structuredClone(start());
    const avg = localDebt(s);
    const national = s.economy.localDebt;
    addLocalDebt(s, 10);
    expect(s.economy.localDebt).toBeCloseTo(national + 10, 1);
    expect(localDebt(s)).toBeGreaterThan(avg + 10 * LOCAL_DEBT.provincialShare - 1);
  });

  it('puts borrowing named for a province in that province', () => {
    const s = structuredClone(start());
    const before = s.provinces.map.guizhou.debt;
    const other = s.provinces.map.zhejiang.debt;
    addLocalDebt(s, 1, 'guizhou');
    expect(s.provinces.map.guizhou.debt).toBeGreaterThan(before);
    expect(s.provinces.map.zhejiang.debt).toBe(other);
  });

  it('a provincial bailout pays down the national pile too', () => {
    let s = start();
    s = structuredClone(s);
    s.capital = 100;
    s.provinces.issues.push({ id: 'lgfv_test', kind: 'lgfv', province: 'guizhou', turn: s.turn });
    const national = s.economy.localDebt;
    const next = resolveIssue(s, 'lgfv_test', 'bailout');
    expect(next.economy.localDebt).toBeLessThan(national);
  });
});
