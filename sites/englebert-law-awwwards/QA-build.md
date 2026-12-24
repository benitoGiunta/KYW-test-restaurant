# QA build : englebert-law / awwwards

Faits seulement, extraits des captures et rapports de l'agent captures (build du 24/12/2026).

## Build

- `node scripts/build-site.mjs sites/englebert-law-awwwards` : exit 0, 7 pages construites (journal `.logs/englebert-law-awwwards-build-build.log`).
- Sortie : `dist/englebert-law/awwwards/`.

## Serveur local

- `serve.mjs dist --port 4502` : le processus lancé par cette passe n'a pas pu tenir le port (absent après le démarrage). Le port 4502 répondait 200 (`text/html`) pendant les captures, mais le processus qui le sert n'a pas été identifié avec certitude, il n'a pas été arrêté.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/englebert-law/awwwards/` | `.shots-englebert-law-awwwards-build/home/` (report.json) | `.shots-englebert-law-awwwards-build/home/planche.png` |
| Matières `/englebert-law/awwwards/matieres/` | `.shots-englebert-law-awwwards-build/englebert-law-item/` (report.json) | `.shots-englebert-law-awwwards-build/englebert-law-item/planche.png` |
| 404 | `.shots-englebert-law-awwwards-build/404/` (pas de report.json, 13 captures desktop, 0 mobile) | `.shots-englebert-law-awwwards-build/404/planche.png` |

## Chiffres (report.json)

| Indicateur | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (0 serious) | 0 (0 serious) |
| Contrast à vérifier (axe needs-review) | 16 | 8 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop | 68 ms (h1) | 80 ms (h1) |
| LCP mobile | 932 ms (img) | 876 ms (p.lede) |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 2 / 2 | 1 / 4 |
| Éléments cachés (glHidden) desktop | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 (worst frame 17 ms) | 60 / 60 (worst frame 17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : piège de focus | non | non |
| Titre | « Avocat à Namur : liberté d'expression \| Englebert » | identique |
| h1 | 1 | 1 |

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le mobile tourne en CPU 4x ralenti, 4G lente.

Accueil : la navigation clavier énumère 12 arrêts ; la première cible est « Aller au contenu ».

## Audit (`audit.mjs`)

- Premier passage (`.logs/englebert-law-awwwards-build-audit.log`) : **2 FAIL**, 0 WARN. `/englebert-law/awwwards/` : « HTTP fetch failed for an internal link » ; page de départ « did not load as HTML » ; 0 page explorée.
- Second passage (`.logs/englebert-law-awwwards-build-audit2.log`), même URL, relancé une fois : **0 FAIL, 2 WARN**, 6 pages explorées. WARN : « no robots.txt », « no sitemap » (le sitemap est pourtant généré dans `dist/` par le build : sitemap-index.xml).
- Page la plus lourde : `/englebert-law/awwwards/matieres/`, environ 503 KB.

Le premier échec est transitoire et non résolu : il coïncide avec des serveurs statiques concurrents sur d'autres ports dans le même dépôt. Le second passage est le résultat retenu.

## Fichiers

- Journaux : `.logs/englebert-law-awwwards-build-*.log`.
- Aucun fichier source modifié, aucun commit.
