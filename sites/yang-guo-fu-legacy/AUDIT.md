# Audit Hallmark · Yang Guo Fu · 2026-12-01

Source : https://yangguofubelgium.be (HTML sauvegardé `data/restaurants/yang-guo-fu/site-actuel/`, CSS externe absent ; tells lus sur les captures). Genre inféré : editorial (restaurant de quartier, photographies de plats). Avant : `.hallmark/before.txt` (17 FAIL, 6 REFLEX, 11 WARN, mesurés sans feuille de style : une partie vient du rendu sans CSS).

## Lecture en quatre lignes
1. Pour quoi : composer un bol de malatang au poids et passer commande en ligne (action unique : « Commande en ligne »), ou venir Rue Saint-Jacques 30.
2. Ce qui reste : le hero sombre plein cadre sur le bol, le ton noir ardoise et l'orange du logo, le prix au poids, les quatre bouillons avec caractères chinois, les six sauces.
3. Ce qui se lit généré : emoji dans les h2 (30a), quatre icônes en tuiles (3), trois cartes sur fond clair, template Colorlib et mention « All rights reserved » (19), pas de `:focus-visible` (26a), pas d'`overflow-x: clip` (34), texte sans cap à 1920 (44d), boutons de 17 px (39b).
4. Ce qui est cassé : pas de `<title>` sur l'accueil, `h2` suivi de `h4`, dimanche absent des horaires, prix des ingrédients absents, `online_order/` sans contenu exploitable.

## Structure d'origine
Deux routes : `index.php` (one-page : hero, explication, 4 gestes, prix, 4 bouillons, 6 sauces, contact) et `contact.php` (infos, horaires, carte Google). Nav : Accueil, Commande en ligne, Contact, FR/EN. Pas de footer propre (crédit Colorlib). Animations : AOS et WOW (fade-up). Images : 8 visuels de marque, logo, vignettes d'étapes. Mobile 375 : titre énorme en capitales, bouton plein, lisible. Copie : française, deux tirets cadratins, deux emoji, piments en emoji.

## Findings par tier
Floor : 19 tiret, 26a focus, 30a emoji x2, 34 overflow, 44d cap 1920, 58 (131 mots sur un écran), 76 images (chemins relatifs sans CSS ni assets). Reflex : 26b `:active`, 39b hauteur des boutons, 44c hero plus haut que le pli (artefact du rendu sans CSS). Jugées : 3 (tuiles d'icônes), 8 (hero, tuiles, bandeau), 54 (aucun eyebrow), 63 (aucun point médian), 69 (horaires dits deux fois, une par page, voulu), 83 (photos de marque sans photo de salle).

## Axes d'amélioration
Peu coûteux : title, états, cap de largeur, emoji et tirets. Moyens : carte en table avec prix quand ils existeront. Seul full règle : la composition (tuiles et cartes génériques), la typographie condensée sans voix, l'absence de pied de page.
