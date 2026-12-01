# ETAT : brasserie-entre-nous · portfolio · phase 1 sur 3

## Fait
- Gabarit guinguette copié, renommé ; DESIGN.md (matrice, décisions) ; contenu `src/data/site.ts` + `src/data/carte.ts` (carte réelle, 46 lignes).
- 7 pages construites : accueil, carte, la maison (`/histoire/`), terrasse, à emporter, réservation (téléphone, e-mail), 404.
- 12 photos WebP (`public/photos/`, `s/` en 640 carrés), crédits dans `credits.json`.
- Build OK : `dist/brasserie-entre-nous/portfolio/`.

## Reste
- Phase 2 : animations et vérifs (objets du hero, table à 12 tirages, avis, marquee d'état), mini-script de clics d'en-tête et bas de page (leçon portfolio), mobile 320/360/390.
- OG image à refaire (celle du gabarit est conservée) ; crédits photos en colophon à afficher ; vérifier les `srcset`, `width`/`height` des tirages.
- Phase 3 : QA, audit, RAPPORT.md.

## Décisions et hypothèses
- Horaires du site actuel retenus (contradiction avec Rankeat signalée à l'écran) ; réservation par téléphone uniquement ; entrecôte 23,00 €.
- Photos : une seule photo cliente, d'illustration (hero-stock), recadrée ; 10 photos libres Picsum, toutes `placeholder: true`, légendes neutres.
- `gabarits/` non modifié ; `gabarits/UTILISATION.md` à compléter par la session mère (guinguette : brasserie-entre-nous).
- Non lancé : shoot, audit, sloplint (hors phase 1).
