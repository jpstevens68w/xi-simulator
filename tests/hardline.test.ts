import { describe, expect, test } from 'vitest';
import { newGame, forecast } from '../src/engine/game';
import { defaultContent } from '../src/engine/content';
import { pickWinEnding } from '../src/engine/scoring';
import { globalSouthPush, heldHardLine } from '../src/engine/hardline';
import type { GameState } from '../src/engine/types';

const withAxes = (politics: number, foreign: number): GameState => {
  const g = newGame('hardline');
  return { ...g, axes: { ...g.axes, politics, foreign } };
};

describe("Xi's hard line", () => {
  test('the Global South only props up standing on a nationalist line, and only if you court it', () => {
    const g = withAxes(80, 100);
    const courted = { ...g, regions: { ...g.regions, seasia: 85, centralasia: 85, africa: 85, americas: 85 } };
    expect(globalSouthPush(courted)).toBeGreaterThan(1.5);
    expect(forecast(courted).international).toBeGreaterThan(forecast(g).international + 25);
    expect(globalSouthPush({ ...courted, axes: { ...courted.axes, foreign: -50 } })).toBe(0);
    const neglected = { ...g, regions: { ...g.regions, seasia: 30, centralasia: 30, africa: 30, americas: 30 } };
    expect(globalSouthPush(neglected)).toBeLessThan(0);
  });


  test('surviving on the hard line gets The New Era unless the score reaches Rejuvenation', () => {
    const hard = withAxes(90, 88);
    expect(heldHardLine(hard)).toBe(true);
    expect(pickWinEnding(60, hard, defaultContent).id).toBe('new_era');
    expect(pickWinEnding(35, hard, defaultContent).id).toBe('new_era');
    expect(pickWinEnding(90, hard, defaultContent).id).toBe('rejuvenation');
    expect(pickWinEnding(10, hard, defaultContent).id).toBe('middle_income_trap');
    expect(pickWinEnding(60, withAxes(90, 60), defaultContent).id).toBe('moderately_prosperous');
  });
});
