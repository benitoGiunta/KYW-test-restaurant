# PLAN-SECTIONS — section-layout-systems

Motifs : S = scène pleine page, M = masque losange + texte, G = grille de losanges, B = bande d'aplat, P = photo pleine largeur, L = liste typographique, I = index collant, F = frise d'étapes, T = tableau/coordonnées, C = appel de fin.
Aucun motif 3 fois de suite ; au plus 2 photo/texte par page, jamais de suite.

## Accueil (`/`)
1. **S Scène « Taille »** (exclusive) : fond noir, photo 07 (grill, flammes) dans un grand losange à droite, h1 « Viandes maturées et feu de bois à Namur » en surimpression qui chevauche la pointe gauche ; CTA Réserver (plein rouge) + lien téléphone discret. Forme du contenu : 1 titre, 1 chapeau (baseline), 1 action.
2. **M « Deux chambres, des pièces brutes »** (crème) : photo 12 dans un losange moyen, texte positionnement. Bord bas en pointe.
3. **G « Ce qui passe sur la braise »** (noir, exclusive) : échiquier de 4 losanges-plats (R13) : entrecôte du moment 32 €, hampe 27 €, pluma 35 €, Assiette des Amis 110 €, avec lien carte.
4. **B Menu Viandard** (rouge) : 69 € / pers., 5 viandes, 3 services, conditions (dès 2 personnes, table entière, dernières commandes). Une seule grande valeur chiffrée (O9).
5. **P La salle** : photo 03 pleine largeur (cadrage horizontal), une ligne de légende.
6. **C Réserver** (crème) : action principale + horaires en une ligne (R15 : le détail est sur infos).

## Carte (`/carte/`) — 68 lignes : R11 « plus de 60 »
1. Ouverture : h1 « La carte, du couteau à la braise » à gauche, photo 02 en losange coupé au bord droit (R18 : h1 dans les 500 px).
2. **Sélection illustrée en tête** (3 niveaux) : vedette Menu Viandard (bande rouge étroite), 3 signatures avec photo en demi-losange (entrecôte du moment 02, assiette découverte 09, Pornstar Martini 13), puis le reste.
3. **I Index collant** (exclusif) : rail de losanges-repères par famille, collant aussi en mobile, défilable horizontalement avec indice de défilement.
4. **L Familles repliables** (`details`, fermées en mobile, ouvertes en bureau par script inline) : rubriques insécables, nom / description / prix à droite (prix jamais plus grand que le nom), « Le midi » (lunch, steak du midi) en tête des plats.
5. C : Réserver une table.
Filtre : reporté en phase 2 (JS), noté dans ETAT.

## Maison (`/maison/`)
1. Ouverture : h1 « La maison d'Elise et Gaëtan » + chapeau à gauche, photo 15 dans losange débordant à droite (O10).
2. **F « De la pièce brute à l'assiette »** (exclusive) : 4 étapes taillées en losange (découpe 08, maturation 12, feu de bois 11, assiette 09), texte tiré de positionnement/spécialités.
3. **L Ce qu'on fait ici** (crème) : valeurs en liste de grand corps avec repère losange.
4. **M Le bar** : photo 17 en losange + apéros maison (Dgin' A Co Soif, Picon de Gaëtan) avec prix.
5. C : voir la carte / réserver.

## Infos (`/infos/`)
1. Ouverture : h1 « Rue Saint-Joseph, 10 à Namur » + photo 03 de la salle en demi-losange.
2. **T Coordonnées** : horaires en phrase (jours connus seulement, R14), adresse, **le numéro en très grand (seule fois du site, R16)**, réservation en ligne (externe signalé).
3. **Plan stylisé** (exclusif) : losange-repère posé sur une grille de rues stylisée, lien Google Maps (coordonnées).
4. **P Terrasse** : photo 05 pleine largeur, matière bûches en fond de bande (04 en texture sombre).
5. C : Réserver.

## 404
Losange vide au centre, « Cette pièce n'est pas à la carte », retour accueil et carte.
