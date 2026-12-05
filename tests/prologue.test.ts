import { describe, expect, it } from 'vitest';
import { chooseOption, findEvent, finishPrologue, newGame, skipPrologue, PROLOGUE_DEFAULTS } from '../src/engine/game';

describe('skipping the prologue', () => {
  it('goes straight to the first quarter with the historical 2012 answers', () => {
    const s = skipPrologue(newGame('skip'));
    expect(s.phase).toBe('turn');
    expect(s.turn).toBe(0);
    expect(s.hand).toContain('eight_points');
    expect(s.history).toHaveLength(1);
    expect(s.flags).toContain('bo_public');
    expect(s.flags).toContain('family_divest');
  });
  it('matches answering the same cards by hand, and keeps answers already given', () => {
    let g = newGame(7);
    for (const id of g.hand) g = chooseOption(g, id, PROLOGUE_DEFAULTS[id]);
    expect(skipPrologue(newGame(7))).toEqual(finishPrologue(g));
    const partial = chooseOption(newGame(7), 'pro_bo', 'quiet');
    const skipped = skipPrologue(partial);
    expect(skipped.flags).not.toContain('bo_public');
  });
  it('every default names a real prologue choice', () => {
    for (const [id, choice] of Object.entries(PROLOGUE_DEFAULTS)) expect(findEvent(id)!.choices.map((c) => c.id)).toContain(choice);
  });
});
