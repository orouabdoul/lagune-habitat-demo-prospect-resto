import type { L10n } from '../types';

/**
 * CONFIGURATION CENTRALE
 * ----------------------
 * Tout ce qui change d'une agence à l'autre se règle ici :
 * nom, contact WhatsApp, horaires, créneaux de visite, SEO, mode démo.
 * Les biens sont dans ./properties.ts, les quartiers dans ./neighborhoods.ts.
 */
export const site = {
  name: 'Lagune Habitat',
  shortName: 'Lagune',
  tagline: {
    fr: 'Agence immobilière à Cotonou',
    en: 'Real estate agency in Cotonou',
  } satisfies L10n,

  /**
   * Adresse publique du site, sans « / » final. Sert aux liens envoyés sur WhatsApp
   * et aux images d'aperçu de chaque bien. Si vous changez le nom du site Netlify, changez-la ici.
   */
  url: 'https://lagune-habitat-cotonou.netlify.app',

  /** Mode démo : bannière, mentions « fictif », note dans les messages WhatsApp, noindex. */
  demo: {
    enabled: true,
    author: 'Amadou Issiaka Abdoulaye',
    authorRole: { fr: 'Développeur web & mobile', en: 'Web & mobile developer' } satisfies L10n,
    portfolio: 'https://amadouissiaka.vercel.app',
    /** Numéro WhatsApp de l'auteur (format international sans +). */
    authorWhatsapp: '2290159000892',
  },

  contact: {
    /**
     * Numéro qui reçoit TOUS les messages du site (intérêt, visites, réservations, propriétaires).
     * Pour la démo : numéro d'Amadou. Pour un client : remplacer par celui de l'agence.
     */
    whatsapp: '2290159000892',
    phoneDisplay: '+229 01 59 00 08 92',
    address: {
      fr: 'Haie Vive, Cotonou (adresse fictive)',
      en: 'Haie Vive, Cotonou (fictitious address)',
    } satisfies L10n,
    mapQuery: 'Haie Vive, Cotonou, Bénin',
    hours: [
      { days: { fr: 'Lundi – vendredi', en: 'Monday – Friday' }, time: '8h30 – 18h30' },
      { days: { fr: 'Samedi', en: 'Saturday' }, time: '9h00 – 14h00' },
      { days: { fr: 'Dimanche', en: 'Sunday' }, time: null },
    ] as { days: L10n; time: string | null }[],
  },

  /** Demandes de visite : créneaux proposés et jours fermés (0 = dimanche). */
  visits: {
    slots: [
      { id: 'matin', label: { fr: 'Matin', en: 'Morning' }, time: '9h – 12h' },
      { id: 'apres-midi', label: { fr: 'Après-midi', en: 'Afternoon' }, time: '14h – 17h' },
      { id: 'soir', label: { fr: 'Fin de journée', en: 'Early evening' }, time: '17h – 19h' },
    ] as { id: string; label: L10n; time: string }[],
    closedWeekdays: [0] as number[],
    /** Nombre de jours ouverts à la réservation. */
    maxDaysAhead: 45,
  },

  currency: 'FCFA',

  /** Badge « Nouveau » : biens publiés depuis moins de N jours. */
  badges: { newDays: 3 },

  seo: {
    title: {
      fr: 'Lagune Habitat · Vente, location et meublés à Cotonou (démo)',
      en: 'Lagune Habitat · Sales, rentals and furnished homes in Cotonou (demo)',
    } satisfies L10n,
    description: {
      fr: 'Démo d\'agence immobilière fictive à Cotonou : villas, appartements, meublés et terrains, avec demande de visite sur WhatsApp.',
      en: 'Fictitious real estate agency demo in Cotonou: villas, apartments, furnished homes and land, with WhatsApp viewing requests.',
    } satisfies L10n,
  },
} as const;

export type Site = typeof site;
