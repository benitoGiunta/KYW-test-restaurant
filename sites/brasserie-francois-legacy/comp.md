# Comp · Brasserie François (legacy)

Fichiers : `.hallmark/comps/c1.html` (+ `c1.png`), `c2.html` (+ `c2.png`). Axe varié : poids gauche/droite du premier écran. c1 : titre poster à gauche sur huit colonnes, phrase et action à droite sur quatre. c2 : tout empilé en une colonne.
Choix : **c1** (le titre hairline garde sa largeur d'affiche, l'action reste dans le premier écran, la photo de table n'est pas masquée).
Inventaire des médiums : hero = raster (07-table-assiette-saumon, client) ; carte, horaires, brunch = code ; salle et terrasse = raster (client) ; logo = raster (client). Aucune région sans soutien. 

## Reproduction (phase 2, 1280x800, `.hallmark/shots/bfl2-comp-vs-build.png`, auto-notation `self` : pas de sous-agent disponible)
- **Masse** : la comp pose le titre sur UNE ligne, bas gauche, ~58 % de la largeur ; le build l'avait cassé en deux lignes sur la photo (colonne de huit trop étroite pour 10,5 vw). Corrigé : `clamp(4.5rem, 7.6vw, 6.75rem)` + `nowrap` dès 60 rem.
- **Intervalle** : titre, puis phrase et actions à droite alignés sur la ligne de base du titre ; comp = bloc phrase à ~24 px sous la phrase ; build identique (grille 8/4, `align-items: end`).
- **Entrée** : l'oeil entre par le titre en bas à gauche puis monte vers l'assiette ; le dégradé de pied du hero n'était pas visible (z-index, voir leçon) : corrigé, le sol noir remonte comme dans la comp.
- Plus grand écart restant : la comp n'a pas de barre d'en-tête ; le build la porte (36 + 72 px), le hero est donc plus court de ~108 px. Conservé : la nav est exigée par l'ancre « Réserver ».
Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`
