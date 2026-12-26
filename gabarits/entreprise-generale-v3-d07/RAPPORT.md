# d07 · rapport de QA (phase 3, 26/12)

Concept : une maison en coupe, chaque partie mène au service qui s'en occupe.

## Contrôle
`qa/controle-build.json` : 20 pages, 0 FAIL, 11 WARN. Captures : `qa/captures/` (810 captures, 81 planches, 0 erreur).
Aucun WARN v3 de la liste à corriger.

| WARN | Justification |
| --- | --- |
| page-pauvre (8 fiches, service Extensions) | matière réelle épuisée (une phrase par réalisation, deux inclus pour Extensions) ; aucun bloc générique ajouté (charte, point 8) |
| image-surdimensionnee (accueil) | une vignette servie à 576 px pour 229 px (22 Ko, srcset) |
| cliche-metier « devis gratuit » | sous-titre imposé par le cahier, fait présent dans les données du client |

## Retouches de la phase 3
- Contact : vide de 180 px entre le chapeau et le formulaire réduit (`padding-top: 0` sur la seconde section).

## Observations
- Planches 390 et 768 : la partie allumée diffère de « Rénovation » après le parcours de capture (défilement sauté) ;
  au chargement à 390, 768 et 1440, la ligne lue est bien « Rénovation et transformations » (vérifié).
- Pleine page à 1440 et 1024 : aplat vide sous la scène épinglée, artefact de capture (planche `-epingles` : cinq états
  lisibles).
- La retouche du contact est postérieure aux captures ; l'accueil et `apercu.png` ne changent pas.
