# Comp du premier écran · Thaï Café Forest

Deux comps HTML (sans clé d'image) : `.hallmark/comps/c1.html` (texte à gauche sur 5 colonnes, photo à droite sur 7) et `c2.html` (photo à gauche sur 5, texte à droite). Axe : poids gauche/droite. Capture : `.hallmark/comps/screen-home-desktop.png` (la seconde a écrasé la première, même nom de sortie de capture.mjs ; les deux HTML restent).
**Choix : c1.** Le titre (l'offre du lunch) se lit avant l'image, la photo du Pad Thai sur ardoise noire se fond dans le noir du thème et vient border le bord droit.
**Inventaire des médiums** : hero `raster` (photo client 01-pad-thai.webp) ; carte, horaires, pied `code` ; salle et façade de Forest `neither` (aucune photo : région non soutenue, absente).
Stamp : `comp: 2 built, no key · c1 chosen`.

## Reproduction (phase 2, 18/12/2026)
Comparaison faite contre `c1.html` (le `screen-home-desktop.png` conservé est celui de c2, qui l'a écrasé) et le shot sloplint 1280x800 (planche côte à côte dans le scratchpad, non commitée).
- **Masse** : texte à gauche (5 colonnes) face à la photo à droite (7 colonnes), comme c1. Écart : la photo est carrée (1/1) au lieu de 3/2, pour remplir le premier écran, et le prix « 20 € » est posé à part, à l'échelle d'une affiche (jusqu'à 19 rem), sous « Le lunch thaï, ».
- **Intervalle** : 96 px entre les deux colonnes (`--space-3xl`), 24 px entre les éléments du texte, comme la comp ; le bloc texte est ancré en bas de la photo (changement par rapport à c1, centré) pour qu'il n'y ait plus 200 px de vide sous le dernier contenu (REFLEX 44c/79 levés).
- **Entrée** : aucune animation d'entrée du hero (thème still), tout est lisible à la première image ; la seule entrée du site est la montée de la deuxième photo (`data-reveal`).
Plus grand écart : le prix en gros caractères, absent de la comp (titre sur deux lignes à taille égale) ; gardé, c'est la signature du design.
Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
