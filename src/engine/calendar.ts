// Turn 0 is Q4 2012 (Xi becomes General Secretary, November 2012). One turn = one quarter.

export const START_YEAR = 2012;
export const START_QUARTER = 4;
/** Q4 2017, the 19th Party Congress. After it, quarters carry fewer cards (see dealHand). */
export const CONTENT_END_TURN = 20;
/** Final turn of the full game (Q4 2035). Surviving it wins. */
export const FINAL_TURN = 92;

/** The year a game ends: 2022 (the 20th Party Congress, the short game) or 2035 (the full game). */
export type EndYear = 2022 | 2035;
export const END_YEARS: EndYear[] = [2022, 2035];
/** Final turn of the short game: Q4 2022, the 20th Party Congress. */
export const SHORT_FINAL_TURN = 40;

/** The last turn a game plays. Saves from before the choice existed are full games. */
export function finalTurn(state: { endYear?: EndYear }): number {
  return state.endYear === 2022 ? SHORT_FINAL_TURN : FINAL_TURN;
}

export function endYearOf(state: { endYear?: EndYear }): EndYear {
  return state.endYear === 2022 ? 2022 : 2035;
}

export function turnToDate(turn: number): { year: number; quarter: number } {
  const index = turn + (START_QUARTER - 1);
  return { year: START_YEAR + Math.floor(index / 4), quarter: (index % 4) + 1 };
}

export function dateToTurn(year: number, quarter: number): number {
  return (year - START_YEAR) * 4 + (quarter - START_QUARTER);
}
