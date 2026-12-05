import {
  ArrowLeft,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  Copy,
  FileCheck,
  Info,
  LandPlot,
  MapPin,
  Maximize2,
  MessageCircle,
  Share2,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { MapFacade } from '../components/map/MapFacade';
import { PlotIllustration } from '../components/media/Photo';
import { Gallery } from '../components/property/Gallery';
import { FavoriteButton, PriceTag, PropertyCard, StatusBadge, TxBadge } from '../components/property/PropertyCard';
import { RequestForm } from '../components/property/RequestForm';
import { btn } from '../components/ui/button';
import { Reveal } from '../components/ui/Reveal';
import { LazySheet as Sheet } from '../components/ui/LazySheet';
import { amenities, kindLabels, landStatusLabels } from '../config/amenities';
import { neighborhoodById } from '../config/neighborhoods';
import { properties, propertyByRef } from '../config/properties';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';
import { availableFrom, badgesFor, daysSincePublished, entryBudget } from '../lib/badges';
import { cx, formatAmount, formatLongDate, formatPrice } from '../lib/format';
import type { Property } from '../types';
import { pageUrl, waLink } from '../lib/whatsapp';
import NotFound from './NotFound';

/** Budget d'entrée d'une location : avance + caution, détaillé. */
function EntryBudget({ p }: { p: Property }) {
  const { t, lang } = useLang();
  const e = entryBudget(p);
  if (!e) return null;
  return (
    <div className="mt-5 rounded-2xl bg-sable-100 p-4 ring-1 ring-sable-200">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.8rem] font-semibold text-encre">{t.property.entry}</p>
        <p className="whitespace-nowrap text-[1.15rem] font-bold text-lagune-800">{formatAmount(e.total, lang)}</p>
      </div>
      <ul className="mt-2 space-y-1 text-[0.82rem] text-encre/75">
        {e.advance > 0 && (
          <li className="flex justify-between gap-3">
            <span>{t.property.entryAdvance(e.advance)}</span>
            <span className="whitespace-nowrap">{formatAmount(e.advanceAmount, lang)}</span>
          </li>
        )}
        {e.deposit > 0 && (
          <li className="flex justify-between gap-3">
            <span>{t.property.entryDeposit(e.deposit)}</span>
            <span className="whitespace-nowrap">{formatAmount(e.depositAmount, lang)}</span>
          </li>
        )}
      </ul>
      <p className="mt-2 text-[0.72rem] leading-snug text-gris">{t.property.entryNote}</p>
    </div>
  );
}

export default function PropertyPage() {
  const { ref = '' } = useParams();
  const p = propertyByRef(ref);
  if (!p) return <NotFound title="property" />;
  return <PropertyView key={p.ref} refId={p.ref} />;
}

function PropertyView({ refId }: { refId: string }) {
  const p = propertyByRef(refId)!;
  const { t, l, lang } = useLang();
  const [requestOpen, setRequestOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const hood = neighborhoodById[p.neighborhood];
  const title = l(p.title);
  const booking = p.transaction === 'meuble';
  const available = p.status === 'disponible';
  useMeta(`${title} · ${hood.name}`, l(p.description).slice(0, 155));

  const url = pageUrl(`/biens/${p.ref}`);
  const interestHref = waLink(`${t.property.interestMessage(title, p.ref, hood.name, formatPrice(p, lang, t))}\n🔗 ${url}`, t);

  const similar = properties
    .filter((x) => x.ref !== p.ref && x.transaction === p.transaction)
    .sort((a, b) => Number(b.neighborhood === p.neighborhood) - Number(a.neighborhood === p.neighborhood))
    .slice(0, 3);

  async function copyRef() {
    try {
      await navigator.clipboard.writeText(p.ref);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* presse-papiers indisponible */
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `${title} — ${p.ref}`, url });
      } catch {
        /* partage annulé */
      }
    } else {
      copyLink();
    }
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  const facts = [
    p.bedrooms != null && p.kind !== 'bureau' && { icon: BedDouble, label: t.facts.bedrooms(p.bedrooms) },
    p.bathrooms != null && { icon: Bath, label: t.facts.bathrooms(p.bathrooms) },
    p.surface != null && { icon: Maximize2, label: `${p.surface} m²`, sub: t.facts.surface },
    p.landSurface != null && { icon: LandPlot, label: `${p.landSurface} m²`, sub: t.facts.land },
    p.guests != null && { icon: Users, label: t.facts.guests(p.guests) },
  ].filter(Boolean) as { icon: typeof Bath; label: string; sub?: string }[];

  const terms: string[] = [];
  if (p.terms?.advanceMonths) terms.push(t.price.advance(p.terms.advanceMonths));
  if (p.terms?.depositMonths) terms.push(t.price.deposit(p.terms.depositMonths));
  if (p.terms?.minNights) terms.push(t.price.minNights(p.terms.minNights));
  const from = availableFrom(p);
  if (from) terms.push(t.property.availableFrom(formatLongDate(from, lang, false)));
  const badges = available ? badgesFor(p) : [];

  const actionLabel = booking ? t.property.book : t.property.visit;

  return (
    <article className="pb-28 lg:pb-24">
      <div className="container-x pt-6 md:pt-8">
        <Link to="/biens" className="inline-flex items-center gap-2 text-[0.88rem] font-semibold text-gris hover:text-encre">
          <ArrowLeft className="size-4" /> {t.property.back}
        </Link>

        <header className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <TxBadge tx={p.transaction} className="shadow-none ring-1 ring-lagune-100" />
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gris">{l(kindLabels[p.kind])}</span>
              {badges.map((b) => (
                <StatusBadge key={b} p={p} kind={b} className="shadow-none ring-1 ring-sable-300" />
              ))}
              {!available && (
                <span className="rounded-full bg-encre px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white">
                  {t.status['sous-option']}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-[clamp(2.3rem,5.4vw,4rem)] leading-[1]">{title}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-gris">
              <MapPin className="size-4 text-terre-700" /> {hood.name === hood.city ? hood.name : `${hood.name}, ${hood.city}`}
              <span className="mx-1 text-sable-400">·</span>
              <span className="text-[0.88rem]">{t.property.published(daysSincePublished(p))}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyRef}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[0.82rem] font-bold tracking-wide ring-1 ring-sable-300 transition hover:ring-sable-400"
              aria-label={`${t.property.copy} ${p.ref}`}
            >
              {copied ? <Check className="size-4 text-lagune-700" /> : <Copy className="size-4 text-gris" />}
              {t.facts.ref} {p.ref}
            </button>
            <button type="button" onClick={share} className="grid size-10 place-items-center rounded-full bg-white ring-1 ring-sable-300 transition hover:ring-sable-400" aria-label={t.property.share}>
              <Share2 className="size-4" />
            </button>
            <FavoriteButton refId={p.ref} className="ring-1 ring-sable-300" />
            <span className="sr-only" aria-live="polite">{copied ? t.property.copied : ''}</span>
          </div>
        </header>

        <div className="mt-7">
          {p.photos.length ? (
            <Gallery photos={p.photos} alt={title} />
          ) : (
            <div className="-mx-5 overflow-hidden sm:mx-0 sm:rounded-[1.75rem]">
              <PlotIllustration surface={p.landSurface} label={t.property.plotPlan} className="aspect-[4/3] w-full md:aspect-[21/9]" />
            </div>
          )}
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div className="min-w-0">
            {/* Prix (mobile) */}
            <div className="lg:hidden">
              <p className="label">{t.property.priceLabel}</p>
              <PriceTag p={p} size="lg" />
              {terms.length > 0 && <p className="mt-1 text-[0.88rem] text-gris">{terms.join(' · ')}</p>}
              <EntryBudget p={p} />
            </div>

            {/* Chiffres clés */}
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5 lg:mt-0">
              {facts.map((f) => (
                <li key={f.label + (f.sub ?? '')} className="rounded-2xl bg-white p-4 ring-1 ring-sable-200">
                  <f.icon className="size-5 text-terre-700" />
                  <p className="mt-3 font-semibold">{f.label}</p>
                  {f.sub && <p className="text-[0.78rem] text-gris">{f.sub}</p>}
                </li>
              ))}
            </ul>

            <section className="mt-12">
              <h2 className="text-[2rem] leading-none">{t.property.description}</h2>
              <p className="mt-5 max-w-2xl text-[1.04rem] leading-[1.75] text-encre/80">{l(p.description)}</p>
              {p.landStatus && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-lagune-50 px-4 py-2 text-[0.88rem] font-semibold text-lagune-800 ring-1 ring-lagune-100">
                  <FileCheck className="size-4" /> {t.property.landStatus} : {l(landStatusLabels[p.landStatus])}
                </p>
              )}
            </section>

            {p.amenities.length > 0 && (
              <section className="mt-12">
                <h2 className="text-[2rem] leading-none">{t.property.amenities}</h2>
                <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {p.amenities.map((a) => {
                    const { icon: Icon, label } = amenities[a];
                    return (
                      <li key={a} className="flex items-center gap-3 border-b border-sable-200 pb-4">
                        <span className="grid size-9 place-items-center rounded-full bg-sable-100 text-lagune-800">
                          <Icon className="size-[1.1rem]" />
                        </span>
                        {l(label)}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <section className="mt-12">
              <h2 className="text-[2rem] leading-none">{t.property.location}</h2>
              <p className="mt-3 flex max-w-xl gap-2 text-[0.88rem] text-gris">
                <Info className="mt-0.5 size-4 shrink-0" /> {t.property.locationNote}
              </p>
              <MapFacade query={hood.mapQuery} name={hood.name} className="mt-6" />
            </section>
          </div>

          {/* Carte d'action (ordinateur) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-[1.75rem] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(29,27,24,0.5)] ring-1 ring-sable-200">
              <p className="label">{t.property.priceLabel}</p>
              <PriceTag p={p} size="lg" />
              {terms.length > 0 && (
                <ul className="mt-3 space-y-1 text-[0.9rem] text-gris">
                  {terms.map((x) => (
                    <li key={x} className="flex items-center gap-2"><Check className="size-4 text-lagune-700" /> {x}</li>
                  ))}
                </ul>
              )}
              <EntryBudget p={p} />
              {!available && <p className="mt-4 rounded-xl bg-sable-100 p-3 text-[0.85rem] text-encre/80">{t.property.unavailable}</p>}
              <div className="mt-6 flex flex-col gap-3">
                <a href={interestHref} target="_blank" rel="noopener" className={btn('whatsapp', 'lg', 'w-full')}>
                  <MessageCircle className="size-5" /> {t.property.interested}
                </a>
                {available && (
                  <button type="button" onClick={() => setRequestOpen(true)} className={btn('primary', 'lg', 'w-full')}>
                    <CalendarDays className="size-5" /> {actionLabel}
                  </button>
                )}
              </div>
              <p className="mt-4 text-center text-[0.75rem] text-gris">{t.property.prefilled(p.ref)}</p>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-20 border-t border-sable-200 pt-14">
            <h2 className="text-[clamp(2rem,4vw,2.8rem)] leading-none">{t.property.similar}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s, i) => (
                <Reveal key={s.ref} delay={i * 0.06} className="h-full">
                  <PropertyCard p={s} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Barre d'action (mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sable-200 bg-sable-50/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className={cx('mx-auto grid max-w-lg gap-2', available ? 'grid-cols-2' : 'grid-cols-1')}>
          <a href={interestHref} target="_blank" rel="noopener" className={btn('whatsapp', 'lg', 'px-3')}>
            <MessageCircle className="size-5" /> {t.property.interestedShort}
          </a>
          {available && (
            <button type="button" onClick={() => setRequestOpen(true)} className={btn('primary', 'lg', 'px-3')}>
              <CalendarDays className="size-5" /> {booking ? t.property.bookShort : t.property.visitShort}
            </button>
          )}
        </div>
      </div>

      <Sheet
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title={
          <>
            {booking ? t.visit.bookTitle : t.visit.title}
            <span className="mt-1 block font-sans text-[0.8rem] font-semibold tracking-wide text-gris">
              {p.ref} · {title}
            </span>
          </>
        }
      >
        <RequestForm p={p} formId="req" />
      </Sheet>
    </article>
  );
}
