# QA revue 1 : le-mechoui, variante portfolio (faits, sans analyse de design)

Build : `sites/le-mechoui-portfolio` → `dist/le-mechoui/portfolio/` (exit 0, 5 pages Astro, journal `.logs/le-mechoui-portfolio-revue1-build.log`).
Serveur de test : `dist/` sur `http://127.0.0.1:4501/le-mechoui/portfolio/` (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de pages, journal `.logs/le-mechoui-portfolio-revue1-shoot.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-mechoui/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/home/planche.png` |
| Carte (`/le-mechoui/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/le-mechoui-item/` (38 fichiers) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/le-mechoui-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-portfolio-revue1/404/planche.png` |

Note : la planche a été lancée avec `--colonnes 4 --largeur 480`, mais `scripts/planche.py` a ignoré ces options (« ignoré 4 », « ignoré 480 ») ; les planches sortent en 1920 × 5280 px, 19 images chacune.

Pages non capturées : `/histoire/` et `/commander/`. Le journal de `shoot.mjs` indique 3 pages capturées (accueil, carte, 404) ; l'audit a crawlé 4 pages, dont histoire et commander, mais aucune capture ni report.json n'existe pour elles.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (0 grave) | 0 (0 grave) | 1 (`color-contrast`, grave, 2 nœuds) |
| Axe : à vérifier (contrastNeedsReview) | 26 | 14 | 0 |
| Bureau : LCP / CLS | 92 ms / 0,005 | 48 ms / 0,001 | 36 ms / 0 |
| Mobile (4× CPU, 4G lent) : LCP / CLS | 1120 ms / 0,001 | 1104 ms / 0 | 232 ms / 0 |
| Mobile : chargement (load) | 2256 ms | 2073 ms | 403 ms |
| Mobile : FPS défilement (pire image) | 60 (17 ms) | 60 (17 ms) | 61 |
| Bureau : FPS défilement (pire image) | 58 (33 ms) | 60 (17 ms) | 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments cachés (GL) | 0 | 0 | 0 |
| Texte caché (lecteur d'écran, réduit) | 1 | 0 | 0 |
| Clavier : éléments sans focus visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol : réactions (cibles) | 7 « déplace » | 1 couleur, 3 déplace, 2 pixels | 2 « aucune » |

Détail du contraste grave sur la 404 : `.kyw-footer__note` et `span`, texte #6b787d sur fond #fbfaf8, ratio 4,36:1 (minimum 4,5:1).

Note : la mesure du défilement bureau est faite en rendu logiciel headless (plancher, non représentatif). Les chiffres mobiles sont ceux qui comptent selon le rapport.

## Audit (`audit.mjs`)

- 0 FAIL, 6 WARN.
- WARN « phrase répétée 2 fois » sur les 4 pages : « Horaires à confirmer Cuisine marocaine 100 % halal Avenue des Combatta… ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/le-mechoui-portfolio/dist`, à vérifier côté serveur).
- Poids de la page la plus lourde : ~168 Ko (HTML 7, JS 74 gz, CSS 7 gz, polices 69, images 11).

## Non fait

- Aucun fichier source modifié, aucun commit.
- Pas de publication.
