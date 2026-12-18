# QA revue 1 : grains-de-folie-portfolio (faits)

Build : `dist/grains-de-folie/portfolio/` (7 pages, build OK, exit 0).
Serveur local : `http://127.0.0.1:4501/grains-de-folie/portfolio/` (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/` (3 dossiers de pages capturées sur 6 explorées).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/grains-de-folie/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/home/planche.png` |
| Formules (`/grains-de-folie/portfolio/formules/`, dossier `grains-de-folie-item`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/grains-de-folie-item/planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue1/404/planche.png` |

Le crawl de l'audit a exploré 6 pages (`salles`, `maison`, `formules`, etc.) ; les captures ne couvrent que les 3 dossiers ci-dessus.

## Chiffres par page (extraits des report.json)

| Mesure | Accueil | Formules | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations (sérieuses) | 0 (0) | 0 (0) | 1 (1) : `color-contrast`, 2 nœuds, `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| Axe : contraste à revoir | 3 | 0 | 0 |
| LCP bureau (ms) | 96 | 56 | 44 |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms) | 1020 | 984 | 224 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Petites cibles bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil` 128x20) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : nombre d'arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus bloqué | non | oui | non |
| Chargement mobile, stabilisation (ms) | 6803 | 6492 | 2365 |

Notes :
- Sur la page Formules, le report signale un focus bloqué au clavier (`keyboard.stuck = true`). Les arrêts relevés commencent par « Aller au contenu » puis le logo.
- Le FPS bureau est mesuré en rendu logiciel sans GPU ; c'est un plancher.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`.
- WARN site : `no sitemap` (le build indique avoir créé `sitemap-index.xml` ; le contrôle ne trouve pas de sitemap à l'URL servie, non vérifié plus avant).
- Aucun FAIL.

## Pièges relevés

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers : il imprime « ignoré 4 » et « ignoré 480 ». Les planches sont générées tout de même en 4 colonnes de 480 px (1920 px de large), donc l'effet est correct, mais le message est trompeur.
- Le serveur lancé en arrière-plan dans un sous-shell s'est arrêté ; il a fallu le relancer avec `nohup setsid` pour que les captures aboutissent.
- Un hook refuse `curl -s -o` hors enveloppe `q.sh` (règle de sobriété n° 8).
- Le contrôle `audit.mjs` tourne en plus de `shoot.mjs` dans la même commande : au-delà de 120 s, la commande passe en arrière-plan. Le journal est complet dans `.logs/grains-de-folie-portfolio-revue1-audit.log`.
