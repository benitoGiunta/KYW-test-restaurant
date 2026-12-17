# Comp · Le Myconos (legacy, phase 1)

Axe unique : poids gauche ou centré de la plaque du hero. Chemins : `.hallmark/comps/c1.html` (plaque à gauche, en bas) et `c2.html` (plaque centrée). Sans clé Together : comps en HTML, pas d'image générée.
Capture : `capture.mjs` écrit toujours `screen-home-desktop.png` ; c1 a été écrasée par c2, seule c2 a été regardée (plaque centrée : elle recouvre les tables bleues de la façade, le centre de la photo).
**Choix : c1** (plaque à gauche, comme le titre du site d'origine) : laisse l'enseigne en lettres grecques et les tables de droite visibles.

Inventaire des médiums : hero = `raster` (photo client 01, 800 px) ; plaque, carte, horaires, puits menus de groupes = `code` ; salle et terrasse = `raster` (02, 06) ; plan = `neither` (iframe Google d'origine remplacée par deux liens).
Les trois questions de reproduction : phase 2.

## Phase 2 : reproduction (capture 1280x800 côte à côte, c1 à gauche, build à droite)

- **Masse** : la plaque de la comp tient environ 42 % de la largeur et un tiers de la hauteur, titre en trois lignes ; le build la faisait en quatre lignes et plus haute. Corrigé : titre à `clamp(2.25rem, 2.6vw + 0.75rem, 3.25rem)` et `max-width: 16ch` (trois lignes).
- **Intervalle** : comp, titre, phrase et bouton serrés (espaces de 16 px) ; build : 24 px entre phrase et bouton, 40 px de padding. Gardé : le padding de 40 px et le filet or donnent la plaque d'objet, la comp ne les avait pas.
- **Entrée** : l'œil entre par l'enseigne « LE MYCONOS », puis la plaque, puis le bouton rouge : identique à la comp. La barre de nav (absente de la comp) n'ajoute qu'un bandeau crème sans concurrencer.
- Plus grand écart : le cadrage de la façade (la comp montre un peu plus de tables en haut) et la barre. Écart accepté : le cadrage est fixé par `object-position: 50% 10%` pour garder l'enseigne en entier sous la barre.
- Stamp : `comp: 2 built, no key · c1 chosen · reproduced (checked at 1280x800)`.

