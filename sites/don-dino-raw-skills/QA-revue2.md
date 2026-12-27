# QA revue 2 — don-dino / raw-skills (faits)

Build : `sites/don-dino-raw-skills` → `dist/don-dino/raw-skills/` (exit 0, 5 pages).
Serveur local : `dist/` sur 127.0.0.1:4504 (arrêté après les captures).
Journaux : `.logs/don-dino-raw-skills-revue2-{build,shoot,audit}.log`.

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /don-dino/raw-skills/ | `.shots-don-dino-raw-skills-revue2/home/` | `.shots-don-dino-raw-skills-revue2/home/planche.png` |
| Carte | /don-dino/raw-skills/carte/ | `.shots-don-dino-raw-skills-revue2/don-dino-item/` | `.shots-don-dino-raw-skills-revue2/don-dino-item/planche.png` |
| 404 | URL inexistante | `.shots-don-dino-raw-skills-revue2/404/` | `.shots-don-dino-raw-skills-revue2/404/planche.png` |

Remarque : le crawl d'audit a trouvé 4 pages (accueil, carte, maison, infos) ; la capture `--crawl --nav` n'en a produit que 3 dossiers (accueil, carte « don-dino-item », 404). Les pages maison et infos ne sont pas capturées dans ce run.

La planche est produite à 4 colonnes, largeur 480 (valeurs par défaut de `planche.py`, car le script ne lit pas les options `--colonnes` / `--largeur` passées en fin de ligne) ; 19 images par planche (d-* et m-*). Les captures h-* (survol) ne sont pas dans la planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : color-contrast (2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 88 | 80 | 60 |
| LCP mobile (ms, throttle) | 1000 | 1436 | 224 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 5 / 5 | 4 / 4 | 1 / 1 |
| FPS défilement bureau / mobile | 61 / 61 | 60 / 61 | 60 / 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol changement couleur seule | 2 | 0 | 0 |
| Mouvement idle | non | non | non |
| Texte masqué (réduction de mouvement) | 0 | 0 | 0 |

Notes : LCP et CLS mesurés en Chromium headless ; les FPS bureau sont une borne basse (GPU logiciel). Mobile : 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN** (4 pages crawlées).

WARN :
- `/don-dino/raw-skills/` : 2 tirets em/en dans le texte visible
- `/don-dino/raw-skills/carte/` : 2 tirets em/en
- `/don-dino/raw-skills/maison/` : 2 tirets em/en
- `/don-dino/raw-skills/infos/` : 16 tirets em/en
- `site` : pas de robots.txt
- `site` : pas de sitemap

Poids de la page la plus lourde : `/don-dino/raw-skills/carte/`, ~546 KB (html 9, JS 1 gz, CSS 6 gz, polices 46, images 484).

## Lignes FAIL

Aucune.

## Points relevés (faits)

- 404 : violation axe `color-contrast`, 2 nœuds, impact sérieux.
- Accueil : 2 éléments en changement de couleur seule au survol (`colorOnly`).
- 404 : 2 liens sans changement visible au survol.
- Accueil : 5 cibles tactiles < 24 px (ex. « 081 74 15 60 » 95x18, « Itinéraire » 79x18) ; carte : 4 ; 404 : 1.
