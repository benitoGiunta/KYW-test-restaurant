# Comps du premier écran

- c1 : `.hallmark/comps/c1.html` (.png) : couloir centré, colonne du logo au-dessus du nom.
- c2 : `.hallmark/comps/c2.html` (.png) : asymétrique, texte à gauche, grande colonne grise à droite.
- Axe : symétrie / asymétrie. Choix : c1 ; dans c2 le nom se colle sous la nav, la colonne devient un aplat vide et le texte perd son centre.
- Comps produites après le premier build statique (mêmes tokens), et non avant.
- Médiums : monogramme LS = raster (logo du cabinet) ; tout le reste = code ; aucune région sans source.

## Reproduction (phase 2, 1280x800)

- Masse : la colonne du logo puis le titre sur deux lignes, comme c1.
- Intervalle : colonne, nom, titre, boutons, adresse dans le même ordre et le même couloir centré.
- Entrée : c1 est fixe ; le site déroule la colonne une fois.
- Plus grand écart : dans c1 la colonne flotte sous la barre ; elle pend désormais du haut de la page, comme dans le logo du cabinet (gardé).
