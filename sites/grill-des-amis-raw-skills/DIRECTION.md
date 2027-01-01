# DIRECTION — Le Grill des amiS (raw-skills, phase 1, 01/01/2027)

## Cadre
Site vitrine de 4 pages + 404 (accueil, carte, maison, infos) pour un restaurant de viandes de Namur. Public : Namurois et visiteurs qui choisissent une table pour manger de la viande. Décision : l'objet du lieu qui devient le système graphique.

## Preuves (matière visuelle seulement)
- `photos/` : 17 photos du shooting maison (viande au feu de bois, découpe, chambres de maturation, salle, terrasse, cocktails) + logo, monogramme, 2 médaillons.
- `site-actuel/desktop-haut.png` : bandeau noir, logo losange GS filaire rouge, nom en serif gras or, héros salle, médaillons bordeaux.
- `dossier.md` : palette observée rouge vif, noir, ocre, or ; titres condensés, logo en serif.

## Audit
Observations : le losange GS est partout (logo, favicon, héros du site actuel, bandeau incrusté sur 12 et 17) ; les photos de viande sont de bonne qualité (07 la meilleure, nette, flammes) ; le rouge du site actuel est très saturé ; la carte n'existe qu'en image et PDF.
Hypothèses : le public vient pour la viande et la réservation du soir ; le rouge saturé fatigue en aplat large (on le garde en accent et en une bande).

## Trois directions
1. **Le losange GS taillé** (objet : monogramme losange rouge/noir/or, `photos/19-monogramme-gs.png`, `18-logo.png`). Le losange découpe les photos (masque), pointe les sections (séparateur), marque les prix et l'index de carte. Lié à ce lieu par son monogramme et par le geste du chef : on taille les grosses pièces sur place.
2. **Le mur de bûches** (objet : mur de bûches empilées de la salle, `04-salle-mur-buches.jpg`). Sections en rondins, sections de bois comme pastilles. Risque : décor de grill générique, seul 04 le montre, la carte lirait mal sur une texture.
3. **L'armoire de maturation** (objet : les deux armoires vitrées éclairées en bleu, `12-chambre-maturation.jpg`). Vitrines rétroéclairées, étiquettes de jours. Risque : une photo à 1080 px portant un bandeau incrusté, le bleu froid contredit la braise ; seule la côte Duroc dit « 14 j. ».

Éliminée : aucune (les trois sont propres au lieu), mais 2 et 3 reposent sur une seule photo.

## Choix : direction 1, « Le losange GS taillé »
| Critère | 1 Losange | 2 Bûches | 3 Maturation |
|---|---|---|---|
| Singularité | forte (monogramme propre) | moyenne | forte |
| Faisabilité photos | 14 photos utilisables dans le masque | 1 photo | 1 photo à 1080 px |
| Lisibilité carte | repères losanges sur fond clair | texture gênante | bon |
| Système de composants (R1) | 4 composants | 2 | 2 |

Concept en une phrase : **au Grill des amiS, on achète les grosses pièces brutes et on les taille sur place ; le losange rouge du monogramme GS taille à son tour les photos, les sections et la carte.**
Objet directeur : le losange du monogramme GS, `data/restaurants/grill-des-amis/photos/19-monogramme-gs.png` (et sa version filaire du logo, `18-logo.png`).
Refero (exécution) : non téléchargé dans cette phase (budget de réponses) ; références d'exécution retenues de mémoire : héros à masque géométrique unique, carte éditoriale à index collant.
