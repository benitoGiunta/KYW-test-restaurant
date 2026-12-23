# QA jury 1 — gabarits/avocats-d09

Faits seulement. Aucune source modifiée.

## Build

- Commande : `scripts/q.sh avocats-d09-jury1-build node scripts/build-site.mjs gabarits/avocats-d09`
- Résultat : exit 0, 18 pages construites en 4,86 s, `sitemap-index.xml` créé.
- Sortie : `dist/gabarits/avocats-d09/`
- Journal : `.logs/avocats-d09-jury1-build.log`

## Serveur de contrôle

- `serve.mjs dist --port 4516`, PID 23507, arrêté après les captures.
- `http://127.0.0.1:4516/gabarits/avocats-d09/` répond HTTP 200.

## Captures et planches

Dossier : `.shots-avocats-d09-jury1/`. Trois pages capturées par `shoot.mjs --crawl --nav` (`summary.json` à la racine du dossier).

| Page | URL | Captures | Planche |
|---|---|---|---|
| home | `/gabarits/avocats-d09/` | `.shots-avocats-d09-jury1/home/d-*.png`, `m-*.png`, `k-*.png`, `h-*.png`, `r-*.png` (report.json dans le dossier) | `.shots-avocats-d09-jury1/home/planche.png` (19 images) |
| gabarits-item | `/gabarits/avocats-d09/particuliers/` | `.shots-avocats-d09-jury1/gabarits-item/…` (report.json dans le dossier) | `.shots-avocats-d09-jury1/gabarits-item/planche.png` (19 images) |
| 404 | `/__shoot-missing-page-…` (page 404 servie) | `.shots-avocats-d09-jury1/404/…` (report.json dans le dossier) | `.shots-avocats-d09-jury1/404/planche.png` (19 images) |

Note : la commande de planche passait `--colonnes 4 --largeur 480` ; `planche.py` a lu `4` et `480` comme fichiers (« ignoré ») et a utilisé ses valeurs par défaut. Les trois planches font 1920 × 5280 px.

## Mesures par page (report.json et summary.json)

| Mesure | home | gabarits-item (particuliers) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast ×2) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 320 | 152 | 236 |
| LCP mobile throttled (ms) | 1288 | 1080 | 260 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil 128x20 ») |
| Éléments cachés (texte réduit) | 33 | 0 | 0 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 2 | 2 |
| Couleur seule (colorOnly) | 2 | 3 | 0 |
| Skip link premier | non | non | non |
| Mouvement réduit respecté | non | non | non |
| Mouvement au repos (idleMotion) | non | non | non |
| FPS desktop / mobile | 60 / 49 | 60 / 59 | 61 / 60 |

Les lignes « Mouvement réduit respecté » et « Skip link premier » sont celles du champ `movingReduced` et `skipLinkFirst` de `summary.json` (valeur `false` sur les trois pages).

## Audit (`audit.mjs`)

- Journal : `.logs/avocats-d09-jury1-audit.log`
- Pages explorées : 17 (depuis `http://127.0.0.1:4516/gabarits/avocats-d09/`).
- Résultat : **0 FAIL, 47 WARN**.
- Répartition des WARN :
  - 44 « sentence repeated » (phrases répétées 2× ou plus), réparties sur les pages `matieres/*` (responsabilite-medicale, penal, construction, famille, circulation, dommage-corporel, bail-voisinage, entreprises) ; une occurrence « repeated 5x » sur une page de matière.
  - 1 « title is 85 chars (keep <= 70) » sur `/gabarits/avocats-d09/matieres/entreprises/`.
  - 1 « no robots.txt » (site).
  - 1 « no sitemap » (site). Le build a pourtant produit un `sitemap-index.xml` dans `gabarits/avocats-d09/dist`, non détecté par l'audit à la racine servie.

Chiffres de poids (audit) : page la plus lourde `/gabarits/avocats-d09/`, ~182 KB ; HTML 7, JS 33 (gz), CSS 6 (gz), polices 75, images 61.

## Non couvert par cette passe

- Les pages `matieres/*` ne sont pas capturées (le crawl de `shoot.mjs` n'a retenu que trois pages) ; elles ne figurent que dans l'audit.
