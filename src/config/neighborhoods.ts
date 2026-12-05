import type { Neighborhood, NeighborhoodId } from '../types';

export const neighborhoods: Neighborhood[] = [
  {
    id: 'haie-vive',
    name: 'Haie Vive',
    city: 'Cotonou',
    mapQuery: 'Haie Vive, Cotonou, Bénin',
    photo: 'liv-earth',
    blurb: {
      fr: 'Quartier résidentiel recherché, restaurants et commerces à pied, à quelques minutes de l\'aéroport.',
      en: 'Sought-after residential area with restaurants and shops within walking distance, minutes from the airport.',
    },
  },
  {
    id: 'cocotiers',
    name: 'Les Cocotiers',
    city: 'Cotonou',
    mapQuery: 'Les Cocotiers, Cotonou, Bénin',
    photo: 'ext-villa-white-pool',
    blurb: {
      fr: 'Rues calmes et grandes villas, entre l\'aéroport et la plage.',
      en: 'Quiet streets and large villas, between the airport and the beach.',
    },
  },
  {
    id: 'fidjrosse',
    name: 'Fidjrossè',
    city: 'Cotonou',
    mapQuery: 'Fidjrossè, Cotonou, Bénin',
    photo: 'beach-fidjrosse',
    blurb: {
      fr: 'Le bord de mer de Cotonou, très demandé pour les meublés et les villas.',
      en: 'Cotonou\'s seafront, in high demand for furnished rentals and villas.',
    },
  },
  {
    id: 'cadjehoun',
    name: 'Cadjèhoun',
    city: 'Cotonou',
    mapQuery: 'Cadjèhoun, Cotonou, Bénin',
    photo: 'liv-bright',
    blurb: {
      fr: 'Central, proche de l\'aéroport et des grands axes, idéal pour les familles.',
      en: 'Central, close to the airport and main roads, ideal for families.',
    },
  },
  {
    id: 'akpakpa',
    name: 'Akpakpa',
    city: 'Cotonou',
    mapQuery: 'Akpakpa, Cotonou, Bénin',
    photo: 'liv-minimal',
    blurb: {
      fr: 'À l\'est de la lagune, populaire et commerçant, avec des loyers accessibles.',
      en: 'East of the lagoon, lively and commercial, with affordable rents.',
    },
  },
  {
    id: 'agla',
    name: 'Agla',
    city: 'Cotonou',
    mapQuery: 'Agla, Cotonou, Bénin',
    photo: 'ext-house-white',
    blurb: {
      fr: 'Résidentiel et en plein essor, bon rapport surface-prix.',
      en: 'Residential and growing fast, good value per square metre.',
    },
  },
  {
    id: 'gbegamey',
    name: 'Gbégamey',
    city: 'Cotonou',
    mapQuery: 'Gbégamey, Cotonou, Bénin',
    photo: 'liv-plants',
    blurb: {
      fr: 'Quartier central et animé, bien desservi, prisé des jeunes actifs.',
      en: 'Central, lively and well connected, popular with young professionals.',
    },
  },
  {
    id: 'ganhi',
    name: 'Ganhi',
    city: 'Cotonou',
    mapQuery: 'Ganhi, Cotonou, Bénin',
    photo: 'office-open',
    blurb: {
      fr: 'Le centre des affaires : banques, administrations, bureaux.',
      en: 'The business district: banks, administration, offices.',
    },
  },
  {
    id: 'calavi',
    name: 'Abomey-Calavi',
    city: 'Abomey-Calavi',
    mapQuery: 'Abomey-Calavi, Bénin',
    photo: 'ext-house-modern',
    blurb: {
      fr: 'Commune voisine au nord, autour de l\'université : terrains et logements étudiants.',
      en: 'Neighbouring town to the north, around the university: land and student housing.',
    },
  },
];

export const neighborhoodById = Object.fromEntries(neighborhoods.map((n) => [n.id, n])) as Record<
  NeighborhoodId,
  Neighborhood
>;
