# Comp · Pizza Mania Florennes (legacy)

- Fichiers : `.hallmark/comps/c1.html` (head à gauche 5fr, panneau des rubriques à droite 6fr) et `c2.html` (6fr, 5fr), avec `tokens.css` et `base.css`. Capture : `.hallmark/comps/screen-home-desktop.png` (la 2e capture a écrasé la 1re : même nom de sortie du script).
- Axe : poids gauche/droite du premier écran, un seul axe varié.
- Choix : c1. Le titre « 40 pizzas, de 10 à 15 € » en Ultra porte le poids visuel à gauche, la lecture de la carte (la liste) à droite, comme on lit un menu : titre puis liste. c2 donnait plus de largeur au titre qu'à la liste, qui est pourtant le visuel d'ouverture.
- Inventaire des médiums : région `code` (panneau des rubriques, prix en Ultra, trame de points), `raster` (aucune source réelle : logo client uniquement ; deux photos de remplacement hors hero), `neither` : aucune. Région non soutenue par la copie : un hero photo (le client n'a aucune photo de plat), coupé ici.
- Stamp : `comp: 2 built, no key · c1 chosen`.

## Reproduction (phase 2, 1280x800, `.hallmark/comps/c1-vs-built-1280x800.png`)
- Masse : le poids reste à gauche (titre en 2 lignes à 54 px, comme la comp) ; la comp ne montrait que 4 lignes à droite, le site en montre 10 (les rubriques) et le panneau devient aussi lourd que le titre. Gardé : le panneau EST la carte.
- Intervalle : filets de 64 px entre lignes (comp : 23 px au rythme d'un tableau) ; colonne de trame de 36 px entre les deux blocs (absente de la comp, ajoutée en phase 1).
- Entrée : titre en haut à gauche, puis première ligne du panneau en haut à droite ; identique.
- Plus grand écart : le hero fait 822 px (comp : un écran vide dessous) ; décision : lignes de 64 px, titre en `clamp(2.5rem, 4.2vw, 4.5rem)` au lieu de 5vw pour tenir sur 2 lignes.
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.
