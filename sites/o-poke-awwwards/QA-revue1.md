# QA revue 1 : o-poke / awwwards (faits, sans analyse de design)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 5 pages construites dans `dist/o-poke/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).

## Captures par page

| Page | Dossier captures | Planche (contact sheet) |
|---|---|---|
| Accueil `/o-poke/awwwards/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/home/planche.png` |
| Carte `/o-poke/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/o-poke-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-revue1/404/planche.png` |

Chaque planche fait 1920 x 5280 px (19 images). Le script `planche.py` affiche trois lignes « ignoré » (valeurs de `--colonnes` et `--largeur` lues comme fichiers) ; la planche est produite correctement.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (color-contrast) |
| Contraste à revoir (axe) | 1 | 1 | 1 |
| LCP bureau (ms) | 96 | 380 | 28 |
| LCP mobile throttlé (ms) | 1792 | 1908 | 224 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement bureau / mobile (ms) | 86 / 1762 | 72 / 1706 | 17 / 395 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 3 / 2 | 1 / 1 |
| WebGL actif | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt = lien d'évitement | non | non | non |
| Survol sans changement (hover, cibles sans changement) | 1 | 1 | 2 |
| Mouvement en réduit (animation / texte caché) | non / 0 | non / 0 | non / 0 |

Notes : les cinq pages bureau et mobile sont mesurées avec mobile throttlé (`throttled: true`).
Le clavier liste les arrêts de tabulation ; le premier est le lien « Aller au contenu » sur l'accueil et la carte.

## Audit (audit.mjs)

- FAIL : 0.
- WARN : 2 (« no robots.txt », « no sitemap »).
- Résumé de l'audit : 4 pages explorées (accueil, carte, 404 et une page supplémentaire du crawl), page la plus lourde ~327 KB, 61 Ko JS gz, 6 Ko CSS gz, 57 polices, 199 images.

Journaux : `.logs/o-poke-awwwards-revue1-*.log`.
