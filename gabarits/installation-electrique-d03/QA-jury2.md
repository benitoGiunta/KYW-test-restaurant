# QA jury 2 — installation-electrique-d03 (gabarit Dyvelec)

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d03` : OK, 23 pages, journal `.logs/installation-electrique-d03-jury2-build.log`.
Serveur : `serve.mjs dist --port 4504`, arrêté après les captures.
Captures : `.shots-installation-electrique-d03-jury2/<page>/` (report.json par page, `summary.json` au niveau du dossier).
Audit : `.logs/installation-electrique-d03-jury2-audit.log` (0 FAIL, 8 WARN).

## Pages

### home : `http://127.0.0.1:4504/gabarits/installation-electrique-d03/`
- Captures : `.shots-installation-electrique-d03-jury2/home/` (d-*, m-*, h-*, k-*, r-*). Planche : `.shots-installation-electrique-d03-jury2/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious, 27 contrast à vérifier)
- CLS : desktop 0 · mobile 0
- LCP : desktop 112 ms (img) · mobile 1336 ms (img)
- FPS scroll : desktop 60 · mobile 40 (worst frame 50 ms)
- Débordements horizontaux : aucun (desktop et mobile)
- Éléments cachés (texte réduit) : 0 · mouvement en reduced motion : non
- Cibles tactiles petites : 0
- Clavier : 12 arrêts de focus, aucun focus invisible, pas de piège ; lien d'évitement en premier : non
- Survol : 0 cible sans changement

### gabarits-item (services) : `http://127.0.0.1:4504/gabarits/installation-electrique-d03/services/`
- Captures : `.shots-installation-electrique-d03-jury2/gabarits-item/`. Planche : `.shots-installation-electrique-d03-jury2/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious, 24 contrast à vérifier)
- CLS : desktop 0 · mobile 0
- LCP : desktop 208 ms (img) · mobile 1324 ms (img)
- FPS scroll : desktop 60 · mobile 58 (worst frame 50 ms)
- Débordements horizontaux : aucun
- Éléments cachés : 0 · mouvement en reduced motion : non
- Cibles tactiles petites : 0
- Clavier : 12 arrêts de focus, aucun focus invisible, pas de piège
- Survol : 0 cible sans changement

### 404 : `http://127.0.0.1:4504/__shoot-missing-page-1798016678477`
- Captures : `.shots-installation-electrique-d03-jury2/404/`. Planche : `.shots-installation-electrique-d03-jury2/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : desktop 0 · mobile 0
- LCP : desktop 56 ms (p) · mobile 252 ms (p)
- FPS scroll : desktop 61 · mobile 60
- Débordements horizontaux : aucun
- Éléments cachés : 0 · mouvement en reduced motion : non
- Cibles tactiles petites : 1 (desktop et mobile, « la page d'accueil », 128x20)
- Clavier : 2 arrêts de focus (« la page d'accueil », « Réalisé par »), puis le focus quitte la page
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »)

## Audit (`scripts/audit`, URL home)
- FAIL : 0
- WARN : 8
  - meta description trop longue (200, 184, 174, 181, 178, 177 caractères ; cible 50-160) sur 6 pages `realisations/` : chateau-annevoie, bornes-parking, photovoltaique-toit-plat, tableau-electrique, tableau-domotique, rack-informatique
  - site : pas de robots.txt
  - site : pas de sitemap

## Remarques d'exécution
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (traitées comme des fichiers, « ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 x 5280 px.
- Les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle).
