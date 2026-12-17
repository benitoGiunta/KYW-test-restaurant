# QA build — le-mechoui / awwwards (phase test, passe build)

Faits uniquement, extraits des journaux `.logs/le-mechoui-awwwards-build-*.log` et des `report.json`. Aucun fichier source modifié, rien commité.

## Build
- `scripts/build-site.mjs sites/le-mechoui-awwwards` : exit 0, 5 pages construites en 1,22 s, sortie `dist/le-mechoui/awwwards/`.

## Captures
- Serveur local `serve.mjs dist --port 4502` (lancé puis arrêté, PID 2939).
- Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-build/`
  - `home/` : `report.json`, captures `d-*` (desktop), `m-*` (mobile), `h-*` (hover), `k-*` (focus clavier), `r-*` (reduced motion)
  - `le-mechoui-item/` : même structure (page carte)
  - `404/` : page absente
- Planches : `/home/user/KYW-test-restaurant/.shots-le-mechoui-awwwards-build/home/planche.png`, `.../le-mechoui-item/planche.png`, `.../404/planche.png` (1920 x 5280, 19 images chacune).
- Journal de capture : tail indique "3 pages shot". Le shoot a produit 3 dossiers (home, le-mechoui-item, 404).

## Chiffres par page (report.json)

| Mesure | home | le-mechoui-item (carte) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`) |
| contrastNeedsReview (a11y) | 23 | 93 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 820 | 116 | 24 |
| LCP mobile (ms, throttled) | 2500 | 1912 | 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 7 / 4 | 8 / 8 | 1 / 1 |
| Éléments cachés (hiddenText) desktop | 0 | 0 | — |
| Clavier : arrêts de tabulation | 12 | (voir report) | (voir report) |
| Clavier : lien d'évitement en premier | non | (voir report) | (voir report) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | (voir report) | (voir report) |
| Clavier : focus bloqué | non | (voir report) | (voir report) |
| Hover mesurés | 5 | 5 | 5 |
| Chargement mobile (ms) | 1780 | 1741 | 402 |

Les valeurs « (voir report) » sont à relire dans `report.json` (`.keyboard`) ; elles n'ont pas été extraites ici.

## Audit (`audit.mjs`)
- Journal : `/home/user/KYW-test-restaurant/.logs/le-mechoui-awwwards-build-audit.log`
- Résumé : **1 FAIL, 6 WARN**. Le journal indique « 4 pages crawled », alors que le shoot n'a produit que 3 dossiers.
- FAIL
  - `site` : og:image `https://kyw-test-restaurant.vercel.app/le-mechoui/awwwards/og.png` ne charge pas (attendu : image 1200x630).
- WARN
  - `/le-mechoui/awwwards/` : phrase répétée 2 fois « Appeler le 0494 48 83 89 Commander en ligne »
  - `/le-mechoui/awwwards/carte/` : idem, 2 fois
  - `/le-mechoui/awwwards/a-propos/` : idem, 2 fois
  - `/le-mechoui/awwwards/reservation/` : idem, 3 fois
  - `site` : pas de robots.txt
  - `site` : pas de sitemap

## Anomalies relevées
- Page 404 : une violation axe `color-contrast`.
- Clavier (home) : 12 arrêts, pas de lien d'évitement en premier, aucun focus invisible.
