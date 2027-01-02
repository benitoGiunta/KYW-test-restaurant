# QA revue 1 : eau-vive-profondeville / raw-skills (faits)

Build : `scripts/build-site.mjs sites/eau-vive-profondeville-raw-skills` exit 0, 5 pages construites, sortie `dist/eau-vive-profondeville/raw-skills/`.
Serveur : `serve.mjs dist --port 4504`, arrêté après les captures (PID 3692).
Journaux : `.logs/eau-vive-profondeville-raw-skills-revue1-{build,shoot,audit,planche-*}.log`.

## Captures et planches

Le crawl de `shoot.mjs --crawl --nav` a produit 3 dossiers (le 3e est une sonde 404, pas une page du site).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-eau-vive-profondeville-raw-skills-revue1/home/` | `.shots-eau-vive-profondeville-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-eau-vive-profondeville-raw-skills-revue1/eau-vive-profondeville-item/` | `.shots-eau-vive-profondeville-raw-skills-revue1/eau-vive-profondeville-item/planche.png` |
| Sonde 404 (`/__shoot-missing-page-…`) | `.shots-eau-vive-profondeville-raw-skills-revue1/404/` | `.shots-eau-vive-profondeville-raw-skills-revue1/404/planche.png` |

Chaque planche fait 1920 x 5280 px et réunit 19 images (d-*, m-*). Le rapport de synthèse est `.shots-eau-vive-profondeville-raw-skills-revue1/summary.json`.

## Chiffres par page (summary.json et report.json)

| Indicateur | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (serious) |
| Axe : contraste à vérifier (needs review) | 38 | 24 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 144 | 76 | 32 |
| LCP mobile (ms) | 2124 (h1#titre-scene) | 848 (img.photo) | 212 |
| Défilement FPS desktop / mobile | 60 / 60 | 61 / 60 | 60 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Information par couleur seule | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Mouvement au repos | non | non | non |
| Stabilisation du héros (ms) | 2729 | 2406 | 2149 |

Détail axe : sur la sonde 404, règle `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (seuil 4,5:1). Les sorties « contrast needs review » de l'accueil et de la carte n'ont pas été détaillées.

Note : le rapport indique que le FPS desktop est mesuré sur GPU logiciel (plancher, pas mesure réelle) et que le mobile est à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

WARN :
- `/eau-vive-profondeville/raw-skills/` : 2 tirets em/en dans le texte visible
- `/eau-vive-profondeville/raw-skills/carte/` : 2 tirets em/en
- `/eau-vive-profondeville/raw-skills/maison/` : 2 tirets em/en
- `/eau-vive-profondeville/raw-skills/infos/` : 11 tirets em/en
- site : pas de robots.txt
- site : pas de sitemap

Pages explorées par l'audit : 4 (accueil, carte, maison, infos). Le shoot n'a pas couvert `maison` ni `infos`.
