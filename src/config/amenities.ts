import {
  Car,
  Droplets,
  Fence,
  Gauge,
  Layers,
  ShieldCheck,
  Snowflake,
  Sofa,
  Sparkles,
  Sun,
  Trees,
  Tv,
  UtensilsCrossed,
  WashingMachine,
  Waves,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { AmenityId, L10n, LandStatus, PropertyKind, Transaction } from '../types';

export const amenities: Record<AmenityId, { icon: LucideIcon; label: L10n }> = {
  clim: { icon: Snowflake, label: { fr: 'Climatisation', en: 'Air conditioning' } },
  groupe: { icon: Zap, label: { fr: 'Groupe électrogène', en: 'Backup generator' } },
  forage: { icon: Droplets, label: { fr: 'Forage / château d\'eau', en: 'Borehole / water tower' } },
  compteur: { icon: Gauge, label: { fr: 'Compteur SBEE individuel', en: 'Private SBEE meter' } },
  gardien: { icon: ShieldCheck, label: { fr: 'Gardiennage 24h/24', en: '24/7 security guard' } },
  parking: { icon: Car, label: { fr: 'Parking', en: 'Parking' } },
  piscine: { icon: Waves, label: { fr: 'Piscine', en: 'Swimming pool' } },
  wifi: { icon: Wifi, label: { fr: 'Wi-Fi fibre', en: 'Fibre Wi-Fi' } },
  cuisine: { icon: UtensilsCrossed, label: { fr: 'Cuisine équipée', en: 'Fitted kitchen' } },
  jardin: { icon: Trees, label: { fr: 'Jardin / cour', en: 'Garden / yard' } },
  terrasse: { icon: Sun, label: { fr: 'Balcon / terrasse', en: 'Balcony / terrace' } },
  staff: { icon: Layers, label: { fr: 'Plafond staff', en: 'Plaster ceilings' } },
  meuble: { icon: Sofa, label: { fr: 'Entièrement meublé', en: 'Fully furnished' } },
  menage: { icon: Sparkles, label: { fr: 'Ménage inclus', en: 'Cleaning included' } },
  tv: { icon: Tv, label: { fr: 'Télévision', en: 'Television' } },
  linge: { icon: WashingMachine, label: { fr: 'Lave-linge', en: 'Washing machine' } },
  cloture: { icon: Fence, label: { fr: 'Domaine clôturé', en: 'Fenced property' } },
};

/** Équipements proposés comme filtres rapides dans le catalogue. */
export const filterableAmenities: AmenityId[] = ['clim', 'groupe', 'piscine', 'gardien', 'parking', 'wifi'];

export const kindLabels: Record<PropertyKind, L10n> = {
  appartement: { fr: 'Appartement', en: 'Apartment' },
  villa: { fr: 'Villa', en: 'Villa' },
  'chambre-salon': { fr: 'Chambre-salon', en: 'One-bed flat' },
  'entrer-coucher': { fr: 'Entrer-coucher', en: 'Studio room' },
  studio: { fr: 'Studio', en: 'Studio' },
  terrain: { fr: 'Terrain', en: 'Land plot' },
  bureau: { fr: 'Bureau', en: 'Office' },
};

export const transactionLabels: Record<Transaction, L10n> = {
  vente: { fr: 'Vente', en: 'For sale' },
  location: { fr: 'Location', en: 'For rent' },
  meuble: { fr: 'Meublé', en: 'Furnished' },
};

/** Libellés du sélecteur de recherche (verbes). */
export const transactionVerbs: Record<Transaction, L10n> = {
  vente: { fr: 'Acheter', en: 'Buy' },
  location: { fr: 'Louer', en: 'Rent' },
  meuble: { fr: 'Meublé', en: 'Furnished' },
};

export const landStatusLabels: Record<LandStatus, L10n> = {
  'titre-foncier': { fr: 'Titre foncier', en: 'Land title (TF)' },
  convention: { fr: 'Convention de vente', en: 'Sale agreement' },
  lotie: { fr: 'Parcelle lotie', en: 'Subdivided plot' },
};

/** Budgets maximum proposés selon le type de transaction (FCFA). */
export const budgetSteps: Record<Transaction, number[]> = {
  vente: [25_000_000, 50_000_000, 100_000_000, 200_000_000, 400_000_000],
  location: [50_000, 100_000, 250_000, 500_000, 1_000_000, 2_000_000],
  meuble: [25_000, 50_000, 100_000, 200_000],
};
