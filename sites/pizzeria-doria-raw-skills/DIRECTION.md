# Website art direction : Pizzeria Doria (D5)

Méthode : `website-art-direction` (stevehalliwell, 13498c1), étape « stop for approval » remplacée par un choix motivé. Refero (89174b8) n'a servi qu'à l'exécution, sans MCP (références embarquées : typography, color, anti-ai-slop, craft-details).

## Scope and evidence limits
- Pages : accueil, carte, maison (histoire), infos pratiques, 404. Public : habitants de Malonne et de Namur, familles, clients à emporter.
- Faits : `donnees.json` seul. Matière visuelle : `photos/`, `site-actuel/`, `dossier.md`.
- Limites : aucune photo de pizza du restaurant (les 4 photos de pizzas et de pâte sont des banques d'images, exclues). La meilleure photo du lieu fait 640 × 800 px. Aucune note d'avis sûre (champs `null`). Outil de réservation inconnu : réservation par téléphone. Commande à emporter : pizzy.be. Suggestions de novembre 2026 périmées à la date de build (27/12/2026).

## Current-state audit
- Observations : le logo réel est un « Doria » manuscrit blanc sur noir, avec « PIZZERIA » en capitales espacées séparées par des filets verts et rouges (`05-logo-doria.png`). La salle des coffres (`01-salle-des-coffres.jpg`) montre des centaines de petits casiers d'acier à deux boutons, un plafond en bois, des tables en bois brut, des chaises noires, un sol en carreaux de ciment. Le mur orangé du cadre de bouchons (`04-decor-bouchons.jpg`) donne un orange brique. Le site actuel est un one-page WordPress, photos Unsplash, palette noir + crème + tricolore.
- Hypothèses : le lieu (une ancienne banque, avec une salle des coffres) est ce que les clients retiennent (un avis réel : « nous avons mangé dans un coffre de banque »). Une carte de 181 lignes demande une structure rangée, que le mur de casiers fournit naturellement.

## Directions
1. **Le mur de casiers** (objet : les casiers d'acier de la salle des coffres, `01-salle-des-coffres.jpg`). Concept : « Depuis mai 2023, Doria sert ses pizzas dans la salle des coffres d'une banque restaurée : le site est rangé comme ce mur de casiers. » Système : grille de casiers (plaques d'acier à deux boutons), tiroirs qui sortent, plaques gravées, photo encastrée dans un casier ouvert. Palette acier, graphite du pilier, bois du plafond, orange du mur. Risques : effet « skeuomorphe » si le métal est trop rendu ; à tenir en aplats et en un grain brossé léger.
2. **Le cadre de bouchons** (objet : le cadre de liège en chevrons sur mur orangé, `04-decor-bouchons.jpg`). Concept : la cave et le partage. Système : motif chevron, orange brique, typo de tampon. **Éliminée** : un mur de bouchons existe dans d'innombrables bars à vin et trattorias ; la direction resterait valable pour un autre restaurant. Elle met aussi le vin avant la pizza.
3. **Le logo tricolore** (objet : le logo, script « Doria » et filets vert-rouge, `05-logo-doria.png`). Concept : l'Italie de quartier. Système : script, filets tricolores, noir. **Éliminée** : le vert-blanc-rouge est le réflexe de toute pizzeria ; transposable tel quel. Le logo reste utilisé tel quel, et ses filets deviennent un seul petit composant.

## Comparison and recommendation
| Critère | Casiers | Bouchons | Logo tricolore |
|---|---|---|---|
| Singularité (fait du lieu) | ancienne banque, salle des coffres : unique | commun | commun |
| Devient un système (R1) | grille, tiroir, plaque, encastrement, index | un motif | un filet |
| Faisabilité avec les photos | la photo de la salle est petite mais devient un casier ouvert | bonne photo, mais décor | logo net |
| Lisibilité d'une carte de 181 lignes | familles = tiroirs, index = plaques | faible | faible |

**Choix : direction 1, le mur de casiers.** Elle est la seule tirée d'un fait propre à Doria (la banque de Malonne), elle donne la structure de la carte longue, et elle compense l'absence de photos de plats par un système graphique fort.

## Implementation principles
- Typographie : voix d'affiche Archivo étendue grasse (wdth 125, 800), comme les gravures des plaques de coffre ; voix de lecture Source Serif 4 (texte, descriptions). Libellés courts en Archivo 600. Pas de script en dehors du logo réel.
- Couleur : tôle d'acier claire `#e4e0d9` (fond clair, relevé sur les casiers), graphite `#2b2825` (pilier et sol), bois du plafond `#b89a74` (un bandeau), accent orange brique `#a35133` (mur, `04`) réservé à l'action principale. Filets vert et rouge du logo : seulement dans le séparateur « filets du logo ».
- Espacement : la grille des casiers impose un module de 8 px et des casiers de rapport 3:1 (portes de coffre) ; les sections s'empilent comme des rangées de casiers, sans filet entre elles.
- Imagerie : photo de la salle encastrée dans un casier ouvert (≤ 427 px), photos de plats en petit format avec un traitement commun (léger réchauffement, contraste, grain), jamais de filet autour d'une photo.
- Hiérarchie : un seul effet d'échelle extrême par page (le h1 de l'accueil, le nom de la vedette sur la carte, le téléphone sur la page infos, les deux dates sur la page maison).
