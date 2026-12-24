# QA revue 1 — themis-ambre / awwwards (faits seulement)

Build : `scripts/q.sh themis-ambre-awwwards-revue1-build` — exit 0, 7 pages, `dist/themis-ambre/awwwards/`.
Serveur de test : `dist` sur http://127.0.0.1:4502/themis-ambre/awwwards/ (arrêté après les mesures).
Captures : `.shots-themis-ambre-awwwards-revue1/<page>/` (d-*.png, m-*.png, report.json par dossier).
Journaux : `.logs/themis-ambre-awwwards-revue1-*.log`.

Note outil : `scripts/planche.py` traite `--colonnes` et `--largeur` comme des fichiers (ignorés, « ignoré 4 », « ignoré 480 »). Les planches sont sorties à la largeur par défaut (1920 px, 19 images chacune).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/themis-ambre/awwwards/` | `.shots-themis-ambre-awwwards-revue1/home/` | `.shots-themis-ambre-awwwards-revue1/home/planche.png` |
| Fiche « matières » `/themis-ambre/awwwards/matieres/` | `.shots-themis-ambre-awwwards-revue1/themis-ambre-item/` | `.shots-themis-ambre-awwwards-revue1/themis-ambre-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `.shots-themis-ambre-awwwards-revue1/404/` | `.shots-themis-ambre-awwwards-revue1/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (besoin 4,5:1) |
| Axe « contrast needs review » | 16 | 10 | 0 |
| LCP desktop | 144 ms (`div.split-line`) | 36 ms (`p`) | 40 ms (`p`) |
| CLS desktop | 0,001 | 0 | 0 |
| LCP mobile | 812 ms (`p.lead`) | 816 ms (`p`) | 224 ms (`p`) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments WebGL cachés (glHidden) | [] | [] | [] |
| Clavier : arrêts de tabulation / focus invisible / focus sans indicateur / lien d'évitement en premier / piège | 12 / 0 / 0 / non / non | 12 / 0 / 0 / non / non | 3 / 0 / 0 / non / non |
| Survol : cibles / sans changement / couleur seule | 7 / 0 / 1 | 7 / 1 / 1 | 2 / 2 / 0 |
| FPS défilement desktop / mobile | 60 / 60 (pire trame 17 ms) | 60 / 60 | 61 / 60 |
| Chargement load desktop / mobile | 112 / 1 789 ms | 60 / 1 651 ms | 21 / 404 ms |
| Stabilisation écran desktop / mobile | 2 306 / 3 757 ms | 2 202 / 3 624 ms | 2 127 / 2 339 ms |
| Mouvement en mode réduit | non | non | non |

Remarque : le lien d'évitement (`skipLinkFirst`) n'est pas le premier arrêt de tabulation sur les trois pages (valeur `false`).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 — « no robots.txt », « no sitemap » (sur `site`).
- 6 pages explorées ; poids de la page la plus lourde : ~332 KB (images 208, polices 55, JS 60 gz, CSS 5 gz).
