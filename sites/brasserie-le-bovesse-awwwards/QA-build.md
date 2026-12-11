# QA build : brasserie-le-bovesse-awwwards

Faits seulement (étape build, phase test). Serveur local `dist/` sur le port 4502, URL `http://127.0.0.1:4502/brasserie-le-bovesse/awwwards/`.

## Build

- `node scripts/build-site.mjs sites/brasserie-le-bovesse-awwwards` : exit 0, 5 pages construites en 1,52 s, sitemap créé. Sortie : `dist/brasserie-le-bovesse/awwwards/`.

## Captures et planches

Dossiers de captures (`/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-awwwards-build/`) :

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/brasserie-le-bovesse/awwwards/` | `.../home/` (40 fichiers) | `.../home/planche.png` (1920 × 5280, 19 images) |
| Carte (fiche) | `/brasserie-le-bovesse/awwwards/carte/` | `.../brasserie-le-bovesse-item/` (38 fichiers) | `.../brasserie-le-bovesse-item/planche.png` (1920 × 5280, 19 images) |
| 404 | URL inexistante | `.../404/` (28 fichiers) | `.../404/planche.png` (1920 × 5280, 19 images) |

Le shoot a capturé 3 pages ; l'audit a crawlé 4 pages (accueil, carte, et 2 autres pages du crawl).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (23 contrastes à revoir) | 0 (18 contrastes à revoir) | 1 (`color-contrast`, sérieux, 2 nœuds) |
| CLS desktop / mobile | 0 / 0,003 | 0 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 156 / 1328 | 60 / 948 | 36 / 252 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) | non (desktop et mobile) |
| Éléments cachés (texte, réduit) | 0 | 0 | 0 |
| Cibles tactiles trop petites | desktop 4 / mobile 0 | desktop 4 / mobile 0 | mobile 1 (`la page d'accueil 128x20`) |
| Clavier : arrêts de focus | 12 | 12 | n.d. |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | n.d. |
| Lien d'évitement en premier | non | non | n.d. |
| FPS défilement (desktop / mobile) | 60 / 60 | 60 / 60 | n.d. |
| Survol : éléments couverts / sans changement | 0 / 0 | 1 / 2 | n.d. |
| Chargement mobile (ms, ralenti) | 2398 | 1713 | n.d. |
| Élément LCP desktop | `img` | `p.chapeau` | n.d. |
| WebGL | désactivé | désactivé | n.d. |

Notes de l'outil relevées dans le rapport : FPS desktop en rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobile (4x CPU, 4G lente) sont ceux qui comptent.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
  - `/brasserie-le-bovesse/awwwards/carte/` : meta description de 174 caractères (cible 50-160)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Résumé de l'audit : 4 pages crawlées, page la plus lourde `/brasserie-le-bovesse/awwwards/` d'environ 763 Ko (HTML 6, JS 61 gz, CSS 6 gz, polices 46, images 644).

## Anomalies d'exécution

- Une première tentative de capture a été faite serveur arrêté (échec `ERR_CONNECTION_REFUSED`) : le dossier a été supprimé puis la capture refaite serveur démarré.
- `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme images. Les planches ont bien 4 colonnes de 480 px.
- Serveur 4502 arrêté en fin d'étape. Aucun fichier source modifié, aucun commit.
