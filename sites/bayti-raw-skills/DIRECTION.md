# Bayti · raw-skills · direction artistique

Skill appliquée : `website-art-direction` (étapes 1 à 5 ; l'étape 6 « attendre l'accord » est remplacée par la consigne « décide, note tes hypothèses »).

## Cadre et limites de la preuve
- Site : Bayti, restaurant du soir (menu unique en 8 services, Rue du Pont 15) et comptoir traiteur de jour (Rue du Pont 6), Namur. Pages : accueil, carte, maison (foyer + Bayti chez vous), infos, 404.
- Public : Namurois et visiteurs qui cherchent une table du soir à réserver, ou des mezzés à emporter le midi.
- Preuves visuelles : 33 photos de `data/restaurants/bayti/photos/` (index.json), captures `site-actuel/`. Faits : `donnees.json` seulement.
- Manques : aucune photo de salle ni de façade, pas de logo vectoriel (logo = « Bayti » en grotesque condensée), ni chef, ni date d'ouverture. Ces trous restent vides (aucune invention).

## Audit de l'existant
**Observations**
- Le site actuel (Wix) ouvre sur une photo de bols de mezzés sur herbes, avec « Bayti » en grotesque très condensée blanche (`site-actuel/desktop-haut.png`) ; les paragraphes sont en serif par défaut, petits, gris-noir.
- Toutes les photos sont des vues du dessus de bols, prises par un même photographe : trois « sols » reviennent : herbe et fleurs (01, 17, 19, 23, 26, 33, 42), feuilles d'automne (02, 10, 11, 20), **carrelage vert émaillé à joints clairs** (27, 28, 29, 30, 31, 32, 44, 46, 51).
- Contenants récurrents : bols et boîtes en carton kraft (16, 17, 23, 42, 43), coffret en bois (03), boîte traiteur à compartiments (04), présentoir en verre ciselé (45, 46).
- La carte est riche : 8 services numérotés 01 à 08 le soir ; 34 lignes au comptoir avec prix et régimes.

**Hypothèses de design**
- Le carrelage vert est le seul « sol » qui n'est pas un décor naturel de saison : c'est une surface de travail, probablement celle du comptoir (hypothèse : non prouvée, donc jamais affirmée dans le texte du site).
- Le titre condensé du logo est l'actif typographique le plus reconnaissable ; le serif des paragraphes ne vient pas d'un choix (police par défaut Wix).
- Le duo jour / soir et les deux numéros de la même rue (6 et 15) structurent l'offre ; c'est la vraie « deux mondes, une table ».

## Trois directions (chacune sur un objet réel nommé)
1. **Le carreau vert émaillé** (`photos/27-olives-fond-carrelage-vert.jpg`, `29`, `30`, `32`, `51`). Le carreau carré à joint clair devient la grille du site : cases de carte, masque des photos, tableau des horaires, plan de la rue. Matière : reflet d'émail. Risque : vert sombre = sérieux ; compensé par le rouge betterave et le kraft.
2. **Le bol kraft vu du dessus** (`photos/23-salade-betterave-feta.jpg`, `42`, `17`). Cercles partout : photos en disques, carte en anneaux, séparateurs en bord de bol. Risque : le bol kraft est l'emballage de n'importe quel traiteur ; la direction pourrait servir à un poke-bar ou un bar à salades. **Éliminée** (pas assez propre à Bayti).
3. **La boîte traiteur à compartiments** (`photos/04-boite-traiteur-ouverte.jpg`, `03-coffret-traiteur-pain.jpg`). Pages découpées en compartiments. Risque : très proche du système « barquette à cases » déjà utilisé sur un autre site de la collection ; et elle ne parle que du traiteur, pas de la table du soir. Écartée.

## Comparaison
| Critère | Carreau vert | Bol kraft | Boîte à compartiments |
|---|---|---|---|
| Singularité (propre au lieu) | forte : un sol précis, récurrent, photographié 9 fois | faible (emballage générique) | moyenne, déjà vue |
| Faisabilité avec les photos | 9 photos sur carreau + toutes les autres posables « sur » la grille | bonne | 2 photos seulement |
| Lisibilité de la carte | excellente : 1 plat = 1 case, prix dans la case | moyenne (texte en anneau) | bonne |
| Aptitude au système (R1) | grille, joint, émail, carreau-masque, calepinage : 5 composants | cercle seulement | cases seulement |

## Choix
**Le carreau vert émaillé.** Concept en une phrase : *chez Bayti, les mezzés se posent sur le carreau vert ; le site est ce carrelage, chaque plat y a sa case.*

Objet directeur : le carreau carré vert sombre, émaillé, à joint clair, tel qu'il apparaît dans `photos/27-olives-fond-carrelage-vert.jpg` (visible en entier dans `29-olives-vertes.jpg` et `30-mutabal-aubergine.jpg`, qui servent d'images de composant).

## Exécution (Refero, après le choix)
Refero (`referodesign/refero_skill` @ 89174b8, références embarquées) consulté pour l'exécution d'une grille-matière : références de sites éditoriaux à grille stricte et menus en tableau. Retenu : grille visible seulement là où elle porte de l'information (carte, horaires, plan), photos posées dans la grille plutôt qu'encadrées, typographie d'affiche condensée en très grand une fois par page.
