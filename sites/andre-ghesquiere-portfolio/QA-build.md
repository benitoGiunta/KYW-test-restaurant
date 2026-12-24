# QA build : andre-ghesquiere / portfolio (faits, sans analyse de design)

Serveur local : `dist/` sur http://127.0.0.1:5435/ (arrêté après les captures). Journaux dans `.logs/andre-ghesquiere-portfolio-build-*.log`.

## Build

- `scripts/build-site.mjs sites/andre-ghesquiere-portfolio` : exit 0, 6 pages construites (`404.html`, `avocats/`, `contact/`, `index.html`, `matieres/`, `mentions/`), sortie dans `dist/andre-ghesquiere/portfolio/`.

## Pages capturées

| Page | Dossier de captures | Planche | Rapport |
|---|---|---|---|
| Accueil `/andre-ghesquiere/portfolio/` | `.shots-andre-ghesquiere-portfolio-build/home/` | `.shots-andre-ghesquiere-portfolio-build/home/planche.png` | `.../home/report.json` |
| Matières `/matieres/` | `.shots-andre-ghesquiere-portfolio-build/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-portfolio-build/andre-ghesquiere-item/planche.png` | `.../andre-ghesquiere-item/report.json` |
| 404 racine de `dist/` (non retenue, voir ci-dessous) | `.shots-andre-ghesquiere-portfolio-build/404/` | `.shots-andre-ghesquiere-portfolio-build/404/planche.png` | `.../404/report.json` |
| 404 du site `/404.html` | `.shots-andre-ghesquiere-portfolio-build/404-site/` | `.shots-andre-ghesquiere-portfolio-build/404-site/planche.png` | `.../404-site/report.json` |

Note : la 404 du crawl (`/__shoot-missing-page-…`) correspond à la racine de `dist/`, pas au site ; elle est listée ici sans être comptée comme page du site.

Les planches ont été générées avec `--colonnes 4 --largeur 480`, mais `planche.py` a signalé ces deux arguments comme « ignorés » (journal `.logs/andre-ghesquiere-portfolio-build-planche.log`) ; les planches font 1920 px de large (accueil, matières, 404 racine : 19 images ; 404 du site : 14 images).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement horizontal | Cibles trop petites | Éléments cachés (WebGL) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 108 / 1000 | 0 / 0 | non / non | 0 / 0 | aucun |
| Matières | 0 | 0 | 0 | 80 / 960 | 0 / 0 | non / non | 0 / 0 | aucun |
| 404 racine | 0 | 0 | 0 | 32 / 216 | 0 / 0 | non / non | 1 / 1 | aucun |
| 404 du site | 0 | 0 | 0 | 108 / 1004 | 0 / 0 | non / non | 0 / 0 | aucun |

- Défilement desktop : 60 fps, pire trame 17 ms (accueil et matières) ; mobile : 60 fps, pire trame 17 ms (accueil et matières).
- Temps de chargement (loadMs) desktop / mobile : accueil 88 / 2130 ms ; matières 111 / 1725 ms ; 404 du site 143 / 1817 ms.
- Éléments LCP : accueil desktop `span.empile__mot`, mobile `h1` ; matières et 404 : voir report.json.
- Décompte de la section clavier : 5 entrées par page (liste `stops` : « Aller au contenu », logo, Matières, Avocats, Contact, numéros de téléphone, boutons et liens de la page).
- Survol : 5 à 7 cibles par page, réactions relevées dans `hover.targets[]` (couleur, fond, bordure, pixels, aucune).
- Cible trop petite sur la 404 racine : « la page d'accueil 128x20 » (desktop et mobile).

## Audit (`.logs/andre-ghesquiere-portfolio-build-audit.log`)

- 5 pages explorées depuis la racine du site.
- FAIL : 0.
- WARN : 2 (« no robots.txt », « no sitemap »). Le fichier `dist/andre-ghesquiere/portfolio/robots.txt` et `sitemap-index.xml` existent pourtant dans `dist/` : le contrôle de l'audit ne les a pas trouvés à la racine testée.
- Poids de la page la plus lourde : accueil, environ 689 Ko (HTML 4, JS 60 gz, CSS 6 gz, polices 95, images 525).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh andre-ghesquiere portfolio`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Liens externes : `https://avocats.be/aide-juridique` 200, `https://avocats.be/deontologie` 200, `https://avocats.be/trouver-une-avocate` 200.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/andre-ghesquiere/portfolio/404.html`.

## Pages non capturées par le crawl

- `/avocats/` (sources `sites/andre-ghesquiere-portfolio/src/pages/avocats.astro`)
- `/contact/` (`src/pages/contact.astro`)
- `/mentions/` (`src/pages/mentions.astro`)

Ces trois pages restent à capturer par l'agent suivant.
