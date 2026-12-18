# QA revue 1 : eau-vive-profondeville / awwwards

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.
Build : `dist/eau-vive-profondeville/awwwards/` (5 pages construites, exit 0).
Serveur de test : `dist/` servi sur `127.0.0.1:4502` (arrêté après les captures).
Audit : 4 pages explorées par le crawl de l'audit.

## Pages capturées

Le crawl de `shoot.mjs` a produit 3 dossiers. Le lancement de `--crawl` a aussi tenté une page 404 de contrôle.

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/eau-vive-profondeville/awwwards/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/home/planche.png` |
| Carte (`carte/`) | `/eau-vive-profondeville/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/eau-vive-profondeville-item/planche.png` |
| 404 (page introuvable) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-revue1/404/planche.png` |

Les dossiers de captures contiennent `report.json` et `summary.json`.
Planches : 19 vignettes pour l'accueil, 19 pour la carte, 13 pour la 404.
Les options `--colonnes 4 --largeur 480` ont été passées à `planche.py` sans effet visible : le script les a lues comme fichiers (« ignoré 4 », « ignoré 480 »). Les planches sortent en 1920 px de large.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (`color-contrast`, grave) |
| Violations axe graves (`serious`) | 0 | 0 | 1 |
| Contrastes « à vérifier » (axe) | 24 | 17 | 0 |
| CLS bureau | 0 | 0,001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP bureau | 72 ms (img) | 48 ms (p.entete__chapeau) | 28 ms (p) |
| LCP mobile (throttle) | 1216 ms (img) | 888 ms (p.entete__chapeau) | 224 ms (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Hauteur de page bureau / mobile | 7574 / 5816 px | 7648 / 5709 px | 900 / 844 px |
| Éléments cachés (WebGL masqué) | aucun | aucun | aucun |
| Cibles tactiles trop petites | aucune (bureau et mobile) | aucune | 1 (« la page d'accueil » 128×20) |
| Clavier : focus invisible | aucun | aucun | aucun |
| Clavier : focus perdu / bloqué | non / non | non / non | « body : focus left the page » / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement en préférence réduite | `hiddenText` 0, pas de mouvement | voir report.json | `moving` faux |

Notes :
- Accueil, bureau : FPS défilement 60, pire trame 17 ms. Idem sur la carte et la 404.
- Les LCP et CLS sont mesurés sur des captures locales, FPS bureau tournant en headless logiciel (note du report).
- Lien d'évitement : le champ `keyboard.skipLinkFirst` vaut faux sur l'accueil et la carte, alors que la liste `keyboard.stops` commence par un lien « Aller au contenu ». Les deux champs ne concordent pas ; non tranché ici.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build génère `sitemap-index.xml` dans `dist/`, le contrôle cherche un `sitemap` au chemin attendu.)

Poids le plus lourd : `/eau-vive-profondeville/awwwards/histoire/` (~1170 Ko ; 5 HTML, JS 61 Ko gz, CSS 6 Ko gz, polices 79, images 1019).

## Lignes FAIL

Aucune.
