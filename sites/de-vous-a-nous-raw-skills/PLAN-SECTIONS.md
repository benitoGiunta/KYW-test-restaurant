# PLAN-SECTIONS · De Vous à Nous (raw-skills)

Skill : `section-layout-systems` (forme choisie selon la forme du contenu). Motifs codés : SCENE (pleine page), TARIF (grille de prix), BANDE (photo pleine largeur), PT (photo/texte), ENFILADE (carrousel), LISTE (carte en rubriques), ARDOISE (liste sur laque), GRILLE-H (horaires), PLAN (accès), NUM (numéro géant), APPEL (fin de page).

## Accueil `/`
1. **SCENE · La couverture** (laque, exclusif) : assiette 02 à fond perdu à droite (≈ 60 %), cartouche de biais qui chevauche l'image et porte le h1 « Cuisine de chef à Montigny-le-Tilleul », fil courant « RESTAURANT · DE VOUS À NOUS » sur l'arête, bouton plein Réserver. Mobile : image en haut 56 vh (object-position 40 % 50 %), cartouche qui remonte sur l'image.
2. **TARIF · Le Menu Dégustation** (page intérieure crème qui chevauche la scène) : O6, 45 € / 52 € en chiffres d'affiche, vins 22 € / 27 €, fromages ; composition du menu en 4 temps avec les plats nommés (R13).
3. **BANDE · Une assiette, pleine largeur** (O3, photo 03, légende d'une ligne).
4. **PT · La salle à la fresque** (fond fresque) : photo 12 + texte court (produits de Rungis, carte selon les arrivages), angle d'or.
5. **Assiettes en vignettes** (crème, 3 photos 08 / 10 / 09 en rangée décalée, sans texte de plat inventé) + lien vers la carte.
6. **APPEL** (laque) : jours d'ouverture en une phrase + Réserver.
Motifs : SCENE, TARIF, BANDE, PT, vignettes, APPEL : aucun répété.

## Carte `/carte/`
R11 : 19 lignes de carte + 5 lignes de menu ≈ 24 lignes → **grille régulière + navigation collante** qui suit la lecture ; 3 niveaux : vedette (Menu Dégustation dans un cartouche), signatures avec photo (foie gras 05, gibier 09), reste.
1. Ouverture (laque) : h1 « La carte, au fil des arrivages » dans un cartouche droit, photo 05 à droite, h1 sous 500 px.
2. Navigation collante (angles d'or numérotés 01–04).
3. **Vedette** : cartouche crème « Menu Dégustation » (45 / 52 €, vins, fromages).
4. **LISTE · Entrées** (crème, 2 colonnes de lignes insécables) avec signature foie gras (photo 02 non : 05 déjà en héros → vignette absente, la signature est typographique).
5. **LISTE · Plats** avec vignette 09 (gibier) en tête de rubrique.
6. **LISTE · Desserts et fromages** (prix compris dans le menu, dit une fois).
7. **ARDOISE · Bulles et apéritif** (laque, exclusif : liste en craie Josefin sur fond laqué, photo 18).
8. APPEL : « Réserver une table ».

## Maison `/maison/`
1. **Ouverture côte à côte** (O10, crème) : h1 « Une maison de chef depuis 2005 » dans un cartouche droit à gauche (≤ 40 %), photo 04 jusqu'au bord droit.
2. **Deux dates** (laque, exclusif) : deux cartouches jumeaux 2000 / 2005 (deux dates seulement : pas de frise, R15).
3. **L'objet** (crème) : la couverture du menu 19 montrée entière + texte « la carte change selon les marchandises, livrées de Rungis ».
4. **ENFILADE · Salle, véranda, terrasse** (fond fresque, exclusif) : carrousel scroll-snap de 5 espaces (11, 13, 14, 15, 16), étiquette par espace, indice de défilement.
5. APPEL.

## Infos `/infos/`
1. Ouverture (crème) : h1 « Venir rue de Grand Bry » + façade 01 (héros, adresse lisible).
2. **NUM** (laque, exclusif au site) : le numéro en très grand dans un cartouche, lien tel: ; e-mail et Facebook dessous.
3. **GRILLE-H** (crème, O8) : jours × midi/soir, fermé en sombre, sans heures ni statut ; phrase « heures précises au téléphone ».
4. **PLAN** (fresque) : plan stylisé (SVG d'auteur : rue, maison dans un cartouche) + lien Google Maps (externe signalé) + photo 17.
5. APPEL (groupes jusqu'à 40 couverts ? non confirmé dans donnees.json → omis).

## 404
Cartouche vide de biais sur laque, « Cette page n'est pas à la carte », liens vers les pages.

## Contrôles
- Aucun motif 3 fois de suite ; PT : 1 fois sur l'accueil, 1 fois sur maison (ouverture O10).
- Formes exclusives : SCENE (accueil), ARDOISE (carte), Deux dates + ENFILADE (maison), NUM + PLAN (infos).
- R13 sur l'accueil (TARIF), R15 horaires détaillés sur Infos seulement, R16 numéro géant sur Infos seulement.
