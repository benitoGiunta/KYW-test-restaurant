# QA revue 2 — lunch-garden-legacy

Faits seulement (agent captures, Haiku). Serveur local `dist/` sur le port 4503, chemin `/lunch-garden/legacy/`.

## Étapes

- Build : `scripts/build-site.mjs sites/lunch-garden-legacy`, exit 0, 10 pages. Journal : `.logs/lunch-garden-legacy-revue2-build.log`.
- Captures : `shoot.mjs --crawl --nav`, 3 pages shootées (home, lunch-garden-item, 404). Dossier : `.shots-lunch-garden-legacy-revue2/`. Journal : `.logs/lunch-garden-legacy-revue2-shoot.log`.
- Audit : `audit.mjs`, crawl de 9 pages, 0 FAIL, 33 WARN. Journal : `.logs/lunch-garden-legacy-revue2-audit.log`.

## Planches (contact-sheets)

- `.shots-lunch-garden-legacy-revue2/home/planche.png` (1920 x 5280, 19 images)
- `.shots-lunch-garden-legacy-revue2/lunch-garden-item/planche.png` (1920 x 5280, 19 images)
- `.shots-lunch-garden-legacy-revue2/404/planche.png` (1920 x 5280, 19 images)

Note outil : `scripts/planche.py` lit `--colonnes` et `--largeur` par un zip de argv qui décale les valeurs. Les 4 et 480 sont pris pour des fichiers (« ignoré »), et les valeurs par défaut (3 colonnes, 640 px) sont appliquées.

## Chiffres par page

| Métrique | home | lunch-garden-item (/la-carte/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast) |
| CLS desktop / mobile | 0 / 0,01 | 0 / 0,004 | 0 / 0 |
| LCP desktop / mobile (ms) | 404 / 1164 | 356 / 564 | 32 / 216 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 61 | 61 / 60 |
| Temps de stabilisation desktop / mobile (ms) | 3141 / 3485 | 2775 / 3204 | 2131 / 2373 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Hover sans changement | 3 | 3 | 2 |
| Mouvement en réduit (reduced motion) | non | non | non |

Détail axe, page 404 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`), #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis.

Détail clavier, home : 12 arrêts, dont « Aller au contenu » en premier. Le champ `skipLinkFirst` vaut `false` sur les 3 pages, valeur brute non interprétée ici.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 33. Tous sont du type « ttf/otf font shipped » (polices non woff2) sur les pages kids, carte-client, groupes, jambes, a-propos, contact. Chaque page en porte 3 ou 4 (fichiers `QGYwz_…ttf` et `xn7_…ttf`).
- Page la plus lourde : `/lunch-garden/legacy/`, environ 593 Ko, 6 HTML, 1 JS (gz), 5 CSS (gz), polices 286, images 295.

## Chemins

- Captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue2/` (sous-dossiers `home/`, `lunch-garden-item/`, `404/`, chacun avec `report.json`)
- Résumé : `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-revue2/summary.json`
