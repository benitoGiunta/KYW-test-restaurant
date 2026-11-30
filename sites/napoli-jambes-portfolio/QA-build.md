# QA build : napoli-jambes / portfolio

Passe : build, phase test. Agent : captures. Serveur statique `dist/` sur 127.0.0.1:4501 (arrêté après usage).

## Build

- Commande : `node scripts/build-site.mjs sites/napoli-jambes-portfolio` (via q.sh), exit 0.
- Sortie : `dist/napoli-jambes/portfolio/`, 5 pages (404, index, carte, commander, la-maison), sitemap-index.xml créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/napoli-jambes-portfolio-build-build.log`

## Captures et planches

Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers (le crawl de shoot n'a pas suivi `carte/`, `commander/`, `la-maison/`, que l'audit a crawlés).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/napoli-jambes/portfolio/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/home/` (38 fichiers) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/home/planche.png` |
| Fiche `/napoli-jambes/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/napoli-jambes-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/napoli-jambes-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-build/404/planche.png` |

Note : `planche.py` a été appelé avec `--colonnes 4 --largeur 480`, mais ces options n'ont pas été reconnues (elles ont été lues comme des fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été générées avec les valeurs par défaut : 1920 x 5280 px, 19 images chacune.

## Chiffres des report.json

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious / contrastNeedsReview) | LCP bureau (ms, élément) | LCP mobile (ms, élément) | CLS bureau / mobile | Débordement X bureau / mobile | Petites cibles bureau / mobile | Clavier : arrêts, piège, focus invisible, skip link |
|---|---|---|---|---|---|---|---|---|---|
| 404 | 0 | 0 | 1 / 1 / 0 | 40 (p) | 236 (p) | 0 / 0 | non / non | 1 / 1 | 3 arrêts, pas de piège, 0 focus invisible, skip link premier : non |
| Accueil | 0 | 0 | 0 / 0 / 41 | 84 (span.loader__name) | 1052 (p.hero__baseline) | 0.001 / 0.001 | non / non | 0 / 0 | 12 arrêts, pas de piège, 0 focus invisible, skip link premier : non |
| Fiche carte | 0 | 0 | 0 / 0 / 14 | 160 (span.loader__name) | 1072 (p.lead) | 0 / 0 | non / non | 0 / 0 | 12 arrêts, pas de piège, 0 focus invisible, skip link premier : non |

Détails utiles :
- 404 : une violation axe `color-contrast` (impact serious), 2 nœuds.
- Temps de chargement (loadMs) bureau / mobile : 404 23 / 411 ms ; accueil 166 / 2153 ms ; fiche 125 / 2140 ms.
- FPS de défilement bureau : 60 fps sur les trois pages (pire trame 17 ms).
- Éléments hors champ (offenders) : 0 sur les trois pages, bureau et mobile.

## Audit (`audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/napoli-jambes-portfolio-build-audit.log`
- Résultat : 4 pages crawlées, **0 FAIL, 35 WARN**.
- Avertissements notables : pas de sitemap (`site`) ; image `/napoli-jambes/portfolio/photos/pizzas-four.webp` de 518 Ko sur la page la-maison (compression AVIF/WebP suggérée). Poids de la page la plus lourde : environ 922 Ko (images 758 Ko, polices 88 Ko, JS 62 Ko gz, CSS 7 Ko gz).
- Le premier audit (lancé avant le démarrage du serveur) a donné 2 FAIL, ce qui vient de l'absence du serveur (connexion refusée) et non du site.

## Incidents d'exécution

- Le premier enchaînement (serveur lancé avec `&` dans la même commande que les captures) n'a pas démarré le serveur : la commande a été refusée par le hook sur `curl -s -o`, ce qui a bloqué tout l'appel. Le serveur a ensuite été lancé seul (nohup, PID dans `.logs/serve-portfolio.pid`), puis les captures ont été relancées.
- Un processus de capture d'un autre agent (`napoli-jambes-legacy`, port 4503) tournait en parallèle ; il n'a pas été touché.
