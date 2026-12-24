# REVISION-heros · consultants-gestion-d05 « Trois associés » (planche des heros, tour 1)

Source : `data/portfolio-consultants-gestion/heros/tour-1/HEROS.md`, paire d05 / d15 (d05 bouge).

## Correction de diversité : photo d'ouverture — FAITE

- Constat : même photo d'ouverture `david-franeau` sur d05 et d15 (bureau et mobile) ; d05 s'écartait de sa matrice
  (`photo_ouverture` : `photos/remy-templier.jpg`, `chantier_ouverture` : `portrait-remy-templier`).
- Correction, dans le système (même signature, mêmes tokens, mêmes hauteurs) : l'ordre des associés est fixé dans
  `src/data/voix.ts` (`ORDRE_ASSOCIES` : Rémy Templier, David Franeau, Maxime Claes). Rémy Templier devient le premier
  portrait, à gauche, et l'image prioritaire (`fetchpriority="high"`, LCP) ; David Franeau quitte la tête de d05 et reste
  l'ouverture propre de d15. L'ordre vaut pour toutes les variantes (héros, fiches de /cabinet, bande, vignettes), pour
  le portrait unique de /proposition et pour l'image de partage de l'accueil et de /cabinet (`associes[0]`).
- Fond perçu (clair neutre #FAFAF7), accent (vert #1F6B4F, teinte 158) et type de héros (portrait) inchangés : la paire
  ne les désignait pas.
- Matrice : aucun champ ne change (la matrice promettait déjà Rémy Templier). Le texte `concept.idee` du cahier
  (`directions.json`) est aligné (Rémy Templier nommé en premier) ; `matrice-diversite.py consultants-gestion` :
  15 directions, 0 FAIL, 0 WARN. `DESIGN.md` (idée, wireframe de l'accueil) mis à jour.

## Preuve (script Playwright ciblé, port 5488, même mesure que `planche-heros.mjs`)

Avant (heros.json du tour 1) : photo d'ouverture `david-franeau` en bureau et en mobile.
Après, photos du premier écran triées par part visible (égalité : ordre du DOM, tri stable comme la planche) :

| écran | mouvement | 1re photo | x | part | autres |
|---|---|---|---|---|---|
| 1440×900 | normal | remy-templier (high) | 0 | 0,17 | david-franeau x 480, maxime-claes x 961 |
| 1440×900 | réduit | remy-templier (high) | 0 | 0,17 | idem |
| 390×844 | normal | remy-templier (high) | 0 | 0,12 | david-franeau x 130, maxime-claes x 261 |
| 390×844 | réduit | remy-templier (high) | 0 | 0,12 | idem |

Capture 1440 relue : Rémy Templier à gauche, h1 toujours le plus grand texte, trois portraits de même hauteur.
`apercu.png` remplacé par la capture 1440 après correction.

## Fin

- Build : 23 pages (`scripts/q.sh consultants-gestion-d05-build node scripts/build-site.mjs gabarits/consultants-gestion-d05`).
- `controle-gabarit` : 23 pages, **0 FAIL, 0 WARN** (156 s) → `qa/controle-revision.json`.
