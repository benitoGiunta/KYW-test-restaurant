# QA revue1 — englebert-law / awwwards (avocat-v1)

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build et serveur

- Build : `scripts/q.sh englebert-law-awwwards-revue1-build` : exit 0, 7 pages construites (journal `.logs/englebert-law-awwwards-revue1-build.log`).
- Serveur local : `dist/` sur `http://127.0.0.1:4502/englebert-law/awwwards/`, arrêté après les captures.

## Captures et planches

Le crawl de `shoot.mjs --crawl --nav` a produit 3 dossiers de pages (40, 40 et 28 fichiers ; 13 captures bureau `d-*.png` et 6 mobiles `m-*.png` chacun). L'audit a crawlé 6 pages.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/home/planche.png` |
| Matières (`matieres/`) | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/englebert-law-item/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/englebert-law-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue1/404/planche.png` |

Les autres pages du site (cabinet, honoraires, contact, etc.) n'ont pas de dossier de captures : le crawl n'en a pas produit.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 : `color-contrast`, grave, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe contrastNeedsReview | 16 | 8 | 0 |
| LCP bureau (ms) | 48 | 68 | 24 |
| LCP mobile (ms) | 876 | 812 | 204 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non |
| Éléments débordants (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Tab stops clavier | 12 | 12 | 3 |
| Focus invisible / bloqué | aucun / non | aucun / non | aucun / non |

Notes : le FPS bureau est mesuré en headless sur GPU logiciel ; les chiffres mobiles sont en CPU 4x et 4G lente. Accueil : mouvement d'idle absent (`idleMotion` false), texte caché 0.

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN :
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
- Page la plus lourde : `/englebert-law/awwwards/matieres/`, environ 503 Ko (HTML 4, JS 60 gz, CSS 4 gz, polices 91, images 344).
