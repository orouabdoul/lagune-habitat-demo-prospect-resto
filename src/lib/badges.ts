import { properties } from '../config/properties';
import { site } from '../config/site';
import type { Property } from '../types';
import { addDays, parseISODate, toISODate } from './format';

const DAY = 86_400_000;

function today() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * En mode démo, toutes les dates « glissent » pour que le bien le plus récent
 * soit toujours publié hier : la démo reste fraîche quel que soit le jour où on la montre.
 * Pour un vrai client (demo.enabled = false), les dates sont utilisées telles quelles.
 */
const latest = properties.reduce((m, p) => (p.publishedAt > m ? p.publishedAt : m), '');
const shift = site.demo.enabled && latest ? Math.max(0, Math.round((today().getTime() - parseISODate(latest).getTime()) / DAY) - 1) : 0;

const effective = (iso: string) => addDays(parseISODate(iso), shift);

export function daysSincePublished(p: Property) {
  return Math.max(0, Math.round((today().getTime() - effective(p.publishedAt).getTime()) / DAY));
}

export const isNew = (p: Property) => daysSincePublished(p) <= site.badges.newDays;

/** Baisse de prix en %, 0 s'il n'y en a pas. */
export const priceDrop = (p: Property) =>
  p.previousPrice && p.previousPrice > p.price ? Math.round((1 - p.price / p.previousPrice) * 100) : 0;

/** Date de disponibilité future (AAAA-MM-JJ), ou null si le bien est libre. */
export function availableFrom(p: Property) {
  if (!p.availableFrom) return null;
  const d = effective(p.availableFrom);
  return d > today() ? toISODate(d) : null;
}

/** Budget d'entrée d'une location : loyer × (mois d'avance + mois de caution). */
export function entryBudget(p: Property) {
  if (p.transaction !== 'location' || p.pricePeriod !== 'mois') return null;
  const advance = p.terms?.advanceMonths ?? 0;
  const deposit = p.terms?.depositMonths ?? 0;
  if (!advance && !deposit) return null;
  return { advance, deposit, advanceAmount: advance * p.price, depositAmount: deposit * p.price, total: (advance + deposit) * p.price };
}

export type BadgeKind = 'drop' | 'new' | 'soon';

/** Badges à afficher, du plus vendeur au moins vendeur. */
export function badgesFor(p: Property): BadgeKind[] {
  const out: BadgeKind[] = [];
  if (priceDrop(p)) out.push('drop');
  if (isNew(p)) out.push('new');
  if (availableFrom(p)) out.push('soon');
  return out;
}
