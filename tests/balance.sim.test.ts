import { test } from 'vitest';
import { coupRisk } from '../src/engine/game';
import { both, hardLinePicker, alwaysForce, ambitiousPicker, recklessActor, axisPicker, hawkActor, doveActor, smartStraitActor, balancedPlanner, carefulPicker, keepAxes, play, pushPlanner, randomPicker, shrewdActor, diplomatActor, wolfActor } from './strategies';

test('balance report', { timeout: 300000 }, () => {
  const rows: Record<string, Record<string, number>> = {};
  const scores: Record<string, number[]> = {};
  const coup: Record<string, number[]> = {};
  const add = (name: string, s: ReturnType<typeof play>) => {
    rows[name] ??= {};
    rows[name][s.ending!.id] = (rows[name][s.ending!.id] ?? 0) + 1;
    (scores[name] ??= []).push(s.ending!.score);
    (coup[name] ??= []).push(Math.max(...s.history.map((h) => h.coup)));
  };
  const N = 150;
  for (let i = 0; i < N; i++) {
    add('random/keep', play(i, randomPicker(i), keepAxes));
    add('careful/balanced', play(i, carefulPicker, balancedPlanner));
    add('ambitious/balanced/shrewd', play(i, ambitiousPicker, balancedPlanner, undefined, shrewdActor));
    add('ambitious/balanced/diplomat', play(i, ambitiousPicker, balancedPlanner, undefined, diplomatActor));
    add('ambitious/balanced/wolf', play(i, ambitiousPicker, balancedPlanner, undefined, wolfActor));
    add('ambitious/reckless', play(i, ambitiousPicker, balancedPlanner, undefined, recklessActor));
    add('random/force', play(i, randomPicker(i), keepAxes, alwaysForce));
    add('leninist/force', play(i, axisPicker('politics'), pushPlanner({ politics: 30 }), alwaysForce));
    add('nationalist', play(i, axisPicker('foreign'), pushPlanner({ foreign: 30 })));
    add('nationalist/panels', play(i, axisPicker('foreign'), keepAxes, undefined, both(diplomatActor, smartStraitActor)));
    add('hard line/panels', play(i, hardLinePicker(20), keepAxes, undefined, both(diplomatActor, smartStraitActor)));
    add('careful/hawk', play(i, carefulPicker, balancedPlanner, undefined, hawkActor, hawkActor));
    add('careful/dove', play(i, carefulPicker, balancedPlanner, undefined, doveActor, doveActor));
    add('careful/smart-strait', play(i, carefulPicker, balancedPlanner, undefined, smartStraitActor, smartStraitActor));
    add('reformer', play(i, axisPicker('politics', -1), pushPlanner({ politics: -30 })));
  }
  for (const k of Object.keys(rows)) {
    const sc = scores[k].sort((a, b) => a - b);
    const cp = coup[k].sort((a, b) => a - b);
    console.log(k.padEnd(26), JSON.stringify(rows[k]), 'score p10/50/90', sc[Math.floor(N * 0.1)], sc[N / 2], sc[Math.floor(N * 0.9)], 'maxcoup p50/90', cp[N / 2], cp[Math.floor(N * 0.9)]);
  }
  void coupRisk;
});
