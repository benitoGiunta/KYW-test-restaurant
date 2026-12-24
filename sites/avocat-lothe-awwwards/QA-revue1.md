# QA revue1 : avocat-lothe, awwwards (faits)

Build : `dist/avocat-lothe/awwwards/`, 7 pages, OK (exit 0). Serveur local port 4502, arrêté.
Captures : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue1/` (dossiers `home/`, `avocat-lothe-item/`, `404/`, chacun avec `report.json` et `planche.png`).
Planches : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-awwwards-revue1/home/planche.png`, `.../avocat-lothe-item/planche.png`, `.../404/planche.png` (1920 x 5280, 19 images chacune).
Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites malgré tout, avec les réglages par défaut.

## Pages

| Page | URL testée | Erreurs console | Requêtes en échec | Violations axe | Contrastes à vérifier | CLS desk / mob | LCP desk / mob (ms) | FPS scroll desk / mob | Débordement X | Cibles tactiles petites desk / mob | Hauteur desk (px) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| home | /avocat-lothe/awwwards/ | 0 | 0 | 0 | 5 | 0 / 0 | 100 / 1828 | 60 / 60 | non | 1 / 0 | 4970 |
| avocat-lothe-item | /avocat-lothe/awwwards/matieres/ | 0 | 0 | 0 | 8 | 0 / 0 | 100 / 792 | 60 / 60 | non | 0 / 0 | 5299 |
| 404 | URL inexistante | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 0 | 0 / 0 | 28 / 212 | 61 / 60 | non | 1 / 1 | 900 |

Éléments masqués (`glHidden`) : aucun sur les trois pages.
Clavier : aucun focus invisible, aucun focus sans indicateur visible, aucun piège ; saut vers le contenu présent sur home et matieres, absent sur 404 (`skipLinkFirst: false`).
Survol : 7 cibles par page en moyenne testées (`h-01` à `h-07`), réaction visuelle relevée par `react` dans `report.json`.
Titres H1 : home « À vos côtés devant le Tribunal de la famille… », matieres « De quoi s’agit-il ? », 404 « Page introuvable ».
Cibles petites relevées : home « Rue Fernand Danhaive 6 » (401 x 20), 404 « la page d'accueil » (128 x 20).

## Audit (`audit.mjs`)

0 FAIL, 3 WARN :
1. `/avocat-lothe/awwwards/matieres/` : phrase répétée 2 fois : « Droit civil et droit des biens ».
2. site : pas de `robots.txt`.
3. site : pas de `sitemap` (l'audit ne détecte pas `sitemap-index.xml`, qui est bien créé par le build dans `sites/avocat-lothe-awwwards/dist`).

Poids de la page la plus lourde (home) : ~381 KB ; HTML 5, JS 60 (gz), CSS 4 (gz), polices 79, images 233.

## Mesures notées par le rapport

- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle).
- Mobile : CPU x4 et 4G lente simulée.
