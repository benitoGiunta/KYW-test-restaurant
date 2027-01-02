# QA revue 1 : makimono, variante raw-skills

Build : `scripts/q.sh makimono-raw-skills-revue1-build` (exit 0, 5 pages, `dist/makimono/raw-skills/`).
Serveur : `dist` sur `http://127.0.0.1:4504/makimono/raw-skills/` (arrêté ensuite).
Journaux : `.logs/makimono-raw-skills-revue1-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/makimono/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/home/planche.png` |
| Carte `/makimono/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/makimono-item/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/makimono-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue1/404/planche.png` |

Remarque : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (`ignoré 4`, `ignoré 480`). Les trois planches ont donc été générées aux paramètres par défaut, en 1920 px de large, 19 images chacune.

Le crawl a visité 4 pages (accueil, carte, la-maison, infos) et la capture a produit 3 dossiers (404 inclus). `summary.json` est dans `.shots-makimono-raw-skills-revue1/`.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | axe violations (sérieuses) | axe contrastNeedsReview | Bureau : CLS / LCP / débordement X / cibles petites / éléments cachés (GL) | Mobile : CLS / LCP / débordement X / cibles petites / éléments cachés (GL) |
|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0) | 70 | 0 / 112 ms / non / 0 / 0 | 0 / 1312 ms / non / 0 / 0 |
| Carte | 0 | 0 | 0 (0) | 341 | 0 / 76 ms / non / 0 / 0 | 0 / 1212 ms / non / 0 / 0 |
| 404 | 0 | 0 | 1 (1), `color-contrast` | 0 | 0 / 48 ms / non / 1 / 0 | 0 / 264 ms / non / 1 / 0 |

Détails :
- Accueil : FPS de défilement bureau 61, mobile 61. Chargement bureau 66 ms, mobile 1258 ms. `height` 5052 px bureau, 6015 px mobile. 7 cibles hover, 0 élément avec focus invisible.
- Carte : FPS de défilement bureau 59, mobile 60. Chargement bureau 52 ms, mobile 1194 ms.
- 404 : violation `color-contrast` sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, ratio 4,36:1, 4,5:1 requis. Cible petite : « la page d'accueil » 128x20 px (bureau et mobile). Clavier : 2 arrêts puis « focus left the page ».
- Clavier, accueil et carte : 12 arrêts chacun, pas de focus visible manquant, pas de focus invisible, pas de piège, lien d'évitement pas en premier arrêt (`skipLinkFirst` false).
- Les valeurs de FPS bureau viennent d'un rendu logiciel headless (plancher, pas une mesure matérielle). Les chiffres mobiles sont ceux qui comptent (ralentissement CPU x4, 4G lente).

## audit.mjs

Résultat : **0 FAIL, 6 WARN**.

WARN :
- `/makimono/raw-skills/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/carte/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/la-maison/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/infos/` : 7 tirets em/en dans le texte visible
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids le plus lourd : carte, environ 802 KB (images 746 KB, polices 40 KB, CSS 6 KB gz, JS 1 KB gz).

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit.
