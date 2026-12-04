// Which event card prototype is showing: Alpha (portrait meeting scene) or Bravo (the room seen
// from your chair). Kept in localStorage, overridable with ?card=alpha|bravo for previews.
import { useEffect, useState } from 'react';

export type CardStyle = 'alpha' | 'bravo';

const KEY = 'xi-sim/card-style';
const listeners = new Set<(s: CardStyle) => void>();

function initial(): CardStyle {
  try {
    const q = new URLSearchParams(window.location.search).get('card');
    if (q === 'alpha' || q === 'bravo') return q;
    const s = window.localStorage.getItem(KEY);
    if (s === 'alpha' || s === 'bravo') return s;
  } catch {
    /* storage blocked: fall through */
  }
  // A preview build can default to Bravo (VITE_CARD_STYLE=bravo); the game itself defaults to Alpha.
  return import.meta.env.VITE_CARD_STYLE === 'bravo' ? 'bravo' : 'alpha';
}

let current: CardStyle | null = null;

export function setCardStyle(s: CardStyle) {
  current = s;
  try {
    window.localStorage.setItem(KEY, s);
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l(s));
}

export function useCardStyle(): CardStyle {
  const [s, set] = useState<CardStyle>(() => (current ??= initial()));
  useEffect(() => {
    listeners.add(set);
    return () => {
      listeners.delete(set);
    };
  }, []);
  return s;
}
