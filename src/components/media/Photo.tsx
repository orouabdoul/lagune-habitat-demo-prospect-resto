import { cx } from '../../lib/format';

const BASE = import.meta.env.BASE_URL;

export const photoSrc = (name: string, w: number) => `${BASE}photos/${name}-${w}.webp`;

interface PhotoProps {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  widths?: number[];
}

/** Image responsive WebP (480 / 960 px), chargée à la demande sauf si prioritaire. */
export function Photo({
  name,
  alt,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  className,
  priority = false,
  widths = [480, 960],
}: PhotoProps) {
  const largest = widths[widths.length - 1];
  return (
    <img
      src={photoSrc(name, widths.includes(960) ? 960 : largest)}
      srcSet={widths.map((w) => `${photoSrc(name, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      width={960}
      height={640}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={cx('bg-sable-200 object-cover', className)}
    />
  );
}

/** Illustration de parcelle pour les terrains (pas de photo trompeuse). */
export function PlotIllustration({ surface, label, className }: { surface?: number; label: string; className?: string }) {
  const side = surface ? Math.round(Math.sqrt(surface)) : 20;
  return (
    <svg viewBox="0 0 480 360" className={cx('bg-sable-100', className)} role="img" aria-label={label}>
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0v24" fill="none" stroke="#ddcfb7" strokeWidth="1" />
        </pattern>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#c8603a" strokeOpacity=".18" strokeWidth="4" />
        </pattern>
      </defs>
      <rect width="480" height="360" fill="url(#grid)" />
      <rect x="0" y="292" width="480" height="40" fill="#ece3d3" />
      <line x1="0" y1="312" x2="480" y2="312" stroke="#c7b596" strokeDasharray="14 10" strokeWidth="2" />
      <rect x="150" y="70" width="180" height="200" fill="url(#hatch)" stroke="#a44a2a" strokeWidth="2.5" strokeDasharray="8 6" rx="2" />
      {[
        [150, 70],
        [330, 70],
        [330, 270],
        [150, 270],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#0e4f4c" />
      ))}
      <text x="240" y="60" textAnchor="middle" fontSize="14" fill="#6b655c" fontFamily="Manrope Variable, sans-serif">
        ≈ {side} m
      </text>
      <text x="342" y="174" fontSize="14" fill="#6b655c" fontFamily="Manrope Variable, sans-serif">
        ≈ {side} m
      </text>
      <text x="240" y="178" textAnchor="middle" fontSize="34" fill="#1d1b18" fontFamily="Instrument Serif, serif">
        {surface ?? '—'} m²
      </text>
      <g transform="translate(420 70)" fill="#0e4f4c">
        <path d="M0-26 8 0H-8z" />
        <text y="20" textAnchor="middle" fontSize="13" fontFamily="Manrope Variable, sans-serif">N</text>
      </g>
    </svg>
  );
}
