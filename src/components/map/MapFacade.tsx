import { ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useLang } from '../../i18n';
import { cx } from '../../lib/format';
import { btn } from '../ui/button';

export const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const embedUrl = (query: string) => `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;

/**
 * Carte Google Maps chargée uniquement au clic (« façade ») :
 * l'iframe Maps pèse plus lourd que tout le site, inutile sur connexion lente.
 */
export function MapFacade({
  query,
  name,
  className,
  autoLoad = false,
}: {
  query: string;
  name: string;
  className?: string;
  autoLoad?: boolean;
}) {
  const { t } = useLang();
  const [loaded, setLoaded] = useState(autoLoad);

  return (
    <div className={className}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-lagune-50 ring-1 ring-sable-200">
        {loaded ? (
          <iframe
            title={t.neighborhoods.mapTitle(name)}
            src={embedUrl(query)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <>
            <MapPattern />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <span className="relative grid size-14 place-items-center rounded-full bg-terre-700 text-white shadow-lg">
                <span className="absolute inset-0 animate-ping rounded-full bg-terre-600/40 motion-reduce:hidden" />
                <MapPin className="relative size-6" />
              </span>
              <p className="font-serif text-[1.6rem] leading-none text-encre">{name}</p>
              <button type="button" onClick={() => setLoaded(true)} className={btn('light', 'sm', 'ring-1 ring-sable-300')}>
                {t.neighborhoods.showMap}
              </button>
              <p className="max-w-xs text-[0.72rem] text-gris">{t.neighborhoods.mapConsent}</p>
            </div>
          </>
        )}
      </div>
      <a
        href={mapsSearchUrl(query)}
        target="_blank"
        rel="noopener"
        className="mt-3 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-lagune-800 hover:text-terre-700"
      >
        {t.neighborhoods.openMaps}
        <ExternalLink className="size-3.5" />
      </a>
    </div>
  );
}

/** Plan stylisé (aucune requête réseau). */
function MapPattern({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className={cx('absolute inset-0 size-full', className)} aria-hidden>
      <rect width="400" height="250" fill="#eef5f3" />
      <path d="M-10 190 C 60 170, 110 215, 180 196 S 300 150, 410 178 L410 260 L-10 260Z" fill="#bcd7d2" opacity=".7" />
      <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
        <path d="M-10 60 L 410 92" />
        <path d="M120 -10 L 150 260" />
        <path d="M280 -10 C 260 80, 300 140, 270 260" />
      </g>
      <g stroke="#ffffff" strokeWidth="3.5" fill="none" opacity=".9">
        <path d="M-10 130 L 410 120" />
        <path d="M40 -10 L 60 200" />
        <path d="M210 -10 L 200 200" />
        <path d="M350 -10 L 340 180" />
        <path d="M-10 20 L 410 40" />
      </g>
      <g fill="#ddebe8">
        <rect x="70" y="72" width="42" height="40" rx="4" />
        <rect x="160" y="100" width="36" height="22" rx="4" />
        <rect x="215" y="40" width="50" height="36" rx="4" />
        <rect x="300" y="128" width="34" height="30" rx="4" />
        <rect x="10" y="140" width="24" height="30" rx="4" />
      </g>
    </svg>
  );
}
