import { AXES } from '../engine/types';
import type { Axes } from '../engine/types';

export type DoctrineKey = 'consensus' | 'mln' | 'orthodox' | 'statecap' | 'singapore' | 'newleft' | 'socdem' | 'libnat' | 'reform';

/** Names the player's line from where it sits on the three axes. */
export function doctrineOf(axes: Axes): DoctrineKey {
  if (AXES.every((a) => Math.abs(axes[a]) <= 30)) return 'consensus';
  const [p, e, f] = AXES.map((a) => axes[a] > 0);
  if (p && e && f) return 'mln';
  if (p && e) return 'orthodox';
  if (p && f) return 'statecap';
  if (p) return 'singapore';
  if (e && f) return 'newleft';
  if (e) return 'socdem';
  if (f) return 'libnat';
  return 'reform';
}

