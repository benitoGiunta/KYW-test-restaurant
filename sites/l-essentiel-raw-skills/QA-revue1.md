# QA revue 1 — l-essentiel / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build

- `scripts/q.sh l-essentiel-raw-skills-revue1-build` : exit 0, 5 pages construites (journal `.logs/l-essentiel-raw-skills-revue1-build.log`).
- Sortie du build : `dist/l-essentiel/raw-skills/` à la racine du dépôt.

## Serveur et captures

- Serveur statique : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4504`, PID 3819, arrêté après les captures.
- Captures : `.shots-l-essentiel-raw-skills-revue1/` (journal `.logs/l-essentiel-raw-skills-revue1-shoot.log`).
- Pages shootées : 3 (home, l-essentiel-item = `/carte/`, 404 = sonde d'URL inexistante). Les pages `/maison/` et `/infos/` trouvées par l'audit n'ont pas été shootées.

| Page | Dossier | Planche | Fichiers |
|---|---|---|---|
| home | `.shots-l-essentiel-raw-skills-revue1/home/` | `.shots-l-essentiel-raw-skills-revue1/home/planche.png` | 40 (d-*, m-*, report.json) |
| l-essentiel-item (`/carte/`) | `.shots-l-essentiel-raw-skills-revue1/l-essentiel-item/` | `.shots-l-essentiel-raw-skills-revue1/l-essentiel-item/planche.png` | 40 |
| 404 | `.shots-l-essentiel-raw-skills-revue1/404/` | `.shots-l-essentiel-raw-skills-revue1/404/planche.png` | 28 |

Planches : `planche.py` a été appelé avec les options `--colonnes 4 --largeur 480`, mais les deux options ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les captures seules, en 1920×5280 px, 19 images chacune.

Index global : `.shots-l-essentiel-raw-skills-revue1/summary.json`.

## Chiffres par page

| Métrique | home | l-essentiel-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast ×2) |
| CLS mobile | 0 | 0 | 0 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 952 | 912 | 220 |
| LCP desktop (ms) | 80 | 68 | 28 |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Texte caché réduit | 0 | 0 | 0 |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Hover sans changement | 0 | 0 | 2 |
| Couleur seule | 0 | 0 | 0 |
| Mouvement en veille | non | non | non |
| FPS desktop / mobile | 61 / 61 | 61 / 61 | 60 / 61 |
| Contraste « à vérifier » (axe) | 5 | 12 | 0 |

Détail 404 :
- color-contrast : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4.36:1, requis 4.5:1) et un `span` de même couleur.

Clavier (ordre des arrêts) :
- home : 12 arrêts, commençant par « Aller au contenu ». `stuck` false, pas de focus perdu.
- l-essentiel-item : 12 arrêts, commençant par « Aller au contenu ». `stuck` false.
- 404 : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie du document). `stuck` false.

## Audit (`scripts/q.sh l-essentiel-raw-skills-revue1-audit`)

- Crawl : 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`), journal `.logs/l-essentiel-raw-skills-revue1-audit.log`.
- Résultat : **0 FAIL, 7 WARN**.
- Lignes WARN :
  - `/l-essentiel/raw-skills/` : 2 tirets em/en dans le texte visible.
  - `/l-essentiel/raw-skills/carte/` : 2 tirets em/en.
  - `/l-essentiel/raw-skills/maison/` : 2 tirets em/en.
  - `/l-essentiel/raw-skills/infos/` : 10 tirets em/en.
  - `/l-essentiel/raw-skills/infos/` : phrase répétée 2 fois, « Rue Roger Clément 32, 5020 Temploux (Namur) ».
  - site : pas de robots.txt.
  - site : pas de sitemap.
- Poids de la page la plus lourde : `/maison/` ≈ 432 Ko (HTML 5, JS 1 gz, CSS 6 gz, polices 49, images 372).

## Journaux

- `.logs/l-essentiel-raw-skills-revue1-build.log`
- `.logs/l-essentiel-raw-skills-revue1-shoot.log`
- `.logs/l-essentiel-raw-skills-revue1-audit.log`
- `.logs/l-essentiel-raw-skills-revue1-planche.log`
- `.logs/serve-raw-skills.log`
