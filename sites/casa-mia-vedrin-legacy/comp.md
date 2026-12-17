# Comp du premier écran · Casa Mia

Fichiers : `.hallmark/comps/c1.html` (+ c1.png), `.hallmark/comps/c2.html` (+ c2.png). Pas de clé image : comps en HTML.
Axe varié : image-led contre type-led. c1 : la salle en plein cadre, titre au bas à gauche, phrase et actions à droite (Poster). c2 : titre et actions à gauche, photo cadrée à droite (Stage).
Choix : **c1**. La photo de salle est la seule chose forte du site d'origine et il la place déjà seule au centre ; c2 est le hero « texte à côté d'une image » le plus courant. Défaut constaté sur c1 : la photo ne couvrait pas son cadre (conteneur sans hauteur), corrigé dans `page.css` (`.hero__photo [data-slot]`).
Inventaire des médiums : hero = `raster` (photo cliente 01-salle, 800 px, étirée au plein cadre, à remplacer par un fichier plus grand) ; carte = `code` ; horaires = `code` ; assiettes = `raster` (photos clientes 287 à 600 px, légendes d'après `index.json`). Aucune région `neither`. Les trois questions de reproduction : phase 2.

## Reproduction (phase 2, capture 1280x800 côte à côte : `.hallmark/shots/c2-comp-vs-build.png`)
- **Masse** : la salle occupe tout le cadre sous la barre, titre au bas à gauche, bloc phrase et actions à droite : même répartition que c1.
- **Intervalle** : titre et bloc latéral sur la même ligne de base, 64 px de marge basse, colonnes 1 à 8 et 9 à 12 : reproduit.
- **Entrée** : l'œil entre par le titre en capitales fines puis descend vers le bouton orange ; la nav reste une ligne de 73 px : reproduit.
- **Plus grand écart** : la photo du build était nettement plus sombre que la comp (filtre brightness 0,94 et dégradé trop haut). Corrigé : filtre propre au hero (brightness 1,04) et dégradé abaissé ; contraste du titre mesuré 9,2:1 au 80e centile du fond.
stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`
