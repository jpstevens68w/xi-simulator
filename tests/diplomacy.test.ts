import { describe, expect, it } from 'vitest';
import { chooseOption, endTurn, findEvent, finishPrologue, newGame, runPlan } from '../src/engine/game';
import {
  dip, diplomacyDefaults, diplomacyQuarter, leaseBlock, moveBlock, regionMove, regionMoveGain, russiaBlock, setRussia, setTone, signLease, softGain,
  takeMove, toneRange, unVotes,
} from '../src/engine/diplomacy';
import { DIPLO, LEASES, MOVES } from '../src/content/diplomacy';
import { deserialize, serialize } from '../src/engine/save';
import { Rng } from '../src/engine/rng';
import { en } from '../src/i18n/en';
import { diplomacyNewsText } from '../src/ui/diplomacy';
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

describe('regional moves', () => {
  it('raise one region, cost what they say, and allow one move a quarter', () => {
    const s = start();
    const before = s.regions.africa;
    const after = regionMove(s, 'loan', 'africa');
    expect(after.regions.africa).toBeGreaterThan(before);
    expect(after.meters.economy).toBeLessThan(s.meters.economy);
    expect(dip(after).regionMoves).toBe(0);
    expect(regionMove(after, 'aid', 'europe')).toBe(after);
    expect(after.pending.at(-1)?.key).toBe('dip_region');
  });

  it('give smaller gains in regions that already like you', () => {
    expect(softGain(40, 5)).toBe(5);
    expect(softGain(90, 5)).toBeLessThan(3);
    const s = start();
    const rich = { ...s, regions: { ...s.regions, africa: 95 } };
    expect(regionMoveGain(rich, 'loan', 'africa')).toBeLessThan(regionMoveGain(s, 'loan', 'africa'));
  });

  it('reset each quarter', () => {
    const s = regionMove(start(), 'aid', 'seasia');
    expect(dip(quarter(s)).regionMoves).toBe(DIPLO.regionMoves);
  });
});

describe('port leases', () => {
  it('wait for their era, use the regional move and pay each quarter', () => {
    const s = { ...start(), turn: 8 };
    expect(leaseBlock(s, 'chancay')).toBe('year');
    const signed = signLease(s, 'gwadar');
    expect(dip(signed).leases.gwadar).toBe(s.turn);
    expect(leaseBlock(signed, 'gwadar')).toBe('done');
    expect(dip(signed).regionMoves).toBe(0);
    const next = { ...signed, turn: signed.turn + 1, diplomacy: { ...dip(signed), leases: { gwadar: signed.turn } } };
    const ca = next.regions.centralasia;
    diplomacyQuarter(next, new Rng(42));
    expect(next.regions.centralasia).not.toBe(ca);
  });

  it('can blow up into a debt-trap story', () => {
    let s = start();
    const leases = Object.fromEntries(Object.keys(LEASES).map((id) => [id, -5]));
    s = { ...s, diplomacy: { ...dip(s), leases, tone: 100 } };
    let backlash = 0;
    for (let i = 0; i < 40; i++) {
      const c = structuredClone(s);
      backlash += diplomacyQuarter(c, new Rng(i)).filter((n) => n.key === 'dip_lease_backlash').length;
    }
    expect(backlash).toBeGreaterThan(0);
  });
});

describe('the diplomatic tone', () => {
  it('moves at most one step a quarter', () => {
    const s = start();
    const [lo, hi] = toneRange(s);
    expect(hi - dip(s).tone).toBe(DIPLO.toneStep);
    const up = setTone(s, 100);
    expect(dip(up).tone).toBe(Math.min(100, DIPLO.toneStart + DIPLO.toneStep));
    expect(dip(setTone(up, 0)).tone).toBe(dip(up).tone);
    expect(lo).toBeGreaterThanOrEqual(0);
  });

  it('trades Power and the nationalists against World', () => {
    const base = start();
    const wolf = { ...structuredClone(base), diplomacy: { ...dip(base), tone: 100 } };
    const charm = { ...structuredClone(base), diplomacy: { ...dip(base), tone: 0 } };
    diplomacyQuarter(wolf, new Rng(1));
    diplomacyQuarter(charm, new Rng(1));
    expect(wolf.meters.power).toBeGreaterThan(charm.meters.power);
    expect(charm.meters.international).toBeGreaterThan(wolf.meters.international);
    expect(wolf.blocs.pla.attitude).toBeGreaterThan(charm.blocs.pla.attitude);
  });
});

describe('Russia, blocs, the UN and the axis', () => {
  it('"no limits" costs Europe and the Americas, then locks in for a while', () => {
    const s = start();
    const n = setRussia(s, 'nolimits');
    expect(dip(n).russia).toBe('nolimits');
    expect(n.regions.europe).toBeLessThan(s.regions.europe);
    expect(n.capital).toBe(s.capital - DIPLO.russiaCost);
    expect(russiaBlock(n, 'balanced')).toBe('cooldown');
  });

  it('bloc building is one-off and unlocks a lasting bonus', () => {
    const s = { ...start(), capital: 60 };
    const sco = takeMove(s, 'sco');
    expect(sco.flags).toContain('bloc_sco');
    expect(moveBlock(sco, 'sco')).toBe('done');
    expect(moveBlock(sco, 'brics')).toBe('slot');
    const later = structuredClone(sco);
    const ca = later.regions.centralasia;
    diplomacyQuarter(later, new Rng(3));
    expect(later.regions.centralasia).toBeGreaterThan(ca);
  });

  it('counts UN votes mostly from Africa', () => {
    const s = start();
    const more = { ...s, regions: { ...s.regions, africa: s.regions.africa + 20 } };
    const moreEu = { ...s, regions: { ...s.regions, europe: s.regions.europe + 20 } };
    expect(unVotes(more) - unVotes(s)).toBeGreaterThan(unVotes(moreEu) - unVotes(s));
  });

  it('UN and axis moves each take their own slot and respect cooldowns', () => {
    const s = { ...start(), capital: 80 };
    const a = takeMove(s, 'peacekeepers');
    expect(moveBlock(a, 'who_fund')).toBe('slot');
    const b = takeMove(a, 'discount_oil');
    expect(dip(b).partners.russia).toBeGreaterThan(dip(s).partners.russia);
    expect(moveBlock(b, 'iran_oil')).toBe('slot');
    const c = quarter(b);
    expect(moveBlock(c, 'peacekeepers')).toBe('cooldown');
    expect(moveBlock(c, 'iran_oil')).toBeNull();
  });

  it('gambles resolve to a success or a failure', () => {
    const s = { ...start(), capital: 80 };
    const r = takeMove(s, 'agency_head');
    expect(['success', 'failure']).toContain(r.pending.at(-1)?.data?.result);
  });
});

describe('plans, saves and text', () => {
  it('runs through a Five-Year Plan with a foreign line', () => {
    let s = start();
    let guard = 0;
    while (s.phase === 'turn' && guard++ < 40) s = quarter(s);
    if (s.phase !== 'plan') return;
    const r = runPlan(s, s.axes, undefined, { tone: 0, russia: 'distance', focus: 'africa' });
    expect(dip(r).russia).toBe('distance');
    expect(dip(r).tone).toBeLessThan(dip(s).tone);
  });

  it('fills in diplomacy for older saves', () => {
    const s = start();
    const raw = JSON.parse(serialize(s));
    delete raw.diplomacy;
    const loaded = deserialize(JSON.stringify(raw))!;
    expect(loaded.diplomacy).toEqual(diplomacyDefaults());
  });

  it('has text for every move, lease and news item', () => {
    for (const m of MOVES) expect(en.diplomacy.moves[m.id]?.name, m.id).toBeTruthy();
    for (const id of Object.keys(LEASES)) expect(en.diplomacy.leases[id]?.name, id).toBeTruthy();
    const s = takeMove({ ...start(), capital: 80 }, 'veto');
    expect(diplomacyNewsText(s.pending.at(-1)!)).toContain('Veto');
    expect(diplomacyNewsText({ kind: 'shock', key: 'dip_lease_backlash', turn: 0, data: { id: 'piraeus', region: 'europe' } })).toContain('Piraeus');
  });
});
