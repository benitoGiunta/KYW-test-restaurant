# Direction : Loco (loco-lunch), variante raw-skills

Skill : website-art-direction (appliquée à la lettre, sans arrêt pour approbation : décision de l'agent, mode sans question).

## Cadre
Site vitrine 4 pages + 404 (accueil, carte, Loco, infos) pour une sandwicherie de midi à emporter, rue de Bruxelles 80 à Namur. Public : employés et étudiants du centre qui commandent leur lunch avant 11 h. Décision : quelle direction visuelle. Contrainte : faits seulement depuis donnees.json, photos seulement celles du dossier.

## Preuves et limites
- 12 photos de cuisine et de salle (1080 à 2000 px), logo et 4 carreaux de l'identité (1600 px). Aucune photo de plat fini (limite forte : la carte sera typographique).
- Captures du site actuel (site-actuel/desktop-haut.png) : bandeau des quatre carreaux L-O-C-O, fond crème, titres en serif italique.

## Audit
Observations :
- L'enseigne est faite de **quatre carreaux carrés** bicolores : L vert sur rose (17), O fleur bleue sur jaune (16), C rayons roses sur brique (14), O orange sur vert (15) ; le logo noir (13) reprend les quatre lettres en blocs.
- Les murs de la cuisine sont en **carrelage blanc carré à joints gris** (01, 07, 12) ; l'ardoise « Suggestions de saison » est accrochée sur ce carrelage (12).
- Le comptoir porte des lampes chauffantes en cuivre et des boiseries claires (03, 06).
- Le site actuel pose les carreaux en bandeau isolé puis enchaîne vidéo floue et texte gris : l'identité n'irrigue pas la page.
Hypothèses :
- Le carré est le module commun à l'identité et au lieu : il peut porter grille, masques et séparateurs.
- La carte (15 recettes x 3 formats) se lit mieux en grille à colonnes de prix qu'en cartouches sur photo.

## Trois directions
1. **Le mur de carreaux** (objet : les quatre carreaux de l'enseigne, 13 à 17, posés comme sur le carrelage de la cuisine, 12). Tout se compose sur un module carré : scène d'accueil en mur de carreaux mêlant lettres et photos, photos masquées en carrés, séparateurs en rangée de carreaux, formules de prix en trois carreaux. Couleurs des carreaux, fond crème du site.
2. **Le cuivre du comptoir** (objet : lampes chauffantes cuivre, 03). Direction chaude, sombre, reflets cuivre, halos de lumière. Risque : sombre et feutré pour un lunch rapide de midi ; le cuivre n'apparaît que sur une photo ; l'identité colorée est perdue.
3. **L'ardoise de saison** (objet : ardoise sur carrelage, 12). Craie, écriture manuscrite, carte à la main. Risque : direction générique de sandwicherie (ardoise = n'importe quel snack), contenu de l'ardoise daté et variable, écriture peu lisible pour une carte de 15 recettes.

Élimination : la 3 pourrait servir à n'importe quel snack ; la 2 trahit l'identité et dépend d'une seule photo.

## Critères et choix
| Critère | 1 Carreaux | 2 Cuivre | 3 Ardoise |
|---|---|---|---|
| Singularité (propre à Loco) | forte : lettres L-O-C-O uniques | moyenne | faible |
| Faisabilité avec les photos | forte : 4 carreaux 1600 px + carrelage réel | faible : une photo | moyenne |
| Lisibilité de la carte | forte : grille carrée à colonnes | moyenne (sombre) | faible (craie) |
| Système de composants (R1) | carreau, joint, rangée, masque | halo seulement | cadre d'ardoise |

**Choix : 1, le mur de carreaux.** Concept en une phrase : *chez Loco, tout tient en carreaux, les quatre de l'enseigne et ceux, blancs, du mur de la cuisine.*
Objet directeur : les carreaux L-O-C-O, fichiers `photos/14-lettre-c-rose-brique.png`, `15-lettre-o-vert-orange.png`, `16-motif-fleur-bleu-jaune.png`, `17-lettre-l-rose-vert.png` (montrés en entier, jamais rognés), avec le carrelage de `12-ardoise-suggestions.jpg` comme matière.

## Principes d'exécution
- Typographie : Archivo Black (voix d'affiche, blocs pleins comme les lettres du logo) + Source Serif 4 (voix de lecture, rappel de la serif du site actuel).
- Couleur : crème #f3ead9 en fond, vert carreau #3b5b43 et rose carreau #f6b1ad en bandeaux, orange du O #e95a3b en accent unique.
- Espacement : module carré `--carreau`, joints de 4 px.
- Image : photos recadrées en carrés ou en 3:2, étalonnage commun (légère chaleur, contraste), jamais de filet.
- Hiérarchie : un mot géant par page, les prix en colonnes alignées, jamais plus gros que le nom du plat.

## Exécution (Refero)
Refero non téléchargé dans cette phase (budget de réponses) : l'exécution s'appuie sur la grille carrée et les règles R1 à R22. À compléter en phase 2 si besoin.
