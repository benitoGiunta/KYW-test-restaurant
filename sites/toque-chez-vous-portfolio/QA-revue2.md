# QA revue 2 — toque-chez-vous / portfolio (faits)

Build : `scripts/q.sh toque-chez-vous-portfolio-revue2-build` exit 0 (8 pages, `dist/toque-chez-vous/portfolio/`).
Serveur local : `dist` sur 127.0.0.1:4501, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` (sortie : 3 dossiers de page, dont 1 sonde 404).
Audit : `audit.mjs http://127.0.0.1:4501/toque-chez-vous/portfolio/` (7 pages crawlées).

## Dossiers de captures et planches

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/portfolio/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/home/planche.png` |
| Menus `/menus/` (page-item) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/toque-chez-vous-item/planche.png` |
| 404 (sonde `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue2/404/planche.png` |

Note : le dossier `toque-chez-vous-item` ne contient que la page menus ; les autres pages crawlées par l'audit (agenda, chef, devis, salle, toque-box) n'ont pas de dossier de captures dans cette passe.

## Chiffres par page (report.json)

| Indicateur | Accueil | Menus | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, 2 nœuds, sérieux) |
| Axe contrastNeedsReview | 2 | 0 | 0 |
| LCP desktop (ms) | 76 | 68 | 44 |
| LCP mobile throttled (ms) | 1000 | 2352 | 240 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| Titre H1 | « Toque & Chez Vous » | « Les menus » | « Page introuvable » |

Notes du rapport (identiques sur les trois pages) : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; les mesures mobiles sont faites à 4x de ralentissement CPU, 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/toque-chez-vous/portfolio/menus/` — phrase répétée 5 fois : « Fusion : 3 services, Prestige : 4 services ».
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap`.
- Poids de la page la plus lourde : `/toque-chez-vous/portfolio/chef/` (~849 Ko ; 723 images, 56 polices, 60 Ko JS gz, 6 Ko CSS gz).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-portfolio-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-portfolio-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-portfolio-revue2-audit.log`

## Incidents d'exécution (faits)

- Le premier lancement du serveur (en arrière-plan dans un sous-shell) s'est arrêté avant les captures : première capture en `ERR_CONNECTION_REFUSED` (2 pages sans données). Relancé avec `setsid` ; la capture valide est celle décrite ci-dessus.
- Un hook de sobriété a refusé un `curl` brut ; la vérification HTTP a été refaite via `scripts/q.sh`.
- Sur la machine, une autre capture (`toque-chez-vous-awwwards-revue3`, port 4502) tournait en parallèle. Non touchée.
