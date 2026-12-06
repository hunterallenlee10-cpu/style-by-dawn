'use client';

import type { HoldItem } from '@/lib/hold';
import { useHold } from './HoldProvider';

// Anything that opens the dialog is a <button>. Children may be a whole print tile.
type Props = { item?: HoldItem | null; className?: string; children: React.ReactNode; label?: string };

export function HoldButton({ item = null, className = 'btn btn-primary', children, label }: Props) {
  const { open, preload } = useHold();
  return (
    <button
      type="button"
      data-hold-open
      className={className}
      aria-haspopup="dialog"
      aria-label={label}
      onPointerDown={preload}
      onClick={() => open(item)}
    >
      {children}
    </button>
  );
}
