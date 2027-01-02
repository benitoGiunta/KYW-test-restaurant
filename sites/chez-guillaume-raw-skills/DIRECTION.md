# Chez Guillaume · raw-skills · direction

Skill appliquée : `website-art-direction` (copiée dans `~/.claude/skills/`). Pas d'arrêt pour validation (consigne : décider, noter).

## Cadre
Site vitrine 4 pages + 404 pour un restaurant-comedy club du centre de Namur (Rue Lelièvre 4). Public : Namurois qui sortent le soir (repas avant spectacle, mer.–sam.), familles et amis du brunch stand-up du dimanche. Décision : l'objet du lieu qui devient le système graphique. Faits : `donnees.json` seulement.

## Audit (preuves : `photos/`, `site-actuel/desktop-haut.png`)
Observations
- Le site actuel est crème (#fdf0d5), rouille (#cd3b08), avec un logo manuscrit en capitales fines et une ligne « restaurant & comedy club » en machine à écrire ; bord d'en-tête festonné, boutons en tache bleu pâle.
- Photos 05, 09 et 01 : le mur blanc du fond de scène porte des **arcs de lumière en tirets** (néons courbes, concentriques, autour du micro). C'est ce qu'on voit derrière chaque humoriste.
- Photos 05, 09, 04 : rideaux de velours bordeaux/rouille de part et d'autre du mur ; 04 : rampe de projecteurs noire au plafond.
- Photo 10 : banquette rayée rouge et blanc, tables à bord ondulé, sets illustrés au trait rouge. Photos 02, 03 : assiettes à liseré rouge.
- Photos en 1000 px de large (portrait 4:5) : aucune ne peut passer à fond perdu en 1440 (max 667 px affichés, R5).
Hypothèses
- Le mur aux arcs est l'image mentale du lieu pour qui y est venu (présent sur 3 photos, en fond de chaque spectacle).
- Le ton du site actuel (dessin, humour) doit survivre, sans reprendre ses taches bleues.

## Trois directions
1. **Le mur aux arcs** (objet : le mur de scène aux arcs de lumière en tirets, `photos/05-scene-humoriste.jpg`, `09-salle-rideaux-rouges.jpg`). Le site est ce mur : fond clair comme le plâtre éclairé, arcs en tirets dessinés en SVG derrière chaque titre, photos découpées en arche comme la niche de lumière, rideaux bordeaux en bord de scène, rampe de projecteurs en séparateur. Risque : l'arc en tirets doit rester dessin de lumière, pas ornement.
2. **La banquette rayée** (objet : banquette rouge et blanc + table à bord ondulé, `10-banquette-table-dressee.jpg`). Rayures verticales en fonds de section, bords ondulés en transitions, sets de table illustrés comme cartes. Risque : rayures rouge/blanc = n'importe quelle brasserie ou marchand de glaces ; lisibilité de la carte sur rayures.
3. **La rampe de projecteurs** (objet : rampe noire et ses six projecteurs, `04-salle-scene-projecteurs.jpg`). Site sombre, faisceaux en cônes sur les contenus, pastilles-projecteurs en navigation. Risque : cônes de lumière = tout club ou théâtre ; direction sombre qui étouffe le restaurant et le brunch.

Éliminées : la 3 (un comedy club quelconque pourrait la porter), la 2 (rayures génériques, transposable à une autre brasserie).

## Choix : 1, le mur aux arcs
| Critère | 1 Mur aux arcs | 2 Banquette | 3 Rampe |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : dessin unique du mur | faible | faible |
| Faisabilité avec les photos (4:5, 1000 px) | forte : l'arche est un format portrait | moyenne | moyenne (photos claires) |
| Lisibilité de la carte | forte : fond clair du mur | faible sur rayures | moyenne en sombre |
| Système de composants (R1) | arcs, arche, rideau, rampe | rayure, onde | faisceau, pastille |

**Concept en une phrase** : « Chez Guillaume, toute la salle regarde un mur blanc où des arcs de lumière encadrent le micro ; le site est ce mur, et chaque page passe sous ses arcs. »

Objet directeur : le mur de scène aux arcs de lumière, fichier `data/restaurants/chez-guillaume/photos/05-scene-humoriste.jpg` (visible en entier en héros de l'accueil, dans l'arche).

Refero (exécution) : non téléchargé dans cette phase (budget de réponses) ; l'exécution suit les principes écrits dans DESIGN.md.
