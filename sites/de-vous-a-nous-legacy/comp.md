# Comp · De Vous à Nous

Comps du premier écran : `.hallmark/comps/c1.html` (façade pleine page, titre en bas, poids image) et `c2.html` (colonne titre 5/12 à gauche, image 7/12 à droite), capturées en `desktop` dans `.hallmark/comps/`. Axe de variation : image-led contre type-led.
**Choix : c1.** Le hero d'origine est un poster plein écran ; la posture Poster est gardée (approche conservée), la façade identifie le lieu. Raison : c2 déplace le centre de gravité vers le texte et rompt la posture. Écart assumé : les captures n'ont pas été relues en détail en phase 1 (QA en phase 2).
Inventaire des médiums : hero = `raster` (façade du client) ; bande salle = `raster` ; menu et suggestions = `code` ; galerie = `raster` (5 plats du client) ; terrasse = `raster` ; aucun `neither`. 
**Reproduction (phase 2, 1280x800, c1 rendu à côté du build : `.hallmark/shots/dvn2-c1-comp.png` et `dvn2-c1-built.png`).**
- Masse : la façade tient toute la largeur et la hauteur de l'écran, le titre en bas à gauche porte le poids typographique ; reproduit. Écart : la nav sticky de 72 px prend le haut, l'image occupe donc 688 px au lieu de 800.
- Intervalle : titre, ligne d'appui, boutons à 16 et 24 px, marge basse 40 px ; dans c1 le bloc titre est plus bas et plus tassé (réservation = simple lien). Écart assumé : bouton Réserver contour + lien, sinon la réservation n'est pas atteignable.
- Entrée : c1 sans entrée animée ; le build aussi (la page ne bouge qu'au reveal sous le héros).
- Plus grand écart : le voile du build assombrit davantage l'image (dégradé encre 88 % puis 50 % à 38 % de hauteur, et sépia 8 %) que la comp, qui laisse le ciel pur. Traité : dégradé resserré, filtre allégé ; reste plus sombre dans le tiers bas, nécessaire à la lecture du titre sur le gravier.
Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
