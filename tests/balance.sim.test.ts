import { test } from 'vitest';
import { ambitiousPicker, play, randomPicker, carefulPicker, recklessPicker, balancedPlanner, keepPolicies, extremePlanner } from './strategies';

test('balance report', { timeout: 120000 }, () => {
  const rows: Record<string, Record<string, number>> = {};
  const scores: Record<string, number[]> = {};
  const add = (name: string, s: ReturnType<typeof play>) => {
    rows[name] ??= {};
    const k = s.ending!.id;
    rows[name][k] = (rows[name][k] ?? 0) + 1;
    (scores[name] ??= []).push(s.ending!.score);
  };
  for (let i = 0; i < 200; i++) {
    add('random/keep', play(i, randomPicker(i), keepPolicies));
    add('random/balanced', play(i, randomPicker(i), balancedPlanner));
    add('careful/balanced', play(i, carefulPicker, balancedPlanner));
    add('careful/keep', play(i, carefulPicker, keepPolicies));
    add('ambitious/balanced', play(i, ambitiousPicker, balancedPlanner));
    add('reckless-power', play(i, recklessPicker('power')));
    add('careful/hawk', play(i, carefulPicker, extremePlanner({ military: 2, diplomacy: 2, internet: 2, propaganda: 2 })));
  }
  for (const k of Object.keys(rows)) {
    const sc = scores[k].sort((a, b) => a - b);
    console.log(k.padEnd(20), JSON.stringify(rows[k]), 'score p10/50/90', sc[20], sc[100], sc[180]);
  }
});
