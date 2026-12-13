# ETAT, bos-taurus-portfolio, phase 1 sur 3 (construction-1)

## Fait
- Gabarit braise copié et adapté : `DESIGN.md` (matrice, décisions), `src/data/site.ts` + `src/data/carte.json` (carte complète depuis donnees.json), 5 pages statiques : `/`, `/carte/`, `/maison/`, `/reservation/`, `/404`.
- 28 photos en WebP (`public/photos/`), 4 couches détourées (`public/couches/`), favicon, OG.
- Build OK : `scripts/q.sh bt-build node scripts/build-site.mjs sites/bos-taurus-portfolio` → `dist/bos-taurus/portfolio/`. Contrôle statique : noindex, mention Maquette KYW et `kyw-signature` présents sur les 4 pages, un h1 par page, aucun reste du gabarit (Potes, chefs, Meuse).

## Reste (phases 2 et 3)
- Phase 2 : animations (vérifier hero, cuisson, filtre, marquee, vignette au survol) ; QA navigateur desktop/mobile/reduced motion ; clics réels sur les liens d'en-tête et capture du bas de page (leçon intégrée du prompt) ; CSS `.origines`/`.regles` à contrôler en mobile ; l'index de la carte home affiche 7 lignes sans photo (`photo` non renseigné : option : vignettes photos 05, 10, 07).
- Phase 3 : RAPPORT.md, audit, sloplint, `pnpm index`, commit de `dist/`.
- À faire par la session mère : ajouter `braise | bos-taurus` à `gabarits/UTILISATION.md` ; `pnpm index`.

## Décisions et hypothèses
- Baseline et chapeau du hero dérivés du positionnement du dossier (« restaurant de viande de boeuf ») ; manifeste rédigé à partir des origines de la carte.
- Pas d'avis cités : seule la note Google 4,7/160 (Rankeat, 22/08/2025) apparaît, sourcée ; l'autre fiche (4,65/213) est à confirmer.
- Scène cuisson : photo réelle (27), étapes et températures illustratives (`placeholder: true` dans site.ts).
- Pas de privatisation ni d'histoire : données absentes. URL des bons cadeaux = `/bons-d-achats/` du site actuel (page vide à la capture, à confirmer).
- Photos 12 et 17 (personnes) : alt neutres, aucune identité.
- Pièges : sharp s'importe par chemin absolu `.pnpm/sharp@0.33.5` ; la carte est typée par cast JSON (`service` = carte | suggestions).
