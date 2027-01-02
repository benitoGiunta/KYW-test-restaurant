# Révision 2 · raw-skills · Pizzeria Treviglio (REVUE-2 : 0 F0, 1 F1, 3 F2)

| id | décision | ce qui a été changé (fichier) | preuve de vérification |
|---|---|---|---|
| R16 (F1) | corrigé | Devise, intro et h1 groupés en bas (`flex-end`) ; composition empilée jusqu'à 960 px, voûte plafonnée en hauteur sur tablette ; `.bouton` en `nowrap` (global.css) ; `sizes` de la voûte (index.astro) | Écart devise/texte 8 px (≤ 960) et 32 px (> 960) ; bouton 52 px, une ligne, bas dans le premier écran à 360, 390, 768x1024, 860x900, 900x700, 960x800, 961x800, 1024x768, 1440x900, 1920x1080 ; h1 sans recouvrement ; captures 768, 900, 1440 |
| R17 (F2) | corrigé | `.famille { scroll-margin-top: 28px }` sous 860 px (global.css). 28 au lieu des 64 proposés : `scroll-padding-top` couvre déjà l'en-tête, 64 laissait 53 px de vide | 390 : les 6 ancres ouvrent leur famille, h2 à y=146, bas de l'index à 129 |
| R18 (F2) | corrigé | `grid-auto-columns: min(72%, 300px)` pour la séquence (global.css) ; `sizes` ajusté (four.astro) | 4e photo : agrandissement 0,99 à 768 et 860 (1,88 avant) ; les trois autres 0,79 |
| R19 (F2) | corrigé | Arche vide remplacée par « Secondi, 20 à 26 € », fourchette calculée depuis la carte (carte.astro, global.css) | Captures 390 et 1440 ; aucun débordement dans l'arche |

Vérifications communes : `build:site` OK ; à 320, 360 et 390 px sur les 5 pages, aucun débordement horizontal ni bouton hors écran.

Non traités (F3, hors périmètre) : R13 à R15, R20 à R22.

Hypothèse : à 900x700 (paysage bas), la voûte descend à environ 270 px de haut pour garder le bouton au premier écran.
