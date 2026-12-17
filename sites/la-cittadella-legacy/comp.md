# Comp avant build · La Cittadella

- `.hallmark/comps/c1.html` / `c1.png` : texte à gauche (titre sur 4 lignes), photo à droite en cadre. Axe : poids gauche/droite.
- `.hallmark/comps/c2.html` / `c2.png` : titre pleine largeur sur 2 lignes, photo pleine largeur dessous. Axe : type-led contre image-led.
- **Choix : c2.** La photo (nappe gris-blanc, format 7:3) fait un cadre pâle en c1 et le titre sur 4 lignes laisse le bas vide ; en c2 le titre remplit le premier écran, la pizza est vue en grand, action et phrase visibles à 1280 x 800. L'essai `mix-blend-mode: multiply` n'a pas fondu la nappe dans le papier : abandonné.
- **Inventaire des médiums** : hero = raster (photo client) ; histoire = raster (bibliothèque, placeholder crédité) ; carte, livraison, offre, horaires = code ; offres et livraison = raster client (mises en scène illustratives). Aucune région `neither`. Questions de reproduction : phase 2.

## Reproduction (phase 2, c2 contre le build à 1280 x 800)
- **Masse** : titre sur 2 lignes qui tient la moitié haute, photo pleine largeur dessous. Reproduit ; le titre passe à 8,4 vw (plafond 8 rem) pour remplir la largeur.
- **Intervalle** : 24 px entre titre, phrase et photo, filet sous la photo. Reproduit.
- **Entrée** : titre, phrase et deux actions visibles au premier écran, photo entamée par le pli sur mobile. Reproduit.
- **Plus grand écart** : la photo est plus basse que dans la comp (38 dvh contre ~46 dvh) et la nav porte 4 liens et « Réserver une table » au lieu de 2 liens. Gardé : le titre agrandi et la nav complète priment, la pizza reste lisible en entier.
