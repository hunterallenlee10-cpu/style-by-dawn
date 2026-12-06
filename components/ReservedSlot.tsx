import { IS_LIVE } from '@/lib/site';
import { Wordmark } from './Wordmark';

// Stands in, in demo mode only, for something only Dawn can supply (BUILD-SPEC 4.12).
// It is sized like the thing it stands for. In live mode it refuses to render, so a live build
// with a missing photo or link fails instead of shipping a gap.
type Props = { label: string; className?: string; style?: React.CSSProperties; children?: React.ReactNode };

export function ReservedSlot({ label, className = '', style, children }: Props) {
  if (IS_LIVE) {
    throw new Error(`ReservedSlot "${label}" rendered in live mode. Supply the real content or remove the slot.`);
  }
  return (
    <div
      data-reserved-slot={label}
      className={`relative overflow-hidden rounded-card border border-sage-plaque bg-paper-deep ${className}`}
      style={style}
    >
      <Wordmark className="pointer-events-none absolute -right-3 -bottom-4 h-16 w-auto text-sage-ink opacity-[0.12]" title="" />
      <div className="relative flex h-full flex-col justify-center gap-1 p-5">
        <p className="type-small text-ink-soft">{label}</p>
        {children}
      </div>
    </div>
  );
}
