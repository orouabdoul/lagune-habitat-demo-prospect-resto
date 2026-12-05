import { site } from '../config/site';

/**
 * DÉMO PERSONNALISÉE PAR LIEN
 * ---------------------------
 * …/?pour=Immo+Plus&wa=2290100000000
 *  - « pour » : nom du prospect, affiché dans la bannière (« Maquette préparée pour Immo Plus »)
 *  - « wa »   : son WhatsApp ; toutes les demandes du site arrivent alors sur SON téléphone.
 * Le choix est gardé pour la visite (sessionStorage). « ?reset » revient à la démo normale.
 * Les biens restent fictifs et le nom de l'agence reste « Lagune Habitat ».
 */
export interface Prospect {
  name: string;
  whatsapp?: string;
}

const KEY = 'lh-prospect';

/** Garde les chiffres. Un numéro béninois à 10 chiffres (01…) reçoit l'indicatif 229. */
export function normalizeWhatsapp(raw: string): string | undefined {
  const d = raw.replace(/\D/g, '');
  if (/^01\d{8}$/.test(d)) return `229${d}`;
  if (d.length >= 8 && d.length <= 15) return d;
  return undefined;
}

function readParams() {
  const sp = new URLSearchParams(window.location.search);
  // En HashRouter (aperçu), les paramètres sont dans le hash : #/biens?pour=…
  const h = window.location.hash;
  const i = h.indexOf('?');
  if (i >= 0) new URLSearchParams(h.slice(i + 1)).forEach((v, k) => !sp.has(k) && sp.set(k, v));
  return sp;
}

function load(): Prospect | null {
  if (typeof window === 'undefined') return null;
  const sp = readParams();
  if (sp.has('reset')) {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    return null;
  }
  const name = (sp.get('pour') ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (name) {
    const p: Prospect = { name, whatsapp: normalizeWhatsapp(sp.get('wa') ?? '') };
    try {
      sessionStorage.setItem(KEY, JSON.stringify(p));
    } catch {
      /* ignore */
    }
    return p;
  }
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p.name === 'string' && p.name.trim()) {
        return { name: p.name.slice(0, 60), whatsapp: typeof p.whatsapp === 'string' ? normalizeWhatsapp(p.whatsapp) : undefined };
      }
    }
  } catch {
    /* ignore */
  }
  return null;
}

export const prospect: Prospect | null = site.demo.enabled ? load() : null;

/** Numéro qui reçoit les messages du site. */
export const contactNumber = () => prospect?.whatsapp ?? site.contact.whatsapp;

export function formatPhone(digits: string) {
  if (digits.startsWith('229') && digits.length === 13) {
    return `+229 ${digits.slice(3).replace(/(\d{2})(?=\d)/g, '$1 ')}`;
  }
  return `+${digits}`;
}

export const contactDisplay = () => (prospect?.whatsapp ? formatPhone(prospect.whatsapp) : site.contact.phoneDisplay);
