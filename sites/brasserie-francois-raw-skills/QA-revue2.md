# QA revue 2 — brasserie-francois / raw-skills (faits)

Build : `scripts/q.sh brasserie-francois-raw-skills-revue2-build` — exit 0, 5 pages, dist/brasserie-francois/raw-skills/.
Serveur : `dist` sur 127.0.0.1:4504 (arrêté après usage).
Captures : `.shots-brasserie-francois-raw-skills-revue2/` ; résumé `…/summary.json`.

## Captures et planches par page

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/brasserie-francois/raw-skills/`) | `.shots-brasserie-francois-raw-skills-revue2/home/` (40 fichiers) | `.shots-brasserie-francois-raw-skills-revue2/home/planche.png` |
| carte (`/brasserie-francois/raw-skills/carte/`) | `.shots-brasserie-francois-raw-skills-revue2/brasserie-francois-item/` (40 fichiers) | `.shots-brasserie-francois-raw-skills-revue2/brasserie-francois-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-brasserie-francois-raw-skills-revue2/404/` (28 fichiers) | `.shots-brasserie-francois-raw-skills-revue2/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers source (messages « ignoré ») ; les planches ont été produites à la largeur par défaut (1920 px, 19 images chacune, 5280 px de haut).

## Chiffres (report.json, desktop / mobile throttlé)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (color-contrast ×2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, « needs review » contraste | 31 | 43 | 0 |
| LCP desktop | 1088 ms | 64 ms | 52 ms |
| LCP mobile | 1148 ms | 884 ms | 216 ms |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés en réduction de mouvement | 0 | 0 | 0 |
| Cibles tactiles < 24 px (mobile) | 4 | 4 | 1 |
| Clavier : focus visible manquant | aucun | aucun | aucun |
| Clavier : focus invisible / bloqué | aucun / non | aucun / non | « focus left the page » (fin de tabulation) |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement visuel | 0 | 0 | 2 (liens du 404) |
| FPS défilement (desktop / mobile) | 61 / 60 | 60 / 61 | 60 / 61 |
| Mouvement au repos | non | non | non |

Cibles < 24 px relevées : accueil et carte — « Place Saint-Aubain, 3 » (271×20), « 081 22 11 23 » (90×20), « Réserver en ligne » (150×20), « Facebook (nouvel onglet) » (94×20). 404 — « la page d'accueil » (128×20).

Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, non mesure matérielle) ; mobile en ralentissement CPU ×4 et 4G lente.

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0
- WARN : 2
  - site : no robots.txt
  - site : no sitemap
- Poids de la page la plus lourde : ~407 KB (HTML 5, JS 1 gz, CSS 7 gz, polices 45, images 348).

Le crawl a relevé 4 pages. Les captures couvrent 3 dossiers (accueil, carte, 404) ; le 4e chemin crawlé n'a pas de dossier de captures distinct dans `.shots-…/`.

## Lignes FAIL

Aucune.
