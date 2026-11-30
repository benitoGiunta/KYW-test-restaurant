# QA revue3 — bayti / awwwards (phase test, rôle captures)

Build : OK (5 pages, dist/bayti/awwwards/). Crawl shoot.mjs --crawl --nav : INTERROMPU (blocage sur /bayti/awwwards/carte/ après ~20 min sans progression, processus tué) ; seules les pages home, 404 et carte ont été ouvertes, 2 rapports produits (home, 404) et un dossier carte sans report.json.

## Page : 404
- Dossier de captures : /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue3/404/
- Planche : absente (pas de report/captures complètes)
- Pas de report.json

## Page : bayti-item
- Dossier de captures : /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue3/bayti-item/
- Planche : absente (pas de report/captures complètes)
- Pas de report.json

## Page : home
- Dossier de captures : /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue3/home/
- Planche : /home/user/KYW-test-restaurant/.shots-bayti-awwwards-revue3/home/planche.png
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0, contraste à revoir 13)
- CLS : 0.019 desktop / 0.02 mobile
- LCP : 104 ms desktop / 1944 ms mobile (mobile throttled)
- Débordement horizontal : desktop false, mobile false ; éléments en débordement : 0 / 0
- Cibles tactiles petites : 0 / 0
- FPS défilement desktop : 60
- Clavier : voir report.json (champ keyboard.stops)

## Audit (audit.mjs)
- Résultat : 0 FAIL, 3 WARN (4 pages crawlées)
- WARN  /bayti/awwwards/reservation/  sentence repeated 2x: "Comptoir 11 h à 19 h Restaurant 18 h à 21 h"
- WARN  site                          no robots.txt
- WARN  site                          no sitemap
