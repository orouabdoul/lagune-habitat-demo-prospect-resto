import { site } from '../config/site';
import type { Lang, Property } from '../types';
import type { Dict } from '../i18n/fr';

const locale = (lang: Lang) => (lang === 'fr' ? 'fr-FR' : 'en-GB');

export function formatAmount(n: number, lang: Lang) {
  return `${new Intl.NumberFormat(locale(lang)).format(n)} ${site.currency}`;
}

/** « 450 000 FCFA / mois » */
export function formatPrice(p: Pick<Property, 'price' | 'pricePeriod'>, lang: Lang, t: Dict) {
  const amount = formatAmount(p.price, lang);
  if (p.pricePeriod === 'mois') return `${amount} ${t.price.perMonth}`;
  if (p.pricePeriod === 'nuit') return `${amount} ${t.price.perNight}`;
  return amount;
}

/** Libellé court pour les budgets : « 250 000 », « 100 M ». */
export function formatBudget(n: number, lang: Lang) {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${new Intl.NumberFormat(locale(lang)).format(m)} M ${site.currency}`;
  }
  return formatAmount(n, lang);
}

export function formatLongDate(iso: string, lang: Lang, capitalize = true) {
  const d = parseISODate(iso);
  const s = new Intl.DateTimeFormat(locale(lang), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
  return capitalize ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function formatShortDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'short' }).format(parseISODate(iso));
}

/** Date locale (sans décalage UTC) depuis « AAAA-MM-JJ ». */
export function parseISODate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(d: Date, n: number) {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export function nightsBetween(a: string, b: string) {
  const ms = parseISODate(b).getTime() - parseISODate(a).getTime();
  return Math.round(ms / 86_400_000);
}

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
