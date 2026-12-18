# QA build — le-darville / awwwards (faits)

Build : `scripts/build-site.mjs sites/le-darville-awwwards` exit 0, 5 pages construites (1,24 s). Sitemap généré dans `dist/`.
Serveur local : `serve.mjs dist --port 4502`, arrêté après les captures.
Journaux : `.logs/le-darville-awwwards-build-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| home (`/le-darville/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/home/planche.png` | report.json, 19 images |
| carte (`/le-darville/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/le-darville-item/planche.png` | report.json, 19 images |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/404/planche.png` | report.json, 19 images |

Synthèse des captures : `/home/user/KYW-test-restaurant/.shots-le-darville-awwwards-build/summary.json`.
Remarque : `scripts/planche.py` lit `--colonnes` et `--largeur` de façon erronée (les valeurs sont prises pour des fichiers). Les planches sont donc faites avec les valeurs par défaut (3 colonnes, 640 px), soit 1920 × 5280 px.

## Chiffres par page

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` (2 nœuds) |
| Contrastes à vérifier (axe) | 54 | 61 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 60 (img) | 100 (div.split-line) | 40 (p) |
| LCP mobile (ms) | 2364 (img) | 888 (p.prose) | 216 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 6 / 7 | 5 / 5 | 1 / 1 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile (défilement) | 60 / 60 | 60 / 60 | 60 / 61 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Survol sans changement | 1 | 2 | 2 |

Clavier (home) : 12 arrêts de tabulation, dont « Aller au contenu » en premier. Aucun piège de focus.

## Audit (`audit.mjs`, racine `http://127.0.0.1:4502/le-darville/awwwards/`)

- 4 pages explorées ; poids de la page la plus lourde : ~2018 Ko (HTML 5, JS 61 gz, CSS 5 gz, polices 80, images 1867).
- Résultat : **0 FAIL, 2 WARN**.
- WARN : « no robots.txt », « no sitemap » (le site est servi sous un sous-chemin ; le sitemap est généré dans `dist/sitemap-index.xml`).
