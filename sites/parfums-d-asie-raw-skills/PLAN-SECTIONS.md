# Plan de sections (section-layout-systems)

Forme choisie selon la forme du contenu ; aucun motif trois fois de suite ; une forme exclusive par page (R2).

## Accueil
1. **Scène de la lanterne** (exclusive, pleine page) : fond laque + halo ; cordon depuis l'en-tête jusqu'au cadre-lanterne 3:2 (photo 00) ; h1 « Parfums d'Asie » qui chevauche le bandeau bas du cadre ; ligne « cuisine chinoise et thaïlandaise, rue Patenier, Salzinnes » ; bouton Réserver. Contenu : marque + promesse → scène.
2. **Rangée de lanternes** (exclusive) : 6 menus à prix fixe (contenu = liste courte de formules comparables) → lanternes suspendues à des cordons de longueurs variables, médaillon à lettre (A, B, D, T, L), prix ≥ 48 px. Fond papier. R13 + O6.
3. **Spécialités** (photo/texte n° 1) : 4 spécialités de donnees.json en liste d'affiche avec prix (O7), photo 05 en cadre-lanterne. Fond laque.
4. **Appel de page** : « Une table sous les lanternes » : lien vers la carte + bouton réserver. Fond rouge-lanterne (bandeau).

## Carte (> 60 lignes, R11)
1. **Ouverture** : h1 « La carte, du 01 au 113 » + chapeau ; sélection en tête (vedette canard laqué pékinois + 3 signatures en médaillons) ; filtre texte (phase 2, JS ; sans JS la carte entière reste lisible).
2. **Index collant** (O12) : 9 familles avec médaillon et nombre de plats ; barre défilante horizontale en mobile avec indice de défilement.
3. **Familles repliables** (exclusive : liste numérotée à médaillons) : `details` par famille (première ouverte), rubriques insécables, grille 2 colonnes à 1440, numéro en médaillon, nom, prix fr-BE.
4. **Menus et lunch détaillés** : composition complète des 6 menus (seul endroit où elle est développée, R15).
5. **Appel de page** : « Commander le 40 ? Appelez-nous » → bouton réserver / appeler.

## La salle
1. **Ouverture côte à côte** (O10) : h1 « Une lanterne au-dessus de chaque table » à gauche, photo 01 en cadre-lanterne à droite.
2. **Diptyque des espaces** (O11, une seule section) : banquette et comptoir bleu côte à côte, photo en arche puis médaillon et légende, le second décalé vers le bas ; empilés en mobile.
3. **Frise suspendue** (exclusive) : 3 photos (03, 02, 07) suspendues à des cordons de longueurs différentes ; carrousel horizontal en mobile.
4. **Appel de page** : venir en groupe → menu D pour deux, réserver.

## Infos
1. **Ouverture** : h1 « Rue Patenier 11, Salzinnes » + **numéro en très grand** (seule apparition du site, R16) + e-mail.
2. **Horaires en image** (exclusive, O8) : grille 7 jours × 2 services, mardi midi fermé en sombre.
3. **Accès** : plan stylisé (SVG : repère médaillon, quartier, coordonnées) ; lien Google Maps signalé. La photo du comptoir en cadre-lanterne est dans l'ouverture (R17).
4. **Avis et réseaux** : Google 3,8/5 (197 avis), Tripadvisor 4,3/5 (14 avis), Facebook.
5. **Appel de page** : réserver par téléphone ou par e-mail.

## Pied (toutes pages)
Adresse, horaires en une ligne, téléphone, action, Facebook, pages ; puis pied KYW inchangé.

## Vérification des motifs
Accueil : scène / rangée / photo-texte / bandeau. Carte : ouverture typographique / index / liste à médaillons / composition / bandeau. Salle : côte à côte / diptyque / frise / bandeau. Infos : ouverture-numéro / grille / plan / avis / bandeau. Aucune forme d'ouverture partagée ; R11, R13, R15, R16 logés ci-dessus.
