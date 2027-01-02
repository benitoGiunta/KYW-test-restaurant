# QA revue 1 — incorrect / raw-skills

Faits extraits des `report.json` (capture `shoot.mjs --crawl --nav`, serveur local `dist/` sur port 4504) et de l'audit `audit.mjs`. Pas d'analyse de design.

## Build

- `scripts/build-site.mjs sites/incorrect-raw-skills` : exit 0, 5 pages construites.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/incorrect/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/home/planche.png` |
| Carte `/incorrect/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/incorrect-item/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/incorrect-item/planche.png` |
| 404 (sonde `__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue1/404/planche.png` |

`shoot.mjs` a produit 3 dossiers de pages ; l'audit a crawlé 4 pages.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 (`color-contrast`, impact serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 24 | 26 | 0 |
| LCP desktop / mobile (ms) | 80 / 1516 | 64 / 1204 | 32 / 240 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés contenant du texte (glHidden) | 0 | 0 | 0 |
| Petites cibles tactiles desktop / mobile | 1 / 1 (téléphone `081 13 85 61`, 122x22) | 1 / 1 (même) | 1 / 1 (« la page d'accueil », 128x20) |
| Hauteur de page desktop / mobile (px) | 4015 / 4693 | 5536 / 8628 | 900 / 844 |
| Texte de mouvement réduit (reduced-motion) | 0 | 0 | 0 |
| Focus clavier visible manquant | aucun | aucun | aucun |
| Focus invisible | aucun | aucun | aucun |
| Focus bloqué | non | non | non (le focus quitte la page après le lien « Réalisé par ») |
| Lien d'évitement premier | non | non | non |
| Survol : cibles sans changement | 0 | 0 | 2 (h-01, h-02) |

Notes du rapport : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure réelle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente, donc les valeurs mobile sont celles qui comptent.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : pas de robots.txt
  - `site` : pas de sitemap
- Page la plus lourde : `/incorrect/raw-skills/`, environ 426 KB (html 44, JS 1 gz, CSS 5 gz, polices 28, images 347).

## Journaux

- `/home/user/KYW-test-restaurant/.logs/incorrect-raw-skills-revue1-build.log`
- `/home/user/KYW-test-restaurant/.logs/incorrect-raw-skills-revue1-shoot.log`
- `/home/user/KYW-test-restaurant/.logs/incorrect-raw-skills-revue1-audit.log`
- `/home/user/KYW-test-restaurant/.logs/incorrect-raw-skills-revue1-planche-*.log`

Serveur arrêté (PID 21133). Aucun fichier source modifié, aucun commit.
