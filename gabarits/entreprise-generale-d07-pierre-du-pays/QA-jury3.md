# QA jury 3 : entreprise-generale-d07-pierre-du-pays

Serveur local : `dist/` servi sur le port 4613 (le port 4512 était déjà occupé par un autre serveur, non utilisé). URL testée : `http://127.0.0.1:4613/gabarits/entreprise-generale-d07-pierre-du-pays/`.

## Build

- `scripts/build-site.mjs gabarits/entreprise-generale-d07-pierre-du-pays` : exit 0, 13 pages construites (journal `.logs/entreprise-generale-d07-pierre-du-pays-jury3-build.log`).

## Captures et planches

Dossiers : `.shots-entreprise-generale-d07-pierre-du-pays-jury3/`

| Page | Dossier capture | Planche |
|---|---|---|
| Accueil | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/home/` | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/home/planche.png` |
| Réalisations (gabarits-item) | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/gabarits-item/` | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/gabarits-item/planche.png` |
| 404 (page introuvable, sonde du crawl) | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/404/` | `.shots-entreprise-generale-d07-pierre-du-pays-jury3/404/planche.png` |

Synthèse : `.shots-entreprise-generale-d07-pierre-du-pays-jury3/summary.json`. Journal planche : `.logs/planche-entreprise-generale-d07-pierre-du-pays.log` (les options `--colonnes 4 --largeur 480` sont lues comme des fichiers et ignorées, 19 images par planche, 1920 x 5280 px).

## Chiffres des report.json

| Mesure | Accueil (desktop / mobile) | Réalisations (desktop / mobile) | 404 (desktop / mobile) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP (ms) | 120 / 2392 | 156 / 1684 | 44 / 304 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (texte masqué en reduced motion) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 x 20) |
| Hauteur de page (px) | 2785 / 3008 | 6950 / 4972 | 900 / 844 |
| FPS défilement | 60 / 59 | 60 / 60 | 60 / 60 |
| Élément LCP | img.facade__calque | img | p |

Clavier :
- Accueil : 12 arrêts, pas de lien d'évitement en premier (`skipLinkFirst` false), 0 focus invisible, 0 focus bloqué, 0 focus sans indicateur visible.
- Réalisations : 12 arrêts, pas de lien d'évitement en premier, 0 focus invisible, 0 focus bloqué.
- 404 : 2 arrêts puis sortie du document, 0 focus invisible, 0 focus bloqué.

Survol (hover) :
- Accueil : 7 cibles, réaction visible sur les cibles testées (couleur ou déplacement).
- Réalisations : 3 cibles sans changement au survol (`noHoverChange` 3), 2 avec retour uniquement par couleur (`colorOnly` 2).
- 404 : 2 cibles, aucun changement au survol.

Mouvement réduit : 0 texte caché, pas de mouvement persistant sur les trois pages. Animation idle : non sur les trois pages.

## Audit (`.logs/entreprise-generale-d07-pierre-du-pays-jury3-audit.log`)

- FAIL : 0
- WARN : 3
  - `/gabarits/entreprise-generale-d07-pierre-du-pays/rendez-vous/` : phrase répétée 2 fois, « Bureau : lundi au vendredi, 08:00-19:00 ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- 12 pages explorées depuis l'accueil. Page la plus lourde : `/gabarits/entreprise-generale-d07-pierre-du-pays/realisations/`, environ 1194 Ko (images 1107 Ko, fonts 72 Ko).

Aucune source modifiée.
