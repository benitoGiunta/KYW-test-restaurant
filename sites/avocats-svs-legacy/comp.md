# Comps du premier écran

- `.hallmark/comps/c1.html` (c1.png) : asymétrique, titre et numéro à gauche, comptoir (trait, adresse, noms) à droite.
- `.hallmark/comps/c2.html` (c2.png) : centré, numéro en tête, titre dessous.
- Axe : symétrie / asymétrie. Choix : **c1**. Le comptoir répond à « où et qui » sur le même écran ; c2 laisse le premier écran vide sous l'adresse, comme la page d'attente.
- Inventaire : titre, actions, adresse, noms et trait = `code` ; logo = `raster` (client) ; photo = `neither` (aucune, région coupée).

## Reproduction (phase 2, c1 contre le rendu à 1280x800)
- Masse : titre à gauche (7fr), comptoir à droite (4fr), trait en tête du comptoir : reproduit.
- Intervalle : la comp colle accroche et numéro au titre ; le rendu aère (24 et 40 px) et centre les deux colonnes dans l'écran (`min-height` en `svh`).
- Entrée : le titre, puis le trait qui se trace une fois (900 ms) et mène à l'adresse.
- Plus grand écart : le numéro géant de la comp est devenu le bouton « Appeler le 081 22 33 26 » (cible 48 px) ; le numéro reste dans la barre collante et en grand dans la section Contact. Écart gardé.
