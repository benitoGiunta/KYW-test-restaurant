# Révision héros d08 : correction de diversité (planche des héros, tour 1, 26/12/2026)

Source : `data/portfolio-entreprise-generale-v3/heros/tour-1/HEROS.md`, paire 2 (d03 / d08, **bouge d08**) ; règle
aussi d07 / d08 (paire 1, où c'est d02 qui bouge).

## Arbitrages

- La matrice de `directions.json` donne déjà `type_heros: schema`, `fond_percu: clair_neutre`, `chantier_ouverture:
  annexe-bois-terrasse` et la photo `annexe-05` : la correction ramène le rendu à la matrice, **aucun champ du cahier ne
  change**. `matrice-diversite.py entreprise-generale-v3` relancé : 15 directions, 0 FAIL, 0 WARN.
- La planche demande un fond clair : on le garde (#F7F7F5). Le schéma reste dans le système de DESIGN.md : trait noir
  #151515 de 1,25 px, segments droits relevés sur la photo (`data/trait-annexe.ts`, sans cote, sans étiquette : R8,
  R11), voile couleur de fond à 0,9, coupe nette au bord droit (écho « photos coupées net »). Aucun effet ajouté :
  le passage photo → trait reste le seul mouvement de la page.
- R2 : toujours 1 image au premier écran (le schéma est un SVG posé sur la même `<img>`), h1 seul plus grand texte,
  1 CTA plein + 1 secondaire. Mesuré : 1 image visible à 1440, 1366, 1280 et 1024.

## Correction

| Demande | Fait | Comment | Preuve |
| --- | --- | --- | --- |
| Photo annexe-05 en schéma technique à traits réguliers sur une partie du cadre, au premier écran | fait | `ClicheTrait.astro` : état de repos (`data-vue="photo"`) coupé à `--coupe: 51 %` (pilier d'angle de l'annexe) ; à gauche la photo, à droite voile 0,9 + trait (calque SVG en `clip-path: inset(0 0 0 var(--coupe))`, cadre au trait de 1,25 px en ombre intérieure) ; filet vertical noir à la coupe (`::after`). Visible sans JS et sans défilement (CSS seul). Les zones cliquables passent dans un second calque non coupé. | `apercu.png` (1440×900, repos) ; mesure : `--coupe` 51 %, filet à 422 px du bord du dessin (828 px de large) à 1440, 1366 ; 401/786 à 1280 ; 318/623 à 1024 ; 182/357 à 390 |
| Liste des services adossée | fait (inchangé) | la liste en trois catégories reste en colonne 4/12 contre le cadre 8/12 ; le survol d'un service ouvre sa zone en vue trait | capture 1440 repos |
| Le fond reste clair | fait | fond #F7F7F5 inchangé ; partie schéma = fond à 0,9 sur la photo | fond moyen de la capture 1440×900 : #d0d0d0 → #dedfdd |
| Mouvement cohérent avec le nouveau repos | fait | scrub (≥ 1200 × 640) : la coupe glisse de 51 % à 0 (8-72 % de la course, `motion/gsap.ts`), puis zone Volume en photo à 86 % comme avant ; bascule (< 1200) : même glissement en 0,9 s (transition de `clip-path` et du filet), le tracé segment par segment est retiré (il redessinait la moitié déjà tracée) ; mouvement réduit inchangé (photo témoin + trait entier côte à côte) | coupe mesurée 51 % (0 %), 12 % (50 %), 0 % + vue trait (100 %) à 1440×900 ; 1024 et 390 : bascule → vue trait, coupe 0 %, panneau Extensions ouvert ; réduit 1440 : vue trait, coupe 0 % ; 0 erreur de page, scrollWidth = largeur partout |

Captures (scratchpad `entreprise-generale-v3-d08-heros/`) : 1440 repos / 50 % / 100 %, 1366 et 1280×720 repos,
1024 et 390 repos et après bascule, 1440 réduit.

## Ce que la planche verra au tour 2

- Type de héros rendu : **schéma + liste** (moitié droite du cadre au trait au premier écran), distinct de la photo
  seule de d03 (typo + table, petites vignettes) et de la coupe de d07 (schéma de coupe sur fond `evolutif`, accent
  vert). Photo cadrée : d02, d06 seulement (2).
- Mesure de `planche-heros.mjs` refaite sur `apercu.png` avec le même algorithme : fond moyen #dedfdd, **accent nul**
  (part < 1 % : la brique du bardage passe sous le voile), donc plus de paire « fond moyen et accent proches » avec d02
  ni d07. Écart de fond moyen à d03 : 5,4 (seuil 18) : la paire d03 / d08 se départage par le type de héros (schéma
  contre typo + table), comme la planche le demandait ; à regarder au tour 2.

## Contrôle

Rebuild `scripts/build-site.mjs`, `elaguer-dist.sh`, `controle-gabarit.mjs --pages toutes` :
**20 pages, 0 FAIL**, 16 WARN identiques à la phase 3 (page-pauvre 14, cliche-metier 1, phrases-copiees-accueil 1,
justifiés dans RAPPORT.md). JSON : `qa/controle-revision.json`. `apercu.png` recopié (haut de l'accueil changé).
