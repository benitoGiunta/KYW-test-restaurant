# QA revue 1 : casa-mia-vedrin / raw-skills

Build : `sites/casa-mia-vedrin-raw-skills` → `dist/casa-mia-vedrin/raw-skills/` (5 pages, exit 0).
Serveur local : `http://127.0.0.1:4504/casa-mia-vedrin/raw-skills/` (arrêté après les captures).
Journaux : `.logs/casa-mia-vedrin-raw-skills-revue1-{build,shoot,audit}.log`.

## Captures et planches

| Page | URL capturée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/casa-mia-vedrin/raw-skills/` | `.shots-casa-mia-vedrin-raw-skills-revue1/home/` | `.shots-casa-mia-vedrin-raw-skills-revue1/home/planche.png` |
| Carte | `/casa-mia-vedrin/raw-skills/carte/` | `.shots-casa-mia-vedrin-raw-skills-revue1/casa-mia-vedrin-item/` | `.shots-casa-mia-vedrin-raw-skills-revue1/casa-mia-vedrin-item/planche.png` |
| 404 (page introuvable) | `/__shoot-missing-page-…` | `.shots-casa-mia-vedrin-raw-skills-revue1/404/` | `.shots-casa-mia-vedrin-raw-skills-revue1/404/planche.png` |

Chaque dossier contient 13 captures bureau (`d-*.png`), 6 mobiles (`m-*.png`), les captures de survol, clavier et mouvement, et `report.json`. Les planches font 1920 × 5280 px, 19 images chacune.

Le crawl de l'audit liste 4 pages (accueil, carte, `maison/`, `infos/`). Le shoot a capturé 3 dossiers (accueil, carte, 404). Les pages `maison/` et `infos/` n'ont pas de dossier de captures.

## Chiffres des report.json

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste à vérifier | 22 | 29 | 0 |
| CLS bureau | 0 | 0,008 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP bureau (ms) | 148 (`h1#titre-accueil`) | 60 (`h1#titre-carte`) | 32 (`p`) |
| LCP mobile (ms) | 1052 (`img.photo`) | 1008 (`img.photo`) | 216 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué sous reduced-motion) | 0 | 0 | 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS défilement bureau / mobile | 61 / 61 | 61 / 61 | non mesuré dans le résumé |
| Hauteur de page bureau / mobile (px) | 4241 / 4648 | 4792 / 4818 | 900 / 844 |
| Pile clavier | « Aller au contenu » en premier, pas de focus invisible, pas de piège | idem | focus sorti de la page après « Réalisé par » |
| Focus visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 0 | 0 | non mesuré |

Remarques de mesure (issues du report) : les FPS bureau tournent sans GPU, donc ce sont des plafonds, pas des mesures. Le mobile est ralenti à 4× CPU sur 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 6

Détail des WARN :
- `/casa-mia-vedrin/raw-skills/` : 3 tirets em/en dans le texte visible
- `/casa-mia-vedrin/raw-skills/carte/` : 2 tirets em/en
- `/casa-mia-vedrin/raw-skills/maison/` : 2 tirets em/en
- `/casa-mia-vedrin/raw-skills/infos/` : 12 tirets em/en
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids de la page la plus lourde : `maison/`, environ 278 Ko (HTML 5, JS 1 gz, CSS 6 gz, polices 54, images 213).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
