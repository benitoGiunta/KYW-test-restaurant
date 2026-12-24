# QA revue 2 : evrard-avocat-portfolio (faits)

Build : `dist/evrard-avocat/portfolio/` (18 pages, `scripts/build-site.mjs`, exit 0).
Serveur local : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après captures.
Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers (home, evrard-avocat-item, 404). L'audit a crawlé 17 pages : les autres types de page ne sont pas capturés.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/evrard-avocat/portfolio/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/home/planche.png` |
| Item `/matieres/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/evrard-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/evrard-avocat-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-revue2/404/planche.png` |

Les planches ont été générées avec `--colonnes 4 --largeur 480` (1920 px de large). `planche.py` affiche « ignoré 4 » et « ignoré 480 » : ses valeurs d'options sont aussi lues comme fichiers. Les images sont bien prises en compte, l'avertissement est sans effet.

## Chiffres (report.json)

| Mesure | Accueil | Item /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 45 | 19 | 0 |
| LCP bureau / mobile | 84 ms / 1056 ms | 72 ms / 1032 ms | 36 ms / 212 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés WebGL bureau / mobile | 0 / 0 | 0 / 0 | n.d. |
| Offenders bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : `skipLinkFirst` | false | false | n.d. |

Notes :
- Accueil, bureau : `loaderMs` null, `loadMs` 117 ms, `settledMs` 2380 ms. Mobile : `loadMs` 2624 ms, `settledMs` 4607 ms (4x CPU, 4G lent).
- Accueil, FPS de défilement bureau 60 (headless, software GPU, plancher seulement). Mobile non mesuré dans cette lecture.
- `skipLinkFirst` vaut `false` alors que la première arrêt clavier est « Aller au contenu ». Champ tel quel, à vérifier si besoin.

## Audit (`audit.mjs`, 17 pages crawlées)

- Plus lourde page : `/evrard-avocat/portfolio/victimes/`, ~258 Ko (HTML 4, JS 5 gz, CSS 5 gz, polices 113, images 131).
- Résultat : **0 FAIL, 4 WARN**.
  - WARN `/evrard-avocat/portfolio/` : phrase répétée 9 fois, « Ouvrir la page de cette situation ».
  - WARN `/evrard-avocat/portfolio/` : phrase répétée 2 fois, « Le cabinet vous accompagne à travers les étapes de l’indemnisation, po… ».
  - WARN site : pas de `robots.txt`.
  - WARN site : pas de `sitemap` (le build crée pourtant `sitemap-index.xml` dans `dist/`).

## Log

- Journal build : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-portfolio-revue2-build.log`
- Journal captures : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-portfolio-revue2-shoot.log`
- Journal audit : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-portfolio-revue2-audit.log`
