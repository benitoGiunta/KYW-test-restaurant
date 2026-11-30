# ETAT : loco-lunch awwwards, phase 1 (construction-1)

## Fait
- DESIGN.md (brief, 3 concepts, Concept Card « Carreaux fous », système, checklist 1 à 18).
- Scaffold Astro 5, engine copié de bayti-awwwards (sans GL), `engine.css`, `url.ts`, `menu.ts`, `Photo.astro`, tokens, `site.css`.
- `src/data/site.ts` (coordonnées, horaires, 15 recettes sur 3 paliers, business, valeurs, équipe), `lib/photos.ts` (12 photos + 4 tuiles).
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/` (Commander), 404. Header, menu mobile, pied, favicon SVG, apple-touch, OG provisoire.
- Build OK (`pnpm build:site sites/loco-lunch-awwwards` -> `dist/loco-lunch/awwwards/`), pas de débordement horizontal.

## Reste (phases 2 et 3)
- Phase 2 : signature (flip des 4 tuiles du héros + mur de 15 carreaux au scroll), idle de la mosaïque, reveals `data-split` / `data-reveal` (les attributs `data-split` du h1 et des titres sont posés mais rien n'est joué sans `data-intro`), transition de page « carreaux », survols finalisés, `.curtain__nom` à affiner.
- Phase 3 : QA navigateur (captures desktop/mobile/reduced motion), audit axe, LCP, OG composée avec la vraie police (`og.mjs`), JSON-LD à valider, RAPPORT.md, checklist 42 à 63, revue des photos lazy (captures de page entière montrent des cadres vides tant que le défilement n'a pas eu lieu).
- Aucune photo de plat fini : les photos de cuisine illustrent le travail ; photos libres via `photos.mjs` possibles si la revue l'exige (créditées, marquées).

## Décisions
- Pas de loader, pas de GL (voir Concept Card). Page « Commander » à l'URL /reservation/ (comptoir à emporter, pas de table).
- Aucun avis ni note (Restaurant Guru/Nonoresto tiers, non confirmés). Horaires du site client (Petit Futé dit 14 h 30 : non retenu).
- Texte « Les classiques / Les arrangés / Les fous » : noms de paliers inventés par l'agence (libellés, pas des faits) ; à signaler.
- « Aucune n'est sage » : ton éditorial tiré de la valeur « folie » du client.
- Antoine et Clément cités sans lien avec les visages des photos (légendes neutres).
## Pièges
- `scrollWidth` > viewport venait du pied en `font-size` 37vw (4 lettres) : plafonner à 30vw.
- Display Clash : `letter-spacing` < -0.035em fait coller les mots, ajouter `word-spacing`.
