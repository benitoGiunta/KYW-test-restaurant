# QA build : lunch-garden-awwwards (faits)

Build : `sites/lunch-garden-awwwards` → `dist/lunch-garden/awwwards/`, exit 0, 5 pages construites.
Serveur de test : `dist` sur 127.0.0.1:4502 (arrêté après usage).
Journaux : `.logs/lunch-garden-awwwards-build-*.log`.

## Captures et planches

| Page (dossier de captures) | Planche | URL shootée |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/home/planche.png` (dossier : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/home/`) | `/lunch-garden/awwwards/` |
| lunch-garden-item (carte) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/lunch-garden-item/planche.png` (dossier : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/lunch-garden-item/`) | `/lunch-garden/awwwards/carte/` |
| 404 | `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/404/planche.png` (dossier : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/404/`) | `/__shoot-missing-page-…` (page 404) |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-build/summary.json`.
Écart à noter : le crawl de l'audit trouve 4 pages (`/`, `/carte/`, `/histoire/`, `/reservation/`), alors que le shoot n'en couvre que 3 (`home`, `carte`, `404`). Les pages `/histoire/` et `/reservation/` n'ont pas de captures ni de report.json dans ce passage.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Needs review contraste (axe) | 38 | 36 | 0 |
| LCP desktop (ms) | 116 (img) | 492 (p.entree__texte) | 28 (p) |
| LCP mobile (ms, throttled) | 1268 (img) | 2228 (p.entree__texte) | 216 (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,073 | 0,001 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survols testés (cibles) | 7 | 6 | 2 |

Notes de mesure du report : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN. Pages crawlées : 4. Poids de la page la plus lourde (`/lunch-garden/awwwards/`) : ~390 KB ; HTML 5, JS 61 (gz), CSS 6 (gz), fonts 37, images 282.

Lignes WARN :
- `/lunch-garden/awwwards/` : phrase répétée 2 fois « 8 h 30 21 h 30 »
- `/lunch-garden/awwwards/carte/` : idem
- `/lunch-garden/awwwards/histoire/` : idem
- `/lunch-garden/awwwards/reservation/` : idem
- site : pas de robots.txt
- site : pas de sitemap

Lignes FAIL : aucune.

Journal de l'audit : `.logs/lunch-garden-awwwards-build-audit.log`.
