# QA jury 2 — entreprise-generale-d13-appareil-de-briques

Build : `scripts/q.sh entreprise-generale-d13-appareil-de-briques-jury2-build` exit 0 (13 pages, journal `.logs/entreprise-generale-d13-appareil-de-briques-jury2-build.log`).
Serveur : `dist` sur port 4524, arrêté après contrôle.
Captures : `.shots-entreprise-generale-d13-appareil-de-briques-jury2/<page>/` (report.json, d-*.png, m-*.png, h-*, k-*, r-*). Synthèse : `.shots-entreprise-generale-d13-appareil-de-briques-jury2/summary.json`.
Audit : `.logs/entreprise-generale-d13-appareil-de-briques-jury2-audit.log` — 0 FAIL, 2 WARN.

## Audit du site (audit.mjs)

- WARN site : no robots.txt
- WARN site : no sitemap

Crawl : 12 pages, page la plus lourde `/realisations/` (~2634 KB).

## Pages

### home (`/gabarits/entreprise-generale-d13-appareil-de-briques/`)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 54 contrastNeedsReview
- CLS : desktop 0 / mobile 0
- LCP : desktop 136 ms / mobile 1632 ms (throttled)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (glHidden) : 0 ; petites cibles : 0
- Clavier : 12 arrêts de focus, lien d'évitement en premier : non ; focus invisible : 0 ; piégé : non
- Hover : 0 absence de changement ; couleur seule : 0 (voir hover dans report.json)
- Mouvement réduit : non traité (movingReduced false)
- FPS défilement : desktop 60, mobile 42
- H1 : « Entreprise Depasse »

### gabarits-item (`/gabarits/entreprise-generale-d13-appareil-de-briques/realisations/`)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury2/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 27 contrastNeedsReview
- CLS : desktop 0 / mobile 0
- LCP : desktop 136 ms / mobile 1592 ms (throttled)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (glHidden) : 0 ; petites cibles : 0
- Clavier : 12 arrêts de focus ; lien d'évitement en premier : non ; focus invisible : 0 ; piégé : non
- Hover : 2 cibles sans changement (noHoverChange 2) ; couleur seule : 2 (colorOnly 2)
- FPS défilement : desktop 60, mobile 50
- H1 : « Réalisations »

### 404 (`/__shoot-missing-page-1797977595068`)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury2/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 / mobile 0
- LCP : desktop 160 ms / mobile 296 ms
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (glHidden) : 0 ; petites cibles : 1 (« la page d'accueil », 128x20 px, desktop et mobile)
- Clavier : 2 arrêts de focus + sortie du document ; focus invisible : 0
- FPS défilement : desktop 61, mobile 60
- H1 : « Page introuvable »

## Résumé des lignes FAIL
Aucune ligne FAIL dans l'audit (0 FAIL, 2 WARN).
