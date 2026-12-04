import { L } from '../i18n';
import { setCardStyle, useCardStyle } from './cardStyle';
import type { CardStyle } from './cardStyle';

/** A small Alpha | Bravo toggle so the two event card prototypes can be compared on the same item. */
export function CardStyleSwitch() {
  const style = useCardStyle();
  const b = L().scene.bravo;
  return (
    <span className="card-style-switch" role="group" aria-label={b.switchLabel}>
      {(['alpha', 'bravo'] as CardStyle[]).map((s) => (
        <button key={s} className={style === s ? 'on' : ''} aria-pressed={style === s} onClick={() => setCardStyle(s)}>
          {b.names[s]}
        </button>
      ))}
    </span>
  );
}
