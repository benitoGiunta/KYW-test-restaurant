# QA jury 1 : entreprise-generale-d11-carnet-de-chantier

Build : OK (`scripts/build-site.mjs`, 11 pages, journal `.logs/entreprise-generale-d11-carnet-de-chantier-jury1-build.log`).
Serveur local : port 4520, 10 pages explorées par crawl. Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/`.
Audit : 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`). Journal : `.logs/entreprise-generale-d11-carnet-de-chantier-jury1-audit.log`.

## Pages

### home (`/gabarits/entreprise-generale-d11-carnet-de-chantier/`)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/home/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0 (report.errors = 0)
- Axe : 0 violation sérieuse (axeViolations vide)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 124 ms (img) ; mobile 1380 ms (img, throttled)
- Débordement horizontal : aucun (desktop et mobile)
- Petites cibles tactiles : 0 (desktop et mobile)
- Éléments cachés : texte réduit 0 ; GL caché 0
- Clavier : noVisibleFocus 0 ; invisibleFocus 0 ; lien d'évitement absent en premier (skipLinkFirst false)
- Hover : noHoverChange 3 ; colorOnly 4
- FPS scroll : desktop 59 ; mobile 54
- Hauteur page : desktop 11954 px ; mobile 8543 px
- Mouvement réduit : non modifié ; mouvement d'inactivité : non

### gabarits-item (`/gabarits/entreprise-generale-d11-carnet-de-chantier/albums/`)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/gabarits-item/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation sérieuse
- CLS : desktop 0 ; mobile 0
- LCP : desktop 264 ms (img) ; mobile 2292 ms (img, throttled)
- Débordement horizontal : aucun
- Petites cibles tactiles : 0
- Clavier : noVisibleFocus 0 ; invisibleFocus 0 ; skipLinkFirst false
- Hover : noHoverChange 2 ; colorOnly 1
- FPS scroll : desktop 60 ; mobile 60

### 404 (`/__shoot-missing-page-1797974132113`, page absente)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/404/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (x2)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 68 ms (img) ; mobile 232 ms
- Débordement horizontal : aucun
- Petites cibles tactiles : 1 (desktop et mobile)
- Clavier : noVisibleFocus 0 ; invisibleFocus 0 ; skipLinkFirst false
- Hover : noHoverChange 2 ; colorOnly 0

## Audit (`audit.mjs`, crawl de 10 pages)
- FAIL : 0
- WARN : 2 (site : pas de robots.txt ; pas de sitemap)
- Page la plus lourde : `/albums/abords/` (~1878 KB ; images 1737 KB ; polices 127 KB)
