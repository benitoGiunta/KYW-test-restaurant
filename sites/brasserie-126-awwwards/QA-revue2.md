# QA revue 2 — brasserie-126 (awwwards)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0 (5 pages : accueil, carte, histoire, reservation, 404).
Serveur : `dist/` sur `http://127.0.0.1:4502/brasserie-126/awwwards/`, arrêté après les captures.

Remarque de méthode : le `shoot.mjs --crawl` n'a capturé que l'accueil, la carte et la 404. Histoire et réservation ont été capturées par des passes ciblées (`--nav --out …/histoire` et `…/reservation`). Le rapport de l'audit (4 pages crawlées) couvre les 4 pages.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/brasserie-126-item/planche.png` |
| Histoire | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/histoire/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/histoire/planche.png` |
| Réservation | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/reservation/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/reservation/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-awwwards-revue2/404/planche.png` |

Rapports bruts : `report.json` dans chaque dossier.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | Histoire | Réservation | 404 |
|---|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 | 0 |
| Axe, sérieuses | 1 (label-content-name-mismatch, `.tete__marque`) | 1 (idem) | 1 (idem) | 1 (idem) | 2 (color-contrast) |
| Axe, à vérifier (contraste) | 12 | 30 | 4 | 8 | 0 |
| CLS bureau | 0 | 0 | 0 | 0 | 0 |
| CLS mobile | 0,01 | 0 | 0,006 | 0 | 0 |
| LCP bureau (ms) | 132 | 48 | 48 | 80 | 32 |
| LCP mobile (ms) | 2232 | 2072 | 1036 | 1048 | 208 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non | non / non | non / non |
| Cibles trop petites bureau | 0 | 0 | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Cibles trop petites mobile | 0 | 0 | 0 | 0 | 1 |
| Texte caché (réduit) | 0 | 0 | 0 | 0 | 0 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | false | false | false | false | false |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non | non | non |
| Clavier : arrêts de tabulation | 12 (premier : « Aller au contenu ») | — | — | — | 3 (dont « (body: focus left the page) ») |

Notes :
- Le LCP bureau est lu dans `desktop.vitals.lcpMs`, le LCP mobile dans `mobile.vitals.lcpMs`.
- Le champ `skipLinkFirst` vaut `false` sur toutes les pages, alors que le premier arrêt de tabulation de l'accueil est le lien « Aller au contenu ». Le champ n'est pas interprété ici.
- Les valeurs bureau de l'accueil et de la carte n'ont été lues que dans le rapport de l'accueil et de la carte ; les valeurs « clavier » de la carte et de la réservation n'ont pas été extraites en détail.

## Audit (audit.mjs sur l'URL de base, 4 pages crawlées)

- Lignes FAIL : 0
- Nombre de WARN : 2
  - `WARN site no robots.txt`
  - `WARN site no sitemap` (à noter : `dist/brasserie-126/awwwards/sitemap-index.xml` et `sitemap-0.xml` existent dans le build)
- Résultat : 0 FAIL, 2 WARN.

## Journaux

Build : `.logs/brasserie-126-awwwards-revue2-build.log` ; captures : `.logs/brasserie-126-awwwards-revue2-shoot*.log` ; audit : `.logs/brasserie-126-awwwards-revue2-audit.log` ; planches : `.logs/brasserie-126-awwwards-revue2-planche-*.log`.
