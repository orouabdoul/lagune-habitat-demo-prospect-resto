import type { L10n, NeighborhoodId } from '../types';

/**
 * Séquence « vidéo » du hero : photos en fondu avec lent travelling (effet Ken Burns).
 * Chaque plan renvoie vers un bien (ref) ou un quartier (hood).
 * Photos : /public/photos/<photo>-480|960|1440.webp
 */
export interface HeroShot {
  photo: string;
  ref?: string;
  hood?: NeighborhoodId;
  label: L10n;
  /** Point focal de l'image (CSS object-position). */
  focus?: string;
  /** Mouvement de caméra. */
  move: 'zoom-in-left' | 'zoom-in-right' | 'zoom-out' | 'rise';
}

export const heroShots: HeroShot[] = [
  { photo: 'ext-villa-palms', ref: 'LH-M-304', label: { fr: 'Villa meublée avec piscine', en: 'Furnished villa with pool' }, focus: '50% 60%', move: 'zoom-in-left' },
  { photo: 'beach-fidjrosse', hood: 'fidjrosse', label: { fr: 'Fidjrossè, côté mer', en: 'Fidjrossè, by the sea' }, focus: '50% 55%', move: 'rise' },
  { photo: 'ext-villa-pool-modern', ref: 'LH-V-101', label: { fr: 'Villa contemporaine à vendre', en: 'Contemporary villa for sale' }, focus: '50% 50%', move: 'zoom-in-right' },
  { photo: 'ext-house-pool', ref: 'LH-L-205', label: { fr: 'Villa familiale à louer', en: 'Family villa for rent' }, focus: '50% 55%', move: 'zoom-out' },
];

/** Durée d'un plan (ms). */
export const HERO_SHOT_MS = 7000;
