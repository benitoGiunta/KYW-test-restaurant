# Plan de sections (skill section-layout-systems)

Forme du contenu → motif. Aucun motif trois fois de suite ; une forme exclusive par page (★).

## Accueil `/`
1. **Scène de l'arcade** ★ (fond noir, pleine page) : trois étages d'arches (Gradins) ; l'arche centrale, grande, porte la pizza 02 ; h1 « La pizzeria du Colisée, au cœur de Namur » chevauche l'arche ; CTA Commander + lien Carte. Contenu : marque, produit, action.
2. **Deux tailles, une arène** ★ (pierre claire) : Anneau, deux cercles en proportion réelle 33 cm et 50 cm ; Margherita 10,00 € / 22,50 € ; phrase sur les deux formats. Contenu : un fait chiffré réel (R13).
3. **Affiche des plats** (pierre) : O7, liste de grand corps : Mortadella, Salsiccia (nouveautés), Colosseo, Ravioli… avec prix ; deux Arcades photo (08, 06) à droite. Contenu : 4 à 5 plats nommés (R13).
4. Gradins (séparateur) puis **Appel de fin** (noir) : « Livraison gratuite dès 2 plats » renvoie à infos, bouton Commander. Pied.
Fonds : noir → clair → pierre → noir (3 changements).

## Carte `/carte/`
1. Ouverture : Corniche noire courte, h1 « La carte de la Roma » + phrase (94 plats, 33 et 50 cm) + filtre texte (JS, tout visible sans JS) ; h1 < 500 px (R18).
2. **Index collant en arcades** ★ (O12) : 7 rubriques en petites arches, collant aussi en mobile (défilement horizontal avec indice).
3. **Sélection illustrée** (niveau 1 vedette + 2 signatures) : nouveautés Mortadella, Salsiccia en vedette ; trois Arcades photo (04 carpaccio pizza Carpaccio ? non : photos sans nom de plat certain → légendes par rubrique : « Pizzas », « Pâtes », « À partager »).
4. **Rubriques repliables** (`<details>`, niveau 3) : pizzas ouvertes en bureau, colonnes de prix 33 cm / maxi 50 cm alignées ; autres rubriques en grille régulière ; Corniche comme titre de rubrique ; rubriques insécables.
5. Appel de fin : Commander par téléphone.
R11 : 94 lignes > 60 → repliables + filtre + sélection + index collant ; mobile < 6 000 px à l'ouverture (rubriques fermées en mobile sauf la première rangée).

## Maison `/maison/`
1. Ouverture : arche portrait (09) à droite, h1 « Une pizzeria romaine à Namur depuis 2003 » qui chevauche l'arche (fond clair).
2. **Les trois portes** ★ (O11 adapté) : trois arches de texte égales : à emporter et livraison d'abord, puis la salle à la demande des clients, puis la pause du Covid — séquence de l'histoire sans frise (moins de 3 dates réelles).
3. Corniche noire « Fait maison » : photo 05 comptoir + valeurs réelles (produits frais, préparation maison, livraison gratuite, plus de 20 ans).
4. La salle : petit format 11 + phrase « quartier rénové » (citation du site).
5. Appel de fin : réserver une table (lien formulaire du site, externe signalé).

## Infos `/infos/`
1. Ouverture : h1 « Horaires, adresse et livraison » sur noir, arche surbaissée photo 03 camionnettes.
2. **Grille des horaires** (O8, Corniche) : jours × midi/soir, dimanche fermé en sombre ; pas de statut.
3. **Anneaux de livraison** ★ : deux anneaux concentriques autour de « Rue Général Michel 23 » : dès 2 plats (12 quartiers), dès 3 plats (4) ; liste lisible en clair aussi.
4. **Adresse et plan stylisé** : ellipse de l'arène avec repère, lien Google Maps (GPS), le numéro en très grand (seule apparition du site), lien réserver, réseaux.
Pied (une ligne d'horaires).

## 404
Arche vide sur noir, « Cette arcade ne mène nulle part », liens accueil et carte.

## Motifs par page (R2)
| Page | Ouverture | Forme exclusive |
|---|---|---|
| Accueil | scène plein écran à trois étages | Anneau 33/50 cm |
| Carte | corniche + filtre | index en arcades collant |
| Maison | arche portrait chevauchée | trois portes |
| Infos | arche surbaissée sur noir | anneaux de livraison + grille horaires |
