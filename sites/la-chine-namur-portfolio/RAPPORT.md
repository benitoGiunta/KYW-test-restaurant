# RAPPORT : la-chine-namur-portfolio (QA, phase 3)

## Placeholders
Aucun. Pas d'avis ni de presse inventés ; histoire « issue du site officiel » ; une seule carte (midi = soir) ; aperçus photo du canard et des hors-d'oeuvre illustratifs.

## QA (QA-build.md absent : captures ciblées faites ici, serveur 4417 arrêté)
- 8 pages (7 + 404) en 1440 et 375 : 0 débordement horizontal, noindex et mention « Maquette KYW… » présents partout, 1 h1 par page, 0 image sans alt, 27 liens internes tous valides, 0 erreur console (hors 404 de `/kyw/`, simple dossier d'assets sans lien).
- Footer KYW (logo unique) et barre basse vus en capture de fenêtre en 1440 (accueil) et 375 (salle).
- Reduced motion : 0 élément à opacité < 0,5 sur /carte/.
- Audit `audit.mjs` : 0 FAIL, 10 WARN (phrase d'horaires répétée 2x, robots/sitemap du serveur statique, h1 -> h3).

## Corrections
1. Horaires : en-têtes « Midi » / « Soir » décalés de 14 px par rapport aux valeurs (padding-left absent sur les `th`) : `base.css` ligne 172 ; mesuré aligné (844, 1080, 1220 px).
2. Hiérarchie des titres : `Lignes.astro` passe les rubriques de h3 à h2 (saut h1 -> h3 sur accueil et carte supprimé, audit : 0 « skips »). Rendu visuel identique (capture /carte/).

## Points ouverts
- `<img alt="" width height>` sans `src` pour l'aperçu photo (rempli au survol par JS) : sans effet visible.
- Index de rubriques de la carte coupé à droite en desktop (« POISSONS ET FRU… ») : défilement horizontal voulu.
- CSS mort hérité (`.onglets*`, `.jour__*`, `.panneau`) dans `base.css`, non retiré.
- Phrase d'horaires répétée dans plusieurs pages (volontaire, bande d'information).
- Shoot complet non fait (QA-build.md absent).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/la-chine-namur.md.
