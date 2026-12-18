# QA build : lunch-garden-legacy (passe build, phase test)

Build : `scripts/q.sh lunch-garden-legacy-build-build` exit 0, 10 pages construites, `dist/lunch-garden/legacy/`.
Serveur de contrôle : `dist/` sur 127.0.0.1:4503 (arrêté après usage).
Journaux : `.logs/lunch-garden-legacy-build-*.log`.

## Captures et planches

Captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-legacy-build/`

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil (`/lunch-garden/legacy/`) | `.shots-lunch-garden-legacy-build/home/` | `.shots-lunch-garden-legacy-build/home/planche.png` | 19 images (h-*, k-*, r-*) |
| La carte (`/lunch-garden/legacy/la-carte/`) | `.shots-lunch-garden-legacy-build/lunch-garden-item/` | `.shots-lunch-garden-legacy-build/lunch-garden-item/planche.png` | 19 images |
| 404 | `.shots-lunch-garden-legacy-build/404/` | `.shots-lunch-garden-legacy-build/404/planche.png` | 19 images |

Notes :
- `shoot.mjs --crawl --nav` n'a capturé que 3 pages. L'audit, lui, a parcouru 9 pages. Les 6 pages non capturées ne sont pas dans les dossiers de captures.
- Aucun fichier `d-*.png` ni `m-*.png` n'a été produit par `shoot.mjs` pour ces pages. Les planches sont donc faites à partir des fichiers présents.
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (il les lit comme des fichiers et affiche « ignoré »). Les planches sont sorties en 1920 × 5280 px.

## Chiffres des report.json

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious : `label-content-name-mismatch`) | 1 (serious : `label-content-name-mismatch`) | 1 (serious : `color-contrast`) |
| Contraste à vérifier (axe) | 0 | 0 | 0 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile (throttled) | 0,01 | 0,005 | 0 |
| LCP bureau | 380 ms (img) | 420 ms (h1) | 44 ms (p) |
| LCP mobile (throttled) | 1180 ms (img) | 696 ms (p.lead) | 232 ms (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (GL) | 0 | 0 | 0 |
| Cibles tactiles petites (bureau) | 6 | 5 | 1 |
| Focus clavier sans style visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Texte caché en mouvement réduit | 0 | 0 | 0 |

Détail des cibles petites (accueil, bureau) : téléphone `0490/47.59.25` (99×19 et 109×22), « Toute la carte » (105×22), `info@lunchgarden.be` (161×22), « Itinéraire sur la carte » (160×22), `lunchgarden.be` (103×19).

Note sur le lien d'évitement : `skipLinkFirst` est faux sur les trois pages. Le premier arrêt clavier de l'accueil et de la carte est pourtant « Aller au contenu ».

## Audit (`audit.mjs`)

- 9 pages parcourues depuis la racine.
- Plus lourde : `/lunch-garden/legacy/`, environ 593 Ko. HTML 6, JS 1 (gz), CSS 5 (gz), polices 286, images 295.
- **FAIL : 0**
- **WARN : 33**, dont 33 fois « ttf/otf font shipped » (polices au format TTF ou OTF, à remplacer par WOFF2). Elles concernent les pages `kids`, `carte-client`, `groupes`, `jambes`, `a-propos`, `contact` et d'autres, avec trois fichiers de police distincts (`QGYwz_…`, `xn7_…_F.ttf`).
