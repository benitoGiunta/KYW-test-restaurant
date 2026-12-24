# QA jury 1 : gabarits/installation-electrique-d11

Faits mesurés, sans analyse. Aucune source modifiée.

## Build

- Commande : `scripts/build-site.mjs gabarits/installation-electrique-d11` (journal `.logs/installation-electrique-d11-jury1-build.log`).
- Résultat : exit 0, 24 pages construites, sortie `dist/gabarits/installation-electrique-d11/`.
- build_ok : true.

## Serveur

- `dist` servi sur `http://127.0.0.1:4520/` (journal `.logs/serve-installation-electrique-d11.log`), PID 8358, arrêté après les mesures.

## Captures et planches

Crawl : 23 pages. Captures : 3 pages (`--nav` inclus), dossier racine `.shots-installation-electrique-d11-jury1/`.

| Page | URL | Captures | Planche | report.json |
|---|---|---|---|---|
| home | `/gabarits/installation-electrique-d11/` | `.shots-installation-electrique-d11-jury1/home/` | `.shots-installation-electrique-d11-jury1/home/planche.png` | `.shots-installation-electrique-d11-jury1/home/report.json` |
| gabarits-item | `/gabarits/installation-electrique-d11/domotique/` | `.shots-installation-electrique-d11-jury1/gabarits-item/` | `.shots-installation-electrique-d11-jury1/gabarits-item/planche.png` | `.shots-installation-electrique-d11-jury1/gabarits-item/report.json` |
| 404 | `/__shoot-missing-page-…` (page 404 du site) | `.shots-installation-electrique-d11-jury1/404/` | `.shots-installation-electrique-d11-jury1/404/planche.png` | `.shots-installation-electrique-d11-jury1/404/report.json` |

Synthèse : `.shots-installation-electrique-d11-jury1/summary.json`.

Note : les planches ont été produites avec `python3 scripts/planche.py`, mais `--colonnes 4 --largeur 480` n'ont pas été reconnus (lus comme fichiers, « ignoré »). Chaque planche est sortie à la largeur par défaut, 1920 × 5280 px, 19 images.

## Chiffres par page (report.json, summary.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast ×2) |
| LCP desktop (ms) | 360 | 128 | 148 |
| LCP mobile throttlé (ms) | 1980 | 1680 | 332 |
| CLS desktop | 0.006 | 0.004 | 0 |
| CLS mobile | 0 | 0.001 | 0 |
| Débordement horizontal | non | non | non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Focus clavier absent / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| FPS défilement desktop / mobile | 60 / 54 | 60 / 51 | 61 / 60 |
| Animation au repos | oui | non | non |
| Hauteur de page desktop (px) | 7659 | 3079 | 900 |

Réduction de mouvement : `movingReduced` false sur les trois pages. Fonts et images lourdes : page la plus lourde `/realisations/`, ~1868 KB (audit).

## Audit (`scripts/audit`, `.claude/skills/awwwards/scripts/audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/gabarits/installation-electrique-d11/services/` : phrase répétée 2 fois : « à partir de 55 € HTVA ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Journal : `.logs/installation-electrique-d11-jury1-audit.log`.
