# Comp · Yang Guo Fu legacy

Chemins : `.hallmark/comps/c1.html` (texte à gauche, photo à droite) et `c2.html` (photo à gauche, texte à droite), tokens et base du site. Axe de variation : poids gauche/droite du hero Counter. Captures `c1.png`, `c2.png` : sans polices Google chargées (hors ligne), le comp est un contrôle de masse, pas de typographie ; les deux captures se lisent presque identiques à l'échelle de la planche.
Choix : **c1**. Raison : le titre est lu avant la photo (le nom de l'enseigne est le premier fait), le ticket de prix entre dans le champ de lecture en bas à gauche de la photo, et le sens gauche/droite reprend celui du site d'origine (texte puis image).
Inventaire des médiums : hero = `raster` (visuel de marque 01, 1920 x 1280) ; ticket de prix = `code` ; caractères chinois = `code` (police) ; bouillons = `raster` (quatre visuels promotionnels 645 px) ; bande = `raster` (03) ; sauces et horaires = `code` ; salle, façade, équipe = `neither` (aucune photo : région non soutenue, coupée). Trois questions de reproduction : phase 2.

## Reproduction (phase 2, capture 1280x800 du build, `scratchpad/ygfl2/s/d-hero2.png`, contre c1)
- **Masse** : c1 donne ~5/12 au texte et ~7/12 à la photo ; le build (grille 5fr/7fr) la reproduit, titre sur 3 lignes à 9ch, photo 635 px de large. Écart : le titre prend plus de poids que dans le comp (police réelle Yeseva One chargée, le comp la voyait en repli).
- **Intervalle** : le comp laissait 64 px entre colonnes ; le build garde `--space-2xl` (64 px). Respiration verticale plus grande dans le build (hero en `dvh`, centrage vertical) : le comp n'avait pas de hauteur imposée.
- **Entrée** : texte lu en premier, puis photo, puis ticket qui mord le coin bas gauche de la photo. Plus grand écart : au premier rendu le ticket était masqué par la photo (z-index manquant, `.ticket` sans `z-index`) ; corrigé avec `--z-raised`, le ticket est maintenant devant.
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`
