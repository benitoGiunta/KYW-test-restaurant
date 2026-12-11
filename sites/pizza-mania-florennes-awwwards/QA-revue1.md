# QA revue 1 — pizza-mania-florennes-awwwards (captures)

Build : `scripts/q.sh pizza-mania-florennes-awwwards-revue1-build` → exit 0, 5 pages, `dist/pizza-mania-florennes/awwwards/`.
Serveur local : port 4502 (arrêté après les captures). Shoot : `--crawl --nav`, sortie `.shots-pizza-mania-florennes-awwwards-revue1/`.

## Pages capturées (3 dossiers)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/pizza-mania-florennes/awwwards/`) | `.shots-pizza-mania-florennes-awwwards-revue1/home/` | `.shots-pizza-mania-florennes-awwwards-revue1/home/planche.png` |
| Carte (`/carte/`) | `.shots-pizza-mania-florennes-awwwards-revue1/pizza-mania-florennes-item/` | `.shots-pizza-mania-florennes-awwwards-revue1/pizza-mania-florennes-item/planche.png` |
| 404 | `.shots-pizza-mania-florennes-awwwards-revue1/404/` | `.shots-pizza-mania-florennes-awwwards-revue1/404/planche.png` |

Note : l'audit crawle 4 pages (`a-propos`, `reservation` non capturées par `shoot.mjs --crawl`, qui ne shoote qu'une page par type). Les planches ont été produites sans les options `--colonnes`/`--largeur` (ignorées par `planche.py` dans cette invocation) : 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console / pages (`errors`) | 0 | 0 | 0 |
| Requêtes en échec (`failed`) | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastes à revoir | 27 | 235 | 0 |
| LCP desktop (ms) | 160 | 96 | 40 |
| CLS desktop | 0 | 0 | 0 |
| Débordement horizontal desktop | non | non | non |
| Éléments hors écran (offenders) desktop | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| LCP mobile (ms, throttled) | 1240 | 1140 | 244 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal mobile | non | non | non |
| Cibles tactiles trop petites mobile | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | — / 60 |
| Stabilisation du premier écran (settledMs desktop) | 2380 | 2377 | 2145 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Survol : cibles testées (réaction) | 7 (moves 2, pixels 5) | 7 (color 1, moves 2, none 1, pixels 3) | 2 (none 2) |
| Mouvement réduit : texte caché / écran animé | 0 / non | 0 / non | 0 / non |

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » sur le site)
- Pages crawlées : 4 ; page la plus lourde : `/a-propos/` (~263 Ko ; HTML 3, JS 61 gz, CSS 6 gz, polices 172, images 21)
- Résumé : 0 FAIL, 2 WARN

Journaux : `.logs/pizza-mania-florennes-awwwards-revue1-{build,shoot,audit,planche-*}.log`.
