# Comp · Grains de Folie (legacy)

Deux comps du premier écran (`.hallmark/comps/c1.html`, `c2.html`, gitignorés), avec `tokens.css` et `base.css`. Axe unique : poids gauche ou droite.
- c1 : titre ajusté 7/12 à gauche, plaque photo 5/12 à droite.
- c2 : plaque photo 5/12 à gauche, titre 7/12 à droite.
Le script `capture.mjs` n'a rendu qu'un écran (`screen-home-desktop.png`, la page d'accueil du chemin par défaut) : le choix s'appuie sur le raisonnement, pas sur deux captures comparées (voir ETAT.md).

**Choix : c1.** Le titre se lit en premier à gauche (sens de lecture), la plaque photo ancre le bord droit, le bouton de devis suit le titre sous le pli de lecture. c2 plaçait le titre loin du logo de la nav.

Inventaire des médiums : titre `code` (Six Caps ajusté) ; plaque `raster` (photo du client « table dressée », `table-verres-assiette`) ; nombre de salles `code` (11, constante). Aucune région `neither`.
Stamp : `comp: 2 built, no key · c1 chosen`.


## Phase 2 : reproduction (1280 x 800)
- **Masse** : la comp c1 posait GRAINS / DE FOLIE en deux lignes dans les colonnes 1 à 7 et la photo en 8 à 12. Construit tel quel, les deux lignes ajustées font 700 px de haut et repoussent bouton et photo sous le pli. Rendu final : une seule rangée pleine largeur (GRAINS à gauche, DE FOLIE en vermillon à droite, plafonnée à 44 vh), puis texte et plaque 4 / 3 en deux moitiés.
- **Intervalle** : filet de 5 pt en tête, 40 px entre l'affiche et la baseline, pas de 4 px ; l'écart avec la comp est l'intervalle affiche / baseline, resserré dans la comp, ouvert à 40 px ici pour que la plaque ne touche pas les pieds des lettres.
- **Entrée** : la comp n'avait pas d'entrée ; construit : « de Folie » se tire de gauche à droite en 720 ms (clip-path), une fois, coupé sous mouvement réduit.
- **Plus grand écart** : la rangée unique au lieu de deux lignes. Gardé : le pli (bouton visible à 1280 x 800 et 1440 x 900). Capture : `.hallmark/shots/*-hero-1280x800.png`.
