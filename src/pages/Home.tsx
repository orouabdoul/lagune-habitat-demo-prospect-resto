import { ArrowRight, ArrowUpRight, Check, Clock, MapPin, MessageCircle, Plus, Star } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { HeroCinema } from '../components/home/HeroCinema';
import { MapFacade } from '../components/map/MapFacade';
import { Photo } from '../components/media/Photo';
import { PriceTag, PropertyCard } from '../components/property/PropertyCard';
import { HeroSearch } from '../components/search/HeroSearch';
import { btn } from '../components/ui/button';
import { Reveal } from '../components/ui/Reveal';
import { neighborhoods } from '../config/neighborhoods';
import { properties } from '../config/properties';
import { site } from '../config/site';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';
import { cx } from '../lib/format';
import { waLink } from '../lib/whatsapp';

function SectionHead({
  eyebrow,
  title,
  lead,
  action,
  light = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className={cx('eyebrow', light && 'text-terre-200')}>{eyebrow}</p>
        <h2 className={cx('mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.02]', light && 'text-white')}>{title}</h2>
        {lead && <p className={cx('mt-4 max-w-xl text-[1.02rem] leading-relaxed', light ? 'text-sable-200/85' : 'text-gris')}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const { t, l } = useLang();
  useMeta();

  const featured = properties.filter((p) => p.featured);
  const furnished = properties.filter((p) => p.transaction === 'meuble');
  const counts = Object.fromEntries(neighborhoods.map((n) => [n.id, properties.filter((p) => p.neighborhood === n.id).length]));
  const sortedHoods = [...neighborhoods].sort((a, b) => counts[b.id] - counts[a.id]);
  const villa = furnished.find((p) => p.ref === 'LH-M-304')!;
  const flat = furnished.find((p) => p.ref === 'LH-M-302')!;

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative -mt-[68px] flex min-h-[min(100svh,920px)] flex-col overflow-hidden bg-lagune-950 text-white">
        <HeroCinema />

        <div className="container-x relative z-[4] flex flex-1 flex-col justify-end pb-8 pt-[calc(68px+4.5rem)] md:pb-14">
          <div>
            <p className="eyebrow hero-fade text-terre-200" style={{ '--d': '0.1s' } as CSSProperties}>{t.home.eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(3rem,8.2vw,6.6rem)] leading-[0.92]">
              <span className="hero-line"><span style={{ '--d': '0.2s' } as CSSProperties}>{t.home.titleA}</span></span>
              <span className="hero-line"><em className="inline-block text-terre-200" style={{ '--d': '0.38s' } as CSSProperties}>{t.home.titleB}</em></span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/85 md:text-[1.12rem]" style={{ '--d': '0.6s' } as CSSProperties}>{t.home.lead}</p>
          </div>

          <Reveal delay={0.15} className="mt-9 max-w-5xl">
            <HeroSearch />
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem] text-white/80">
              <li className="inline-flex items-center gap-2"><Check className="size-4 text-terre-200" /> {t.home.available(properties.length)}</li>
              <li className="inline-flex items-center gap-2"><Check className="size-4 text-terre-200" /> {t.home.neighborhoodsCount(neighborhoods.length)}</li>
              <li className="inline-flex items-center gap-2"><Check className="size-4 text-terre-200" /> {t.home.whatsappFirst}</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────── QUARTIERS ───────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow={t.nav.neighborhoods}
              title={t.home.byNeighborhood}
              lead={t.home.byNeighborhoodLead}
              action={
                <Link to="/quartiers" className="group inline-flex items-center gap-2 font-semibold text-lagune-800 hover:text-terre-700">
                  {t.neighborhoods.title}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
              }
            />
          </Reveal>
        </div>
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:scroll-px-8 sm:px-8 xl:px-[max(2rem,calc((100vw_-_1240px)/2_+_2rem))] xl:scroll-px-[max(2rem,calc((100vw_-_1240px)/2_+_2rem))]">
          {sortedHoods.map((n, i) => (
            <Link
              key={n.id}
              to={`/biens?q=${n.id}`}
              className="group relative aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-[1.5rem] sm:w-[42%] md:w-[30%] lg:w-[23%]"
            >
              <Photo name={n.photo} alt="" sizes="(min-width: 1024px) 23vw, 72vw" className="size-full transition duration-[900ms] group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-lagune-950/85 via-lagune-950/10 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.72rem] font-bold text-encre">
                {t.home.listings(counts[n.id])}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/70">
                  {String(i + 1).padStart(2, '0')} · {n.city}
                </p>
                <p className="mt-1 font-serif text-[2rem] leading-none">{n.name}</p>
                <p className="mt-2 line-clamp-2 text-[0.85rem] text-white/80">{l(n.blurb)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── SÉLECTION ───────── */}
      <section className="bg-sable-100 py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow={t.nav.properties}
              title={t.home.featured}
              lead={t.home.featuredLead}
              action={
                <Link to="/biens" className={btn('outline', 'md')}>
                  {t.home.seeAll} <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.ref} delay={(i % 3) * 0.08} className="h-full">
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── MEUBLÉS ───────── */}
      <section className="grain overflow-hidden bg-lagune-900 py-20 text-white md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <SectionHead eyebrow={t.home.furnishedEyebrow} title={t.home.furnishedTitle} lead={t.home.furnishedLead} light />
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-3 text-[0.9rem] text-sable-100">
              {(['Wi-Fi', l({ fr: 'Climatisation', en: 'Air conditioning' }), l({ fr: 'Groupe électrogène', en: 'Generator' }), l({ fr: 'Ménage', en: 'Cleaning' })] as string[]).map((x) => (
                <li key={x} className="inline-flex items-center gap-2"><Check className="size-4 text-terre-200" /> {x}</li>
              ))}
            </ul>
            <Link to="/biens?tx=meuble" className={btn('accent', 'lg', 'mt-10')}>
              {t.home.furnishedCta} <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="relative grid grid-cols-6 gap-4">
              <Link to={`/biens/${villa.ref}`} className="group col-span-4 overflow-hidden rounded-[1.5rem]">
                <Photo name={villa.photos[0]} alt={l(villa.title)} sizes="(min-width: 1024px) 34vw, 66vw" className="aspect-[4/5] w-full transition duration-700 group-hover:scale-[1.04]" />
              </Link>
              <div className="col-span-2 flex flex-col justify-end gap-4">
                <Link to={`/biens/${flat.ref}`} className="group overflow-hidden rounded-[1.25rem]">
                  <Photo name={flat.photos[0]} alt={l(flat.title)} sizes="(min-width: 1024px) 17vw, 33vw" className="aspect-[3/4] w-full transition duration-700 group-hover:scale-[1.05]" />
                </Link>
              </div>
              <div className="absolute -bottom-5 left-4 right-auto max-w-[78%] rounded-2xl bg-sable-50 p-4 text-encre shadow-2xl sm:left-6 sm:p-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-gris">{villa.ref} · Fidjrossè</p>
                <p className="mt-1 font-serif text-[1.35rem] leading-tight">{l(villa.title)}</p>
                <PriceTag p={villa} className="mt-2" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── COMMENT ÇA MARCHE ───────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHead eyebrow={t.home.howEyebrow} title={t.home.howTitle} />
          </Reveal>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.home.steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-encre/15 pt-6">
                <span className="absolute -top-px left-0 h-px w-16 bg-terre-600" aria-hidden />
                <Reveal delay={i * 0.1}>
                  <span className="font-serif text-[3.6rem] italic leading-none text-terre-600">0{i + 1}</span>
                  <h3 className="mt-4 text-[1.8rem] leading-none">{s.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-gris">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── PROPRIÉTAIRES ───────── */}
      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-[2rem] bg-terre-100 lg:grid-cols-2">
            <div className="relative min-h-[280px]">
              <Photo name="ext-house-trees" alt="" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 size-full" />
            </div>
            <Reveal className="p-8 sm:p-12 lg:p-14">
              <p className="eyebrow">{t.home.ownersEyebrow}</p>
              <h2 className="mt-4 text-[clamp(2.2rem,4.2vw,3.3rem)] leading-[1.02]">{t.home.ownersTitle}</h2>
              <p className="mt-4 leading-relaxed text-encre/75">{t.home.ownersLead}</p>
              <ul className="mt-7 space-y-3">
                {t.owners.offer.map((o) => (
                  <li key={o.title} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-terre-700 text-white">
                      <Check className="size-3.5" />
                    </span>
                    <span><strong className="font-semibold">{o.title}.</strong> <span className="text-encre/70">{o.text}</span></span>
                  </li>
                ))}
              </ul>
              <Link to="/proprietaires" className={btn('primary', 'lg', 'mt-9')}>
                {t.home.ownersCta} <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── AVIS + FAQ ───────── */}
      <section className="bg-sable-100 py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">{t.home.faqEyebrow}</p>
            <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.02]">{t.home.faqTitle}</h2>
            <div className="mt-10 rounded-[1.5rem] border-2 border-dashed border-sable-300 p-6">
              <div className="flex gap-1 text-sable-400" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-5" />
                ))}
              </div>
              <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gris">{t.home.reviewsEyebrow}</p>
              <p className="mt-1 font-serif text-[1.5rem] leading-tight">{t.home.reviewsTitle}</p>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-gris">{t.home.reviewsText}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="divide-y divide-encre/10 border-y border-encre/10">
              {t.home.faq.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.08rem] font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-sable-300 transition group-open:rotate-45 group-open:bg-lagune-800 group-open:text-white group-open:ring-lagune-800">
                      <Plus className="size-4" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-gris">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── CONTACT ───────── */}
      <section id="contact" className="scroll-mt-20 py-20 md:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">{t.home.contactEyebrow}</p>
            <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.02]">{t.home.contactTitle}</h2>
            <dl className="mt-10 space-y-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-terre-700" />
                <div>
                  <dt className="label mb-0.5">{t.home.address}</dt>
                  <dd className="text-[1.05rem]">{l(site.contact.address)}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-terre-700" />
                <div>
                  <dt className="label mb-0.5">{t.home.hours}</dt>
                  <dd>
                    {site.contact.hours.map((h) => (
                      <p key={h.days.fr} className="flex justify-between gap-8 text-[1.02rem] sm:justify-start">
                        <span className="min-w-36">{l(h.days)}</span>
                        <span className={cx(!h.time && 'text-gris')}>{h.time ?? t.home.closed}</span>
                      </p>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={waLink(t.home.contactMessage, t)} target="_blank" rel="noopener" className={btn('whatsapp', 'lg')}>
                <MessageCircle className="size-5" /> {t.home.writeUs}
              </a>
              <Link to="/biens" className={btn('outline', 'lg')}>
                {t.nav.properties} <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <MapFacade query={site.contact.mapQuery} name="Lagune Habitat" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
