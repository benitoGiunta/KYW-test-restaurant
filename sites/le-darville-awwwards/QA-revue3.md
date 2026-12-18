# QA revue 3 — le-darville / awwwards (phase test, captures)

Build : `scripts/build-site.mjs sites/le-darville-awwwards` → `dist/le-darville/awwwards/` (exit 0, 5 pages).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après les captures.
Captures : `.shots-le-darville-awwwards-revue3/` (3 dossiers de pages, `report.json` dans chacun).
Note : le premier serveur s'est arrêté à la fin de l'appel Bash ; la capture initiale a échoué (ERR_CONNECTION_REFUSED). Relancé détaché, puis capture complète réussie.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-darville/awwwards/` | `.shots-le-darville-awwwards-revue3/home/` | `.shots-le-darville-awwwards-revue3/home/planche.png` |
| Fiche carte `/le-darville/awwwards/carte/` | `.shots-le-darville-awwwards-revue3/le-darville-item/` | `.shots-le-darville-awwwards-revue3/le-darville-item/planche.png` |
| 404 | `.shots-le-darville-awwwards-revue3/404/` | `.shots-le-darville-awwwards-revue3/404/planche.png` |

Planches : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (ces options sont prises pour des fichiers et ignorées) ; les planches ont donc la largeur par défaut (1920 px, 19 images chacune).

## Chiffres (report.json)

| Mesure | Accueil | Fiche carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (color-contrast, 2 nœuds) |
| axe contrastNeedsReview | 54 | 61 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 128 (img) | 124 (div.split-line) | 36 (p) |
| LCP mobile (ms) | 2224 (img) | 920 (p.prose) | 216 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Hauteur bureau / mobile (px) | 10201 / 7410 | 7667 / 7325 | 900 / 844 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège (stuck) | non | non | non |
| Mouvement réduit : éléments texte cachés / animation active | 0 / non | 0 / non | 0 / non |
| Survol : cibles testées | 7 | 7 | 2 |

Le champ `skipLinkFirst` vaut `false` sur les trois pages, alors que le premier arrêt clavier est le lien « Aller au contenu » (accueil et fiche carte).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt », « no sitemap » (chemins à la racine du site, le site étant servi sous `/le-darville/awwwards/`).
- Pages crawlées : 4. Page la plus lourde : `/le-darville/awwwards/` (~1130 KB ; HTML 5, JS 61 (gz), CSS 6 (gz), polices 80, images 979).

## Lignes FAIL

Aucune.

## Nombre de WARN

2 (audit). Les WARN de captures ne sont pas comptés ici.
