# Sanga · raw-skills · contrôle R1 à R22 (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt (1440×900, 390×844, 768, 1280) sur `dist/`, `verifier-livraison.mjs`.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Damier, Bol, Case, Colonne ; un composant de l'objet visible sur chaque page (404 : bol vide) |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md (scène, trois bouillons, vedette + grille, escalier, grille horaire, plan) |
| R3 | tenu | premier écran d'accueil rempli (bol débordant + texte) |
| R4 | tenu | h1 accueil 89 px à 1440, plus gros élément du premier écran |
| R5 | tenu | affichage ≤ largeur source / 1,5 : héros 768 ≤ 1320, udon 440 ≤ 480, teriyaki ≤ 682, gyoza ≤ 384 |
| R6 | tenu | deux bols de ramen en couleur au premier écran |
| R7 | sans objet | photos de plats disponibles |
| R8 | tenu | Zen Old Mincho + Zen Kaku Gothic New ; aucun texte sous 15 px ; prix plus petits que les noms |
| R9 | tenu | cobalt, porcelaine, soja ; motif damier et grain |
| R10 | tenu, une réserve | entrée, révélation, bouillons, view-transition du titre ; survols à 2 propriétés, sauf le lien du pied KYW (paquet partagé, non surchargé) |
| R11 | tenu | 33 lignes, grille + nav collante ; carte mobile 5 191 px |
| R12 | tenu | 33 / 33 prix retrouvés |
| R13 | tenu | Chashu, canard, simple, udon tempura, teriyaki-don avec prix |
| R14 | tenu | aucune affirmation hors donnees.json ; `priceRange` retiré du JSON-LD |
| R15 | tenu | baseline retirée du chapeau Esprit (restait en double avec le pied) |
| R16 | tenu | un bouton plein par écran ; téléphone géant sur infos seulement |
| R17 | tenu | 390×844 : logo, bol, h1, CTA dans le premier écran (la note Google est sous le pli) |
| R18 | tenu | à 1440×900, chaque h1 intérieur tient dans les 500 premiers pixels (carte, infos, Esprit : fin à 392 px après réduction du corps) |
| R19 | tenu | `OK R19` ; polices 33,6 Ko |
| R20 | tenu | relecture ci-dessous |
| R21 | tenu | 0 glyphe d'icône |
| R22 | tenu | 390, 768, 1280 et 390→800→390 : aucun débordement |

## R20 : relecture (pleines pages 1440 et 390)
Corrigé : logo d'en-tête presque invisible ; « Saint-/Loup » coupé ; carte udon recouverte par la photo teriyaki et prix illisible sur cobalt ; tableau horaire désaligné sur ordinateur ; étiquettes verticales empilées au-dessus des titres (Esprit, Infos) ; 404 mobile sans marges ; index de la carte resté sur « Boissons » après retour en haut ; onglet courant sans survol.

## QA section-layout-systems et photo
Motifs rendus = plan. Ratios 1:1, 4:5, 16:9 ; `object-position` explicite ; texte sur photo : aucun (le h1 touche seulement l'anneau de damier) ; aucune image agrandie.
