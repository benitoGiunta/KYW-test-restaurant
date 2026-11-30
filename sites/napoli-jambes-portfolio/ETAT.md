# ETAT : napoli-jambes, portfolio, phase 1 sur 3 (construction)

## Fait
- Gabarit **affiche** copié et adapté (matrice dans DESIGN.md). Build OK (`scripts/q.sh nj-build node scripts/build-site.mjs sites/napoli-jambes-portfolio`), 5 pages : `/`, `/carte/`, `/commander/`, `/la-maison/`, `404.html`.
- `src/data/site.ts` + `src/data/carte.json` (144 articles réels). Pizza tartiflette en 5 couches (`Plat.astro`). Favicon, OG, logo, photos WebP.
- noindex, mention maquette et KywFooter présents (grep sur le dist). Aucun tiret cadratin dans src.
- Commité : site + `dist/napoli-jambes/portfolio/`. `pnpm index` NON lancé (phase 1).

## Reste (phases 2 et 3)
- Phase 2 : animations (le gabarit en a déjà : empile, galerie, marquee, claque ; vérifier que le plat pizza s'empile bien, `data-couche` 01 à 05), loader, hover.
- QA navigateur : débordements (`.formule__prix` à 7 caractères en 2 colonnes, `.carteliste` mobile, chips de la carte), clics réels de l'en-tête, bas de page 1440 (leçon intégrée), mobile 375, reduced motion.
- Photos : seulement le logo et une image générique Takeaway. Phase 2 : tenter `photos.mjs sheet/get` pour 4 à 6 photos libres (placeholder: true, crédit colophon) et remplacer les 4 recadrages de la galerie.
- RAPPORT.md (placeholders, shoot/audit) à écrire en phase 3. `gabarits/UTILISATION.md` non mis à jour (consigne : ne pas toucher gabarits/) : ajouter `affiche : makimono, napoli-jambes`.

## Décisions / hypothèses
- Nom affiché « Pizzeria Napoli » (site) ; BCE « LE NAPOLI » non repris.
- Horaires = site client (/contact) ; Namur CentreVille diverge (12-14 / 18-22, fermé sam-dim), non repris.
- Prix « dès » calculés depuis carte.json : 30 cm dès 11,00 € (margherita), 50 cm dès 21,00 € (le dossier dit 12,00 : la donnée fait foi).
- Téléphone : 081 30 45 51 (resto.be). E-mail `null`, réseaux vides : rien n'est rendu. Zone, frais, minimum de livraison : non affichés (inconnus).
- Bouton « Commander » pointe vers pizzeria-napoli-jambes.be (module Takeaway du site actuel), pas d'URL Takeaway directe connue.
- Avis : 3 positifs réels de la page /review, avec date ; l'avis négatif n'est pas repris (choix éditorial de maquette, à signaler au client).
- Aucun placeholder: true dans le texte, sauf les photos (illustratives, marquées dans les alt).
