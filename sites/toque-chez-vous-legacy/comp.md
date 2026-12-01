# Comp · Toque & Chez Vous (legacy)

Comps du premier écran : `.hallmark/comps/c1.html` (texte bas gauche sans plaque, photo en plein champ, poids à gauche) et `.hallmark/comps/c2.html` (même photo, texte sur plaque pâle de 1100px, symétrique). Axe : poids gauche (c1) contre plaque pleine largeur (c2).
Choix : **c1**. La photo de la sauce est le signal le plus fort du site ; une plaque la couvre. Une seule capture (`capture.mjs` ne produit qu'un écran par appel) a été regardée, c2 est jugée sur le code.

Inventaire des médiums : hero = raster (photo client 01) ; prestations, formules, étapes, salle, devis = code (type et filets) ; Toque Box, chef, galerie = raster (photos client 13, 02, 05, 10, 12). Aucune région `neither`. Les trois questions de reproduction viennent en phase 2.

## Reproduction (phase 2, capture 1280x800 côte à côte : comp c1 à gauche, site à droite)

- **Masse** : la comp pose le poids à gauche (titre bas gauche) contre la coulée de sauce au centre ; le site garde ce poids à gauche mais le bandeau et le slab occupent 116 px en haut, et le titre en Young Serif gras fait quatre lignes au lieu de trois.
- **Intervalle** : comp, titre et phrase serrés puis grand vide de photo à droite ; site, 24 px entre titre et phrase, 40 px avant les boutons, la sauce garde un couloir libre d'environ 50 px à droite du texte.
- **Entrée** : l'oeil entre par le titre, descend le long du filet de sauce jusqu'à l'assiette ; dans le site, l'assiette est entière dans le premier écran.
- **Plus grand écart** : première capture du site, le titre touchait le filet de sauce et l'assiette était coupée par le pli (`object-position` 40 %). Corrigé : `object-position: 70% 86%`, texte limité à 31rem. Les boutons (plein + contour) et le slab sont absents de la comp, ajoutés par la phase 2.
