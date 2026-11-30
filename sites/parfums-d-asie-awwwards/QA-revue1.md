# QA revue 1 : parfums-d-asie-awwwards (faits)

Build : `dist/parfums-d-asie/awwwards/` (5 pages construites, sans erreur).
Serveur local : `dist` sur 127.0.0.1:4502, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav`. Audit : `audit.mjs`, 4 pages explorées.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/parfums-d-asie/awwwards/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/home/planche.png` |
| La carte `/parfums-d-asie/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/parfums-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/parfums-d-asie-item/planche.png` |
| 404 (URL inconnue) | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-awwwards-revue1/404/planche.png` |

Les captures des pages `/a-propos/`, `/reservation/` et `/kyw/` ne figurent pas dans les dossiers : seules trois pages ont été capturées par `shoot.mjs`, et l'audit a exploré quatre pages.

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (11 contrastes à vérifier) | 0 (18 contrastes à vérifier) | 1 : `color-contrast`, sévérité serious, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| LCP desktop | 168 ms | 148 ms | 40 ms |
| LCP mobile | 2336 ms (img) | 984 ms | 240 ms |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,005 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Temps de chargement desktop / mobile | 137 ms / 2297 ms | voir report | voir report |

Notes de l'outil : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile en ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : pas de robots.txt
  - site : pas de sitemap (le build produit `sitemap-index.xml` dans `dist/`)
- Page la plus lourde : `/parfums-d-asie/awwwards/`, environ 341 Ko (HTML 4, JS 61 gz, CSS 6 gz, polices 105, images 165).

## Erreurs signalées

- Page 404 : une violation axe `color-contrast` (sévérité serious), 2 nœuds, ratio 4,36:1 pour 4,5:1 requis.
- Page 404 : une cible tactile de 128×20 px sur desktop et mobile (lien « la page d'accueil »).
