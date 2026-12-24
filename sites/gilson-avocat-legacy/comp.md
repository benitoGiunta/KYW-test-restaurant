# Comps du premier écran (sans clé image)

- `.hallmark/comps/c1.html` : texte à gauche, mosaïque des 7 portraits à droite (image-led, asymétrique).
- `.hallmark/comps/c2.html` : numéro en très grand, centré (type-led, symétrique).
- Captures : `.hallmark/comps/c1/`, `.hallmark/comps/c2/`.

Choix : **c1**. Les personnes sont la matière la plus forte du cabinet (seules photos réelles) ; c2 laisse la moitié de l'écran vide et n'annonce qu'un numéro, qui reste le premier bouton de c1.

Inventaire : titre, phrase, boutons, adresse = `code` ; mosaïque = `raster` (portraits du site du cabinet) ; aucune région sans source.

## Reproduction (phase 2, contrôle à 1280x800)

- Masse : reproduite. Texte à gauche (5/12), mosaïque des 7 portraits à droite (7/12) ; la huitième case porte désormais le cartel (nom du portrait survolé ou au focus).
- Intervalle : un seul écart entre les colonnes (`--gap-columns`), portraits serrés à 8 px ; le premier écran est rempli (`min-height: calc(100svh - --mast-h)`).
- Entrée : le titre condensé, puis le bouton d'appel plein, seul aplat bordeaux de l'écran.
- Plus grand écart : portraits en 4/5 au lieu de carrés et titre condensé (thème Editorial), pour remplir la hauteur et tenir la voix du thème. Gardé.
