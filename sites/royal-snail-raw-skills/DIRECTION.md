# DIRECTION — La Table du Royal Snail (raw-skills, phase 1)

Skill appliquée : `website-art-direction` (étapes 1 à 5 ; l'étape 6 « attendre l'accord » est remplacée par la consigne du lot : décider et noter).

## Cadre
- Site : vitrine du restaurant La Table du Royal Snail (hôtel The Royal Snail, Avenue de la Plante 23, Namur). Le site actuel est celui de l'hôtel : le restaurant y occupe une page sur sept.
- Public : clientèle namuroise et de passage, déjeuner d'affaires (lunch en 1 h), dîner bistronomique.
- Pages : accueil, carte, la table (esprit du lieu), infos. 404 de marque.
- Faits : `data/restaurants/royal-snail/donnees.json` seulement. Photos, logo et site actuel = matière visuelle.

## Inventaire des preuves visuelles
| Fichier | Taille | Ce qu'on y voit |
|---|---|---|
| photos/03-table-salle.jpg | 2000×1334 | Longue table dressée vue **à travers une ouverture ronde** d'un mur blanc ; embrasure noire floue, murs végétaux |
| photos/05-cuisine-equipe.jpg | 2000×1144 | Deux personnes en tenue de cuisine devant une trancheuse, **cadrées par la même ouverture ronde** |
| photos/12-mur-vegetal.jpg | 2000×1334 | Même scène que 03 (doublon) |
| photos/06-facade-piscine.jpg | 1601×2400 | Façade blanche, escalier en colimaçon, balcons à panneaux peints, piscine et terrasse |
| photos/01-terrasse-piscine.jpg | 2000×1335 | Terrasse en bois, tables rondes blanches, escalier, piscine |
| photos/02-bar.jpg | 1600×600 | Bar éclairé, façade de comptoir en cubes de bois dorés |
| photos/04-verres-table.jpg | 800×532 | Verres, bougie, assiette sur table sombre |
| 00-logo.png / 13-logo-table-blanc.png | 222×114 / 850×1300 | Écu à couronne et **spirale de coquille d'escargot** ; « Royal » en serif classique, « SNAIL » en lettres peintes rouge, bleu, brun |

## Audit
Observations
- Deux des trois photos du restaurant sont prises à travers la même ouverture ronde : c'est la signature photographique du lieu.
- Le blanc du mur, le noir de l'embrasure, le bois chaud de la table et le vert des murs végétaux forment la palette des photos de salle.
- Le logo associe une spirale (coquille) et une couronne ; son lettrage « Royal » est un serif à empattements fins.
- Aucune photo de plat. Le logo source fait 222 px (inutilisable en grand) ; l'emblème blanc 13 est net.
- Le site actuel empile carte FR et EN, s'ouvre en anglais et noie le restaurant dans l'hôtel.

Hypothèses de design
- Faire de l'ouverture ronde la fenêtre du site rend le lieu reconnaissable sans photo de plat.
- La rondeur répond aussi aux tables rondes de la terrasse (01, 06) et à la spirale du logo.
- La carte, riche en texte et en prix, peut porter seule l'appétit (système typographique, R7).

## Trois directions
1. **L'Oculus** — objet : l'ouverture ronde du mur blanc (03, 05). Le site est un mur blanc percé : chaque image passe par un oculus à embrasure noire floue, les sections se découpent en arcs, les prix des menus s'inscrivent dans de petites lunettes noires. Risques : répétition du cercle (à doser : un grand oculus par page, des lunettes en petit).
2. **La Spirale de l'écu** — objet : la coquille en spirale du logo (00, 13). La carte s'enroule, les rubriques suivent la spirale. Risques : spirale lisible seulement en grand, lecture de la carte difficile en spirale, logo source trop petit.
3. **Le Comptoir doré** — objet : la façade du bar en cubes de bois éclairés (02). Grille de cubes dorés comme trame de carte. Risques : photo panoramique 1600 px seulement, l'objet appartient au bar de l'hôtel plus qu'à la table ; une grille de cubes pourrait servir à n'importe quel bar.

Élimination : la direction 3 pourrait servir à un autre établissement (trame de cubes générique) : écartée.

## Comparaison (note sur 5)
| Critère | Oculus | Spirale | Comptoir |
|---|---|---|---|
| Singularité (propre à ce lieu) | 5 | 4 | 2 |
| Faisabilité avec les photos | 5 (03, 05 l'exposent) | 3 | 2 |
| Lisibilité de la carte | 4 | 2 | 3 |
| Aptitude à devenir un système (R1) | 5 (masque, arc, lunette) | 3 | 3 |

## Choix : L'Oculus
Concept en une phrase : **« À la Table du Royal Snail, on découvre la salle par une ouverture ronde percée dans un mur blanc : le site se regarde par cet oculus. »**
Objet directeur : l'ouverture ronde, fichier `photos/03-table-salle.jpg` (et `05-cuisine-equipe.jpg`), visible en entier dans le héros de l'accueil.

## Exécution (Refero, après le choix)
Références de méthode (sans MCP) : mise en page éditoriale à grand masque circulaire, titres serif à fort contraste qui chevauchent l'image, cartes de restaurant en grille de rubriques avec index collant. Verrou : pas de cartes à ombres, pas de dégradés, pas de pictos ; le seul ornement est l'objet.

## Principes d'implémentation
- Typographie : Cormorant Garamond (voix d'affiche, échos du « Royal » du logo) contre Instrument Sans (voix de lecture).
- Couleur : mur blanc, embrasure noire, vert des murs végétaux en fond de bandeau, rouge du « SNAIL » en seul accent.
- Espacement : grandes marges blanches comme le mur ; l'oculus est le seul « trou » dans la page.
- Image : toute image passe par un oculus ou une embrasure ; jamais de filet.
- Hiérarchie : un grand oculus par page, un h1 serif qui mord sur le cercle.
