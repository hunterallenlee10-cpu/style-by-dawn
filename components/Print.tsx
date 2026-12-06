import Image from 'next/image';
import { photos, type Photo, type PhotoId } from '@/content/photos';

// Every photo on the site goes through this component (BUILD-SPEC 3.4). The image is never wider in
// CSS px than `printMax` (half its natural width), so it is never stretched on any screen.
// `width` is the slot the design wants; it is capped at printMax. `sizes` must describe the real slot.
const MAT = 18; // 8px mat on each side plus the 1px keyline

type Props = {
  photo: Photo | PhotoId;
  width: number;
  sizes: string;
  priority?: boolean;
  light?: boolean; // paper mat, for prints on pine
  alt?: string; // only to override with '' when a caption beside it already says everything
  className?: string;
  style?: React.CSSProperties;
};

export function printWidth(photo: Photo | PhotoId, width: number) {
  const ph = typeof photo === 'string' ? photos[photo] : photo;
  return Math.min(width, ph.printMax);
}

export function Print({ photo, width, sizes, priority, light, alt, className = '', style }: Props) {
  const ph = typeof photo === 'string' ? photos[photo] : photo;
  const cap = printWidth(ph, width);
  return (
    <div className={`print ${light ? 'print-light' : ''} ${className}`} style={{ maxWidth: cap + MAT, ...style }}>
      <Image
        src={ph.src}
        width={ph.width}
        height={ph.height}
        alt={alt ?? ph.alt}
        sizes={sizes}
        data-print-max={ph.printMax}
        data-natural-width={ph.width}
        {...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})}
      />
    </div>
  );
}
