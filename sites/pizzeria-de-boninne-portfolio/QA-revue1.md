# QA revue 1 : pizzeria-de-boninne, variante portfolio

Faits seulement (build, captures, audit). Serveur local : `dist/` sur 127.0.0.1:4501, arrêté après usage.

## Build

- `scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` : exit 0, 7 pages construites, `sitemap-index.xml` créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-de-boninne-portfolio-revue1-build.log`

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-revue1/`

| Page | Dossier | Planche | Captures |
|---|---|---|---|
| Accueil `/pizzeria-de-boninne/portfolio/` | `.../home/` | `.../home/planche.png` | 13 desktop, 6 mobile |
| Carte `/carte/` (dossier `pizzeria-de-boninne-item`) | `.../pizzeria-de-boninne-item/` | `.../pizzeria-de-boninne-item/planche.png` | 13 desktop, 6 mobile |
| 404 (`/__shoot-missing-page-…`) | `.../404/` | `.../404/planche.png` | 13 desktop, 6 mobile |

- Le shoot indique « 3 pages shot ». Les pages histoire, terrasse, emporter et réservation n'ont pas de dossier de captures.
- Planches : 1920 x 5280 px, 19 images chacune, 4 colonnes de 480 px.
- `planche.py` affiche « ignoré 4 » et « ignoré 480 ». Ce sont les valeurs de `--colonnes` et `--largeur` lues comme fichiers. Sans effet sur la planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious, 2 nœuds) |
| contrastNeedsReview | 27 | 17 | 0 |
| CLS desktop / mobile | 0,021 / 0,008 | 0,004 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 104 / 1124 | 76 / 1092 | 36 / 248 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survols testés | 5 | 5 | 5 |

Notes de mesure du rapport : FPS desktop mesurés sur GPU logiciel (plancher), mobile à 4x de ralentissement CPU, `settledMs` null sur les pages à animation continue.

## Audit (`audit.mjs`, 6 pages explorées)

- Résultat : **0 FAIL, 14 WARN**.
- Poids le plus lourd : `/pizzeria-de-boninne/portfolio/`, environ 311 Ko (7 HTML, 20 JS gz, 7 CSS gz, 69 polices, 209 images).
- WARN répétitions de phrases (12) :
  - « Horaires du jour Service du soir du mardi au samedi Route d'Hannut 242 » : 2 fois sur chacune des 6 pages.
  - « 12:00 à 14:00, 18:00 à 22:00 » : 10 fois (accueil et réservation), 5 fois sur histoire, carte, terrasse et emporter.
- WARN site : pas de `robots.txt`, pas de `sitemap` (le build génère pourtant `sitemap-index.xml`).

Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-de-boninne-portfolio-revue1-audit.log`

## Lignes à traiter

- Contraste (axe, serious) sur la page 404 : 2 nœuds `color-contrast`.
- Cible tactile de 128x20 px dans le lien « la page d'accueil » de la 404 (inférieure à la taille minimale).
- Pas de `robots.txt` ni de sitemap servi à la racine du site (warn audit).
