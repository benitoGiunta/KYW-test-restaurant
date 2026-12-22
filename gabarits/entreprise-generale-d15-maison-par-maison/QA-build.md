# QA build : entreprise-generale-d15-maison-par-maison

Source : `gabarits/entreprise-generale-d15-maison-par-maison/` servi depuis `dist/` sur http://127.0.0.1:4528 (serveur arrêté après contrôle).

## Build

- `scripts/q.sh ... build-site.mjs` : exit 0, 13 pages construites en 1,83 s, `sitemap-index.xml` créé.
- Journal : `.logs/entreprise-generale-d15-maison-par-maison-build-build.log`.

## Captures et planches

Dossier : `.shots-entreprise-generale-d15-maison-par-maison-build/`

| Page | Captures | Planche |
|---|---|---|
| home (`/gabarits/entreprise-generale-d15-maison-par-maison/`) | `home/d-*.png`, `home/m-*.png`, `home/h-*.png`, `home/k-*.png`, `home/r-*.png` (report.json) | `.shots-entreprise-generale-d15-maison-par-maison-build/home/planche.png` |
| gabarits-item (`/numeros/`) | `gabarits-item/d-*.png`, `gabarits-item/m-*.png` (report.json) | `.shots-entreprise-generale-d15-maison-par-maison-build/gabarits-item/planche.png` |
| 404 (sonde `__shoot-missing-page-*`) | `404/d-*.png`, `404/m-*.png` (report.json) | `.shots-entreprise-generale-d15-maison-par-maison-build/404/planche.png` |

Le crawl a trouvé 12 pages ; le shoot n'a capturé que les trois dossiers ci-dessus (`home`, `gabarits-item`, `404`).

## Chiffres des report.json

Erreurs console : 0 sur les trois dossiers. Requêtes en échec : 0 sur les trois dossiers.

| Mesure | home | gabarits-item (/numeros/) | 404 (sonde) |
|---|---|---|---|
| Violations axe | 0 | 0 | 2 nœuds, `color-contrast` (serious) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (min 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 (img) | 152 (img) | 48 (p) |
| LCP mobile (ms) | 3848 (img) | 1244 (p.lead) | 240 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (smallTargets) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 1 (`la page d'accueil` 128x20) |
| FPS défilement desktop / mobile | 60 / 55 (pire frame 67 ms) | 60 / 60 (pire frame 33 ms) | 61 / 60 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt « Aller au contenu » | oui (liste des arrêts) | oui | non (arrêt « la page d'accueil » en premier) |
| Éléments masqués WebGL | 0 | 0 | 0 |

Notes du rapport : les FPS desktop tournent en rendu logiciel headless ; le mobile est en ralentissement CPU 4x et 4G lente.

## Audit (`audit.mjs`)

- Journal : `.logs/entreprise-generale-d15-maison-par-maison-build-audit.log`.
- 12 pages crawlées. Page la plus lourde : `/numeros/maison-brique-baie-cintree/`, environ 1440 KB.
- FAIL : 0.
- WARN : 2 (`no robots.txt`, `no sitemap`).
