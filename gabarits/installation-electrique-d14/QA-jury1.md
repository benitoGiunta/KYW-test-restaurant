# QA jury 1 — installation-electrique-d14

Build : `scripts/build-site.mjs gabarits/installation-electrique-d14` : exit 0, 13 pages construites (build_ok true).
Serveur local : `dist` sur port 4526, PID 23684, arrêté après contrôle.
Journaux : `.logs/installation-electrique-d14-jury1-*.log`, `.logs/planche-installation-electrique-d14-*.log`.

## Captures et planches

| Dossier | Capture (report) | Planche |
|---|---|---|
| home | `.shots-installation-electrique-d14-jury1/home/report.json` | `.shots-installation-electrique-d14-jury1/home/planche.png` (19 images) |
| gabarits-item (remplacement-tableau) | `.shots-installation-electrique-d14-jury1/gabarits-item/report.json` | `.shots-installation-electrique-d14-jury1/gabarits-item/planche.png` (19 images) |
| 404 | `.shots-installation-electrique-d14-jury1/404/report.json` | `.shots-installation-electrique-d14-jury1/404/planche.png` (19 images) |

Résumé : `.shots-installation-electrique-d14-jury1/summary.json`.
Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; planches produites en 1920 px de large, 5280 px de haut.

## Chiffres par page

### home (`/gabarits/installation-electrique-d14/`)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 13)
- CLS : desktop 0,004 ; mobile 0,002
- LCP : desktop 1964 ms (img) ; mobile 1316 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : glHidden vide ; hiddenText 0
- Cibles tactiles petites : 0
- Clavier : 12 arrêts, skipLinkFirst false, noVisibleFocus 0, invisibleFocus 0, stuck false
- Survol : 7 cibles ; noHoverChange 3 (h-01 « Interrupteur différentiel », h-06 « Dyvelec », h-07 « Le tableau ») ; colorOnly 1 (h-04 « Voir le remplacement de tableau »)
- Mouvement réduit : reduced.moving true ; idleMotion false
- FPS (desktop / mobile) : 60 / 61

### gabarits-item (`/gabarits/installation-electrique-d14/remplacement-tableau/`)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 13)
- CLS : desktop 0,004 ; mobile 0,003
- LCP : desktop 176 ms (img) ; mobile 1688 ms (img)
- Débordement horizontal : aucun
- Éléments cachés : glHidden vide ; hiddenText 0
- Cibles tactiles petites : 0
- Clavier : 12 arrêts, skipLinkFirst false, noVisibleFocus 0, invisibleFocus 0, stuck false
- Survol : 7 cibles ; noHoverChange 3 (h-01 « Les protections », h-04 « Dyvelec », h-06 « +32 468 23 09 94 ») ; colorOnly 0
- Mouvement réduit : reduced.moving true ; idleMotion false
- FPS (desktop / mobile) : 60 / 58 (worstFrameMs mobile 33)

### 404 (`/__shoot-missing-page-…`)
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 serious, `color-contrast` ×2 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1 ; 4,5:1 requis)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 64 ms (p) ; mobile 248 ms (p)
- Débordement horizontal : aucun
- Éléments cachés : hiddenText 0
- Cibles tactiles petites : 1 (« la page d'accueil », 128×20)
- Clavier : 2 arrêts, noVisibleFocus 0, invisibleFocus 0, stuck false
- Survol : 2 cibles ; noHoverChange 2 ; colorOnly 0
- Mouvement réduit : reduced.moving false
- FPS (desktop / mobile) : 60 / 60

## Audit (`scripts/… audit.mjs`, racine http://127.0.0.1:4526/gabarits/installation-electrique-d14/)
- 0 FAIL, 3 WARN
- WARN `/gabarits/installation-electrique-d14/tarifs/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap
- 12 pages explorées ; page la plus lourde `/realisations/` ~1553 Ko (images 1455 Ko, fonts 83 Ko)

## Points factuels
- Le shoot a capturé 3 dossiers (home, gabarits-item, 404) ; l'audit a exploré 12 pages.
- `sitemap-index.xml` est créé par le build dans `dist`, mais l'audit signale « no sitemap » sur le site servi.
