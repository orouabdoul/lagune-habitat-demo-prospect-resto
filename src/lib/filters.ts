import { budgetSteps } from '../config/amenities';
import type { AmenityId, NeighborhoodId, Property, PropertyKind, Transaction } from '../types';

export type SortKey = 'recent' | 'price-asc' | 'price-desc';

export interface Filters {
  tx?: Transaction;
  q?: NeighborhoodId;
  kind?: PropertyKind;
  max?: number;
  beds?: number;
  amen: AmenityId[];
  sort: SortKey;
  fav: boolean;
}

const TX: Transaction[] = ['vente', 'location', 'meuble'];
const SORTS: SortKey[] = ['recent', 'price-asc', 'price-desc'];

export function parseFilters(sp: URLSearchParams): Filters {
  const tx = sp.get('tx') as Transaction | null;
  const validTx = tx && TX.includes(tx) ? tx : undefined;
  const max = Number(sp.get('max'));
  const beds = Number(sp.get('beds'));
  const sort = sp.get('sort') as SortKey | null;
  return {
    tx: validTx,
    q: (sp.get('q') as NeighborhoodId) || undefined,
    kind: (sp.get('kind') as PropertyKind) || undefined,
    // Le budget n'a de sens qu'avec un type de transaction.
    max: validTx && max > 0 && budgetSteps[validTx].includes(max) ? max : undefined,
    beds: beds > 0 ? Math.min(beds, 4) : undefined,
    amen: (sp.get('amen') ?? '').split(',').filter(Boolean) as AmenityId[],
    sort: sort && SORTS.includes(sort) ? sort : 'recent',
    fav: sp.get('fav') === '1',
  };
}

export function serializeFilters(f: Filters): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.tx) sp.set('tx', f.tx);
  if (f.q) sp.set('q', f.q);
  if (f.kind) sp.set('kind', f.kind);
  if (f.tx && f.max) sp.set('max', String(f.max));
  if (f.beds) sp.set('beds', String(f.beds));
  if (f.amen.length) sp.set('amen', f.amen.join(','));
  if (f.sort !== 'recent') sp.set('sort', f.sort);
  if (f.fav) sp.set('fav', '1');
  return sp;
}

export function applyFilters(list: Property[], f: Filters, favorites: string[]) {
  const out = list.filter(
    (p) =>
      (!f.tx || p.transaction === f.tx) &&
      (!f.q || p.neighborhood === f.q) &&
      (!f.kind || p.kind === f.kind) &&
      (!f.max || p.price <= f.max) &&
      (!f.beds || (p.bedrooms ?? 0) >= f.beds) &&
      f.amen.every((a) => p.amenities.includes(a)) &&
      (!f.fav || favorites.includes(p.ref)),
  );
  return out.sort((a, b) => {
    if (f.sort === 'price-asc') return a.price - b.price;
    if (f.sort === 'price-desc') return b.price - a.price;
    // Les biens sous option passent après les disponibles.
    const s = Number(a.status !== 'disponible') - Number(b.status !== 'disponible');
    return s || b.publishedAt.localeCompare(a.publishedAt);
  });
}

export function activeFilterCount(f: Filters) {
  return [f.tx, f.q, f.kind, f.max, f.beds, f.fav || undefined].filter(Boolean).length + f.amen.length;
}

export const emptyFilters: Filters = { amen: [], sort: 'recent', fav: false };
