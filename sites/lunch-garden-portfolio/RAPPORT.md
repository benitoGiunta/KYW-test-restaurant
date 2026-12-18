# RAPPORT lunch-garden / portfolio (QA, phase 3, 18/12/2026)

Gabarit guinguette. Build final OK (`pnpm build:site`), 7 pages, `dist/lunch-garden/portfolio/` à jour.

## QA (lecture de QA-build.md + contrôles ciblés)
- Accueil et carte : 0 erreur console, 0 requête en échec, 0 violation axe, 0 débordement, CLS < 0,01.
- Audit : 0 FAIL ; WARN « phrase répétée » (bloc horaires, volontaire) et robots/sitemap (faux positifs sous `base` : `robots.txt` `Disallow: /` voulu pour une maquette, `sitemap-index.xml` généré).
- 404 « capturée » (violation contraste 4,36:1 + cible 128×20) = réponse brute de serve.mjs, pas le site. Vraie page `/404.html` testée : 0 violation, 1 h1, noindex.
- Correction : image hero (accueil, histoire) en `fetchpriority="high"`. LCP mobile accueil 2772 ms -> 2644 ms (bridé) ; desktop 120 ms. Pas d'autre levier simple (photo 1600 px déjà WebP).
- Contraste corail/vert : texte encre sur corail, lin sur canard : aucune violation axe.

## Placeholders
- 3 avis d'exemple (accueil), marqués `placeholder` et « exemple » à l'écran.
- Photos : celles de la chaîne, pas du site de Jambes.
- À confirmer client : téléphone (0490/47.59.25 vs annuaire +32 81 30 97 72), brunch dominical, établissement de Jambes.

## Points ouverts
- LCP mobile > 2,5 s sous bridage.
- `gabarits/UTILISATION.md` à compléter par la session mère.

## Leçons structurelles
- Voir `data/usage/test-4/lecons-proposees/lunch-garden.md` (mode figé).
