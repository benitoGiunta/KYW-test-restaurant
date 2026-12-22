# QA jury 2 — entreprise-generale-d06-projet-en-quatre-questions

Build : OK (7 pages, `dist/gabarits/entreprise-generale-d06-projet-en-quatre-questions/`).
Serveur local : `dist` sur le port 4510, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d06-projet-en-quatre-questions-jury2/`
Journal de capture : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d06-projet-en-quatre-questions-jury2-shoot.log`
Journal d'audit : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d06-projet-en-quatre-questions-jury2-audit.log`

## Page : home (`/`)
- Captures : `.../jury2/home/` (d-00 à d-07, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.../jury2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious ; 49 contrastNeedsReview)
- CLS : bureau 0 ; mobile 0,002
- LCP : bureau 180 ms (h2.question__titre) ; mobile 1180 ms (h2.question__titre)
- Débordement horizontal : non (bureau et mobile)
- Texte caché réduit : 0 ; petites cibles : 0
- Clavier : 0 focus non visible, 0 focus invisible, pas de blocage
- Survol : 1 cible sans changement (noHoverChange 1), 3 changements de couleur seuls (colorOnly 3)
- Animation au repos : non
- FPS : bureau 60, mobile 60 (rendu headless)

## Page : gabarits-item (`/services/`)
- Captures : `.../jury2/gabarits-item/` (mêmes fichiers, plus h-03 à h-07)
- Planche : `.../jury2/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious ; 61 contrastNeedsReview)
- CLS : bureau 0 ; mobile 0,001
- LCP : bureau 108 ms (img) ; mobile 2176 ms (img)
- Débordement horizontal : non
- Texte caché réduit : 0 ; petites cibles : 0
- Clavier : 0 focus non visible, 0 focus invisible, pas de blocage
- Survol : 0 cible sans changement, 2 changements de couleur seuls (colorOnly 2)
- Animation au repos : non

## Page : 404 (URL de sonde `/__shoot-missing-page-…`, page 404 du build)
- Captures : `.../jury2/404/` (mêmes fichiers)
- Planche : `.../jury2/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, color-contrast, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 88 ms (p) ; mobile 292 ms (p)
- Débordement horizontal : non
- Texte caché réduit : 0 ; petites cibles : 1
- Clavier : 0 focus non visible, 0 focus invisible, pas de blocage ; focus sort de la page sur le body
- Survol : 2 cibles sans changement (noHoverChange 2), 0 changement de couleur seul
- Animation au repos : non

## Audit (`audit.mjs`)
- FAIL : 0
- WARN : 2 — « no robots.txt », « no sitemap » (site crawlé : 6 pages ; page la plus lourde `/realisations/`, ~2133 KB)

## Notes
- Planche : la commande demandée passait `--colonnes 4 --largeur 480` ; `scripts/planche.py` a traité `4` et `480` comme des fichiers (« ignoré ») et a produit la planche avec ses valeurs par défaut (1920 × 5280, 19 images par page).
- Les chiffres de bureau (FPS, LCP) sont ceux d'un rendu headless logiciel, à lire comme un plancher (note du rapport).
