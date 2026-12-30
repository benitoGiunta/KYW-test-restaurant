# Contrôle R1 à R22 · loco-lunch raw-skills · phase 3 (30/12/2026)

Mesures : scripts Playwright hors dépôt sur le build servi (1440x900, 1280x800, 768x1000, 390x844), planches relues.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | carreaux (scène, formules, lexique, rangée de pied, 404) visibles sur les 5 pages |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md (accueil SC/TA/PL/ET, carte grille + ardoise, loco lexique + frise, infos numéro + plan + plateaux) |
| R3 | tenu (corrigé) | loco : photo du héros ramenée de 2/3 à 4/5 à partir de 900 px (vide sous le texte > 200 px avant) |
| R4 | tenu | h1 : 92 / 88 / 100 / 100 px à 1440 |
| R5 | tenu | aucune photo avec plus grand candidat srcset < 1,5 x largeur affichée, aux 4 largeurs |
| R6 | tenu | comptoir réel dans le premier écran de l'accueil |
| R7 | sans objet | photos disponibles |
| R8 | tenu avec réserve | Archivo Black + Source Serif 4 ; aucun texte < 15 px ; prix = taille des noms (corrigé : 30 px contre 20 px avant). Réserve : plus de 5 tailles distinctes (.9375 à 1.5rem) |
| R9 | tenu | fonds crème, mur carrelé, vert ; 1 accent orange |
| R10 | tenu | 83 survols testés, tous à 2 propriétés ou plus ; rien d'animé en mouvement réduit ; tout visible sans JS. Transition : vérifiée image par image en phase 2, non remesurée |
| R11 | tenu | 15 lignes : grille régulière + index collant ; 6 119 px de haut à 390 |
| R12 | tenu | 3 formats x 3 formules présents sur les 15 lignes de la carte |
| R13 | tenu | accueil : 15 recettes et 9 prix |
| R14 | tenu | ardoise présentée comme exemple, sans prix |
| R15 | tenu avec réserve | accueil : les heures 11 h-14 h figurent dans l'étape 2 et dans la ligne du pied |
| R16 | tenu | numéro géant sur infos seulement ; appel collant mobile |
| R17 | tenu | 390x844 : marque, image, CTA dans le premier écran |
| R18 | tenu (corrigé) | h1 carte : bas à 390 px (595 avant) ; loco 425, infos 322 |
| R19 | tenu | verifier-livraison.mjs OK, polices 38,9 Ko |
| R20 | tenu | relecture ci-dessous |
| R21 | tenu | 0 glyphe interdit dans dist ; flèches en SVG |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et après 390 → 800 → 390 |

## Relecture R20
Pages pleines 1440 et 390 relues. Corrigé : ligne « Patati Patata » (composition écrasée dans une colonne étroite en mobile, photo décalée du nom au bureau) ; heures coupées entre le nombre et « h ». Tableaux de formules, boutons, plan, frise, pied : sans défaut constaté.
