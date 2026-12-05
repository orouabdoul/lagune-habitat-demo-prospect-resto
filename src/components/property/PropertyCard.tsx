import { Bath, BedDouble, CalendarClock, Heart, Images, Maximize2, Sparkles, TrendingDown, Users } from 'lucide-react';
import { Link } from 'react-router';
import { kindLabels, transactionLabels } from '../../config/amenities';
import { neighborhoodById } from '../../config/neighborhoods';
import { useFavorites } from '../../hooks/useFavorites';
import { useLang } from '../../i18n';
import { availableFrom, badgesFor, entryBudget, priceDrop, type BadgeKind } from '../../lib/badges';
import { cx, formatAmount, formatBudget, formatShortDate } from '../../lib/format';
import type { Property, Transaction } from '../../types';
import { Photo, PlotIllustration } from '../media/Photo';

export const txBadgeClass: Record<Transaction, string> = {
  vente: 'bg-lagune-800 text-white',
  location: 'bg-white text-lagune-800',
  meuble: 'bg-terre-700 text-white',
};

export function TxBadge({ tx, className }: { tx: Transaction; className?: string }) {
  const { l } = useLang();
  return (
    <span className={cx('rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] shadow-sm', txBadgeClass[tx], className)}>
      {l(transactionLabels[tx])}
    </span>
  );
}

const badgeStyle: Record<BadgeKind, string> = {
  drop: 'bg-white text-terre-700',
  new: 'bg-[#f3cf5a] text-encre',
  soon: 'bg-encre/85 text-white',
};
const badgeIcon = { drop: TrendingDown, new: Sparkles, soon: CalendarClock };

/** Badge « Nouveau », « Baisse −8 % » ou « Dispo le 21 déc. ». */
export function StatusBadge({ p, kind, className }: { p: Property; kind: BadgeKind; className?: string }) {
  const { t, lang } = useLang();
  const Icon = badgeIcon[kind];
  const label =
    kind === 'drop' ? t.badges.drop(priceDrop(p)) : kind === 'new' ? t.badges.new : t.badges.soon(formatShortDate(availableFrom(p)!, lang));
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.02em] shadow-sm', badgeStyle[kind], className)}>
      <Icon className="size-3.5" /> {label}
    </span>
  );
}

export function FavoriteButton({ refId, className }: { refId: string; className?: string }) {
  const { isFavorite, toggle } = useFavorites();
  const { t } = useLang();
  const active = isFavorite(refId);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(refId);
      }}
      aria-pressed={active}
      aria-label={active ? t.property.saved : t.property.save}
      className={cx(
        'grid size-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white',
        className,
      )}
    >
      <Heart className={cx('size-[1.1rem] transition-colors', active ? 'fill-terre-600 text-terre-600' : 'text-encre')} />
    </button>
  );
}

export function PriceTag({ p, className, size = 'md' }: { p: Property; className?: string; size?: 'md' | 'lg' }) {
  const { t, lang } = useLang();
  const period = p.pricePeriod === 'mois' ? t.price.perMonth : p.pricePeriod === 'nuit' ? t.price.perNight : null;
  return (
    <p className={cx('font-bold tracking-[-0.01em] text-encre', size === 'lg' ? 'text-[1.7rem]' : 'text-[1.08rem]', className)}>
      {p.previousPrice && p.previousPrice > p.price && (
        <s className={cx('mr-2 font-medium text-gris/80 decoration-terre-600/70', size === 'lg' ? 'block text-base' : 'text-[0.8rem]')} aria-label={t.property.oldPrice}>
          {formatAmount(p.previousPrice, lang)}
        </s>
      )}
      {formatAmount(p.price, lang)}
      {period && <span className={cx('font-medium text-gris', size === 'lg' ? 'text-base' : 'text-[0.82rem]')}> {period}</span>}
    </p>
  );
}

export function PropertyCard({ p, priority = false }: { p: Property; priority?: boolean }) {
  const { t, l, lang } = useLang();
  const hood = neighborhoodById[p.neighborhood];
  const badge = badgesFor(p)[0];
  const entry = entryBudget(p);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-white ring-1 ring-sable-200 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(29,27,24,0.5)] hover:ring-sable-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        {p.photos.length ? (
          <Photo
            name={p.photos[0]}
            alt={l(p.title)}
            priority={priority}
            className="size-full transition duration-[900ms] ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <PlotIllustration surface={p.landSurface} label={t.property.plotPlan} className="size-full" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <TxBadge tx={p.transaction} />
          {badge && p.status === 'disponible' && <StatusBadge p={p} kind={badge} />}
          {p.status === 'sous-option' && (
            <span className="rounded-full bg-encre/85 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white">
              {t.status['sous-option']}
            </span>
          )}
        </div>
        <FavoriteButton refId={p.ref} className="absolute right-3 top-3 z-10" />
        {p.photos.length > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[0.72rem] font-semibold text-white backdrop-blur">
            <Images className="size-3.5" /> {p.photos.length}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-gris">
          {l(kindLabels[p.kind])} · {hood.name}
        </p>
        <h3 className="mt-2 font-serif text-[1.5rem] leading-[1.12]">
          <Link to={`/biens/${p.ref}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {l(p.title)}
          </Link>
        </h3>

        <ul className="mb-5 mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.85rem] text-gris">
          {p.bedrooms != null && p.kind !== 'bureau' && (
            <li className="inline-flex items-center gap-1.5">
              <BedDouble className="size-4" /> {t.facts.bedrooms(p.bedrooms)}
            </li>
          )}
          {p.bathrooms != null && (
            <li className="inline-flex items-center gap-1.5">
              <Bath className="size-4" /> {p.bathrooms}
            </li>
          )}
          {(p.surface ?? p.landSurface) != null && (
            <li className="inline-flex items-center gap-1.5">
              <Maximize2 className="size-4" /> {p.surface ?? p.landSurface} m²
            </li>
          )}
          {p.guests != null && (
            <li className="inline-flex items-center gap-1.5">
              <Users className="size-4" /> {t.facts.guests(p.guests)}
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-sable-200 pt-4">
          <div>
            <PriceTag p={p} />
            {entry && <p className="mt-0.5 text-[0.75rem] font-medium text-gris">{t.property.entryCard(formatBudget(entry.total, lang))}</p>}
          </div>
          <span className="pb-0.5 text-[0.72rem] font-semibold tracking-wide text-gris/80">{p.ref}</span>
        </div>
      </div>
    </article>
  );
}
