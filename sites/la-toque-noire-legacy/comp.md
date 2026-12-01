# Comp avant build · La Toque Noire (variante legacy)

- Comps : `.hallmark/comps/c1.html` (texte 7fr, puits téléphone 5fr, à droite) et `c2.html` (inversé : puits à gauche). Axe : poids gauche ou droite. Capture : `.hallmark/comps/screen-home-desktop.png` (la seconde capture a écrasé la première, c2 en main ; c1 se rejoue avec `capture.mjs`).
- **Choix : c1.** Le titre se lit d’abord, le numéro vient en réponse à droite, comme la carte lit nom à gauche et prix à droite. c2 plaçait le numéro avant le titre : le visiteur sans contexte lit un chiffre nu.
- Pas de clé image : « no key ».
- **Inventaire des médiums** : hero = `code` (type et puits ruled, aucune photo nécessaire) · Salle = `raster` (stand-in bibliothèque, à remplacer par la vraie salle) · close Horaires = `raster` (stand-in vin) · reste = `code`. Aucune région sans soutien : la copie n’a pas été coupée.
- **Reproduction (phase 2, 1280x800, comp c1 et build côte à côte)**
  - Masse : oui, titre à gauche et puits à droite, même répartition 7fr/5fr ; le build est plus grand (titre 7,2vw contre 5vw) car la gate 44c (écran à moitié vide à 1440) l’exigeait.
  - Intervalle : non à l’identique ; la comp laissait ~190px vides sous le hero, le build a une barre de nav et le début de « La carte » dans le pli, et un écart titre-lead plus généreux.
  - Entrée : oui, l’œil tombe sur « Une table italienne à Temploux. » puis le numéro.
  - Plus grand écart : la hauteur du hero (comp pleine hauteur et centrée, build compacte avec la carte qui affleure). Gardé : le build est juste, la comp avait mal jugé le vide ; waive 44c écrit dans page.css.
  - Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
