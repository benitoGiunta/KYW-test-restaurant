# QA build : gabarits/avocats-d04

## Build
- Commande : `scripts/build-site.mjs gabarits/avocats-d04` via `scripts/q.sh avocats-d04-build-build` : exit 0.
- Sortie : `dist/gabarits/avocats-d04/` (19 pages construites en 2,63 s, sitemap-index généré).
- Serveur local : `serve.mjs dist --port 4506`, PID 17819 (arrêté en fin de run). Journal : `.logs/serve-avocats-d04.log`.

## Captures et planches
Shoot : `.shots-avocats-d04-build/` (`--crawl --nav`), 3 pages capturées (seules ces 3 dossiers existent) :

| Page | Dossier captures | Planche |
|---|---|---|
| 404 (URL inconnue) | `.shots-avocats-d04-build/404/` | `.shots-avocats-d04-build/404/planche.png` |
| Accueil | `.shots-avocats-d04-build/home/` | `.shots-avocats-d04-build/home/planche.png` |
| Gabarit item (`/entreprises/`) | `.shots-avocats-d04-build/gabarits-item/` | `.shots-avocats-d04-build/gabarits-item/planche.png` |

Planches générées (`scripts/planche.py`, 19 images chacune, 1920 x 5280 px). Remarque : `planche.py` n'a pas lu les options `--colonnes 4 --largeur 480` (traitées comme des fichiers, « ignoré »), la planche a donc été produite avec les réglages par défaut.

Rapports : `.shots-avocats-d04-build/<page>/report.json` et `.shots-avocats-d04-build/summary.json`.

## Chiffres report.json

| Métrique | 404 | Accueil | Gabarit item |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 156 | 332 | 152 |
| LCP mobile (ms) | 240 | 1052 | 1004 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 1 / 1 | 0 / 0 | 0 / 0 |
| Arrêts clavier | 3 | 12 | 12 |
| Cibles hover testées | 2 | 7 | 7 |
| Hauteur de page desktop (px) | 900 | 8542 | 5126 |
| Violations axe | 1 type (color-contrast, 2 nœuds) | 1 type (color-contrast, 5 nœuds) | 1 type (color-contrast, 3 nœuds) |

Détail des violations et cibles :
- 404 : cible trop petite « la page d'accueil » 128x20 (desktop et mobile). Contraste : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- Accueil : contraste #f4d9d3 sur #b8322a, 4,45:1 (seuil 4,5:1) sur le bouton « Appeler le +32 81 23 08 13 » (`.large`) et sur 4 phrases de `.empile__phrase` (`.empile__vide` n°3 et n°5, `.empile__suite`).
- Gabarit item : même couple de couleurs (#f4d9d3 sur #b8322a, 4,45:1) sur le bouton « Appeler » et sur `.empile__vide` et `.empile__suite`.

## Audit (`scripts/audit`, `.claude/skills/awwwards/scripts/audit.mjs`)
- Résultat : **0 FAIL, 57 WARN**. Exit 0.
- 18 pages explorées depuis `http://127.0.0.1:4506/gabarits/avocats-d04/`.
- Poids de la page la plus lourde : `/gabarits/avocats-d04/` ~195 Ko (HTML 7, JS 6 gz, CSS 6 gz, polices 95, images 83).
- WARN site : pas de `robots.txt`, pas de `sitemap` détecté par l'audit (le build a pourtant produit `sitemap-index.xml`).
- WARN méta : `/gabarits/avocats-d04/mentions/` meta description de 48 caractères (cible 50 à 160).
- WARN « phrase répétée » (15 lignes visibles dans la sortie de fin d'audit, sur 57 WARN au total) sur les pages `matieres/penal/`, `matieres/circulation/`, `matieres/dommage-corporel/`, `matieres/famille/` : phrases répétées 2 à 3 fois, par exemple « J'ai été victime de dommages corporels et je souhaiterais obtenir réparation… » (3x, `matieres/dommage-corporel/`).
