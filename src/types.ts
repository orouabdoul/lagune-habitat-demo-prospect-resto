export type Lang = 'fr' | 'en';

/** Texte traduit : chaque contenu éditable existe en FR et en EN. */
export type L10n = Record<Lang, string>;

export type Transaction = 'vente' | 'location' | 'meuble';

export type PropertyKind =
  | 'appartement'
  | 'villa'
  | 'chambre-salon'
  | 'entrer-coucher'
  | 'studio'
  | 'terrain'
  | 'bureau';

export type NeighborhoodId =
  | 'haie-vive'
  | 'cocotiers'
  | 'fidjrosse'
  | 'cadjehoun'
  | 'akpakpa'
  | 'agla'
  | 'gbegamey'
  | 'ganhi'
  | 'calavi';

export type AmenityId =
  | 'clim'
  | 'groupe'
  | 'forage'
  | 'compteur'
  | 'gardien'
  | 'parking'
  | 'piscine'
  | 'wifi'
  | 'cuisine'
  | 'jardin'
  | 'terrasse'
  | 'staff'
  | 'meuble'
  | 'menage'
  | 'tv'
  | 'linge'
  | 'cloture';

export type LandStatus = 'titre-foncier' | 'convention' | 'lotie';

export type PropertyStatus = 'disponible' | 'sous-option' | 'loue-vendu';

export interface Property {
  /** Référence unique affichée et envoyée sur WhatsApp. V = vente, L = location, M = meublé. */
  ref: string;
  transaction: Transaction;
  kind: PropertyKind;
  title: L10n;
  neighborhood: NeighborhoodId;
  /** Prix en FCFA. */
  price: number;
  /** Ancien prix (affiche un badge « Baisse » et le prix barré). */
  previousPrice?: number;
  /** Date de disponibilité (AAAA-MM-JJ) si le bien n'est pas libre tout de suite. */
  availableFrom?: string;
  pricePeriod: 'total' | 'mois' | 'nuit';
  /** Conditions : mois d'avance / de caution (location), nuits minimum (meublé). */
  terms?: { advanceMonths?: number; depositMonths?: number; minNights?: number };
  /** Surface habitable en m². */
  surface?: number;
  /** Surface du terrain en m². */
  landSurface?: number;
  bedrooms?: number;
  bathrooms?: number;
  /** Capacité d'accueil (meublés). */
  guests?: number;
  landStatus?: LandStatus;
  amenities: AmenityId[];
  /** Noms de fichiers dans /public/photos, sans suffixe de taille (ex. "liv-warm"). */
  photos: string[];
  description: L10n;
  status: PropertyStatus;
  featured?: boolean;
  /** Date de publication (AAAA-MM-JJ), utilisée pour le tri « plus récents ». */
  publishedAt: string;
}

export interface Neighborhood {
  id: NeighborhoodId;
  name: string;
  city: string;
  /** Recherche envoyée à Google Maps. */
  mapQuery: string;
  blurb: L10n;
  /** Photo d'illustration (nom dans /public/photos). */
  photo: string;
}
