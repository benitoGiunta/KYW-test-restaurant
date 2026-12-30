# Direction artistique : Pizzeria Roma (raw-skills, phase 1)

Skill appliquée : `website-art-direction` (lue depuis `~/.claude/skills/`, étape 6 « stop for approval » remplacée par un choix motivé, le prompt interdit les questions).

## Cadre et limites des preuves
- Site vitrine 4 pages + 404 : accueil, carte (94 lignes), maison (esprit et histoire), infos (horaires, accès, livraison, contact).
- Public : habitants de Namur et des communes livrées, commandes au téléphone, quelques tables en salle.
- Preuves visuelles : `photos/` (11 fichiers), `site-actuel/desktop-haut.png`, `dossier.md`. Faits : `donnees.json` seulement.
- Manques : façade en grand format, flyer en grand, photo de salle nette, e-mail, avis verbatim. Ils limitent le héros (pas de façade) et la page maison (pas de portrait).

## Audit de l'existant
Observations :
- Logo (01-logo.jpg) : silhouette du Colisée en gravure blanche sur fond noir (#231f20), « ROMA » en capitales géométriques fines, « PIZZERIA » en capitales espacées ocre (#b58545 mesuré).
- Site actuel : bandeau noir, photo de pizza floutée en fond, deux boutons orange, bandeau cookies qui couvre la moitié de l'écran ; carte en PDF.
- Photos : plats nets mais amateurs (02, 04, 06, 08, 09, 10), plan de travail en granit gris moucheté (02, 05), salle penchée ou en mosaïque basse résolution (07, 11), trois camionnettes blanches au logo (03).
- La carte compte une pizza « Roma » et une pizza « Colosseo ».

Hypothèses de design :
- Le Colisée est l'unique signe propre au lieu : le nom, le logo et deux pizzas y renvoient. C'est lui qui doit porter le système.
- Le noir du logo et l'ocre de « PIZZERIA » suffisent comme palette ; le granit du comptoir donne une matière.
- Le visiteur veut d'abord commander ; la carte doit être lisible en HTML, plus jamais en PDF.

## Trois directions (chacune sur un objet réel du lieu)
1. **L'arcade du Colisée** (objet : la gravure du Colisée du logo, `photos/01-logo.jpg`). Les arches en plein cintre deviennent masques d'image, les trois étages de l'amphithéâtre deviennent les trois niveaux de la carte, la frise d'arcades devient séparateur. Ne vaut pour aucun autre restaurant : c'est l'enseigne de celui-ci.
2. **Le plan en granit** (objet : le comptoir moucheté, `photos/02-pizza-capricciosa.jpg`, `05-comptoir-pizzas.jpg`). Fonds en granit, pizzas posées comme sur le plan de travail, cartes en dalles. Risque : beaucoup de pizzerias ont un plan en pierre ; direction peu singulière.
3. **La flotte de camionnettes** (objet : les trois camionnettes blanches au logo, `photos/03-camionnettes-livraison.jpg`). Site en tableau de bord de livraison : bandes latérales comme carrosserie, zones de livraison en itinéraires. Risque : le site devient un service de livraison et oublie la salle ; la photo 03 est la seule matière.

## Comparaison
| Critère | Arcade | Granit | Camionnettes |
|---|---|---|---|
| Singularité (refusée si valable ailleurs) | forte : logo, nom, pizza Colosseo | faible | moyenne |
| Faisabilité avec les photos | bonne : le masque en arche resserre et unifie des photos amateurs, portrait 02 idéal | bonne | une seule photo |
| Lisibilité de la carte | trois étages = vedette / signatures / reste, rubriques en arcades d'index | neutre | faible |
| Système de composants (R1) | arche, frise d'arcades, corniche, anneau : 4 composants | texture seule | bande seule |

**Choix : direction 1, l'arcade du Colisée.** Le granit est gardé comme matière secondaire (grain des fonds sombres), la camionnette comme photo de la section livraison des infos.

**Phrase du concept** : « Depuis 2003, la pizzeria qui a pris le Colisée pour enseigne sert le centre de Namur ; chaque page s'ouvre sous ses arcades. »

**Objet directeur** : la gravure du Colisée du logo, fichier `data/restaurants/pizzeria-roma/photos/01-logo.jpg` (visible en entier dans l'en-tête de chaque page).

## Principes d'implémentation
- Typographie : voix d'affiche Jost (géométrique fine, parente de « ROMA »), capitales espacées pour les étiquettes (comme « PIZZERIA ») ; voix de lecture Source Serif 4 (serif romain).
- Couleur : noir du logo #231f20, pierre claire #f3eee6, ocre #b58545 en seul accent (jamais en texte sur fond clair).
- Espacement : grille à 12 colonnes, rythme d'arcades (les gouttières suivent les piliers).
- Imagerie : photos toujours dans une arche ou un cadre droit à coins vifs, traitement commun léger (contraste, chaleur), aucune bordure.
- Hiérarchie : un h1 dominant par page, un appel « Commander » plein ocre par écran.

## Exécution (Refero)
Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) : non téléchargé en phase 1 (budget de réponses) ; décisions d'exécution prises sur le harnais local (regles.md, outils.md, skills figées). À reprendre en phase 2 pour le mouvement (Emil Kowalski).
