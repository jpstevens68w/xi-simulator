import { describe, expect, it } from 'vitest';
import { FINAL_TURN, SHORT_FINAL_TURN, dateToTurn, finalTurn, turnToDate } from '../src/engine/calendar';
import { acknowledgeReport, continueTo2035, newGame, skipPrologue } from '../src/engine/game';
import { defaultContent } from '../src/engine/content';
import { earnedAchievements } from '../src/engine/achievements';
import { scoreBreakdown } from '../src/engine/scoring';
import { deserialize, serialize } from '../src/engine/save';
import { LATE_HAND } from '../src/content/policies';
import { en } from '../src/i18n/en';
import { carefulPicker, play } from './strategies';

const isWin = (id?: string) => defaultContent.endings.find((e) => e.id === id)?.kind === 'win';

describe('game length: 2022 or 2035', () => {
  it('the short game ends at the 20th Party Congress, Q4 2022', () => {
    expect(SHORT_FINAL_TURN).toBe(dateToTurn(2022, 4));
    expect(turnToDate(SHORT_FINAL_TURN)).toEqual({ year: 2022, quarter: 4 });
    expect(defaultContent.congressTurns).toContain(SHORT_FINAL_TURN);
  });

  it('new games default to 2035; the short game is opt-in', () => {
    expect(newGame(1).endYear).toBe(2035);
    expect(newGame(1, undefined, 2022).endYear).toBe(2022);
    expect(finalTurn(newGame(1, undefined, 2022))).toBe(SHORT_FINAL_TURN);
    expect(finalTurn(newGame(1))).toBe(FINAL_TURN);
  });

  it('a careful short game wins right after Q4 2022, in about half the decisions', () => {
    const short = play('short', carefulPicker, undefined, undefined, undefined, undefined, 2022);
    const full = play('short', carefulPicker);
    expect(short.phase).toBe('ended');
    expect(short.turn).toBe(SHORT_FINAL_TURN + 1);
    expect(isWin(short.ending?.id)).toBe(true);
    expect(short.choicesMade).toBeLessThan(full.choicesMade * 0.65);
    // Time in office is measured against the chosen end, so a full short game counts as 100%.
    expect(scoreBreakdown(short, defaultContent).longevity).toBe(100);
  });

  it('the short and full game play the same until 2022', () => {
    const short = play(4, carefulPicker, undefined, undefined, undefined, undefined, 2022);
    const full = play(4, carefulPicker);
    if (full.turn > SHORT_FINAL_TURN) expect(full.history.slice(0, short.history.length)).toEqual(short.history);
  });

  it('awards The Twentieth Congress for a short win, The Long March only for 2035', () => {
    const short = play('ach', carefulPicker, undefined, undefined, undefined, undefined, 2022);
    expect(isWin(short.ending?.id)).toBe(true);
    const got = earnedAchievements(short);
    expect(got).toContain('third_term');
    expect(got).not.toContain('long_march');
    const full = play('ach', carefulPicker);
    if (full.turn > FINAL_TURN) {
      expect(earnedAchievements(full)).toContain('long_march');
      expect(earnedAchievements(full)).not.toContain('third_term');
    }
  });

  it('after a short win you can rule on to 2035 from Q1 2023', () => {
    const short = play('on', carefulPicker, undefined, undefined, undefined, undefined, 2022);
    const on = continueTo2035(acknowledgeReport(short));
    expect(on.phase).toBe('turn');
    expect(on.endYear).toBe(2035);
    expect(on.ending).toBeNull();
    expect(turnToDate(on.turn)).toEqual({ year: 2023, quarter: 1 });
    expect(on.hand.length).toBeGreaterThan(0);
    // A loss, or a full game, cannot be continued.
    expect(continueTo2035({ ...short, endYear: 2035 })).toEqual({ ...short, endYear: 2035 });
  });

  it('old saves without a length load as full games', () => {
    const raw = JSON.parse(serialize(skipPrologue(newGame(3))));
    delete raw.endYear;
    expect(deserialize(JSON.stringify(raw))!.endYear).toBe(2035);
    const short = skipPrologue(newGame(3, undefined, 2022));
    expect(deserialize(serialize(short))!.endYear).toBe(2022);
  });

  it('agendas are shorter from 2023, so a full game stays well under 300 decisions', () => {
    expect(LATE_HAND.from).toBe(SHORT_FINAL_TURN + 1);
    const full = play('len', carefulPicker);
    if (full.turn > FINAL_TURN) expect(full.choicesMade).toBeLessThan(285);
  });

  it('every win ending has short-game text', () => {
    for (const e of defaultContent.endings.filter((x) => x.kind === 'win')) {
      const txt = en.endingsShort[e.id as keyof typeof en.endingsShort];
      expect(txt?.text, e.id).toMatch(/2022/);
      expect(txt.title).toBe(en.endings[e.id as keyof typeof en.endings].title);
    }
  });
});
