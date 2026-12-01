# DESIGN : La Chine (Namur), variante portfolio

## Choix du gabarit (matrice sur 5)

| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte | Réservation | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **ardoise** | 4 (restaurant de quartier midi et soir) | 4 (sombre, chaud) | 5 (aucune photo requise) | 5 (carte longue, 104 plats) | 4 (téléphone, barre basse Appeler) | 4 (la carte est la première chose lue) | **26** |
| encre | 3 (asiatique, mais carte 12 plats max) | 3 | 3 | 1 (rouleau court) | 3 | 4 | 17 |
| velours | 2 (fine dining) | 2 | 1 (chiffres vrais absents) | 1 | 2 | 3 | 11 |
| cahier | 2 | 2 | 2 (pas de producteurs) | 3 | 2 | 2 | 13 |
| braise | 2 (feu) | 3 | 2 | 2 | 3 | 2 | 14 |
| affiche | 2 (criard) | 2 | 3 | 2 | 3 | 3 | 15 |
| nocturne | 1 (bar) | 3 | 1 (photos de nuit) | 1 | 2 | 2 | 10 |
| forno, comptoir, maree, quatre-mains, verger, collage, guinguette, journee | 1 à 3 | 1 à 3 | 1 à 3 | 1 à 3 | 2 à 3 | 1 à 3 | 8 à 16 (lus par FICHE, non retenus) |

Décision : **ardoise**. Le restaurant n'a que 5 photos mais 104 plats numérotés et deux menus : un gabarit qui place la
carte avant l'image est le seul qui ne manque pas de matière. Ardoise a déjà servi 3 fois (le-royal, partage, le-felicien) ;
aucun gabarit inutilisé n'atteint 20/30 ici, l'écart de 9 points justifie la réutilisation. `gabarits/UTILISATION.md` n'est pas
modifié (dossier gabarits/ interdit dans ce lot) : ajouter `la-chine-namur` à la ligne ardoise.

## Sections

- Conservées : barre d'état (calculée sur les horaires réels), ardoise d'accueil, formules (deux menus), salle (full-bleed clair), maison, horaires et accès, barre basse fixe, pages carte / salle / histoire / réservation / 404.
- Retirées : onglets MIDI | SOIR (une seule carte, midi et soir identiques), suggestion du jour (inconnue), bon cadeau (inconnu), privatisation (inconnue), formulaire de réservation de démonstration (réservation par téléphone seulement), avis (aucun cité au dossier), portraits (aucune photo d'équipe).
- Ajoutées : index sticky des rubriques (12 catégories, ancres) à la place des onglets ; numéro de la carte papier devant chaque plat ; encart « -10 % à emporter » ; liste des spécialités ; page Menus avec section À emporter ; téléphone en grand sur la page Réserver ; logo du dragon dans le hero.
- Pages : `/`, `/carte/`, `/menus/`, `/salle/` (Salle et jardin), `/histoire/` (La maison), `/reservation/`, `/404`.

## Composants créés ou modifiés

`Ardoise.astro` (index des rubriques, plus d'onglets), `Lignes.astro` (numéro, ancre par catégorie), `.specs`, `.promo`, `.tel`, `.rubriques`, `.ardoise__logo` dans `base.css`. Badges : `piquant` ajouté (noms contenant « piquant » ou « Sichuan »), `végé` (nom contenant « végétarien »), `maison` (cuisses de grenouilles à l'ail).

## Direction artistique

Palette tirée du site actuel et du logo : brun-noir laqué `#1c1411`, ivoire chaud `#f5ecdd`, or `#e0b04c` (survol, prix, numéros), rouge brique `#b8322a` du dragon (filets, puces, jamais du texte sur fond sombre : 3,4:1). Pages claires (salle, menus/emporter, réservation) en ivoire `#efe5d3`. Typographie du gabarit conservée (Cabinet Grotesk 800 en capitales, Schibsted Grotesk) : aucun caractère chinois affiché, pour ne pas dépendre d'une police CJK absente. Nom en deux lignes « La / Chine ». Aperçus au survol : canard laqué (n° 71 à 76) et hors-d'œuvre cinq spécialités (n° 23), photos 4:5 recadrées ; leur lien avec ces lignes est illustratif.

## Adéquation estimée : 78 %

1. Carte intégrale (104 plats, prix, numéros) lisible d'un coup, comme sur la carte papier.
2. Palette et ton proches du site actuel (brun-noir, brique, or) avec horaires, téléphone et -10 % visibles dès l'accueil.
3. Barre basse « Réserver / Appeler / À emporter » adaptée à une réservation par téléphone.

Limites : 5 photos seulement (rendu possiblement retouché, plats non légendés), aucune description de plat, pas d'avis ni de presse, pas de photo d'équipe, hero sans photo (choix du gabarit), animations de la phase 2 à régler sur ce contenu.
