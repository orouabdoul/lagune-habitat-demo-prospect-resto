import type { ReactNode } from 'react';
import { Heart } from 'lucide-react';
import { amenities, budgetSteps, filterableAmenities, kindLabels, transactionVerbs } from '../../config/amenities';
import { neighborhoods } from '../../config/neighborhoods';
import { useLang } from '../../i18n';
import type { Filters } from '../../lib/filters';
import { cx, formatBudget } from '../../lib/format';
import type { AmenityId, NeighborhoodId, PropertyKind, Transaction } from '../../types';

function Chip({ active, onClick, children, label }: { active: boolean; onClick: () => void; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={cx(
        'inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[0.85rem] font-semibold transition',
        active ? 'border-lagune-800 bg-lagune-800 text-white' : 'border-sable-300 bg-white text-encre hover:border-sable-400',
      )}
    >
      {children}
    </button>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-sable-200 py-5 first:pt-0 last:border-0">
      <p className="label mb-3">{title}</p>
      {children}
    </div>
  );
}

const kinds = Object.keys(kindLabels) as PropertyKind[];

export function FilterFields({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  const { t, l, lang } = useLang();
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <div>
      <Group title={l({ fr: 'Projet', en: 'Looking to' })}>
        <div className="flex flex-wrap gap-2">
          <Chip active={!filters.tx} onClick={() => set({ tx: undefined, max: undefined })}>{t.tx.all}</Chip>
          {(['vente', 'location', 'meuble'] as Transaction[]).map((tx) => (
            <Chip key={tx} active={filters.tx === tx} onClick={() => set({ tx, max: undefined })}>
              {l(transactionVerbs[tx])}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title={t.search.neighborhood}>
        <label htmlFor="f-q" className="sr-only">{t.search.neighborhood}</label>
        <select id="f-q" className="field" value={filters.q ?? ''} onChange={(e) => set({ q: (e.target.value || undefined) as NeighborhoodId | undefined })}>
          <option value="">{t.search.anyNeighborhood}</option>
          {neighborhoods.map((n) => (
            <option key={n.id} value={n.id}>{n.name}</option>
          ))}
        </select>
      </Group>

      <Group title={t.search.kind}>
        <label htmlFor="f-kind" className="sr-only">{t.search.kind}</label>
        <select id="f-kind" className="field" value={filters.kind ?? ''} onChange={(e) => set({ kind: (e.target.value || undefined) as PropertyKind | undefined })}>
          <option value="">{t.search.anyKind}</option>
          {kinds.map((k) => (
            <option key={k} value={k}>{l(kindLabels[k])}</option>
          ))}
        </select>
      </Group>

      <Group title={t.search.budget}>
        <label htmlFor="f-max" className="sr-only">{t.search.budget}</label>
        <select
          id="f-max"
          className="field"
          disabled={!filters.tx}
          value={filters.max ?? 0}
          onChange={(e) => set({ max: Number(e.target.value) || undefined })}
        >
          <option value={0}>{t.search.anyBudget}</option>
          {filters.tx &&
            budgetSteps[filters.tx].map((b) => (
              <option key={b} value={b}>≤ {formatBudget(b, lang)}</option>
            ))}
        </select>
        {!filters.tx && <p className="mt-2 text-[0.78rem] text-gris">{t.catalogue.budgetHint}</p>}
      </Group>

      <Group title={t.search.bedrooms}>
        <div className="flex flex-wrap gap-2">
          <Chip active={!filters.beds} onClick={() => set({ beds: undefined })}>{t.search.any}</Chip>
          {[1, 2, 3, 4].map((n) => (
            <Chip key={n} active={filters.beds === n} onClick={() => set({ beds: n })} label={`${n}+ ${t.search.bedrooms}`}>
              {n}+
            </Chip>
          ))}
        </div>
      </Group>

      <Group title={t.catalogue.amenities}>
        <div className="flex flex-wrap gap-2">
          {filterableAmenities.map((a: AmenityId) => {
            const { icon: Icon, label } = amenities[a];
            const active = filters.amen.includes(a);
            return (
              <Chip
                key={a}
                active={active}
                onClick={() => set({ amen: active ? filters.amen.filter((x) => x !== a) : [...filters.amen, a] })}
              >
                <Icon className="size-4" /> {l(label)}
              </Chip>
            );
          })}
        </div>
      </Group>

      <Group title={t.nav.favorites}>
        <Chip active={filters.fav} onClick={() => set({ fav: !filters.fav })}>
          <Heart className={cx('size-4', filters.fav && 'fill-current')} /> {t.catalogue.favoritesOnly}
        </Chip>
      </Group>
    </div>
  );
}
