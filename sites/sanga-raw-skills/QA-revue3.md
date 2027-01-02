# QA revue 3 — sanga · raw-skills

Faits extraits des captures et des rapports (`report.json`). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/sanga-raw-skills` : exit 0, 5 pages, sortie `dist/sanga/raw-skills/`.
- Serveur statique `dist` sur le port 4504, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche | Rapport |
|---|---|---|---|
| Accueil `/sanga/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/home/planche.png` (19 vignettes) | `.../home/report.json` |
| Carte `/sanga/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/sanga-item/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/sanga-item/planche.png` (19 vignettes) | `.../sanga-item/report.json` |
| 404 (sonde `__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue3/404/planche.png` (13 vignettes) | absent (sonde, pas une page du site) |

Planches générées avec `--colonnes 4 --largeur 480`. Journal de capture : `.logs/sanga-raw-skills-revue3-shoot.log`.

## Chiffres par page

| Indicateur | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 1 : `_astro/02-ramen-chashu-gyoza.DrLOFCus_eGAQ.webp` (desktop, `net::ERR_ABORTED`) | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 32) | 0 (serious 0, contrastNeedsReview 19) |
| CLS desktop / mobile | 0 / 0 | 0.001 / 0 |
| LCP desktop / mobile (ms) | 108 (img.bol__photo) / 1224 (img.bol__photo) | 84 (h1) / 1264 (img.bol__photo) |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 |
| Éléments hors flux desktop (glHidden) | aucun | aucun |
| FPS scroll desktop / mobile (worst frame ms) | 61 (17) / 61 (17) | 61 (17) / 61 (17) |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non |
| Mouvement réduit (texte caché / animé) | 1 / non | 0 / non |

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne avec 4x de ralentissement CPU et 4G lente (`mobile.throttled` = true).

## Audit (`audit.mjs`)

- Sortie : 4 pages explorées depuis `http://127.0.0.1:4504/sanga/raw-skills/`, poids de la page la plus lourde ~209 KB.
- **FAIL : 0**
- **WARN : 2**
  - `site` : no robots.txt
  - `site` : no sitemap

Journal complet : `.logs/sanga-raw-skills-revue3-audit.log`.
