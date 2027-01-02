# QA revue 3 : incorrect / raw-skills (faits)

Build : `scripts/q.sh incorrect-raw-skills-revue3-build` : exit 0, 5 pages, dist `dist/incorrect/raw-skills/`.
Serveur local : `dist` sur `http://127.0.0.1:4504/incorrect/raw-skills/` (arrêté après les mesures).
Journaux : `.logs/incorrect-raw-skills-revue3-{build,shoot,audit,planche-*}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/incorrect/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/home/planche.png` |
| Carte `/incorrect/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/incorrect-item/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/incorrect-item/planche.png` |
| Page inexistante (sonde 404 du crawl, URL `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-revue3/404/planche.png` |

Remarque : `planche.py` a signalé `ignoré 4 [Errno 2]` pour chaque dossier (l'argument `4` de `--colonnes` est lu comme fichier). Les trois planches ont été écrites.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 26 | 26 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 124 | 72 | 36 |
| LCP mobile (ms, throttlé) | 1528 | 1172 | 232 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (bureau) | 1 (`081 13 85 61 122x22`) | 1 (même) | 1 (`la page d'accueil 128x20`) |
| Éléments cachés (GL) bureau | 0 | 0 | 0 |
| FPS défilement bureau / mobile | 60 / 61 | 60 / 60 | 61 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / mouvement actif | 0 / non | 0 / non | 0 / non |

Le sommaire (`summary.json`) donne aussi : `noHoverChange` = 0 pour l'accueil et la carte, `overflow` = false, `idleMotion` = false.

Note : la sonde 404 a une seule cible tactile petite et pas de lien d'évitement ; la page ne comporte que 3 arrêts clavier.

## Audit (audit.mjs)

- Crawl : 4 pages (journal `.logs/incorrect-raw-skills-revue3-audit.log`).
- Plus lourde page : `/incorrect/raw-skills/`, environ 426 Ko ; html 45, JS 1 (gz), CSS 5 (gz), polices 28, images 347.
- Résultat : **0 FAIL, 2 WARN**.
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap` (le build a pourtant produit `sitemap-index.xml` dans `dist`).

## Lignes FAIL

Aucune.
