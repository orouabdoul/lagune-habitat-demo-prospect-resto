import { site } from '../config/site';
import type { Dict } from '../i18n/fr';
import { contactNumber, prospect } from './prospect';

/**
 * Lien wa.me avec message prérempli.
 * Le numéro est celui de l'agence, ou celui du prospect pour une démo personnalisée (?pour=…&wa=…).
 */
export function waLink(text: string, t: Dict, number: string = contactNumber()) {
  let body = text;
  if (site.demo.enabled) body += `\n\n${prospect ? t.demo.prospectNote(prospect.name) : t.demo.messageNote}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(body)}`;
}

/** URL publique d'une page (pour l'inclure dans le message). */
export function pageUrl(path: string) {
  const base = site.url || (typeof window !== 'undefined' ? window.location.origin : '');
  // En mode HashRouter (aperçu), les routes passent par « #/ ».
  if (import.meta.env.VITE_ROUTER === 'hash' && typeof window !== 'undefined') {
    return `${window.location.origin}${window.location.pathname}#${path}`;
  }
  return `${base}${path}`;
}

/** Ouvre WhatsApp dans un nouvel onglet (ou l'app sur mobile). */
export function openWhatsApp(href: string) {
  const win = window.open(href, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = href;
}
