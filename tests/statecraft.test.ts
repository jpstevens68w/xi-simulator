import { describe, expect, it } from 'vitest';
import { chooseOption, coupRisk, endTurn, findEvent, finishPrologue, newGame, purge } from '../src/engine/game';
import {
  canNameHeir, censorshipRange, dossierAccess, nextNoteIn, notesOpen, publicEntries, heirChoices, nameHeir, removeHeir, setCensorship, setDossierFocus, setPosture, strikeRisks, statecraftDefaults,
} from '../src/engine/statecraft';
import { verdict } from '../src/engine/verdict';
import { deserialize, serialize } from '../src/engine/save';
import { SPEECHES } from '../src/content/speeches';
import { INFO, NOTES } from '../src/content/statecraft';
import { defaultContent } from '../src/engine/content';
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
    // A card can end the game mid-quarter (a meter hits zero).
    if (s.phase !== 'turn') return s;
    s = chooseOption(s, id, findEvent(id)!.choices[0].id);
    if (s.vote) s = { ...s, vote: null, resolved: { ...s.resolved, [id]: findEvent(id)!.choices[0].id } };
  }
  return s.phase === 'turn' ? endTurn(s) : s;
}

describe('information control', () => {
  it('moves at most one step per quarter', () => {
    const s = start();
    const [lo, hi] = censorshipRange(s);
    expect(hi - s.censorship).toBe(INFO.step);
    const up = setCensorship(s, 100);
    expect(up.censorship).toBe(Math.min(100, s.censorship + INFO.step));
    expect(setCensorship(up, 0).censorship).toBe(up.censorship);
    expect(lo).toBeGreaterThanOrEqual(0);
  });

  it('hides falls in mood, and hidden problems grow under heavy censorship', () => {
    let quiet = { ...start(), censorship: 0 };
    let loud = { ...start(), censorship: 90 };
    for (let i = 0; i < 4; i++) {
      quiet = quarter({ ...quiet, censorship: 0, report: null });
      loud = quarter({ ...loud, censorship: 90, report: null });
    }
    expect(loud.hidden).toBeGreaterThan(quiet.hidden);
    expect(loud.chronicle.censorshipSum).toBeGreaterThan(quiet.chronicle.censorshipSum);
  });
});

describe('Taiwan and US track', () => {
  it('tension settles toward the standing line', () => {
    let calm = setPosture(start(), 'patience');
    let hot = setPosture(start(), 'escalation');
    for (let i = 0; i < 6; i++) {
      calm = quarter({ ...calm, report: null });
      hot = quarter({ ...hot, report: null });
    }
    expect(hot.strait.tension).toBeGreaterThan(calm.strait.tension);
    expect(hot.strait.deterrence).toBeGreaterThan(calm.strait.deterrence);
  });

  it('flashpoint cards change tension', () => {
    const ev = findEvent('strait_tsai')!;
    expect(ev.choices.find((c) => c.id === 'drills')!.strait!.tension).toBeGreaterThan(0);
    expect(ev.choices.find((c) => c.id === 'wait')!.strait!.tension).toBeLessThan(0);
  });
});

describe('succession', () => {
  it('an heir lowers coup risk; removing one raises it', () => {
    const s = { ...start(), capital: 60 };
    const base = coupRisk(s);
    expect(canNameHeir(s)).toBe(true);
    const named = nameHeir(s, 'hu_chunhua');
    expect(named.succession.status).toBe('named');
    expect(coupRisk(named)).toBeLessThan(base);
    const removed = removeHeir(named);
    expect(removed.succession.status).toBe('removed');
    expect(coupRisk(removed)).toBeGreaterThan(coupRisk(named));
    expect(canNameHeir({ ...removed, capital: 60 }, 'hu_chunhua')).toBe(false);
    expect(canNameHeir({ ...removed, capital: 60 }, 'zhou_qiang')).toBe(true);
  });

  it('candidates leave the list when they retire', () => {
    const late = { ...start(), turn: 60, capital: 60 };
    expect(heirChoices(late).some((c) => c.id === 'liu_yuan')).toBe(false);
    expect(heirChoices(start()).some((c) => c.id === 'liu_yuan')).toBe(true);
  });

  it('the 2017 personnel card sets the succession', () => {
    const ev = findEvent('pers_heir')!;
    expect(ev.choices.find((c) => c.id === 'hu_chunhua')!.heir).toBe('hu_chunhua');
    expect(ev.choices.find((c) => c.id === 'no_heir')!.heir).toBe('open');
  });
});

describe('dossiers', () => {
  it('focus builds a file faster, and a thin file makes a strike premature', () => {
    let s = setDossierFocus({ ...start(), organs: { ...start().organs, ccdi: true } }, 'jiang');
    const before = s.blocs.jiang.dirt;
    const other = s.blocs.tuanpai.dirt;
    s = quarter(s);
    expect(s.blocs.jiang.dirt - before).toBeGreaterThan(s.blocs.tuanpai.dirt - other);
    const thin = { ...s, blocs: { ...s.blocs, pla: { ...s.blocs.pla, dirt: 10 } } };
    expect(strikeRisks(thin, 'pla').premature).toBe(true);
  });

  it('a second strike within a year unites the factions', () => {
    const s = { ...start(), capital: 80, purges: 1, organs: { ...start().organs, ccdi: true } };
    const once = purge(s, 'jiang');
    expect(strikeRisks({ ...once, purges: 1 }, 'security').tooSoon).toBe(true);
    const twice = purge({ ...once, purges: 1 }, 'security');
    expect(twice.pending.some((n) => n.key === 'strike_too_soon')).toBe(true);
  });

  it('opens sections of the file with evidence or investigations', () => {
    const base = start();
    const withDirt = (d: number): GameState => ({ ...base, blocs: { ...base.blocs, pla: { ...base.blocs.pla, dirt: d } }, investigations: {} });
    expect(dossierAccess(withDirt(10), 'pla')).toEqual({ figures: false, cases: false, notes: false });
    expect(dossierAccess(withDirt(40), 'pla')).toEqual({ figures: true, cases: false, notes: false });
    expect(dossierAccess(withDirt(80), 'pla')).toEqual({ figures: true, cases: true, notes: false });
    expect(dossierAccess({ ...withDirt(0), investigations: { pla: 1 } }, 'pla')).toEqual({ figures: true, cases: true, notes: true });
  });

  it('opens inspectors\' notes one at a time as the inspectors work, and never closes them', () => {
    let s: GameState = { ...start(), organs: { ...start().organs, ccdi: true }, fileDepth: {}, investigations: {} };
    s = setDossierFocus(s, 'pla');
    expect(notesOpen(s, 'pla')).toBe(0);
    const counts: number[] = [];
    for (let i = 0; i < 12; i++) {
      s = quarter(s);
      counts.push(notesOpen(s, 'pla'));
    }
    // Monotonic, more than one note, but well short of the whole file after three years.
    expect(counts).toEqual([...counts].sort((a, b) => a - b));
    expect(counts[11]).toBeGreaterThan(3);
    expect(counts[11]).toBeLessThan(NOTES.ladder.length);
    // The focus bloc moves faster than one only swept.
    expect(notesOpen(s, 'pla')).toBeGreaterThan(notesOpen(s, 'tuanpai'));
    // A successful investigation lowers evidence, but notes stay open.
    const before = notesOpen(s, 'pla');
    const struck = purge({ ...s, capital: 80, purges: 1, strikeTurns: [] }, 'pla');
    expect(notesOpen(struck, 'pla')).toBeGreaterThan(before);
    expect([...struck.pending].some((n) => n.key === 'dossier_note' && n.data?.bloc === 'pla')).toBe(true);
    expect(nextNoteIn(struck, 'pla')).toBeGreaterThan(0);
    expect(nextNoteIn({ ...struck, fileDepth: { pla: 999 } }, 'pla')).toBeNull();
  });

  it('reports new notes in the quarterly news', () => {
    let s: GameState = { ...start(), organs: { ...start().organs, ccdi: true }, fileDepth: {}, investigations: {} };
    s = setDossierFocus(s, 'jiang');
    let found = false;
    for (let i = 0; i < 4 && !found; i++) {
      s = quarter(s);
      found = s.report?.news.some((n) => n.key === 'dossier_note' && n.data?.bloc === 'jiang') ?? false;
    }
    expect(found).toBe(true);
  });

  it('counts investigations whether they succeed or fail', () => {
    const s = { ...start(), capital: 80, purges: 2, organs: { ...start().organs, ccdi: true } };
    const once = purge(s, 'pla');
    expect(once.investigations.pla).toBe(1);
    expect(purge(once, 'pla').investigations.pla).toBe(2);
  });

  it('keeps cases hidden until the year they became public', () => {
    const s = start();
    const cases = en.dossiers.security.cases;
    expect(publicEntries(s, cases)).toHaveLength(0);
    expect(publicEntries({ ...s, turn: 12 }, cases).map((c) => c.year)).toEqual([2013, 2014, 2015, 2015]);
  });

  it('has a dossier for every rival bloc', () => {
    for (const b of ['tuanpai', 'jiang', 'princelings', 'security', 'pla', 'elders']) {
      const d = en.dossiers[b];
      expect(d.overview.length).toBeGreaterThan(50);
      // One note per rung of the ladder; fiction, labelled by the UI, naming no one.
      expect(d.notes).toHaveLength(NOTES.ladder.length);
      expect(d.notes.every((n) => n.length > 30)).toBe(true);
      expect(new Set(d.notes).size).toBe(d.notes.length);
      const surnames = Object.values(en.dossiers).flatMap((f) => f.figures.map((x) => x.text.split(':')[0]).filter((n) => /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(n)));
      for (const name of surnames) expect(d.notes.join(' ')).not.toContain(name);
    }
  });
});

describe('speeches', () => {
  it('every formulation has a year, an occasion and Chinese text', () => {
    for (const o of SPEECHES) {
      expect(o.options.length).toBe(3);
      for (const f of o.options) {
        expect(f.cn.length).toBeGreaterThan(1);
        expect(f.year).toBeGreaterThanOrEqual(2005);
        expect(f.year).toBeLessThanOrEqual(2023);
        expect(f.occasion.length).toBeGreaterThan(3);
      }
    }
  });

  it('every speech occasion is a card in its quarter', () => {
    for (const o of SPEECHES) {
      const ev = defaultContent.events.find((e) => e.id === o.id);
      expect(ev, o.id).toBeDefined();
      expect(ev!.from).toBe(o.turn);
    }
  });
});

describe('historian verdict', () => {
  it('returns text keys that exist in the locale', () => {
    let s = start();
    while (s.phase === 'turn') s = quarter({ ...s, report: null });
    expect(s.phase).toBe('ended');
    const v = verdict(s);
    for (const k of v.daily) expect(en.verdict.daily[k as keyof typeof en.verdict.daily], k).toBeDefined();
    for (const k of v.scholar) expect(en.verdict.scholar[k as keyof typeof en.verdict.scholar], k).toBeDefined();
    expect(v.daily.length).toBeGreaterThan(2);
    expect(v.scholar.length).toBeGreaterThan(2);
  });

  // Every ending, with each succession state and both censorship extremes: the text must exist and match how the game ended.
  const endingCases = defaultContent.endings.flatMap((e) =>
    (['open', 'named', 'removed'] as const).flatMap((status) =>
      [80, 10].map((censorship) => ({ e, status, censorship })),
    ),
  );
  it.each(endingCases)('fits the $e.id ending (heir $status, censorship $censorship)', ({ e, status, censorship }) => {
    const base = start();
    const s: GameState = {
      ...base,
      phase: 'ended',
      censorship,
      chronicle: { ...base.chronicle, quarters: 0 },
      succession: { ...base.succession, status },
      ending: { id: e.id, score: e.kind === 'win' ? (e.minScore ?? 0) : 30, turn: base.turn },
    };
    const v = verdict(s);
    const daily = v.daily.map((k) => en.verdict.daily[k as keyof typeof en.verdict.daily]);
    const scholar = v.scholar.map((k) => en.verdict.scholar[k as keyof typeof en.verdict.scholar]);
    v.daily.forEach((k, i) => expect(daily[i], k).toBeDefined());
    v.scholar.forEach((k, i) => expect(scholar[i], k).toBeDefined());
    const text = [...daily, ...scholar].join(' ');
    if (e.kind === 'loss') {
      expect(v.daily[0]).toBe(`open_${e.id}`);
      expect(v.scholar[0]).toBe(`open_${e.id}`);
      expect(text).not.toMatch(/transition held|could still be fixed|survived to 2035|By 2035|stood up, grown rich/);
      expect(v.daily).not.toContain('core');
      if (e.id === 'unrest') expect(text).not.toMatch(/mood remarkably steady|positive energy/);
    } else {
      expect(v.daily[0]).toBe('open_win');
      expect(text).not.toMatch(/fell|retirement|step down|step aside/);
    }
  });
});

describe('saves', () => {
  it('older saves load with the new systems at their starting values', () => {
    const s = start();
    const old = JSON.parse(serialize(s));
    for (const k of Object.keys(statecraftDefaults())) delete old[k];
    const loaded = deserialize(JSON.stringify(old))!;
    expect(loaded.strait.posture).toBe('deterrence');
    expect(loaded.succession.status).toBe('open');
    expect(loaded.chronicle.quarters).toBe(0);
  });
});
