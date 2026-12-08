import { test } from 'vitest';
import { METERS } from '../src/engine/types';
import { turnToDate } from '../src/engine/calendar';
import { carefulPicker, balancedPlanner, play, randomPicker, keepAxes, ambitiousPicker, shrewdActor, smartStraitActor, diplomatActor } from './strategies';

// How close games come to the edge after 2015: ending mix, how many dip below 20, the lowest weakest meter (p10/50/90),
// and meters by year. Run: BALANCE=1 BALANCE_FILE=tests/danger.sim.test.ts N=60 npx vitest run --reporter=verbose
test('danger report', { timeout: 600000 }, () => {
  const N = Number(process.env.N ?? 60);
  const strats: [string, (i: number) => ReturnType<typeof play>][] = [
    ['careful', (i) => play(i, carefulPicker, balancedPlanner)],
    ['SHORT careful', (i) => play(i, carefulPicker, balancedPlanner, undefined, undefined, undefined, 2022)],
    ['SHORT random', (i) => play(i, randomPicker(i), keepAxes, undefined, undefined, undefined, 2022)],
    ['SHORT ambitious/shrewd', (i) => play(i, ambitiousPicker, balancedPlanner, undefined, shrewdActor, undefined, 2022)],
    ['ambitious/shrewd', (i) => play(i, ambitiousPicker, balancedPlanner, undefined, shrewdActor)],
    ['random', (i) => play(i, randomPicker(i), keepAxes)],
    ['careful/smart', (i) => play(i, carefulPicker, balancedPlanner, undefined, smartStraitActor, smartStraitActor)],
    ['ambitious/diplomat', (i) => play(i, ambitiousPicker, balancedPlanner, undefined, diplomatActor)],
  ];
  for (const [name, f] of strats) {
    const byYear: Record<number, Record<string, number[]>> = {};
    const lossYear: Record<string, number> = {}; const ends: Record<string, number> = {}; let danger = 0; const lows: number[] = [];
    for (let i = 0; i < N; i++) {
      const s = f(i);
      if (s.ending && !['rejuvenation','moderately_prosperous','middle_income_trap'].includes(s.ending.id)) { const y = turnToDate(s.ending.turn).year; lossYear[s.ending.id + '@' + y] = (lossYear[s.ending.id + '@' + y] ?? 0) + 1; }
      ends[s.ending!.id] = (ends[s.ending!.id] ?? 0) + 1;
      if (s.history.some((h) => h.turn > 12 && Math.min(...METERS.map((k) => h.meters[k])) < 20)) danger++;
      lows.push(Math.min(...s.history.filter((h) => h.turn > 12).map((h) => Math.min(...METERS.map((k) => h.meters[k])))));
      for (const h of s.history) {
        const y = turnToDate(h.turn).year; if (y % 3 !== 0 && y !== 2035) continue;
        const b = (byYear[y] ??= {});
        for (const k of METERS) (b[k] ??= []).push(h.meters[k]);
        (b.min ??= []).push(Math.min(...METERS.map((k) => h.meters[k])));
        (b.coup ??= []).push(h.coup);
      }
    }
    console.log('== ' + name, JSON.stringify(ends), 'danger<20 after 2015:', danger, 'lowest-min p10/50/90', ...[0.1,0.5,0.9].map((p) => Math.round(lows.sort((a, b) => a - b)[Math.floor(lows.length * p)])), process.env.LOSSY ? JSON.stringify(lossYear) : '');
    for (const y of Object.keys(byYear)) {
      const b = byYear[+y];
      const q = (a: number[], p: number) => { const x = a.slice().sort((m, n) => m - n); return Math.round(x[Math.floor(x.length * p)]); };
      console.log(y, [...METERS, 'min', 'coup'].map((k) => `${k.slice(0,5)} ${q(b[k],0.1)}/${q(b[k],0.5)}`).join('  '));
    }
  }
});
