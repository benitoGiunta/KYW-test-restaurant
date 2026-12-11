# Comp · premier écran

Fichiers : `.hallmark/comps/c1.html` (type-led, compteur à droite) et `c2.html` (image-led, photo du bar à droite). Axe de variation : type-led contre image-led. Les captures ont été écrites sous le même nom par `capture.mjs` (la seconde a écrasé la première, voir ETAT.md) ; choix fait sur la structure.

Choix : **c1**. Raison : la photo du bar est en 1200 px, trop petite pour tenir un demi-écran sans flou, et la réservation (téléphone en figure Gabarito) est l'action unique ; la photo passe en bande pleine largeur sans titre juste dessous.

Inventaire des médiums : titre, téléphone et prix en `code` (Gabarito) ; bar, cocktail, terrasse, salles, plats à emporter, vins en `raster` (photos du client) ; mascotte en `raster` (PNG du client). Aucune région `neither`. Les trois questions de reproduction : phase 2.

## Reproduction (phase 2, 1280x800, `.logs/atelier-legacy-p2/planche-cmp.png`)
- Masse : le titre Gabarito en deux lignes domine à gauche, le compteur clair pèse à droite : reproduit.
- Intervalle : la comp serrait titre, accroche et bouton ; le site garde 24 px entre titre et accroche, 40 px avant les actions et 32 px de gouttière vers le compteur.
- Entrée : l'oeil entre par le titre puis le téléphone en figure : reproduit.
- Plus grand écart : la bande photo du bar est entrée dans le hero (la comp la laissait sous le pli), et le compteur porte un second contrôle (réservation en ligne) en contour ; décision : la bande remplit le bas du premier écran (REFLEX 44c et 79 levés par la mesure).
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)` ; `hero-review: self · ship · 1 finding · 1 resolved`.

