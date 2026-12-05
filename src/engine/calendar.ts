// Turn 0 is Q4 2012 (Xi becomes General Secretary, November 2012). One turn = one quarter.

export const START_YEAR = 2012;
export const START_QUARTER = 4;
/** Q4 2017, the 19th Party Congress. After it, quarters carry fewer cards (see dealHand). */
export const CONTENT_END_TURN = 20;
/** Final turn of the game (Q4 2035). Surviving it wins. */
export const FINAL_TURN = 92;

export function turnToDate(turn: number): { year: number; quarter: number } {
  const index = turn + (START_QUARTER - 1);
  return { year: START_YEAR + Math.floor(index / 4), quarter: (index % 4) + 1 };
}

export function dateToTurn(year: number, quarter: number): number {
  return (year - START_YEAR) * 4 + (quarter - START_QUARTER);
}
