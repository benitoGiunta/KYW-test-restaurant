# RAPPORT : six-boulettes / portfolio (phase 3, QA)

## Résultat QA
- Build : OK, 6 pages. Audit complet (agent captures, `QA-build.md`) : 0 FAIL ; WARN robots/sitemap = faux positifs sous `base` (fichiers présents dans dist).
- Accueil et carte : 0 erreur console, 0 requête en échec, 0 violation axe serious, CLS 0 à 0,001, FPS 60, pas de débordement horizontal.
- Pages /carte, /histoire, /commander, /a-la-maison et 404.html vues en 1440 et 390 : 0 erreur console, 0 débordement, 1 h1, noindex et mention maquette présents.
- Violation axe sur la « 404 » capturée : réponse brute de serve.mjs (faux positif connu ; note grise du pied `packages/kyw-footer` à 4,36:1). Non corrigé (paquet partagé, hors périmètre).

## Correction faite
- /commander (1440) : le titre « COMMANDER » se coupait en « COMM / ANDER » (corps 165 px trop large). `.affiche__titre` plafonné à `min(var(--t-mega), 9.6vw)` dans `src/styles/base.css`. Vérifié 1440/1024/390 : une ligne sur les 4 pages affiche, 0 débordement ; capture ciblée de /commander vue.

## Placeholders
- Définition du mot (hero) et signature « Ça s'empile » (couches, prix) : `placeholder: true` dans `site.ts`.
- Visuels illustratifs 03, 39, 40 (affichés « visuel illustratif »).
- Sauce « liégeoise » : à confirmer avec le restaurant.
- Téléphone `+32 496 49 07 89` (site) vs `+32496490789` (restaurants.json) : à harmoniser.

## Points ouverts
- Transition de page et loader non modifiés (gabarit), non capturés.
- `gabarits/UTILISATION.md` non mis à jour (interdit en phase de test).

## Leçons structurelles
- Titre d'affiche en `data-split="chars"` avec police large : un mot long se coupe ; plafonner le corps en vw (proposée dans data/usage/test-3/lecons-proposees/six-boulettes.md).
