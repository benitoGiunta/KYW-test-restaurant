# QA jury 1 — gabarits/avocats-d04

Faits mesurés par le serveur statique local (dist/ servi sur port 4506, arrêté ensuite). Aucune source modifiée.

## Build

- Commande : `scripts/q.sh avocats-d04-jury1-build node scripts/build-site.mjs gabarits/avocats-d04`
- Résultat : exit 0, 19 pages construites en 3,78 s, sortie `dist/gabarits/avocats-d04/`.
- Journal : `.logs/avocats-d04-jury1-build.log`

## Captures et planches

Dossiers de captures : `.shots-avocats-d04-jury1/<page>/` (report.json, d-*.png, m-*.png, h-*.png, k-*.png, r-*.png).
Le shoot a produit 3 dossiers de page (`home`, `gabarits-item`, `404`) ; l'audit a parcouru 18 pages.

| Page | URL | Captures | Planche |
|---|---|---|---|
| home | /gabarits/avocats-d04/ | `.shots-avocats-d04-jury1/home/` | `.shots-avocats-d04-jury1/home/planche.png` |
| gabarits-item | /gabarits/avocats-d04/entreprises/ | `.shots-avocats-d04-jury1/gabarits-item/` | `.shots-avocats-d04-jury1/gabarits-item/planche.png` |
| 404 | /__shoot-missing-page-… | `.shots-avocats-d04-jury1/404/` | `.shots-avocats-d04-jury1/404/planche.png` |

Planches : 19 images chacune, largeur 1920 px, hauteur 5280 px. Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues par `scripts/planche.py` (lues comme fichiers, « ignoré »), la mise en page est donc celle par défaut.

Journaux : `.logs/planche-avocats-d04-home.log`, `.logs/planche-avocats-d04-gabarits-item.log`, `.logs/planche-avocats-d04-404.log`.

## Chiffres par page (summary.json et report.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec (`failed`) | 0 | 0 | 0 |
| Violations axe, sévères | 0 | 0 | 1 (color-contrast ×2) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 304 | 260 | 100 |
| LCP mobile (ms) | 1188 | 1168 | 252 |
| Débordement horizontal | non | non | non |
| Petites cibles (summary) | 0 | 0 | 1 |
| Texte caché (hiddenTextReduced) | 0 | 0 | 0 |
| Focus clavier visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Information par couleur seule | 3 | 3 | 0 |
| Mouvement réduit | non | non | non |
| FPS bureau / mobile | 60 / 61 | 59 / 51 | 61 / 61 |

Détail report.json, page d'accueil : la liste clavier `smallTargets` contient « la page d'accueil 128x20 » (1 élément), alors que le summary indique 0 petite cible pour home.

## Audit (scripts/audit.mjs)

- Journal : `.logs/avocats-d04-jury1-audit.log`
- Résultat : **0 FAIL, 56 WARN**, 18 pages crawlées, poids le plus lourd `/gabarits/avocats-d04/` (~195 KB).
- WARN « phrase répétée » sur plusieurs pages : `matieres/penal/` (3), `matieres/circulation/` (3), `matieres/dommage-corporel/` (3), `matieres/famille/` (5), et d'autres pages (`avocats/`, `honoraires/`, `contact/`, `memos/`, `matieres/entreprises/`).
- WARN site : pas de `robots.txt`, pas de `sitemap`.
