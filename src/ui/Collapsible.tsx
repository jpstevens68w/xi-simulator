// One collapsible section for the sidebar panels (NDRC, Provinces, Foreign Affairs), so they all fold the same way.
// Built on <details>/<summary> for keyboard and screen-reader support. When given an `id`, the open/closed
// choice is remembered for the rest of the session, so switching sidebar tabs doesn't reset it.
import { useState } from 'react';
import type { ReactNode } from 'react';

const remembered = new Map<string, boolean>();

export function Collapsible({
  id,
  title,
  cn,
  aside,
  note,
  defaultOpen = false,
  variant = 'block',
  className = '',
  children,
}: {
  /** Key for remembering the open state across tab switches. */
  id?: string;
  title: ReactNode;
  /** Chinese label shown after the title. */
  cn?: string;
  /** Right-aligned extra in the heading, e.g. a figure. Stays visible when folded. */
  aside?: ReactNode;
  note?: ReactNode;
  defaultOpen?: boolean;
  /** `block`: a single card. `group`: a heading over several cards. */
  variant?: 'block' | 'group';
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(() => (id && remembered.has(id) ? remembered.get(id)! : defaultOpen));
  return (
    <details
      className={`collapsible ${variant === 'group' ? 'collapsible-group' : 'sc-block'} ${className}`}
      open={open}
      onToggle={(e) => {
        const next = (e.currentTarget as HTMLDetailsElement).open;
        if (id) remembered.set(id, next);
        if (next !== open) setOpen(next);
      }}
    >
      <summary>
        <h4>
          {title} {cn && <span lang="zh">{cn}</span>}
          {aside}
        </h4>
      </summary>
      {note && <p className="small muted">{note}</p>}
      {variant === 'group' ? <div className="collapsible-body">{children}</div> : children}
    </details>
  );
}
