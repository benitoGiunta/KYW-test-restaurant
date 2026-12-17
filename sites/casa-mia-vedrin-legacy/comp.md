# Comp du premier écran · Casa Mia

Fichiers : `.hallmark/comps/c1.html` (+ c1.png), `.hallmark/comps/c2.html` (+ c2.png). Pas de clé image : comps en HTML.
Axe varié : image-led contre type-led. c1 : la salle en plein cadre, titre au bas à gauche, phrase et actions à droite (Poster). c2 : titre et actions à gauche, photo cadrée à droite (Stage).
Choix : **c1**. La photo de salle est la seule chose forte du site d'origine et il la place déjà seule au centre ; c2 est le hero « texte à côté d'une image » le plus courant. Défaut constaté sur c1 : la photo ne couvrait pas son cadre (conteneur sans hauteur), corrigé dans `page.css` (`.hero__photo [data-slot]`).
Inventaire des médiums : hero = `raster` (photo cliente 01-salle, 800 px, étirée au plein cadre, à remplacer par un fichier plus grand) ; carte = `code` ; horaires = `code` ; assiettes = `raster` (photos clientes 287 à 600 px, légendes d'après `index.json`). Aucune région `neither`. Les trois questions de reproduction : phase 2.
