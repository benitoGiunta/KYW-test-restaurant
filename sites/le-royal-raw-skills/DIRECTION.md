# Le Royal Namur · variante raw-skills · direction (phase 1, 01/01/2027)

Méthode : skill `website-art-direction` (lue en SKILL.md et appliquée : cadrage, inventaire, audit observations / hypothèses, 3 directions, comparaison). Pas d'arrêt pour approbation : mode agent, décision écrite ci-dessous.

## Cadrage
- Site : brasserie belge contemporaine, Place du Théâtre 13, Namur. Pages : accueil, carte, la place (esprit du lieu), infos, 404.
- Public : Namurois et visiteurs qui déjeunent, dînent ou passent avant ou après un spectacle au Théâtre d'en face.
- Décision : l'objet réel du lieu qui devient le système graphique (R1).
- Limites de preuve : 10 fichiers (`data/restaurants/le-royal/photos/`), aucune photo de salle, aucune personne nommée, histoire inconnue (`histoire: null`).

## Audit du site actuel (`site-actuel/desktop-haut.png`)
Observations :
- Héros photo de la façade en brique (08), bloc rouge brique « Le Royal Namur », frise de couronnes rose pâle sous le héros.
- Logo (09) : « Le » en script, « ROYAL » en serif condensé à fort contraste, « BRASSERIE » en petites capitales, crème sur fond transparent.
- Couronne (10) : silhouette brique, trois pointes (deux aux coins, une au centre), base rectangulaire.
- Carte seulement en PDF ; photos sans alt.
Hypothèses :
- Le rouge brique et la couronne sont les seuls signes d'identité stables ; ils tiennent au nom du lieu, pas à un gabarit.
- Le face-à-face avec le Théâtre (03, 04) est l'argument de situation le plus fort.

## Trois directions, chacune sur un objet réel
1. **La couronne crénelée** — objet : la couronne de l'enseigne (`photos/10-couronne.webp`, reprise en frise sur le site actuel). Ses trois pointes deviennent un bord crénelé entre sections, un masque d'image (bord supérieur en couronne), une frise de couronnes et le repère d'index de la carte. Palette : brique de la couronne, crème du logo, noir des parasols.
2. **La carte imprimée à liseré brique** — objet : la carte papier posée sur la table (`photos/03-carte-cocktails.jpg`) : fond crème, liseré brique, titre « ROYAL » centré. Système : cadre à double filet, rubriques centrées. Risque : lisible, mais proche de toute brasserie à carte papier.
3. **L'ardoise face au Théâtre** — objet : l'ardoise « Tous les mardis et jeudis nos moules jumbo à 20 € » sous les parasols noirs (`photos/04-terrasse-theatre.jpg`). Système : fond ardoise, écriture craie, parasols noirs. Risque : une ardoise sert à n'importe quel bistrot ; l'écriture craie nuit à la lecture d'une carte de 64 lignes.

## Élimination et choix
| Critère | 1 Couronne | 2 Carte imprimée | 3 Ardoise |
|---|---|---|---|
| Singularité (valable pour un autre restaurant ?) | Non : la couronne dit « Royal » | En partie | Oui : éliminée |
| Faisabilité avec les photos | Oui : couronne et logo nets, photos de terrasse en masque | Oui | Moyenne |
| Lisibilité de la carte | Bonne (serif condensé + sans lisible) | Bonne | Faible (craie) |
| Système de composants (R1) | 4 composants naturels | 2 (cadre, filet) | 2 |

**Choix : 1, la couronne crénelée.** Concept en une phrase : *la couronne du Royal, face au Théâtre, taille chaque bord du site.* L'ardoise de la direction 3 reste un fait (moules du mardi et du jeudi), traité comme section de l'accueil, pas comme système.

## Objet directeur
- Fichier : `data/restaurants/le-royal/photos/10-couronne.webp` (150 × 150, couronne brique sur transparent), montré en entier dans le sceau de la page « La place ».
- Géométrie reprise en SVG : pointes à 0, 50 et 100 % de la largeur, creux à 25 et 75 %.

Refero (exécution) : non téléchargé en phase 1 (budget de réponses) ; hypothèse notée dans ETAT.md.
