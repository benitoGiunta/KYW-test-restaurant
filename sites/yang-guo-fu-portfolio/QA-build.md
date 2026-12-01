# QA build : yang-guo-fu / portfolio

Passe : build · Phase : test · Rôle : captures
Build : `dist/yang-guo-fu/portfolio/` (5 pages construites, sitemap généré).
Serveur local : `dist/` sur 127.0.0.1:4501, arrêté après les captures.

## Pages et captures

Crawl de l'audit : 4 pages. Captures (`shoot.mjs --crawl --nav`) : 3 dossiers, aucun échec de capture.

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/yang-guo-fu/portfolio/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/home/planche.png` |
| Carte | `/yang-guo-fu/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/yang-guo-fu-item/planche.png` |
| 404 (page manquante de shoot) | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-build/404/planche.png` |

Fichiers : 39 captures bureau (`d-*.png`) et 18 captures mobile (`m-*.png`). Rapports : `report.json` dans chaque dossier.
Non capturées : les deux autres pages du crawl (`/malatang/`, `/venir/`). Le crawl de shoot n'en a pas retenu.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 règle (`color-contrast`, serious, 4 nœuds) | 0 | 1 règle (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 47 | 6 | 0 |
| LCP bureau (ms) | 108 | 48 | 32 |
| LCP mobile (ms) | 1040 (`p.hero__baseline`) | 988 (`p.lead`) | 216 (`p`) |
| CLS bureau | 0,005 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Pire trame mobile (ms) | 17 | 17 | 17 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |

Notes : le FPS bureau tourne en headless sur GPU logiciel (plancher, pas une mesure réelle). Le mobile est à 4x de ralentissement CPU, 4G lente.
Accueil : `idleMotion` = true (mouvement sans interaction). Carte et 404 : false.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (`site` : pas de `robots.txt`, pas de `sitemap`)

Journal complet : `/home/user/KYW-test-restaurant/.logs/yang-guo-fu-portfolio-build-audit.log`.
Journal de build : `/home/user/KYW-test-restaurant/.logs/yang-guo-fu-portfolio-build-build.log`.
