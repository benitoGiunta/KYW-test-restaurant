# DESIGN : Pizzeria Doria, awwwards « Casiers » (copie anti-slop)

Direction reprise du site existant (`DESIGN-production.md`). On garde la direction, on retire le slop.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## Identité
- La pizzeria est restée une banque : la carte est un mur de casiers numérotés de salle des coffres, chaque rubrique est un tiroir qu'on tire.
- Design Read : site vitrine d'une pizzeria installée dans une ancienne banque, pour les habitués de Malonne et les visiteurs de Namur, langage « acier et plaques gravées », dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Palette
| Rôle | Valeur | Raison |
|---|---|---|
| Fond (neutre) | `#d6d8d3` acier | l'acier brossé des casiers de la photo « salle des coffres » |
| Encre (neutre) | `#111312` | le noir du logo ; sert aussi aux sections « intérieur du coffre » |
| Cœur | `#474d4a` acier sombre | texte secondaire (5,6:1) |
| Accent | `#b3261e` rouge du filet (`#ee6a5c` sur noir) | poignées des tiroirs, rubrique courante, filet du pied : un seul rouge |

## Typographie
- Barlow Condensed 700 en capitales pour les titres seulement : ce sont les plaques gravées des casiers (raison écrite, R-06).
- Barlow 400/600 pour le texte. Les petits libellés (boutons, nav, jours, titres du pied) passent en casse de phrase : les capitales restent réservées aux plaques.

## Composition et mouvement
- Poster (titre et photo de la salle des coffres), mur de tiroirs, phrase pleine largeur, paire sombre des suggestions, heures, vins, pied tricolore.
- Numéros 01 à 12 : fonctionnels (numéro de casier = ancre de rubrique), pas décoratifs.
- Motion : le tiroir coulisse (`<details>`), volets de coffre en transition de page ; aucune boucle.
- Rayon unique 2 px, angles droits comme l'acier.
