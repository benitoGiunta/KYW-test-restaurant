# QA revue 1 : la-toque-noire-awwwards (faits)

Phase : test · Rôle : captures · Passe : revue1
Build : `sites/la-toque-noire-awwwards` → `dist/la-toque-noire/awwwards/` (exit 0, 5 pages Astro générées).
Serveur local : `dist` sur http://127.0.0.1:4502/la-toque-noire/awwwards/ (arrêté après les captures).
Journaux : `.logs/la-toque-noire-awwwards-revue1-{build,shoot,audit,planche-*}.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/la-toque-noire/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/la-toque-noire-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/404/planche.png` |

Remarque : l'audit indique « 4 pages crawled » ; `shoot.mjs` a produit 3 dossiers (home, la-toque-noire-item, 404) et `summary.json` ne liste que ces 3 pages. Le dossier de la page Histoire, Réservation ou autre n'est pas présent dans les captures.

Planches : 4 colonnes, 480 px de large, 19 images chacune (13 desktop + 6 mobile sur la page 404 ; même total pour les deux autres). Résumé global : `/home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-revue1/summary.json`.

## Chiffres par page (source : report.json et summary.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast` x2, serious) |
| Nœuds axe non conformes | — | — | `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Contrastes à vérifier (axe needs review) | 9 | 16 | 0 |
| CLS desktop | 0,01 | 0,003 | 0 |
| CLS mobile | 0 | 0,003 | 0 |
| LCP desktop (ms) | 52 | 72 | 40 |
| LCP mobile (ms) | 1028 | 1032 | 212 |
| Load mobile (ms) | 1813 | 1772 | 417 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte caché en reduced motion | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Stabilisation du hero (ms) | 2238 | 2237 | 2198 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Clavier bloqué | non | non | non |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Hover : cible sans changement | 0 | 0 | 2 |
| Hover : information par la couleur seule | 1 (`+32 81 30 87 05`, h-04) | 0 | 0 |
| Mouvement persistant (idleMotion) | oui | non | non |

Notes du rapport (identiques sur les 3 pages) : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, non représentatif) ; les mesures mobiles sont faites à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- Poids de la page la plus lourde (`/carte/`) : ~157 KB ; HTML 5, JS 60 (gz), CSS 6 (gz), polices 75, images 11.
