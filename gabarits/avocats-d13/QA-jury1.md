# QA jury 1 : gabarits/avocats-d13

Build : `scripts/q.sh avocats-d13-jury1-build` exit 0 (journal `.logs/avocats-d13-jury1-build.log`), 17 pages, `dist/gabarits/avocats-d13/`.
Serveur : `serve.mjs dist --port 4524`, HTTP 200 sur `/gabarits/avocats-d13/`, arrêté ensuite.
Shoot : `.logs/avocats-d13-jury1-shoot.log`. Audit : `.logs/avocats-d13-jury1-audit.log`. Audit crawl : 16 pages.

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| accueil `/gabarits/avocats-d13/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/home/planche.png` |
| `/gabarits/avocats-d13/avocats/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/gabarits-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/gabarits-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-d13-jury1/404/planche.png` |

Les planches sont 1920 × 5280 px, 19 images chacune. Le script `scripts/planche.py` ignore `--colonnes 4 --largeur 480` : ses options sont lues par un `zip` sur les paires d'arguments, et les valeurs `4` et `480` sont traitées comme des fichiers (lignes « ignoré » dans le journal). Les planches sont donc à la largeur par défaut.

## Chiffres des report.json

| Mesure | accueil | avocats/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : color-contrast ×2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop (ms) | 148 | 132 | 40 |
| LCP mobile (ms) | 1072 | 960 | 232 |
| CLS desktop | 0,007 | 0 | 0 |
| CLS mobile | 0,002 | 0,002 | 0 |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 8 | 1 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Survol changement couleur seule | 2 | 0 | 0 |
| FPS scroll desktop / mobile | 54 / 49 | 60 / 60 | 60 / 60 |
| Mouvement en réduit | non | non | non |

Lien d'accueil `d-01-hero` : `settledMs` 2506 ms, mouvement d'idle absent.

## Audit (scripts/audit.mjs)

- FAIL : 0
- WARN : 85 au total, dont 82 « sentence repeated 2x » (phrases répétées dans les pages, d'après les lignes vues : `matieres/bail-voisinage/` et `matieres/famille/`), 1 « title is 85 chars (keep <= 70) » (`/gabarits/avocats-d13/matieres/entreprises/`), 1 « no robots.txt », 1 « no sitemap ».
- Poids de la page la plus lourde : ~270 KB (`/gabarits/avocats-d13/`).
