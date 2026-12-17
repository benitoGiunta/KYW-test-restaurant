# QA build : pizzeria-treviglio / legacy

Passe : build · Phase : test · Serveur : `dist/` servi sur 127.0.0.1:4503 (arrêté après les captures).
Build : `scripts/build-site.mjs sites/pizzeria-treviglio-legacy` → exit 0, 5 pages générées (404, about, contact, index, menu).

## Captures et planches

Source des chiffres : `report.json` de chaque dossier de captures ; audit : `.logs/pizzeria-treviglio-legacy-build-audit.log`.

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /pizzeria-treviglio/legacy/ | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/home/planche.png` |
| Carte (menu) | /pizzeria-treviglio/legacy/menu/ | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/pizzeria-treviglio-item/planche.png` |
| 404 | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-build/404/planche.png` |

Pages non capturées : **about** et **contact** (présentes dans le crawl de l'audit, « 4 pages crawled », mais absentes de `shoot.mjs --crawl --nav`, qui n'a produit que 3 dossiers).

## Mesures par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop | 376 ms (h1#titre) | 372 ms (img) | 96 ms (p) |
| LCP mobile | 696 ms (h1#titre) | 1640 ms (img) | 212 ms (p) |
| CLS desktop / mobile | 0,002 / 0,007 | 0,003 / 0,002 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors gabarit (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 / 0 | 8 / 0 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : skipLinkFirst / bloqué | faux / non | faux / non | faux / non |
| axe : violations (dont sérieuses) | 0 | 0 | 1 (1 sérieuse) |

Détail des éléments :
- Accueil, cibles petites desktop : téléphone `081 57 07 90`, `0493 76 29 27` (93x21 et 102x21), e-mail `info@pizzeriatreviglio.b…` (175x21), liens « Accueil » (52x21), « Notre carte » (82x21), « À propos » (65x21), « Contact » (57x21), « Facebook » (70x21).
- Carte : mêmes 8 éléments que l'accueil.
- 404, cibles petites desktop et mobile : « la page d'accueil » (128x20).
- 404, axe color-contrast (sérieux) : 2 nœuds, `.kyw-footer__note` et un `span`, texte #6b787d sur fond #fbfaf8 à 4,36:1 (seuil 4,5:1).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 48
  - Polices ttf/otf livrées (au moins 20 lignes ; fichiers `ieVq2YZ…`, `O4ZOFGb7…`, `Fh4hPjjq…`) : WARN « use woff2 » sur les pages.
  - Balises manquantes, 4 pages chacune : pas de lien canonique (4), `twitter:card` (4), `og:title` (4), `og:image` (4), `og:description` (4).
  - Les 16 autres WARN sont dans le journal.
- Pages crawlées : 4. Page la plus lourde : contact, environ 509 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 298, images 200).

## Incidents de la passe

- Première tentative de captures lancée avant que le serveur ne tienne : `ERR_CONNECTION_REFUSED`. Relancée après redémarrage du serveur ; les captures de cette QA sont celles de la seconde tentative.
- `scripts/planche.py` lit `--colonnes` et `--largeur` par paires, mais ses valeurs (`4`, `480`) restent aussi comptées comme images : 2 avertissements « ignoré » par planche. La planche produite fait 1920 px de large (4 × 480), 19 images.
