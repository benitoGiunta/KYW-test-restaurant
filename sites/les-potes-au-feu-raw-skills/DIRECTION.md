# Les Potes au Feu · raw-skills · DIRECTION (phase 1, 01/01/2027)

Méthode : skill `website-art-direction` (harnais), preuves visuelles = `data/restaurants/les-potes-au-feu/photos/` (28 fichiers), `dossier.md` (palette et structure du site actuel). Faits : `donnees.json` uniquement.

## Cadre
- Site : vitrine 4 pages + 404 (accueil, carte, les Potes, infos). Public : clientèle namuroise et visiteurs qui cherchent une table bistronomique (Michelin €€), réservation Zenchef.
- Décision : l'objet réel qui devient le système graphique (R1). Décideur : agent (mode figé, aucune question).
- Limites : pas de photo de façade ni de rue ; pas de vectoriel du logo complet (PNG 425 px) ; note Google issue d'un agrégateur (non affichée, R14) ; pas d'Instagram.

## Audit du site actuel
Observations :
- CMS E-net, en-tête logo centré, orange `#f38935` sur blanc, Cormorant Garamond + Nunito ; bannière cookies et widget Zenchef envahissants.
- Photos de reportage chaudes et sombres (galerie 1140 px), portraits studio des chefs (1500×1999), trois plats zénithaux sur assiettes de couleur : rouge (05/25), noire (06), bleue (07).
- Logo : signature manuscrite noire sur un navet dessiné ocre, « BISTRONOMIE » en capitales espacées.
Hypothèses de design :
- L'orange du site actuel vient du navet, pas du lieu : le lieu est sombre (ardoise, bois, hotte rouge), et les couleurs fortes sont celles de la vaisselle.
- Le menu unique en quatre services est la vraie singularité : l'assiette est l'unité du récit.

## Trois directions (un objet réel chacune)
1. **Les assiettes de couleur** — objet : l'assiette rouge au trait doré du bœuf confit (`25-plat-boeuf-confit-michelin.jpg`, 1600 px, entière dans le cadre), et ses sœurs bleue (`07-…-assiette-bleue.jpg`) et noire (`06-…-assiette-noire.jpg`). Système : masque rond à marli coloré, arc de marli en fond de titre, trait doré en diagonale comme séparateur, numéros de service. Le site se sert comme le menu : service après service.
2. **Les lampes du passe** — objet : les lampes chauffantes au-dessus du passe (`17-cuisine-chefs-dressage.jpg`, `19-cuisine-chefs-passe.jpg`). Système : cônes de lumière chaude comme masques, rail inox comme séparateur. Risque : photos 1140 px seulement (760 px d'affichage max), lumière difficile à tenir en section claire, peu de lien avec la carte.
3. **Le navet du logo** — objet : le navet ocre dessiné du logo (`26-logo.png`). Système : trait de gravure, signature manuscrite. Risque : PNG 425 px, un seul pictogramme SVG ; direction d'identité plus que de lieu, proche d'un « bistrot du terroir » générique.
Éliminée d'office : les ampoules à filament (`11-salle-ampoules.jpg`) : valable pour n'importe quel bar.

## Comparaison (critères écrits)
| Critère | 1 Assiettes | 2 Lampes | 3 Navet |
|---|---|---|---|
| Singularité (menu unique, vaisselle propre au lieu) | forte | moyenne | moyenne |
| Faisabilité avec les photos | forte (1600 px carré, objet entier) | faible (1140 px) | faible (425 px) |
| Lisibilité de la carte | forte : un service = une assiette | moyenne | moyenne |
| Aptitude à devenir un système de composants (R1) | 4 composants naturels | 2 | 2 |

## Choix
**Direction 1, « Les assiettes de couleur ».** Concept en une phrase : *chez les Potes, il n'y a qu'un menu et il arrive en assiettes ; le site se sert de la même façon, une assiette par service.* Objet directeur : l'assiette rouge au trait doré, fichier `25-plat-boeuf-confit-michelin.jpg`.
Exécution (Refero, références embarquées, consultées après le choix) : composition éditoriale sombre à fort contraste d'échelle, grands ronds débordants, typographie serif d'affiche + sans géométrique espacée (écho de « BISTRONOMIE »).
