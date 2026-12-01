# Audit Hallmark · Yummy Ramen · 2026-12-01

**Source** : https://www.yummyramen.be (copie `data/restaurants/yummy-ramen/site-actuel/`, page.html + captures). Genre inféré : atmospheric (hero photo de bol sombre, ground noir, un jaune d'or). One-page Colorlib (Bootstrap, jQuery, owl) : Accueil, À propos, Notre carte, Commander en ligne, Photos, Contact. Pas de formulaire ni de module de réservation (téléphone). Carte = un JPEG 1804×2520, non indexable.

## Lecture en quatre lignes
1. Pour : décider de manger un ramen à Namur ; action unique : commander en ligne (ou téléphoner).
2. Reste : la photo de ramen plein cadre, le noir et le jaune d'or, la commande en ligne en premier bouton, l'adresse et le téléphone dans le hero.
3. Se lit généré : gabarit « hero, bandeau 3 infos, À propos, galerie, contact » (8, 77), étiquettes en capitales espacées (54/67), « RAMEN • MENU • BOL EN PIERRE » (63), « All rights reserved » (19), titres de section à 24 px sous un h1 de 32 px (78).
4. Cassé : horizontal scroll à tous les formats (scrollWidth 7208, owl carousel), logo.png non chargé (76), aucun :focus-visible (26a), svg sans aria (33), hero qui dépasse le pli à 1920 (44d).

## Structure d'origine
Pages : une seule (`index.php`), ancres #home-slider, #about_us, #menu, #photos, #contact. Nav : 6 liens en capitales espacées sur la photo. Footer : « All rights reserved » et crédit Colorlib. Hero : slider de 3 vues, photo de ramen, nom, adresse, téléphone, deux boutons jaunes. Animations : slider owl, animate.css. Images : 1 photo réelle de qualité (ramen), 3 à 4 rendus banque d'images (gyoza, tempura, yakitori, bol en pierre), 3 planches illustrées, logo de 70 px. Mobile 375 : voir `.hallmark/site-actuel/.hallmark/before/` (défilement horizontal). Copie : texte de gabarit mais les faits (shoyu, miso, tonkotsu, chefs, ingrédients frais, vegan friendly) sont gardés.

## Findings par tier (before.txt, 18 FAIL, 7 REFLEX, 4 WARN)
- Floor : 26a, 33, 34 (x8), 44d (x3), 58 (x2), 63 (x2), 76.
- Reflex : 26b, 39b (boutons de 17 px), 44c, 59 (écarts de 20 px), 77 (4 sections minces), 78.
- Finish : 19 (« All rights reserved »), F1 (apostrophes droites x5), F21 (h1 puis h3).
- Jugées (§ 5) : 6b (hauteurs en vh), 8 (gabarit hero + 3 infos + À propos), 9 et 23 (boutons jaunes identiques), 29, 44, 54 et 58 (capitales espacées, hero à trois blocs), 63, 66 (rien), 69 (horaires dits trois fois : hero, bandeau, contact), 77-79 (sections minces, titres faibles), 80-85 (galerie de planches illustrées et photos de stock, pied à copyright).

## Axes d'amélioration
Au moindre coût : focus visible, aria, apostrophes, débordement horizontal, logo. Plus cher : titres à l'échelle, une carte HTML (au lieu du JPEG), horaires dits une fois, galerie de planches remplacée. Seul le full règle : composition (hero qui mène avec le prix, carte en rangées, horaires en schedule) et système (une matière, un accent).
