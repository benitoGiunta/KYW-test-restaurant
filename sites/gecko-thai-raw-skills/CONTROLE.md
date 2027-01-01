# Contrôle D5 (phase 3, 01/01/2027)
Mesures : scripts Playwright hors dépôt (390, 768, 1280, 1440), axe, verifier-livraison.mjs, captures pleine page relues.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | carré à blason, ticket de numéro, natte, diptyque visibles sur chaque page (captures) |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS (ouvertures distinctes, une forme exclusive par page) |
| R3 | tenu (réserve) | héros pleins à 1440 ; 404 recentrée ; carte : cellule voisine d'un plat à photo plus courte (grille régulière) |
| R4 | tenu | h1 1440 : accueil 101 px, intérieures 95 px |
| R5 | tenu | plus grande photo affichée 525 px (≤ 533), srcset jusqu'à 800 px |
| R6 | tenu | accueil : curry au basilic en couleur |
| R7 | sans objet | photos de plats présentes |
| R8 | tenu | aucun texte de contenu < 15 px ; axe : 0 violation sur 5 pages × 2 largeurs |
| R9 | tenu | riz, bois, orange ; matière natte |
| R10 | tenu | mesures de phase 2 (entrée, tampon, « dites le numéro », transition h1, survols 0 faible) ; transition relue sur la planche du build |
| R11 | tenu | grille + index collant ; 10 758 px à 390 (famille entre 15 et 60 lignes prévue au plan) |
| R12 | tenu après correction | 24 prix distincts des deux cartes présents (krupuk Namur « petit / grand sachet » manquait) |
| R13 | tenu | 4 plats numérotés avec prix sur l'accueil |
| R14 | tenu après correction | « que l'on commande souvent » (non sourcé) retiré ; aucune mention de méthode |
| R15 | tenu | horaires complets sur Adresses seulement, résumés en pied |
| R16 | tenu | numéro géant une seule fois (Adresses) ; barre mobile, relais d'en-tête |
| R17 | tenu | 390×844 (phase 2) ; aucun débord |
| R18 | tenu | h1 intérieur : haut à 166–268 px à 1440 |
| R19 | tenu | verifier-livraison.mjs OK, polices 44 Ko |
| R20 | tenu après correction | voir RAPPORT.md |
| R21 | tenu | verifier-livraison.mjs : 0 glyphe |
| R22 | tenu | 390, 768, 1280, 1440 : scrollWidth = largeur, aucun élément hors bord (390→800→390 non rejoué ; pas de calcul de largeur en JS) |
