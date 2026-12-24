# QA revue 1 : humblet-avocats / awwwards (captures et audit)

Serveur local : `dist/` sur http://127.0.0.1:4502/humblet-avocats/awwwards/ (arrêté après les mesures).
Build : `scripts/build-site.mjs sites/humblet-avocats-awwwards`, exit 0, 7 pages construites.
Journaux : `.logs/humblet-avocats-awwwards-revue1-{build,shoot,audit}.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/humblet-avocats/awwwards/` | `.shots-humblet-avocats-awwwards-revue1/home/` | `.shots-humblet-avocats-awwwards-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-humblet-avocats-awwwards-revue1/humblet-avocats-item/` | `.shots-humblet-avocats-awwwards-revue1/humblet-avocats-item/planche.png` |
| 404 (URL inexistante) | `.shots-humblet-avocats-awwwards-revue1/404/` | `.shots-humblet-avocats-awwwards-revue1/404/planche.png` |

Le crawl de l'audit a relevé 6 pages ; la capture (`shoot.mjs --crawl --nav`) n'en a produit que 3 (accueil, matières, 404).
Les planches ont été produites avec `scripts/planche.py` ; le script a signalé « ignoré » pour `--colonnes 4` et `--largeur 480` (options non reconnues), les planches sont donc en 1920 px de large, 19 images.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP bureau / mobile (ms) | 44 / 1280 | 68 / 808 | 28 / 252 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (GL, texte masqué) | 0 | 0 | 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Mouvement au repos | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier (indicateur `skipLinkFirst`) | false | false | false |
| Mouvement réduit : texte masqué / mouvement | 0 / non | 0 / non | 0 / non |
| Cibles de survol modifiées | 7 cibles, 4 avec changement de style | 4 cibles, 3 avec changement | 2 cibles, 0 changement |

Remarques :
- Le lien « Aller au contenu » apparaît comme premier arrêt clavier sur l'accueil et la page matières, mais l'indicateur `skipLinkFirst` vaut false dans les deux rapports : à vérifier dans le script de mesure.
- Sur le 404, le focus quitte la page après le troisième arrêt (« focus left the page »), sans blocage.
- Les FPS bureau sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle), selon la note du rapport.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN `site` : « no robots.txt ».
- WARN `site` : « no sitemap ».
- Poids de la page la plus lourde : ~282 KB ; HTML 4, JS 61 (gz), CSS 5 (gz), polices 34, images 179.

Note : `sitemap-index.xml` est créé par le build dans `dist/` (`@astrojs/sitemap`), le WARN « no sitemap » porte sur la racine du site servi, à vérifier.

Aucun fichier source modifié, aucun commit.
