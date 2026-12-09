// Ending mix for the short game (ends Q4 2022). Run: BALANCE=1 BALANCE_FILE=tests/short.sim.test.ts npx vitest run --reporter=verbose
import { test } from 'vitest';
import { alwaysForce, ambitiousPicker, axisPicker, balancedPlanner, carefulPicker, keepAxes, play, pushPlanner, randomPicker, shrewdActor } from './strategies';
test('short balance', { timeout: 300000 }, () => {
  const rows: Record<string, Record<string, number>> = {};
  const sc: Record<string, number[]> = {};
  const add = (k: string, s: ReturnType<typeof play>) => { (rows[k] ??= {})[s.ending!.id] = (rows[k][s.ending!.id] ?? 0) + 1; (sc[k] ??= []).push(s.ending!.score); };
  const N = 150;
  for (let i = 0; i < N; i++) {
    add('random', play(i, randomPicker(i), keepAxes, undefined, undefined, undefined, 2022));
    add('careful', play(i, carefulPicker, balancedPlanner, undefined, undefined, undefined, 2022));
    add('ambitious/shrewd', play(i, ambitiousPicker, balancedPlanner, undefined, shrewdActor, undefined, 2022));
    add('leninist/force', play(i, axisPicker('politics'), pushPlanner({ politics: 30 }), alwaysForce, undefined, undefined, 2022));
    add('nationalist', play(i, axisPicker('foreign'), pushPlanner({ foreign: 30 }), undefined, undefined, undefined, 2022));
  }
  for (const k of Object.keys(rows)) { const s = sc[k].sort((a, b) => a - b); console.log(k.padEnd(18), JSON.stringify(rows[k]), 'p10/50/90', s[15], s[75], s[135]); }
});
