# Comp · Ko Lanta (legacy)

Pas de clé `TOGETHER_API_KEY` : deux comps HTML du premier écran, avec `tokens.css` et `base.css`, capturés à 1440 x 900 (`.hallmark/comps/c1.png`, `c2.png`).

- **Axe testé** : image pleine page (c1, Poster) contre image à droite et titre à gauche (c2, Split), un seul changement de poids.
- **c1** : le canard à l'orange occupe tout l'écran, le titre sur voile en bas à gauche ; il chevauche la saucière mais reste lisible. Fidèle au hero d'origine.
- **c2** : le plat se lit mieux mais le tiers gauche reste vide au-dessus du titre ; c'est la composition de tous les restaurants à deux colonnes.
- **Choix** : c1. Raison : le hero d'origine est un plat plein écran (posture Poster gardée), et la photo canard fait 1600 px, assez pour un fond.

## Inventaire des médiums
| Région | Médium | Source |
| --- | --- | --- |
| Hero | raster | `15-plat-canard-orange` |
| À propos | raster | `14-plat-saute-boeuf` |
| Salle pleine largeur | raster | `03-salle-baie-vitree` |
| Menus, carte, horaires | code | `donnees.json` |
| Galerie, contact | raster | 12 photos du client |
| Logo | neither | pas de logo isolé : wordmark en Sentient |

## Reproduction (phase 2, capture 1280x800 côte à côte : `.hallmark/shots/kl2-comp-vs-build.png`)
- **Masse** : l'image tient tout l'écran sous la nav, le titre trois lignes en bas à gauche couvre environ un quart de la largeur. Reproduit : même cadrage (`object-position: 50% 60%`), même voile du bas.
- **Intervalle** : titre en Sentient 300 à ~6 rem, interligne 0,98, colonne droite (phrase et deux boutons) alignée sur la ligne de base du titre. Reproduit ; la colonne de droite est nouvelle (le comp n'avait que le titre).
- **Entrée** : le comp est une image fixe ; le build ajoute une entrée unique (poster qui se pose de 1,05 à 1 en 1,4 s, titre puis phrase puis boutons qui se lèvent de 14 px, `--ease-out`), coupée sous `prefers-reduced-motion`.
- **Plus grand écart** : le voile du build est plus léger au centre (photo plus lumineuse) et la nav porte « Réserver » en contour ; la nav du comp n'avait que quatre liens. Gardé : c'est le chrome edge-aligned du stamp. `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`
