# QA jury 1 — gabarits/installation-electrique-d15

Faits seulement. Aucune source modifiée.

## Exécution

- Build : `scripts/q.sh installation-electrique-d15-jury1-build` exit 0, 23 pages, journal `.logs/installation-electrique-d15-jury1-build.log`. `build_ok` : true.
- Serveur : `serve.mjs dist --port 4528`, réponse HTTP 200 sur `/gabarits/installation-electrique-d15/`. Arrêté ensuite (PID 7958).
- Capture : `shoot.mjs --crawl --nav --out .shots-installation-electrique-d15-jury1`, journal `.logs/installation-electrique-d15-jury1-shoot.log`. Le shoot a produit 3 dossiers de pages (`home`, `gabarits-item`, `404`), pas les 22 pages crawlées.
- Audit : `audit.mjs`, journal `.logs/installation-electrique-d15-jury1-audit.log`. 22 pages crawlées, 0 FAIL, 3 WARN.

## Pages

### home — `/gabarits/installation-electrique-d15/`

- Captures : `.shots-installation-electrique-d15-jury1/home/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d15-jury1/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 260 ms (img), CLS 0, hauteur 6105 px, débordement horizontal non, éléments hors écran 0, petites cibles 0, FPS 60 (worst 17 ms).
- Mobile (throttled) : LCP 1808 ms (img), CLS 0, hauteur 6468 px, débordement horizontal non, FPS 59 (worst 50 ms), petites cibles 8 (A 17x110, A 17x110, A 17x54, A 17x54, A 17x110, A 17x54, A 17x54, A 17x82).
- Axe : 0 violation, 9 à revoir (contraste).
- Clavier : 12 arrêts de focus, pas de focus invisible, pas de focus bloqué, lien d'évitement absent en premier arrêt.
- Survol : 7 cibles, 6 réagissent, 1 sans changement (`a "Dyvelec"`, h-06).
- Mouvement réduit : 0 texte masqué, animation en cours non.

### gabarits-item — `/gabarits/installation-electrique-d15/neuf-extension/`

- Captures : `.shots-installation-electrique-d15-jury1/gabarits-item/` (même structure)
- Planche : `.shots-installation-electrique-d15-jury1/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 136 ms (img), CLS 0, hauteur 4612 px, débordement non, éléments hors écran 0, petites cibles 0, FPS 60 (worst 34 ms).
- Mobile (throttled) : LCP 1084 ms (img), CLS 0, hauteur 5434 px, débordement non, FPS 40 (worst 67 ms), petites cibles 8 (mêmes tailles que home).
- Axe : 0 violation, 8 à revoir (contraste).
- Clavier : 12 arrêts de focus, pas de focus invisible ni bloqué.
- Survol : 7 cibles, 5 réagissent, 2 sans changement (`a "Dyvelec"` h-03, `a "Neuf et extension"` h-04).
- Mouvement réduit : 0 texte masqué, animation en cours non.

### 404 — `/__shoot-missing-page-…` (page d'erreur)

- Captures : `.shots-installation-electrique-d15-jury1/404/` (même structure)
- Planche : `.shots-installation-electrique-d15-jury1/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 44 ms (p), CLS 0, hauteur 900 px, débordement non, petites cibles 1 (lien « la page d'accueil » 128x20).
- Mobile (throttled) : LCP 264 ms (p), CLS 0, FPS 60, petites cibles 1 (même lien).
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, both `#6b787d` sur `#fbfaf8`, 4,36:1 (minimum 4,5:1).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis le focus quitte la page.
- Survol : 2 cibles, aucune réaction.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
  - `/gabarits/installation-electrique-d15/neuf-extension/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
  - site : pas de robots.txt
  - site : pas de sitemap
- Plus lourde page : `/gabarits/installation-electrique-d15/realisations/`, environ 1808 Ko (html 4, JS 5 gz, CSS 5 gz, polices 75, images 1720).

## Remarques d'outil

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues. Elles sont traitées comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont produites quand même, 19 images chacune, 1920 × 5280 px.
- Les FPS desktop sont mesurés en headless sur GPU logiciel (note de `report.json`).
