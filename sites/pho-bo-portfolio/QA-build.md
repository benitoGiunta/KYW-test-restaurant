# QA build : pho-bo / portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/pho-bo-portfolio` → exit 0, 6 pages construites, `dist/pho-bo/portfolio/`.
Serveur local : `dist` sur 127.0.0.1:4501 (arrêté après les mesures).
Capture : `shoot.mjs --crawl --nav` ; 3 dossiers de pages. Audit : 5 pages explorées.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /pho-bo/portfolio/ | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/home/ | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/home/planche.png |
| Carte | /pho-bo/portfolio/carte/ | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/pho-bo-item/ | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/pho-bo-item/planche.png |
| 404 | (page inconnue) | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/404/ | /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/404/planche.png |

Résumé global des captures : /home/user/KYW-test-restaurant/.shots-pho-bo-portfolio-build/summary.json

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 règle (color-contrast, serious, 4 nœuds) | 0 | 1 règle (color-contrast, serious, 2 nœuds) |
| Contrastes à revoir (contrastNeedsReview) | 48 | 6 | 0 |
| CLS desktop / mobile | 0,006 / 0,003 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 2388 (img.plat__img) | 112 (p.lead) | 28 (p) |
| LCP mobile (ms) | 5836 (img.plat__img) | 988 (p.lead) | 224 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué (stuck) | non | non | non |

Notes :
- Le lien d'évitement (skip link) n'est pas le premier arrêt clavier sur les trois pages (`skipLinkFirst: false`).
- H1 relevé : « PHỞ BO » (accueil), « LA CARTE » (carte), « Page introuvable » (404).
- Mesures de mouvement réduit : `reduced.moving` et `reduced.hiddenText` présents dans chaque report.json (valeurs non extraites ici).
- Le FPS desktop est mesuré en headless sur GPU logiciel : valeur plancher seulement.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » sur le site)
- Pages explorées : 5 ; poids de la page la plus lourde (/pho-bo/portfolio/) : ~1256 Ko ; HTML 7, JS 61 (gz), CSS 7 (gz), polices 88, images 1093.
