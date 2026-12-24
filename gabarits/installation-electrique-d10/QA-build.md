# QA build — installation-electrique-d10

Gabarit : `gabarits/installation-electrique-d10/`. Build : `node scripts/build-site.mjs gabarits/installation-electrique-d10`, exit 0, 13 pages construites, `sitemap-index.xml` créé dans `gabarits/installation-electrique-d10/dist`.

Serveur local : `serve.mjs dist --port 4518`, arrêté après usage.

## Captures et planches

Le script de capture a écrit 3 dossiers (un par page visitée) : `.shots-installation-electrique-d10-build/`.

| Dossier | Page | Captures | Planche |
|---|---|---|---|
| `home/` | `/gabarits/installation-electrique-d10/` | 39 PNG + `report.json` | `.shots-installation-electrique-d10-build/home/planche.png` |
| `gabarits-item/` | `/gabarits/installation-electrique-d10/photovoltaique/` | 39 PNG + `report.json` | `.shots-installation-electrique-d10-build/gabarits-item/planche.png` |
| `404/` | `/__shoot-missing-page-…` (contrôle de la capture, page inexistante) | 27 PNG + `report.json` | `.shots-installation-electrique-d10-build/404/planche.png` |

Les planches ont été générées avec `scripts/planche.py`, mais les options `--colonnes 4 --largeur 480` n'ont pas été prises en compte : elles ont été traitées comme des fichiers (« ignoré 4 », « ignoré 480 »). Chaque planche contient 19 images, pour une taille de 1920 × 5280 px.

## Chiffres des report.json

| Mesure | home | photovoltaique | 404 (contrôle) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (`.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0,001 / 0,001 | 0,032 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 248 / 1200 | 308 / 988 | 60 / 312 |
| Débordement horizontal | non | non | non |
| Éléments débordant (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : bloqué | non | non | non |
| Survol sans changement | 2 | 3 | 2 |
| Survol, changement couleur seule | 2 | 3 | 0 |

Autres valeurs relevées : FPS desktop et mobile 60/61 (rendu logiciel, à titre indicatif) ; `reduced.moving` à `false` sur les trois dossiers.

## Audit (`audit.mjs`)

- 12 pages explorées (le crawl couvre plus de pages que les 3 captures).
- **0 FAIL, 4 WARN.**
- WARN : `/services/` — phrase répétée 2 fois : « à partir de 55 € HTVA ».
- WARN : `/zone/` — phrase répétée 2 fois : « Axe E411 et sud de Bruxelles ; certaines pages citent aussi Liège, Cha… ».
- WARN : site — pas de `robots.txt`.
- WARN : site — pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml` dans `gabarits/installation-electrique-d10/dist`).
- Page la plus lourde : `/realisations/`, environ 2206 Ko (images 2130 Ko, polices 55 Ko, 9 JS et 6 CSS compressés).

## Journaux

- `.logs/installation-electrique-d10-build-build.log`
- `.logs/serve-installation-electrique-d10.log`
- `.logs/installation-electrique-d10-build-shoot.log`
- `.logs/installation-electrique-d10-build-audit.log`
- `.logs/planche-installation-electrique-d10-{404,gabarits-item,home}.log`
