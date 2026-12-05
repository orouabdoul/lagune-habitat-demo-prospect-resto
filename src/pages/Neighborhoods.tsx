import { ArrowRight, Map as MapIcon, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { mapsSearchUrl } from '../components/map/MapFacade';
import { Photo } from '../components/media/Photo';
import { btn } from '../components/ui/button';
import { Reveal } from '../components/ui/Reveal';
import { neighborhoods } from '../config/neighborhoods';
import { properties } from '../config/properties';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';
import type { Neighborhood } from '../types';

function HoodCard({ n, index }: { n: Neighborhood; index: number }) {
  const { t, l } = useLang();
  const [map, setMap] = useState(false);
  const count = properties.filter((p) => p.neighborhood === n.id).length;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-sable-200">
      <div className="relative aspect-[16/10] overflow-hidden bg-lagune-50">
        {map ? (
          <iframe
            title={t.neighborhoods.mapTitle(n.name)}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(n.mapQuery)}&z=14&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <Photo name={n.photo} alt="" sizes="(min-width: 768px) 45vw, 100vw" className="size-full" />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[0.72rem] font-bold">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[2.1rem] leading-none">{n.name}</h2>
          <span className="shrink-0 text-[0.82rem] font-semibold text-terre-700">{t.home.listings(count)}</span>
        </div>
        <p className="mt-1 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gris">{n.city}</p>
        <p className="mt-4 leading-relaxed text-encre/75">{l(n.blurb)}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {count > 0 && (
            <Link to={`/biens?q=${n.id}`} className={btn('primary', 'md')}>
              {t.neighborhoods.seeListings} <ArrowRight className="size-4" />
            </Link>
          )}
          <button type="button" onClick={() => setMap((v) => !v)} className={btn('outline', 'md')} aria-pressed={map}>
            {map ? <X className="size-4" /> : <MapIcon className="size-4" />}
            {map ? t.nav.close : t.neighborhoods.showMap}
          </button>
          {map && (
            <a href={mapsSearchUrl(n.mapQuery)} target="_blank" rel="noopener" className={btn('ghost', 'md')}>
              {t.neighborhoods.openMaps}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Neighborhoods() {
  const { t } = useLang();
  useMeta(t.meta.neighborhoods, t.neighborhoods.lead);

  return (
    <div className="pb-24">
      <section className="bg-sable-100">
        <div className="container-x pb-12 pt-10 md:pb-16 md:pt-14">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.98]">{t.neighborhoods.title}</h1>
          <p className="mt-3 max-w-xl text-gris">{t.neighborhoods.lead}</p>
          <p className="mt-2 max-w-xl text-[0.82rem] text-gris/80">{t.neighborhoods.mapConsent}</p>
        </div>
      </section>
      <div className="container-x mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {neighborhoods.map((n, i) => (
          <Reveal key={n.id} delay={(i % 3) * 0.06} className="h-full">
            <HoodCard n={n} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
