# Comp · 6Boulettes · variante legacy

- Chemins : `.hallmark/comps/c1.html` (+ `c1.png`), `.hallmark/comps/c2.html` (+ `c2.png`), avec `tokens.css` et `base.css`.
- Axe qui varie : poids du premier écran (c1 : texte à gauche, photographie carrée sur champ vermillon à droite, 1 fr / 1 fr ; c2 : photographie en pleine hauteur à gauche sur 7 colonnes, texte à droite sur 5).
- Choix : **c1**. Le titre en Ultra à 72 px tient sur trois lignes et la photographie de six bols, cadrée dans le champ vermillon, devient l'objet du premier écran ; c2 écrase le titre (52 px) et perd le champ de couleur, qui est la matière du thème. c2 n'a été que capturé, non relu en détail.
- Inventaire des médiums : titre = code (Ultra) ; premier écran = `raster` (01-bols-vue-dessus.jpg, source client, 1024 × 1024) ; champ vermillon et trame de points = code (CSS) ; 600 g = code ; aucune région `neither`.
- Trois questions de reproduction (phase 2, capture 1280x800 côte à côte `c1.png` / build) :
  - Masse : comp, texte 1/2 et champ vermillon 1/2 avec photographie carrée encadrée ; build, mêmes proportions mais champ pleine hauteur collé au bord droit et trame de points à sa gauche. Reproduit.
  - Intervalle : comp, titre trois lignes, chapeau, boutons serrés ; build, même rythme (gap 24 px), titre plus gros (4,4 vw) et nav au-dessus. Reproduit.
  - Entrée : le titre en Ultra d'abord, la photographie ensuite ; identique.
  - Plus grand écart : le champ vermillon touche la nav (la comp n'en avait pas) ; gardé, la trame de points amortit le raccord.
