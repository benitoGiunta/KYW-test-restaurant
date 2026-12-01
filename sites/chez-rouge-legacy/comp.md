# Comp · Chez Rouge
Chemins : `.hallmark/comps/c1.html`, `c2.html`. Axe : poids gauche/droite du premier écran (texte 7/5 dessin, ou dessin 5/7 texte). Capture : `.hallmark/comps/screen-home-desktop.png` (la seconde capture a écrasé la première, même nom ; c1 jugé sur le rendu de la page construite).
**Choix : c1** (texte à gauche) : le titre porte la lecture, le dessin vertical équilibre à droite ; c2 mettait le dessin (clair, fin) en premier et affaiblissait le titre.
Inventaire des médiums : titre `code` ; dessin de façade `raster` (source réelle, `photos/04-facade-dessin.jpg`) ; logo `raster` (`05-logo.jpg`) ; bande de salle `neither` (photo libre de remplacement, `data-placeholder`). Les trois questions de reproduction : phase 2.

## Reproduction (phase 2, auto-évaluation `self`)
Capture rendue : `.hallmark/shots/localhost-4321-chez-rouge-legacy-hero-1280x800.png` (sloplint) contre c1.
- **Masse** : titre noir massif 3 lignes à gauche, dessin vertical fin à droite ; le texte pèse davantage, comme dans c1. Reproduit.
- **Intervalle** : 48 px de gouttière, 40 px de gouttière de colonnes (c1 : 64). Écart : le dessin se rapproche du texte et laisse ~300 px de blanc à droite à 1440 ; gardé car c'est ce qui satisfait la règle texte et visuel à 48-120 px (44c).
- **Entrée** : un fondu de 14 px sur chaque section (un seul reveal) ; c1 n'avait pas d'entrée. Écart voulu, supprimé au mouvement réduit.
Plus grand écart : le hero tient maintenant en un écran (`svh`) et le dessin est plafonné à 640 px, c1 le laissait déborder. Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800, self)`.
