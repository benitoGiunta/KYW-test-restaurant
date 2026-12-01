# QA revue 2 — pizzeria-roma / awwwards

Faits relevés après `build:site` (dossier `dist/pizzeria-roma/awwwards/`), serveur statique sur 127.0.0.1:4502, Chromium Playwright. Pas d'analyse de design.

## Build

- `scripts/q.sh pizzeria-roma-awwwards-revue2-build` : exit 0, 5 pages construites (journal `.logs/pizzeria-roma-awwwards-revue2-build.log`).

## Captures

Dossiers et planches (`planche.png`, 4 colonnes, 480 px) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/pizzeria-roma/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/home/planche.png` |
| Carte (`/pizzeria-roma/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue2/404/planche.png` |

Note : la première passe de `shoot.mjs` a échoué (`ERR_CONNECTION_REFUSED`) parce que le serveur s'était arrêté ; elle a été relancée après redémarrage du serveur. Les captures ci-dessus viennent de la seconde passe.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau | 0 | 0,002 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP bureau (ms) | 68 (img.cadran__img) | 368 | 36 |
| LCP mobile (ms) | 948 | 1880 | 208 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments hors cible (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments en débordement (offenders) | 0 | 0 | 0 |
| Éléments de titre h1 | 1 | — | — |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Lien d'évitement en premier | non | non | non |

Notes :
- Les FPS bureau viennent d'un rendu logiciel headless (rapport : à traiter comme un plancher). Le GL est désactivé sur les trois pages (`glOn: false`).
- Les mesures mobiles sont faites en throttling 4x CPU et 4G lente, selon le rapport.
- Le lien d'évitement « Aller au contenu » est présent dans la séquence de focus de l'accueil et de la carte, mais le champ `skipLinkFirst` reste à `false` dans le rapport.

## Audit (`audit.mjs`)

Journal : `.logs/pizzeria-roma-awwwards-revue2-audit.log`.

- Verdict : **0 FAIL, 3 WARN**.
- WARN 1 : `/pizzeria-roma/awwwards/reservation/` — phrase répétée 2 fois : « 11 h 30 à 14 h et 18 h à 22 h ».
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap`.
- Crawl : 4 pages. Page la plus lourde : `/pizzeria-roma/awwwards/carte/`, environ 322 Ko (HTML 6, JS 61 gz, CSS 6 gz, polices 54, images 196).

## Fichiers produits

- `/home/user/KYW-test-restaurant/sites/pizzeria-roma-awwwards/QA-revue2.md` (ce fichier)
- Journaux : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-awwwards-revue2-{build,shoot,audit,planche-*}.log`
- Aucun fichier source modifié, aucun commit.
