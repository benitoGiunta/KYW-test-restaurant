# Le 54 · raw-skills · direction (skill website-art-direction)

## Cadre et limites
- Site : Le 54, table gastronomique de village, rue de Longeau 54, Dave (Namur). Pages : accueil, carte, maison, infos, 404.
- Public : clientèle namuroise et de passage qui cherche une table de saison, réserve par téléphone.
- Preuves visuelles : `data/restaurants/le-54/photos/` (15 photos + logo + pastille), `site-actuel/` (captures). Faits : `donnees.json` seulement.
- Manques : aucune photo de façade, du chef ni de l'équipe ; pas d'intitulés de plats en photo ; horaires du lundi contradictoires ; score Gault&Millau contradictoire (13 ou 13,5).
- Décision prise seul (mode sans question) : direction 1, combinée à la couleur des bols de la direction 2.

## Audit du site actuel
Observations :
- Barre latérale fixe à gauche, slider plein écran de photos de salle en noir et blanc très sombres (`site-actuel/desktop-haut.png`).
- Logo (`photos/16-logo.png`) : une **touche de pinceau bleu ardoise** (#345374) traversée par un **losange au trait doré** (#cc9933), « LE 54 » en capitales géométriques fines, « Dave » en petit.
- La vaisselle des photos répète ce bleu : bols émaillés bleus (`05-plat-saint-jacques.jpg`, `07-plat-bol-bleu.jpg`, `09-bols-truffe.jpg`), assiettes blanches à large marli (`12-tartare.jpg`, `13-soupe-homard.jpg`).
- Photos de plats nettes, fond clair, lumière du jour ; deux photos de salle (parquet sombre, nappes blanches, murs ardoise).
- Carte HTML brute, sans intitulés de services.
Hypothèses de design :
- Le bleu du logo et celui des bols sont la même famille : la palette peut naître d'un seul objet et se retrouver dans l'assiette.
- Le losange, forme fermée et symétrique, peut cadrer une assiette ronde sans la couper (un losange inscrit montre le centre du plat).
- Les photos très sombres de salle desservent l'accueil : le plat en couleur doit ouvrir (R6).

## Trois directions
1. **Le losange et la touche** (objet : le logo, `16-logo.png`). Le losange doré devient le masque des photos et le cadre des titres ; la touche de pinceau bleu devient le fond des bandeaux ; la pointe du losange dessine les changements de section. Propre au 54 : c'est sa seule marque graphique.
2. **Le bol bleu émaillé** (objet : les bols de `05`, `07`, `09`). Masques circulaires, dégradés d'émail, anneaux de bord. Riche en matière, mais un bol bleu sert n'importe quelle table contemporaine : risque de généricité ; le cercle est aussi le motif le plus courant des sites gastronomiques.
3. **Le 54 de la rue de Longeau** (objet : le numéro de rue qui donne son nom au lieu). Système typographique autour du numéral 54. Aucune photo de façade ni de plaque : objet non photographié, direction trop typographique pour des photos de plats de bonne qualité. Éliminée (R1 : un objet photographié doit être visible).

## Comparaison (critères écrits)
| Critère | 1 Losange et touche | 2 Bol bleu | 3 Numéro 54 |
|---|---|---|---|
| Singularité (propre au lieu) | forte : logo réel | moyenne | forte mais sans preuve visuelle |
| Faisabilité avec les photos | bonne : le losange inscrit garde le centre de l'assiette | bonne | faible |
| Lisibilité de la carte | bonne : services numérotés en losanges | moyenne | bonne |
| Aptitude à devenir un système (R1) | 5 composants naturels | 2 ou 3 | 2 |

**Choix : direction 1**, avec la couleur d'émail des bols (direction 2) comme preuve que la palette du logo est aussi celle de l'assiette.

## Objet directeur
- Le logo du 54 : losange au trait doré posé sur une touche de pinceau bleu (`data/restaurants/le-54/photos/16-logo.png`).
- Concept en une phrase : « Au 54, le losange doré du logo se pose sur l'assiette de saison comme sur la touche bleue de l'enseigne. »
- Refero (exécution) : non téléchargé dans cette phase (budget de réponses) ; références d'exécution prises dans la skill d'art direction et la boîte O1 à O12. Voir ETAT.md.
