# QA build : pepite / raw-skills

Faits uniquement. Sources : `.shots-pepite-raw-skills-build/summary.json`, `report.json` de chaque dossier, journaux `.logs/pepite-raw-skills-build-*.log`.

## Build

- `scripts/q.sh pepite-raw-skills-build-build` : exit 0, 6 pages construites (Astro), sortie `dist/pepite/raw-skills/`.
- Serveur de prévisualisation : port 4504, répond HTTP 200 sur `/pepite/raw-skills/`. Arrêté en fin de passe (PID 3149 déjà absent à l'arrêt).

## Pages capturées

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| home | `/pepite/raw-skills/` | `.shots-pepite-raw-skills-build/home/` (d-*.png, m-*.png) | `.shots-pepite-raw-skills-build/home/planche.png` |
| pepite-item | `/pepite/raw-skills/carte/` | `.shots-pepite-raw-skills-build/pepite-item/` | `.shots-pepite-raw-skills-build/pepite-item/planche.png` |
| 404 | `/__shoot-missing-page-*` (page inexistante) | `.shots-pepite-raw-skills-build/404/` | `.shots-pepite-raw-skills-build/404/planche.png` |

Planches : 4 colonnes, 2560 px de large, 19 vignettes chacune. Le crawl de l'audit a trouvé 5 pages, le shoot en a capturé 3.

## Chiffres par page

| Indicateur | home | pepite-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` x2 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 160 (img) | 64 (img) | 36 (p) |
| LCP mobile (ms, élément) | 1308 (img) | 940 (img) | 240 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Petites cibles tactiles | 0 | 0 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Temps stabilisation hero (ms) | 2763 | 2365 | 2170 |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 61 | 60 / 60 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Pas de changement au survol | 0 | 0 | 2 |
| Information portée par la couleur seule | 0 | 1 | 0 |
| Mouvement au repos | non | non | non |

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`.
- WARN site : `no sitemap`.
- Page la plus lourde : `/pepite/raw-skills/`, environ 651 KB ; HTML 4, JS 1 (gz), CSS 6 (gz), polices 36, images 604.

## Lignes FAIL

Aucune.
