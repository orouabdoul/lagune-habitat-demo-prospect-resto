import { MessageCircle, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { PropertyCard } from '../components/property/PropertyCard';
import { FilterFields } from '../components/search/FilterFields';
import { Segmented } from '../components/search/HeroSearch';
import { btn } from '../components/ui/button';
import { LazySheet as Sheet } from '../components/ui/LazySheet';
import { amenities, kindLabels, transactionVerbs } from '../config/amenities';
import { neighborhoodById } from '../config/neighborhoods';
import { properties } from '../config/properties';
import { useFavorites } from '../hooks/useFavorites';
import { useMeta } from '../hooks/useMeta';
import { useLang } from '../i18n';
import {
  activeFilterCount,
  applyFilters,
  emptyFilters,
  parseFilters,
  serializeFilters,
  type Filters,
  type SortKey,
} from '../lib/filters';
import { formatBudget } from '../lib/format';
import { waLink } from '../lib/whatsapp';
import type { Transaction } from '../types';

export default function Catalogue() {
  const { t, l, lang } = useLang();
  const [sp, setSp] = useSearchParams();
  const { favorites } = useFavorites();
  const [sheetOpen, setSheetOpen] = useState(false);
  useMeta(t.meta.catalogue, t.catalogue.lead);

  const filters = useMemo(() => parseFilters(sp), [sp]);
  const results = useMemo(() => applyFilters(properties, filters, favorites), [filters, favorites]);
  const count = activeFilterCount(filters);

  const update = (f: Filters) => setSp(serializeFilters(f), { replace: true, preventScrollReset: true });

  const chips: { key: string; label: string; clear: Partial<Filters> }[] = [];
  if (filters.tx) chips.push({ key: 'tx', label: l(transactionVerbs[filters.tx]), clear: { tx: undefined, max: undefined } });
  if (filters.q) chips.push({ key: 'q', label: neighborhoodById[filters.q]?.name ?? filters.q, clear: { q: undefined } });
  if (filters.kind) chips.push({ key: 'kind', label: l(kindLabels[filters.kind]), clear: { kind: undefined } });
  if (filters.max) chips.push({ key: 'max', label: `≤ ${formatBudget(filters.max, lang)}`, clear: { max: undefined } });
  if (filters.beds) chips.push({ key: 'beds', label: `${filters.beds}+ ${t.search.bedrooms.toLowerCase()}`, clear: { beds: undefined } });
  filters.amen.forEach((a) =>
    chips.push({ key: `a-${a}`, label: l(amenities[a].label), clear: { amen: filters.amen.filter((x) => x !== a) } }),
  );
  if (filters.fav) chips.push({ key: 'fav', label: t.nav.favorites, clear: { fav: false } });

  const txOptions: { value: Transaction | 'all'; label: string }[] = [
    { value: 'all', label: t.tx.all },
    ...(['vente', 'location', 'meuble'] as Transaction[]).map((v) => ({ value: v, label: l(transactionVerbs[v]) })),
  ];

  return (
    <div className="pb-24">
      <section className="border-b border-sable-200 bg-sable-100">
        <div className="container-x pb-8 pt-10 md:pb-10 md:pt-14">
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.4rem)] leading-[0.98]">{t.catalogue.title}</h1>
          <p className="mt-3 max-w-xl text-gris">{t.catalogue.lead}</p>
          <div className="no-scrollbar -mx-5 mt-7 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <Segmented
              label={t.search.title}
              value={filters.tx ?? 'all'}
              onChange={(v) => update({ ...filters, tx: v === 'all' ? undefined : v, max: undefined })}
              options={txOptions}
            />
          </div>
        </div>
      </section>

      <div className="container-x mt-8 grid gap-10 lg:grid-cols-[290px_1fr]">
        {/* Filtres ordinateur */}
        <aside className="hidden lg:block" aria-label={t.catalogue.filters}>
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[1.5rem] bg-white p-6 ring-1 ring-sable-200">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-sans text-base font-bold">{t.catalogue.filters}</h2>
              {count > 0 && (
                <button type="button" onClick={() => update(emptyFilters)} className="text-[0.82rem] font-semibold text-terre-700 hover:underline">
                  {t.catalogue.reset}
                </button>
              )}
            </div>
            <FilterFields filters={filters} onChange={update} />
          </div>
        </aside>

        <div>
          {/* Barre d'outils */}
          <div className="sticky top-[68px] z-20 -mx-5 flex items-center justify-between gap-3 border-b border-sable-200 bg-sable-50/90 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <p className="text-[0.95rem] font-semibold" aria-live="polite">
              {t.catalogue.results(results.length)}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="sr-only">{t.catalogue.sort}</label>
              <select
                id="sort"
                value={filters.sort}
                onChange={(e) => update({ ...filters, sort: e.target.value as SortKey })}
                className="field h-10 w-auto rounded-full py-0 pl-4 text-[0.85rem] font-semibold"
              >
                {(Object.keys(t.catalogue.sorts) as SortKey[]).map((k) => (
                  <option key={k} value={k}>{t.catalogue.sorts[k]}</option>
                ))}
              </select>
              <button type="button" onClick={() => setSheetOpen(true)} className={btn('primary', 'sm', 'h-10 lg:hidden')}>
                <SlidersHorizontal className="size-4" />
                {t.catalogue.filters}
                {count > 0 && <span className="grid size-5 place-items-center rounded-full bg-terre-600 text-[0.7rem]">{count}</span>}
              </button>
            </div>
          </div>

          {chips.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.catalogue.filters}>
              {chips.map((c) => (
                <li key={c.key}>
                  <button
                    type="button"
                    onClick={() => update({ ...filters, ...c.clear })}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-lagune-50 px-3 text-[0.8rem] font-semibold text-lagune-800 ring-1 ring-lagune-100 transition hover:bg-lagune-100"
                  >
                    {c.label}
                    <X className="size-3.5" aria-label={t.nav.close} />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={() => update(emptyFilters)} className="h-8 px-2 text-[0.8rem] font-semibold text-terre-700 hover:underline">
                  {t.catalogue.reset}
                </button>
              </li>
            </ul>
          )}

          {results.length ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <PropertyCard key={p.ref} p={p} priority={i < 2} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[1.75rem] border-2 border-dashed border-sable-300 px-6 py-16 text-center">
              <SearchX className="mx-auto size-10 text-sable-400" />
              <p className="mt-4 font-serif text-[2rem] leading-tight">{t.catalogue.emptyTitle}</p>
              <p className="mx-auto mt-2 max-w-md text-gris">{t.catalogue.emptyText}</p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => update(emptyFilters)} className={btn('outline', 'md')}>
                  {t.catalogue.reset}
                </button>
                <a href={waLink(`${t.catalogue.emptyMessage} `, t)} target="_blank" rel="noopener" className={btn('whatsapp', 'md')}>
                  <MessageCircle className="size-4" /> {t.catalogue.emptyCta}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <Sheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={t.catalogue.filters}
        footer={
          <div className="flex gap-3">
            <button type="button" onClick={() => update(emptyFilters)} className={btn('outline', 'lg', 'flex-1')}>
              {t.catalogue.reset}
            </button>
            <button type="button" onClick={() => setSheetOpen(false)} className={btn('primary', 'lg', 'flex-[1.4]')}>
              {t.catalogue.show(results.length)}
            </button>
          </div>
        }
      >
        <FilterFields filters={filters} onChange={update} />
      </Sheet>
    </div>
  );
}
