# QA jury 1 — installation-electrique-d04

Build : `scripts/build-site.mjs gabarits/installation-electrique-d04` OK (24 pages construites, exit 0). Journal : `.logs/installation-electrique-d04-jury1-build.log`.
Serveur local : `dist` sur le port 4506, arrêté après les mesures.
Captures : `.shots-installation-electrique-d04-jury1/`. Audit : `.logs/installation-electrique-d04-jury1-audit.log`.

Pages capturées par `shoot.mjs --crawl --nav` : 3 (accueil, conformité, 404). Le crawl de l'audit a parcouru 23 pages.

## Accueil — `/gabarits/installation-electrique-d04/`

- Captures : `.shots-installation-electrique-d04-jury1/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d04-jury1/home/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Violations axe : 0 (serious 0) ; contraste « à vérifier » : 69
- CLS : bureau 0, mobile 0
- LCP : bureau 1608 ms (img), mobile 1264 ms (p)
- Débordement horizontal : non (bureau et mobile) ; éléments hors écran : 0
- Éléments cachés : 0 ; cibles tactiles trop petites : 0 (bureau et mobile)
- Clavier : pas bloqué ; focus invisible : 0 ; focus visible absent : 0 ; lien d'évitement en premier : non
- Survol : 0 cible sans changement ; 8 changements de couleur seule
- FPS défilement : bureau 59, mobile 49 (pire trame 67 ms)

## Conformité — `/gabarits/installation-electrique-d04/conformite/`

- Captures : `.shots-installation-electrique-d04-jury1/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d04-jury1/gabarits-item/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Violations axe : 0 (serious 0) ; contraste « à vérifier » : 29
- CLS : bureau 0, mobile 0
- LCP : bureau 300 ms (p.delai), mobile 1032 ms (p.lead)
- Débordement horizontal : non ; éléments hors écran : 0
- Éléments cachés : 0 ; cibles tactiles trop petites : 0
- Clavier : pas bloqué ; focus invisible : 0 ; focus visible absent : 0 ; lien d'évitement en premier : non
- Survol : 1 cible sans changement ; 3 changements de couleur seule
- FPS défilement : bureau 60, mobile 52 (pire trame 50 ms)

## 404 — `/__shoot-missing-page-*`

- Captures : `.shots-installation-electrique-d04-jury1/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d04-jury1/404/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Violations axe : 1 règle, `color-contrast` (2 nœuds, serious 1) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis
- CLS : bureau 0, mobile 0
- LCP : bureau 64 ms (p), mobile 304 ms (p)
- Débordement horizontal : non ; éléments hors écran : 0
- Éléments cachés : 0 ; cibles tactiles trop petites : 1 (« la page d'accueil », 128x20) bureau et mobile
- Clavier : pas bloqué ; focus invisible : 0 ; focus visible absent : 0 ; lien d'évitement en premier : non
- Survol : 2 cibles sans changement ; 0 changement de couleur seule
- FPS défilement : bureau 60, mobile 61

## Audit (`scripts/audit.mjs`, racine `http://127.0.0.1:4506/gabarits/installation-electrique-d04/`)

- FAIL : 0
- WARN : 2 (« no robots.txt » ; « no sitemap »)
- 23 pages crawlées ; page la plus lourde `/gabarits/installation-electrique-d04/realisations/`, environ 2262 KB

## Anomalies de l'outil

- `scripts/planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` : « 4 » et « 480 » sont traités comme des fichiers (« ignoré »). Les planches ont été produites avec les réglages par défaut : 19 vignettes, 1920x5280.
