# QA revue 1 : le-myconos, variante raw-skills

Build : `sites/le-myconos-raw-skills` construit sans erreur (6 pages, journal `.logs/le-myconos-raw-skills-revue1-build.log`).
Serveur : `dist/` à la racine du dépôt, port 4504, URL `http://127.0.0.1:4504/le-myconos/raw-skills/`. Arrêté après usage.
Captures : `.shots-le-myconos-raw-skills-revue1/<page>/` (rapport `report.json`, captures d-*, m-*, h-*, k-*).
Planches : `.shots-le-myconos-raw-skills-revue1/<page>/planche.png` (1920 x 5280, 19 images chacune).
Audit : `.logs/le-myconos-raw-skills-revue1-audit.log`.

Mesures desktop FPS : headless sur GPU logiciel, à lire comme un plancher, pas comme une mesure matérielle.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-myconos/raw-skills/` | `.shots-le-myconos-raw-skills-revue1/home/` | `.shots-le-myconos-raw-skills-revue1/home/planche.png` |
| Carte `/le-myconos/raw-skills/carte/` | `.shots-le-myconos-raw-skills-revue1/le-myconos-item/` | `.shots-le-myconos-raw-skills-revue1/le-myconos-item/planche.png` |
| 404 (page manquante) | `.shots-le-myconos-raw-skills-revue1/404/` | `.shots-le-myconos-raw-skills-revue1/404/planche.png` |

## Chiffres

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 25 | 71 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 104 | 88 | 40 |
| LCP mobile (ms) | 924 | 972 | 232 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles sous 24 px desktop / mobile | 8 / 8 | 6 / 7 | 1 / 1 |
| Scroll FPS desktop / mobile | 59 / 61 | 58 / 61 | 60 / 61 |
| Texte caché (reduced-motion) | 0 | 0 | 0 |
| Arrêts clavier (tabulation) | 12 | 12 | 3 |
| Cibles hover testées | 7 | 7 | 2 |

Cibles tactiles sous 24 px, accueil desktop : « Lire la carte » 144x21, « Les 80 lignes de la carte » 253x21, « Venir rue de la Halle » 223x21, « Accueil » 47x17, « La carte » 50x17, « Groupes » 55x17, « La maison » 67x17, « Venir » 35x17.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/le-myconos/raw-skills/carte/` : phrase répétée 2 fois, « Spécialités du chef : poissons et crustacés »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Pages crawlées : 5. Page la plus lourde : `/le-myconos/raw-skills/maison/`, environ 296 Ko.

## Points relevés

- La page 404 a une violation axe sérieuse (contraste) que l'audit ne remonte pas en FAIL.
- Planches : `planche.py` traite `--colonnes 4` et `--largeur 480` comme des fichiers d'entrée (« ignoré ») ; les planches ont été produites avec les largeurs par défaut.
