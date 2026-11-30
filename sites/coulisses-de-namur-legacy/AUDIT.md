# Audit Hallmark · Les Coulisses · 2026-11-30

Source : https://lescoulissesdenamur.be (WordPress, Enfold, Revolution Slider), HTML et captures sauvegardés dans `data/restaurants/coulisses-de-namur/site-actuel/`. Le sloplint `--before` n'a pas été lancé en phase 1 (CSS externe absent) ; l'audit est lu sur la capture `desktop-haut.png` et `donnees.json`. Genre inféré : atmospheric (salle sombre, bordeaux, bougies et verres). Hypothèse : le slug dit « namur », le restaurant est à Floreffe.

## Lecture en quatre lignes
- Pour quoi : réserver une table (bouton Réservation vers Resto.be, téléphone).
- Ce qui reste : logo calligraphique, palette sombre et bordeaux, carte HTML avec prix, horaires clairs.
- Ce qui se lit généré : hero Revolution Slider plein écran avec voile pointillé et titre centré (gates 18, 44b) ; menu de huit entrées dont un bouton cerclé ; pop-up masquant le contenu.
- Ce qui est cassé : photos de 226 à 760 px, page Boissons vide, page Menus renvoyant à Facebook, 5 erreurs console, adresse écrite « Emilie » et « Emile ».

## Structure d'origine
Multipage : accueil (hero, horaires, infos), À la carte, Carte Boissons et Vins, Menus, Photos, Take Away Menu de Noël, Contact, bouton Réservation. Hero poster plein écran, pop-up de déménagement, mobile non audité.

## Findings par tier (lus, non mesurés)
- Floor : 12 (hero lisible sans scroll) compromis par le pop-up ; 7 (animations sans repli) probable sur le slider.
- Reflex : 18 carrousel auto ; 6a hauteur `vh` du hero.
- Finish : 54 labels en capitales espacées dans le menu ; 69 horaires dits deux fois.

## Axes d'amélioration
Par coût : remplacer le pop-up par un bandeau (faible) ; carte en Rows (faible) ; hero Counter faute de grandes photos (moyen) ; seules des photos du nouveau local règlent la matière visuelle (hors portée du full).
