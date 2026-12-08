import { describe, expect, test } from 'vitest';
import { newGame } from '../src/engine/game';
import { dateToTurn } from '../src/engine/calendar';
import { isUnlocked, UNLOCK_TURN } from '../src/ui/unlocks';
import { SIDEBAR_TABS } from '../src/ui/sidebar';
import { en } from '../src/i18n/en';

describe('panels open a few at a time', () => {
  const g = newGame('unlocks');
  test('only Factions is open when you take office', () => {
    expect(SIDEBAR_TABS.filter((k) => isUnlocked({ ...g, turn: 0 }, k))).toEqual(['networks']);
  });
  test('everything is open by 2015, and each panel has a note', () => {
    for (const k of SIDEBAR_TABS) expect(isUnlocked({ ...g, turn: dateToTurn(2015, 1) }, k), k).toBe(true);
    for (const k of SIDEBAR_TABS) if (k !== 'networks') expect(en.ui[`unlock_${k}` as keyof typeof en.ui], k).toBeTruthy();
  });
  test('dossiers open early once you hold the Discipline Commission', () => {
    const early = { ...g, turn: 1 };
    expect(isUnlocked(early, 'dossiers')).toBe(false);
    expect(isUnlocked({ ...early, organs: { ...early.organs, ccdi: true } }, 'dossiers')).toBe(true);
  });
  test('the "all panels" choice opens everything at once', () => {
    for (const k of SIDEBAR_TABS) expect(isUnlocked({ ...g, turn: 0 }, k, true)).toBe(true);
    expect(Math.max(...Object.values(UNLOCK_TURN))).toBeLessThanOrEqual(dateToTurn(2015, 1));
  });
});
