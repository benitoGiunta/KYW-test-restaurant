# Audit Hallmark · Thaï Café Forest (Sabai Sabai) · 18/12/2026

Source : http://www.sabaisabai.be (Squarespace, one-page de groupe, en anglais), captures dans `data/restaurants/sabai-sabai/site-actuel/`, rendu sloplint dans `.hallmark/before.txt`. Genre inféré : atmospheric (fond ardoise bleu nuit, logo blanc, marques en cartes).

**Lecture en quatre lignes**
1. Pour quoi : présenter le groupe et ses trois marques (Thai Café, Tenshi, KioBox) et renvoyer vers leurs sites ; aucune action de réservation, de carte, d'horaire ni d'adresse.
2. Ce qui reste : fond ardoise nuit, logo « sabai sabai » blanc, trois entrées de marque, farm-to-table (De Croock, vingt ans), KioBox (5 millions de boîtes évitées), liens externes.
3. Ce qui se lit généré : cartes imbriquées (gate 4), 153 % de photographies sous le hero (83), hero qui s'arrête à 84 px (44c), deux sections seulement (77), pied « All rights reserved » (19).
4. Ce qui est cassé : image Sabai.png absente (76), script `websiteComponents` qui lève une erreur (render), aucun `:focus-visible` (26a), pas d'`overflow-x: clip` (34), svg sans label (33), restes de gabarit (« Nouvel Index », « Se connecter »).

**Structure d'origine** : une page, menu Home / Farm-to-table / KioBox / Green Energy ; hero = slogan de groupe sur trois cartes de marques ; sections Farm-to-table et KioBox ; Green Energy réduit à un titre ; pas de formulaire ; copie en anglais ; mobile 375 non lisible sans le script cassé.

**Findings** (8 FAIL, 6 REFLEX, 4 WARN, détail dans `before.txt`) : Floor 4 x3, 26a, 33, 34, 76, render ; Reflex 26b x2, 39b, 44c, 79, 83 ; Finish/jugées 19, 77, F21, 58.

**Axes d'amélioration** (par coût) : corriger les gates Floor (faible) ; donner au restaurant de Forest sa propre page (horaires, adresse, réservation, carte : seul `full` règle ce manque du site de groupe) ; carte de 100 plats en lignes avec prix ; réécrire le slogan de groupe en offre de table.
