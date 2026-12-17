# Audit Hallmark · Bord'O · 17/12/2026

**Source** : https://www.bord-o.be (Wix Studio), HTML et captures dans `data/restaurants/bord-o-wepion/site-actuel/`. Genre inféré : editorial (brasserie, lieu et photographies d'abord). Rendu du HTML sauvegardé sans le CSS externe : les tells ont été lus aussi sur `desktop-haut.png`.

## Lecture en quatre lignes
1. **Pour quoi** : donner envie de venir déjeuner ou dîner à Wépion et réserver (un lien externe, le téléphone, le mail) ; action unique : réserver une table.
2. **Ce qui reste** : les très bonnes photos (salle, terrasse sur la Meuse, assiettes au logo), la carte HTML avec prix, le nom « BORD ' O », la baseline « Une Brasserie Nouvelle Génération », le brun du bandeau.
3. **Ce qui se lit généré** : 1167 FAIL et 255 REFLEX sur le HTML Wix (surtout `#000`/`#fff` purs, gate 7a), 12 sections et 623 mots (58, 59), hero vide de 644 px (79), section « Informations et contact » mince (77), conteneurs identiques (F7).
4. **Ce qui est cassé** : fenêtre contextuelle de plateaux et bandeau cookies qui recouvrent le hero au premier écran, annonces Saint-Valentin et Écailler en PDF image, adresse n°27 (restaurants.json) contre n°29 (site), pas de contraste sur les boutons de galerie (40, 41).

## Structure d'origine
Accueil one-page (hero photo avec annonce, à propos, menu, informations, contact, réservation) + `/menu` à onglets (Boissons, Entrées et Plats, Desserts) + deux PDF. Nav : Accueil, Menu, Réservation, logo centré sur barre brune. Mobile : captures `mobile-*.png`, même ordre. Copie : courte, correcte.

## Findings par tier (before.txt)
Floor : 7a (noir et blanc purs), 34/50 non applicables au HTML Wix. Reflex : 77, 79. Finish : F1 guillemets droits, F3 pas de `text-wrap: balance`, F7, F21 (h1 suivi de h6). Jugées : 58 (623 mots), 59 (12 sections), 11 (deux hovers), 40/41 (contraste galerie), 49 (libellé long).

## Axes d'amélioration, par coût
Peu cher : tokens teintés, balance, niveaux de titres. Moyen : cuire annonces en HTML (fait : page Écailler), carte en rangées. Seul le redesign complet règle : composition du premier écran (annonce et pop-up recouvrant), rythme des sections et chrome.
