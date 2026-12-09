// Xi's own line (Leninist at home, nationalist abroad) has a narrow way through, if you work the panels for it.
// The Global South: with a nationalist foreign line, friendly regions outside Europe hold up your standing as the West
// turns away. It scales with how far along the foreign axis you are, so a middle-of-the-road player gains nothing from it.
// (A Leninist coup bonus was tried and dropped: it halved coups for ambitious play too, which made the whole game easier.)
// A game won on the hard line gets its own ending (`new_era` in content/endings.ts).
import type { GameState, RegionKey } from './types';

export const HARDLINE = {
  /** Regions that count as the Global South. */
  south: ['seasia', 'centralasia', 'africa', 'americas'] as RegionKey[],
  /** International per quarter, per point of Global South average above 50, at foreign +100. */
  southWeight: 0.05,
  /** Axis values that count as holding the hard line, for the New Era ending. */
  endingPolitics: 85,
  endingForeign: 85,
};

const along = (v: number) => Math.max(0, v) / 100;

/** International push from the Global South under a nationalist line (negative if you have neglected it). */
export function globalSouthPush(state: GameState): number {
  const avg = HARDLINE.south.reduce((s, r) => s + state.regions[r], 0) / HARDLINE.south.length;
  return (avg - 50) * HARDLINE.southWeight * along(state.axes.foreign);
}

/** True when the game ends with your line at or near Xi's own: Leninist and nationalist. */
export function heldHardLine(state: GameState): boolean {
  return state.axes.politics >= HARDLINE.endingPolitics && state.axes.foreign >= HARDLINE.endingForeign;
}
