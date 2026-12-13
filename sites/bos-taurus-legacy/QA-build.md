# QA build : bos-taurus / legacy

Faits uniquement, extraits des `report.json` et du journal d'audit. Build, capture et audit lancés sur `dist/bos-taurus/legacy/` servi en local (port 4503), serveur arrêté ensuite.

## Étapes

- Build : `scripts/build-site.mjs sites/bos-taurus-legacy` : exit 0, 2 pages (`/index.html`, `/404.html`), sitemap-index.xml créé.
- Capture : `shoot.mjs --crawl --nav` : 2 pages capturées (home, 404). `--nav` : aucun lien vers une autre page cliquable (none found).
- Audit : `audit.mjs` : 0 FAIL, 7 WARN.

## Pages

### Accueil `/bos-taurus/legacy/`

- Captures : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-build/home/planche.png` (14 images)
- Erreurs console : 1, `[desktop] Failed to load resource: 404 (Not Found)` (URL non précisée dans le rapport)
- Requêtes en échec : 0
- Axe : 0 violation, 0 serious, 11 contrastNeedsReview
- CLS : desktop 0, mobile 0
- LCP : desktop 136 ms (img), mobile 1116 ms (img)
- Load : desktop 93 ms, mobile 1178 ms
- Débordement horizontal : aucun (desktop et mobile)
- Cibles tactiles trop petites (mobile) : 0
- Éléments cachés / offenders mobile : 0
- H1 mobile : « Bos Taurus »
- Clavier : 12 arrêts, non bloqué, pas de focus invisible, pas de focus absent, pas de lien d'évitement en premier (skipLinkFirst false)
- Survol : 5 cibles en changement de couleur seulement (h-01, h-02, h-03, h-05, h-06), 1 cible sans changement (h-04 « Bos Taurus »), 0 couvert

### Erreur 404 `/__shoot-missing-page-…`

- Captures : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-build/404/planche.png` (19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 1 violation (color-contrast, serious), 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1). 0 contrastNeedsReview.
- CLS : desktop 0, mobile 0
- LCP : desktop 52 ms (p), mobile 276 ms (p)
- Load : desktop 32 ms, mobile 443 ms
- Débordement horizontal : aucun
- Cibles tactiles trop petites (mobile) : 1, « la page d'accueil » 128x20
- H1 mobile : « Page introuvable »
- Clavier : 3 arrêts, non bloqué, pas de focus invisible
- Survol : mêmes indicateurs que l'accueil (rapport identique en structure)

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 7

Lignes WARN :

1. `/bos-taurus/legacy/` missing og:image
2. `/bos-taurus/legacy/` missing twitter:card
3. `/bos-taurus/legacy/` no favicon link
4. `/bos-taurus/legacy/` sentence repeated 2x : « Côte à l’os Rubia Gallega Espagne 130 € le kilo »
5. `/bos-taurus/legacy/` sentence repeated 5x : « 18 h 00 à 22 h 00 »
6. `site` no robots.txt
7. `site` no sitemap (alors que le build a créé `sitemap-index.xml`)

## Notes de méthode

- `planche.py` a été lancé avec `--colonnes 4 --largeur 480` : le script n'a pas reconnu ces options (« ignoré 4 », « ignoré 480 » dans les journaux `bos-taurus-legacy-build-planche-*.log`) ; les planches ont été produites malgré tout, à la largeur par défaut.
- Le rapport de la home signale une erreur 404 console sans indiquer la ressource.
- Journaux complets : `.logs/bos-taurus-legacy-build-*.log`.
