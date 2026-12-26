# REVISION-heros · entreprise-generale-v3-d12 (correction de diversité, planche des heros tour 1, 26/12/2026)

Source : `data/portfolio-entreprise-generale-v3/heros/tour-1/HEROS.md`, paire 5 (d12 / d15, **bouge d12**).
Défaut : même héros que d15 (photo extérieure plein cadre à dominante verte, titre en bloc bas-gauche, accent bleu).

## Arbitrages
- Planche : « bande bleue pleine largeur portant titre et CTA, sous ou sur la photo (photo en bande) ». Une bande
  **sous** la photo reprendrait exactement la composition de d15 (photo en haut, bandeau plein en bas) : la bande bleue
  est posée **au-dessus**, la photo suit en bande panoramique. L'ordre inverse de d15 sur bureau et en 390.
- Matrice du cahier gardée telle quelle : `fond_percu: sature` (désormais réellement rendu : aplat bleu ~44 % de
  l'écran), `accent_hue: 228`, `chantier_ouverture: terrasse-gabions`, `photo_ouverture: terrasse-03`,
  `type_heros: photo_pleine` (photo à fond perdu sur toute la largeur, pas cadrée dans les marges). Aucun champ ne
  change ; `matrice-diversite.py entreprise-generale-v3` relancé quand même : 15 directions, 0 FAIL, 0 WARN.
- Système de DESIGN.md : bleu franc #1F3FBF, filet bleu clair #9FB3F0 jusqu'au bord (forme de l'intertitre et de
  `Tete.astro`), Albert Sans 800, rayon 0 ; verbe « agrandir » : la bande photo s'ouvre vers le bas à l'arrivée
  (clip-path 38 % → 0, 800 ms), le filet s'allonge (scale 0,15 → 1). Mouvement réduit : état final direct.
- R2 tenu : 1 photo, 1 h1, 2 boutons ; h1 inchangé (taille et texte), aucun texte plus grand.

## Correction
| Quoi | Fait | Preuve |
|---|---|---|
| Encart bleu d'angle → bande bleue pleine largeur portant h1, sous-titre, 2 boutons (`src/pages/index.astro`) | fait | captures avant (`heros/tour-1/…-d12-bureau.png`) / après (`apercu.png`) |
| Photo en bande sous l'aplat, recadrée sur table et pergola (`object-position: 50% 55%`), moins de verdure | fait | capture 1440 |
| Fond perçu distinct de d15 | fait | algorithme de `planche-heros.mjs` sur le premier écran : 1440 fond #6c6e7d → #6f749e, part d'accent bleu (232°) **0,188 → 0,381** ; 390 : 0,301 → 0,555 (d15 : #555248, accent 37° part 0,056) |
| Photo au premier écran | 1 image (2 à 390 : le haut de la première bande de service) | mesure |

Mesures après (script maison, scratchpad `entreprise-generale-v3-revheros/mesure.mjs`), mouvement normal et réduit
identiques après la pose :

| Écran | aplat (y, h) | bande photo (y, h) | bas du h1 | scrollWidth | 1er lien service |
|---|---|---|---|---|---|
| 1440×900 | 77, 363 | 440, 461 | 365 | 1440 | 1510 (avant : 1510) |
| 1366×768 | 77, 304 | 381, 388 | 317 | 1366 | 1312 |
| 1280×720 | 77, 283 | 360, 361 | 300 | 1280 | 1238 |
| 1024×768 | 77, 304 | 381, 388 | 317 | 1024 | 1289 |
| 390×844 | 65, 374 | 439, 260 | 191 | 390 | 1035 |
| 360×740 | 65, 454 | 519, 240 | 222 | 360 | 1063 |

0 pageerror, 0 débordement, filet arrêté au bord droit (overflow-x clip sur l'aplat). `largeur_max` de terrasse-03 :
1500 px, au-dessus de 1440 (pas de borne nécessaire à la largeur de la planche, comme avant).

## Fin
- `scripts/build-site.mjs gabarits/entreprise-generale-v3-d12`, `elaguer-dist.sh` (16 → 8 Mo).
- `controle-gabarit.mjs` → `qa/controle-revision.json` : **0 FAIL**, 14 WARN (cliche-metier 13, phrases-copiees-accueil 1 :
  les mêmes qu'au build, justifiés dans RAPPORT.md).
- `apercu.png` recopié (haut de l'accueil changé), `DESIGN.md` (wireframe, R2) et `ETAT.md` à jour.
- Tour 2 : vérifier sur la planche que d12 (aplat bleu en haut, photo en bas) ne se confond plus avec d15.
