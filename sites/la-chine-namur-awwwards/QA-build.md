# QA build : la-chine-namur-awwwards (passe build, phase test)

Serveur local : `dist/` servi sur http://127.0.0.1:4502 (arrêté après la passe). Faits uniquement.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/la-chine-namur/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/home/planche.png` |
| Carte (`/la-chine-namur/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/la-chine-namur-item/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/la-chine-namur-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-awwwards-build/404/planche.png` |

Notes : `shoot.mjs --crawl` n'a capturé que ces 3 dossiers (Histoire et Réservation sont dans l'audit, pas dans les captures). `planche.py` a reçu `--colonnes` et `--largeur` comme fichiers : les options ne sont pas lues par le script (la planche est sortie en 1920 x 5280, 19 images par planche).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 2 (color-contrast x3 nœuds ; label-content-name-mismatch x1) | 2 (mêmes ids, color-contrast x3 ; label-content-name-mismatch x1) | 1 (color-contrast x2 nœuds) |
| Axe : contrastNeedsReview | 20 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 608 (span) | 108 (p) | 28 (p) |
| LCP mobile (ms, élément) | 1160 (p.hero__lead) | 1048 (p) | 204 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop (<24 px) | 8 | 8 | 1 |
| Petites cibles mobile | 0 | (non relevé) | (non relevé) |
| Éléments cachés WebGL (glHidden) | aucun | aucun | aucun |
| Clavier : premier arrêt | lien « Aller au contenu » | lien « Aller au contenu » | lien « la page d'accueil » |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (stuck) | non | non | non ; focus sorti de la page (« body: focus left the page ») |
| Texte caché en mouvement réduit (reduced.hiddenText) | 0 | 0 | 0 |
| FPS défilement desktop (headless) | 60 | (non relevé) | (non relevé) |

Note du rapport : les FPS desktop sont ceux d'un GPU logiciel headless (plancher, pas une mesure matérielle). Mobile : CPU x4, slow 4G.

## Audit (audit.mjs, log `.logs/la-chine-namur-awwwards-build-audit.log`)

- Pages crawlées : 4 (accueil, carte, histoire, réservation). Page la plus lourde : `/la-chine-namur/awwwards/histoire/`, environ 521 Ko (HTML 4, JS 61 gz, CSS 6 gz, polices 94, images 356).
- Bilan : **0 FAIL, 6 WARN**.
- WARN :
  1. `/la-chine-namur/awwwards/` : meta description de 182 caractères (cible 50 à 160).
  2. `/la-chine-namur/awwwards/reservation/` : phrase répétée 2 fois, « 12 h 00 à 14 h 30, 18 h 00 à 22 h 30 ».
  3. `/la-chine-namur/awwwards/reservation/` : phrase répétée 2 fois, « 12 h 00 à 14 h 30, 18 h 00 à 23 h 30 ».
  4. `/la-chine-namur/awwwards/reservation/` : phrase répétée 2 fois, « Restaurant La Chine Chaussée de Louvain 165 5000 Namur ».
  5. site : pas de `robots.txt`.
  6. site : pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml` dans `dist/`, voir `.logs/la-chine-namur-awwwards-build-build.log`).

## Build

- `scripts/build-site.mjs sites/la-chine-namur-awwwards` : sortie 0, 5 pages construites en 1,25 s, `dist/la-chine-namur/awwwards/`.
