# CONTROLE D5 : terrasses-du-prince / raw-skills (phase 3, 30/12/2026)

Mesures Playwright hors dépôt (390, 768, 1280, 1440), captures, `verifier-livraison.mjs`.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | lés, raccord, bordure de titre, étiquettes, rampe ; papier peint visible sur chaque page |
| R2 | tenu (jugé sur captures) | ouvertures différentes : mur, tête carte, tête maison, tête infos ; formes propres (lunch, frise, plan) |
| R3 | tenu après correction | héros accueil à la hauteur de l'écran ; titre, adresse et bouton visibles (bouton à 855/900 et 760/800) |
| R4 | tenu après correction | h1 137 px, haut à 463 px à 1440 (avant : 915, hors écran) |
| R5 | tenu | sources 1000 à 2400 px, srcset jusqu'à la largeur native ; `sizes` corrigés sur les cadrages hauts (accueil, maison) |
| R6 | tenu | salle, papier peint et assiette au premier écran |
| R7 | sans objet | photos disponibles |
| R8 | tenu après correction | Gloock + Manrope ; aucun texte de contenu sous 15 px ; axe : 0 sérieux ; prix lunch ramenés sous le nom (avant : 80 px contre 30) |
| R9 | tenu (jugé sur captures) | fonds crème, nuit, vert en alternance ; motif et marches entre sections |
| R10 | tenu avec réserve | survols : 0 lien sous 2 propriétés (94 liens, pied KYW exclu) ; transition sortie puis entrée ; à 350 ms le titre de la carte frôle brièvement le chapeau en mouvement |
| R11 | tenu après correction | filtre ajouté (masqué sans JS), 2 rubriques ouvertes, 5146 px à 390 (avant : 6119) |
| R12 | tenu | seuls absents de la carte : lunch 34 € (sur l'accueil) et menus de fêtes à emporter (écartés, R14) |
| R13 | tenu | 5 plats et 3 formules avec prix sur l'accueil |
| R14 | tenu | aucun statut ouvert/fermé ; texte relu |
| R15 | tenu | horaires complets sur infos, résumés au pied |
| R16 | tenu | numéro en grand sur infos seulement ; en-tête collant |
| R17 | tenu | 390×844 : bouton principal visible sur chaque page |
| R18 | tenu après correction | h1 maison : bas à 495 px (avant : 715) |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 49,7 Ko |
| R20 | tenu | liste ci-dessous |
| R21 | tenu | 0 glyphe d'icône dans dist/ (HTML, CSS, JS) |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 et 390 → 800 → 390 |

## R20 : relecture
Héros, étiquettes de plats, grille lunch, table des horaires, frise, citation, plan, index de carte, rubriques, pieds : relus à 1440 et 390. Aucun tableau sans marge, aucun bouton illisible, aucune image sous 200 px hors bandes de papier peint.
