# QA revue1 — bds-avocats, variante awwwards (rôle captures, version avocat-v1)

Faits uniquement. Serveur local `dist/` sur 127.0.0.1:4502, base `/bds-avocats/awwwards/`.

## Build

- `node scripts/build-site.mjs sites/bds-avocats-awwwards` : exit 0, 7 pages construites, sitemap créé.
- Journal : `.logs/bds-avocats-awwwards-revue1-build.log`.

## Captures

Dossier : `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue1/`

| Page | Dossier | Planche | Captures |
|---|---|---|---|
| home (`/bds-avocats/awwwards/`) | `.shots-bds-avocats-awwwards-revue1/home/` | `.shots-bds-avocats-awwwards-revue1/home/planche.png` | 40 fichiers |
| bds-avocats-item (`/bds-avocats/awwwards/matieres/`) | `.shots-bds-avocats-awwwards-revue1/bds-avocats-item/` | `.shots-bds-avocats-awwwards-revue1/bds-avocats-item/planche.png` | 40 fichiers |
| 404 | `.shots-bds-avocats-awwwards-revue1/404/` | `.shots-bds-avocats-awwwards-revue1/404/planche.png` | 28 fichiers |

- Planches : 1920 × 5280 px, 19 images chacune.
- Remarque outil : `scripts/planche.py` a lu `480` (valeur de `--largeur`) comme un fichier et l'a ignoré (« ignoré 480 »). Les planches ont été produites malgré tout, à la largeur par défaut.
- Premier passage de capture fait pendant que le serveur était tombé (fin de la commande de fond) : `matieres` y était en ERR_CONNECTION_REFUSED. Il a été refait après relance du serveur ; les chiffres ci-dessous sont ceux du second passage.

## Chiffres par page (report.json)

| Mesure | home | bds-avocats-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (color-contrast ×2) |
| Axe, à vérifier (needs review) | 4 | 2 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 (desktop et mobile) |
| LCP desktop (ms) | 40 (img) | 60 (p) | 40 (p) |
| LCP mobile (ms) | 1768 (img) | 852 (p) | 200 (p) |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites (desktop) | 0 | 2 (téléphone, 135×23) | 1 (« la page d'accueil », 128×20) |
| Cibles tactiles petites (mobile) | 0 | 2 (téléphone, 121×21) | 1 (même lien) |
| Éléments cachés réduits | 0 | 0 | 0 |
| Mouvement réduit respecté | non | non | non |
| FPS desktop / mobile (scroll) | 60 / 60 | 60 / 60 | 61 / 60 |
| Hero stabilisé (ms) | 2342 | 2246 | 2184 |
| Lien d'évitement en premier | non | non | non |
| Focus non visible | 0 | 0 | 0 |
| Focus invisible | 1 (input « INPUT », champ) | 0 | 0 |
| Survol sans changement | 0 | 1 | 2 |
| Information par couleur seule | 1 | 2 | 0 |
| Mouvement permanent | non | non | non |

Notes des rapports : les FPS desktop tournent en headless sur GPU logiciel ; le LCP et le FPS mobile sont les chiffres retenus par l'outil.

Détail axe (page 404) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Clavier, home : le champ `input` (libellé « INPUT ») reçoit le focus sans être visible. Sur la page 404, le focus sort de la page vers le lien « Réalisé par » puis « (body: focus left the page) ».

## Audit (`audit.mjs`)

Journal : `.logs/bds-avocats-awwwards-revue1-audit.log`.

- **FAIL : 0**
- **WARN : 5**
  1. `/bds-avocats/awwwards/cabinet/` : phrase répétée 2 fois, « Droit de la famille (séparation, filiation, liquidation de régimes mat… »
  2. `/bds-avocats/awwwards/cabinet/` : phrase répétée 2 fois, « Droit des biens (propriété, servitude, baux à loyers et baux commercia… »
  3. `/bds-avocats/awwwards/cabinet/` : phrase répétée 3 fois, « Membre de la Conférence du jeune barreau »
  4. site : pas de `robots.txt`
  5. site : pas de `sitemap` (le sitemap est pourtant créé par le build dans `dist/`, voir plus haut ; l'audit ne le trouve pas à la racine du serveur de test)
- 6 pages explorées ; page la plus lourde : `/bds-avocats/awwwards/cabinet/`, environ 703 Ko (HTML 5, JS 61 gz, CSS 5 gz, polices 70, images 562).

## Pages et erreurs de capture

- Pages de capture : 3 (home, matières, 404). L'audit en explore 6 (dont `cabinet/`), la capture ne couvre pas `cabinet/`.
