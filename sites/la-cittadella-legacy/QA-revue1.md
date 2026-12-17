# QA revue 1 : la-cittadella-legacy (faits, sans analyse de design)

Build : `sites/la-cittadella-legacy` → `dist/la-cittadella/legacy/` (8 pages, exit 0, journal `.logs/la-cittadella-legacy-revue1-build.log`).
Serveur local : `dist/` sur 127.0.0.1:4503 (arrêté après les captures).

## Pages crawlées (3)

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /la-cittadella/legacy/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/home/planche.png` |
| La carte | /la-cittadella/legacy/la-carte/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/la-cittadella-item/planche.png` |
| 404 (page probe) | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/404/planche.png` |

Synthèse : `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue1/summary.json`.
Journaux : `.logs/la-cittadella-legacy-revue1-shoot.log`, `.logs/la-cittadella-legacy-revue1-audit.log`.

Note outil : `scripts/planche.py` n'a pas reconnu `--colonnes 4 --largeur 480` (messages « ignoré 4 », « ignoré 480 »), les planches sont sorties en 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json / summary.json)

| Métrique | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2) |
| contrastNeedsReview | 0 | 0 | 0 |
| LCP desktop (ms) | 260 | 524 | 36 |
| LCP mobile (ms) | 736 | 676 | 228 |
| CLS desktop | 0,016 | 0,003 | 0 |
| CLS mobile | 0,038 | 0,066 | 0 |
| FPS desktop / mobile (scroll) | 60 / 60 | 61 / 60 | 60 / 60 |
| Hauteur page desktop / mobile (px) | 5336 / 6349 | 9526 / 12165 | 900 / 844 |
| Cibles tactiles petites | 7 | 1 | 1 |
| Éléments cachés (texte masqué) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible | 2 | 0 | 0 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Couleur seule (indicateur) | 6 | 5 | 0 |
| Mouvement en veille (idle) | non | non | non |
| Mouvement réduit (champ movingReduced, valeur brute) | false | false | false |

Détail utile : accueil, cibles petites (desktop) « Shixart1985 59x17 » ; (mobile) « La Cittadella : accueil 141x22 », « Pizzas 64x23 », « Pâtes 56x23 », « Les classiques maison 223x23 », « Salades 77x23 », « Desserts 88x23 », « Shixart1985 59x17 ».
Le rapport signale que le FPS desktop tourne sur GPU logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`, 7 pages crawlées)

- Résultat : **0 FAIL, 44 WARN**. Journal : `.logs/la-cittadella-legacy-revue1-audit.log`.
- Types de WARN : polices en ttf/otf (non woff2) sur contact, reserver, commander-a-l-avance (4 fichiers chacun) ; « fonts 376 KB (fewer weights, variable font, subset) » sur offres-speciales, contact, reserver, commander-a-l-avance.
- Poids de la page la plus lourde : `/la-cittadella/legacy/` ~631 KB (html 5, JS 1 gz, CSS 5 gz, fonts 376, images 244).
