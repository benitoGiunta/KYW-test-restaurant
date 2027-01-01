# QA build : pizza-mania-florennes / raw-skills

Étape : build, captures, audit (phase test). Faits seulement, sans analyse de design.

## Build

- Commande : `node scripts/build-site.mjs sites/pizza-mania-florennes-raw-skills` : exit 0.
- Sortie : `dist/pizza-mania-florennes/raw-skills/` (5 pages : 404, carte, index, infos, maison).
- Serveur local : `dist` sur le port 4504, arrêté après les captures. Journal : `.logs/serve-raw-skills.log`.

## Pages et captures

Dossier de captures racine : `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-build/`

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| home | `/pizza-mania-florennes/raw-skills/` | `.shots-pizza-mania-florennes-raw-skills-build/home/` | `.shots-pizza-mania-florennes-raw-skills-build/home/planche.png` |
| pizza-mania-florennes-item (carte) | `/pizza-mania-florennes/raw-skills/carte/` | `.shots-pizza-mania-florennes-raw-skills-build/pizza-mania-florennes-item/` | `.shots-pizza-mania-florennes-raw-skills-build/pizza-mania-florennes-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-pizza-mania-florennes-raw-skills-build/404/` | `.shots-pizza-mania-florennes-raw-skills-build/404/planche.png` |

Le crawl a trouvé 3 pages à capturer (le script d'audit en compte 4 : voir section audit).

## Chiffres par page (report.json)

| Indicateur | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Contrastes à vérifier (axe) | 18 | 90 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 372 | 60 | 24 |
| LCP mobile (ms) | 1240 (`div.scene__texte`) | 948 (`p.ouverture__chapeau`) | 212 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte, mode réduit) | 1 | 0 | 0 |
| Cibles tactiles petites (bureau) | 1 | 1 | 1 |
| Arrêts clavier (Tab) | 12 | 12 | 3 |
| FPS défilement bureau / mobile | 61 / 60 | voir report.json | voir report.json |

Notes : FPS bureau mesuré en headless sur GPU logiciel (plancher seulement). Mobile : ralentissement CPU 4x, slow 4G.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN : `site` « no robots.txt » ; `site` « no sitemap ».
- Pages crawlées : 4 (`http://127.0.0.1:4504/pizza-mania-florennes/raw-skills/`).
- Page la plus lourde : `/pizza-mania-florennes/raw-skills/carte/`, environ 86 Ko ; HTML 15, JS 1 (gz), CSS 6 (gz), polices 53, images 11.

## Journaux

- `.logs/pizza-mania-florennes-raw-skills-build-build.log`
- `.logs/pizza-mania-florennes-raw-skills-build-shoot.log`
- `.logs/pizza-mania-florennes-raw-skills-build-audit.log`
