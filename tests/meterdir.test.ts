// Event-card choices show which way each meter moves, not just which meters.
import { describe, expect, test } from 'vitest';
import { defaultContent } from '../src/engine/content';
import type { Choice } from '../src/engine/types';
import { choiceMeterDirs } from '../src/ui/components';

const c = (x: Partial<Choice>) => ({ id: 'x', ...x }) as Choice;

describe('meter direction on choices', () => {
  test('plain effects give up or down', () => {
    expect(choiceMeterDirs(c({ effects: { mood: 5, economy: -3 } }))).toEqual([
      { key: 'mood', dir: 'up' },
      { key: 'economy', dir: 'down' },
    ]);
  });

  test('gambles add the branch to the base; opposite branches are mixed', () => {
    const g = c({
      effects: { power: 4, mood: -2 },
      gamble: { chance: 0.5, success: { effects: { military: 6, power: 2 } }, failure: { effects: { military: -6, power: -2 } } },
    });
    expect(choiceMeterDirs(g)).toEqual([
      { key: 'mood', dir: 'down' },
      { key: 'military', dir: 'mixed' },
      { key: 'power', dir: 'up' },
    ]);
  });

  test('a zero effect is not shown', () => {
    expect(choiceMeterDirs(c({ effects: { mood: 0 } }))).toEqual([]);
  });

  test('every choice in the game resolves to a direction for each meter it lists', () => {
    let n = 0;
    for (const ev of defaultContent.events)
      for (const ch of ev.choices) {
        for (const d of choiceMeterDirs(ch)) expect(['up', 'down', 'mixed']).toContain(d.dir);
        n += choiceMeterDirs(ch).length;
      }
    expect(n).toBeGreaterThan(100);
  });
});
