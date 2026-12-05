# Lagune Habitat — démo de site d'agence immobilière (Cotonou)

Agence **fictive** créée pour démontrer un site d'agence immobilière moderne.
Conception et développement : **Amadou Issiaka Abdoulaye**, développeur web & mobile
([portfolio](https://amadouissiaka.vercel.app) · WhatsApp +229 01 59 00 08 92).

Stack : Vite + React + TypeScript + Tailwind CSS v4 + motion/react + lucide-react + react-router.

## Fonctionnalités

- Accueil avec recherche : Louer / Acheter / Meublé, quartier, budget, chambres
- Catalogue avec filtres (transaction, quartier, type, budget, chambres, équipements, favoris) et tri. Les filtres sont dans l'URL, donc partageables
- Fiche détaillée : galerie (glisser sur mobile, mosaïque et visionneuse sur ordinateur), prix en FCFA, conditions (avance, caution, nuits minimum), équipements, statut foncier, référence copiable, partage
- **« Je suis intéressé(e) »** : message WhatsApp prérempli avec la référence et le lien du bien
- **Demande de visite** (date + créneau) ou **demande de réservation** pour les meublés (arrivée, départ, voyageurs, estimation), envoyée sur WhatsApp
- Carte Google Maps par quartier, chargée seulement au clic (économise les données)
- Page Propriétaires (agences, villas, résidences meublées) avec formulaire vers WhatsApp
- FR / EN, favoris enregistrés sur l'appareil, 404
- Bannière « Démo · site créé par Amadou », mentions « fictif » partout, aucun faux avis

## Prospection : démo personnalisée par lien

Ajoutez `?pour=` (et éventuellement `&wa=`) à n'importe quelle adresse du site :

```
https://votre-demo.netlify.app/?pour=Immo+Plus&wa=0197000000
```

- La bannière affiche « Maquette préparée pour Immo Plus » et une carte d'accueil invite à tester.
- Avec `wa`, **toutes les demandes du site arrivent sur le WhatsApp du prospect** : il vit la réception d'un client.
  Un numéro béninois à 10 chiffres (01…) reçoit automatiquement l'indicatif 229.
- Le choix est gardé pendant la visite. `?reset` revient à la démo normale.
- Les biens restent fictifs, l'agence affichée reste « Lagune Habitat ».

**Générateur** : la page `/lien-prospect` (liée nulle part) fabrique le lien et le message de prospection prêt à envoyer.

## Aperçus WhatsApp par bien

Au build, un plugin Vite (`vite.config.ts`) crée `dist/biens/<REF>/index.html` avec titre, prix, description
et image propres au bien (`public/og/<REF>.jpg`, 1200×630). Partager une fiche sur WhatsApp affiche alors sa photo et son prix.
Les images d'aperçu doivent être en adresse complète : Netlify fournit la variable `URL` automatiquement ;
ailleurs, définissez `SITE_URL=https://votre-domaine` avant `npm run build`.

## Badges et budget d'entrée

- **Nouveau** : publié depuis moins de `site.badges.newDays` jours.
- **Baisse −x %** : renseignez `previousPrice` dans le bien.
- **Dispo le …** : renseignez `availableFrom` (AAAA-MM-JJ).
- En mode démo, les dates glissent pour que le bien le plus récent soit toujours « publié hier ».
- **Budget d'entrée** (locations) : loyer × (mois d'avance + mois de caution), calculé depuis `terms`.

## Personnaliser pour un client

Tout se règle dans `src/config/` :

| Fichier | Contenu |
|---|---|
| `site.ts` | Nom, numéro WhatsApp qui reçoit les demandes, horaires, créneaux de visite, jours fermés, SEO, **mode démo** |
| `properties.ts` | Les biens (référence, prix, quartier, photos, équipements, descriptions FR/EN) |
| `neighborhoods.ts` | Quartiers, textes, recherche Google Maps |
| `amenities.ts` | Équipements, types de biens, paliers de budget |

Pour un vrai client :
1. Dans `site.ts`, mettre `demo.enabled: false` et remplacer `contact.whatsapp` par le numéro de l'agence.
2. Dans `index.html`, **supprimer** la ligne `<meta name="robots" content="noindex, nofollow">` (elle empêche l'indexation de la démo).
3. Remplacer les biens et les photos.

## Photos

Format : `public/photos/<nom>-480.webp` et `<nom>-960.webp`. Dans `properties.ts`, on écrit seulement `<nom>`.
Conversion avec ImageMagick :

```bash
convert photo.jpg -resize 960x -strip -quality 68 public/photos/mon-bien-960.webp
convert photo.jpg -resize 480x -strip -quality 68 public/photos/mon-bien-480.webp
```

Les photos de la démo viennent d'Unsplash (voir `public/credits.txt`). Un terrain sans photo affiche automatiquement un plan de parcelle illustré.

## Commandes

```bash
npm install
npm run dev       # développement
npm run build     # production → dist/
npm run preview   # tester le build
```

## Déploiement Netlify (gratuit)

`netlify.toml` et `public/_redirects` sont déjà prêts : build `npm run build`, dossier `dist`. Les URLs propres (`/biens/LH-L-201`) fonctionnent grâce à la redirection SPA.

Build autonome sans serveur (aperçu, liens en `#/`) : `VITE_ROUTER=hash npm run build`.

## Performance

- Page d'accueil ≈ 114 Ko de JS gzip. Les autres pages se chargent à la demande, et motion/react n'est chargé qu'à l'ouverture d'une feuille ou de la visionneuse.
- Images WebP responsives (480 / 960 px), chargées au défilement.
- Google Maps chargé uniquement si le visiteur le demande.
- Polices auto-hébergées, uniquement le sous-ensemble latin.
# lagune-habitat-demo-prospect-resto
