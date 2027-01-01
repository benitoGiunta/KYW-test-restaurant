# QA revue1 : ferme-blanche-d-asie / raw-skills

Faits extraits des report.json (captures + audit). Aucune analyse de design. Serveur : `dist` sur 127.0.0.1:4504, arrêté après usage.

## Build

- `scripts/build-site.mjs sites/ferme-blanche-d-asie-raw-skills` : exit 0, 5 pages construites, sitemap créé.

## Captures et planches

| Page | Dossier de captures | Planche | Contenu |
|---|---|---|---|
| Accueil `/ferme-blanche-d-asie/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/home/planche.png` | 13 d-*.png, 6 m-*.png |
| Carte `/ferme-blanche-d-asie/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/ferme-blanche-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/ferme-blanche-d-asie-item/planche.png` | 13 d-*.png, 6 m-*.png |
| Page 404 (sonde `shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue1/404/planche.png` | 13 d-*.png, 6 m-*.png |

Planches : 1920 x 5280 px, 4 colonnes, 480 px de large par vignette.
Le shoot a capturé 3 pages (accueil, carte, 404 de sonde). Les pages `domaine` et `infos` apparaissent dans le crawl de l'audit mais n'ont pas de capture.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle (`color-contrast`, impact serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe needs review) | 37 | 22 | 0 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP bureau | 1780 ms (text) | 68 ms (text) | 28 ms (p) |
| LCP mobile (throttled) | 968 ms (img.plateau__img) | 748 ms (text) | 216 ms (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : sans changement | 0 | 0 | 2 |
| Survol : changement couleur seul | 5 | 5 | 0 |
| Survol : élément recouvert | 0 | 0 | 0 |
| Réduction de mouvement : texte caché / mouvement | 0 / non | 0 / non | 0 / non |

Cibles petites (bureau, liste identique sur mobile avec des tailles légèrement plus faibles) :
- Accueil et carte : `081 44 64 89` (102x22), `lafermeblanchedasie@gmai…` (277x22), `Accueil` (59x22), `La carte` (64x22), `Le domaine` (95x22), `Venir` (42x22), `Facebook (nouvel onglet)` (93x22).
- 404 : `la page d'accueil` (128x20).

Note : les mesures de bureau sont faites en rendu logiciel headless ; les FPS ne sont pas retenus.

## Audit (audit.mjs)

Crawl de 4 pages : résultat **0 FAIL, 10 WARN**.

WARN :
1. `/ferme-blanche-d-asie/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/ferme-blanche-d-asie/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 81 Canard laqué servi avec crêpes 17,50 € ».
4. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 57 Scampis à l’ail 16,90 € ».
5. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 48 Casserole de fruits de mer 20,00 € ».
6. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 109 Nouilles aux scampis 14,80 € ».
7. `/ferme-blanche-d-asie/raw-skills/domaine/` : 2 tirets em/en dans le texte visible.
8. `/ferme-blanche-d-asie/raw-skills/infos/` : 16 tirets em/en dans le texte visible.
9. site : pas de robots.txt.
10. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` ; à vérifier côté audit).

Pages crawlées : 4. Page la plus lourde : `/ferme-blanche-d-asie/raw-skills/domaine/`, environ 1564 Ko (6 HTML, 1 JS gz, 3 CSS gz, 39 polices, 1515 Ko d'images).
