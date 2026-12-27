# QA revue 2 : panorama-citadelle-raw-skills (faits)

Site : `sites/panorama-citadelle-raw-skills/` (build OK, exit 0, 5 pages construites). Serveur local `dist/` sur le port 4504, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/panorama-citadelle/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`, dossier `panorama-citadelle-item`) | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/panorama-citadelle-item/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/panorama-citadelle-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue2/404/planche.png` |

Limites de la capture : `shoot.mjs --crawl` n'a produit que 3 dossiers (accueil, carte, 404). Les pages `/lieu/` et `/infos/` n'ont pas de dossier de captures, alors que l'audit en a crawlé 4 (accueil, carte, infos, lieu). Les planches ont été produites avec `planche.py` ; ses options `--colonnes` et `--largeur` ont été lues comme des fichiers (message « ignoré »), la planche résultante fait 1920 x 5280 px pour 19 images.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux) |
| Contrastes à vérifier (axe) | 33 | 161 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 132 / 872 | 88 / 904 | 40 / 236 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 1 / 1 | 1 / 1 | 1 / 1 |
| Éléments cachés (glHidden) bureau / mobile | 0 / 0 | 0 / 0 | 0 |
| FPS défilement bureau / mobile | 59 / 60 | 60 / 61 | 60 / 61 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : `skipLinkFirst` | false | false | false |

Notes sur le clavier : sur l'accueil et la carte, le premier arrêt est le lien « Aller au contenu ». Sur la 404, le parcours ne compte que 2 arrêts (« la page d'accueil », « Réalisé par ») puis le focus quitte la page. Le champ `skipLinkFirst` vaut false sur les trois pages alors que le lien d'évitement est présent en premier arrêt : le drapeau n'est pas interprété ici.

Cible tactile petite signalée sur les trois pages : `081 84 11 34 98x17` (texte du bas de page, mesuré à 98 x 17 px).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
  - `/panorama-citadelle/raw-skills/infos/` : image de 513 KB (`07-facade-pavillon`), compression AVIF/WebP suggérée
- Page la plus lourde : `/panorama-citadelle/raw-skills/lieu/`, environ 1213 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 36, images 1165 KB)
- Pages crawlées : 4

Note : `robots.txt` et `sitemap` sont signalés absents par l'audit alors que le build a produit `sitemap-index.xml` dans `sites/panorama-citadelle-raw-skills/dist`. Le contrôle ne vise que la racine du site servi.
