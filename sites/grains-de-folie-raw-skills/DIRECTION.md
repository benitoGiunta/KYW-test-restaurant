# DIRECTION — Grains de Folie (variante raw-skills)

Skill : `website-art-direction` (lue et appliquée à la lettre ; l'étape « stop for approval » est remplacée par la règle du workflow « décide, note tes hypothèses »).

## Cadre
- Site : traiteur événementiel (buffets, dîner assis, walking dinner, garden party, food truck). Pas de salle ouverte au public, pas de prix publics, pas d'horaires.
- Public : entreprises qui organisent un événement, particuliers qui préparent une réception.
- Décision : une direction ancrée dans un objet réel du traiteur, qui devient le système graphique.
- Limites des preuves : aucun prix, aucun avis, aucune date sûre (2022 / 2023 contradictoires), deux adresses et deux téléphones. Faits uniquement depuis `donnees.json`.

## Audit (site actuel + photos)
Observations
- Logo : capitales romaines évasées « GRAINS », script orange « de Folie » avec un paraphe sous le mot (`photos/33-logo.png`). Orange mesuré : `#E9511D`.
- Le logo est brodé en blanc sur le **tablier noir** du personnel (`01-serveuse-tablier-coupes.jpg`, `02-serveuse-plateau-verrines.jpg`, `03-serveur-plateau-verrines.jpg`) et posé sur le **bar noir** (`06-bar-grains-de-folie.jpg`). Noir du tablier mesuré : `#1D1917`.
- Une carte de buffet encadrée « Échoppe belgo-belge » signée du logo (`19-buffet-carte-echoppe.jpg`).
- Photos de bonne qualité, surtout en service (mains, plateaux, buffets) ; peu de plats isolés, aucune façade (pas de lieu propre).
- Site actuel : WordPress, noir / orange / blanc cassé, sans-serif géométrique, héros sous voile clair, cartes génériques.
Hypothèses
- Le vrai « lieu » d'un traiteur, c'est son équipe en service : le tablier brodé est ce qu'un invité voit de la maison.
- Le noir profond et le blanc cassé des photos de soirée portent mieux la marque que le voile clair du site actuel.

## Trois directions
1. **Le tablier brodé** — objet : le tablier noir au logo brodé blanc (`01-serveuse-tablier-coupes.jpg`). Concept : « Chez Grains de Folie, la maison, c'est le tablier qui arrive chez vous. » Système : masque d'image en silhouette de tablier (bavette), cordon noué orange comme séparateur, poches surpiquées comme blocs, toile de coton en matière, logo en écusson brodé. Risque : rester une texture ; parade : la silhouette découpe vraiment les photos de chaque page.
2. **La carte d'échoppe** — objet : la carte encadrée « Échoppe belgo-belge » du buffet (`19-buffet-carte-echoppe.jpg`). Système : cadres de chevalet, étiquettes de buffet, pancartes. Risque : la carte est petite et floue sur la photo ; le motif « étiquette de buffet » vaudrait pour n'importe quel traiteur.
3. **Le bar noir au logo** — objet : le comptoir noir au logo (`06-bar-grains-de-folie.jpg`). Système : façade de comptoir, rangées de verres comme grille. Risque : un seul cliché, oriente vers le bar alors que l'offre est la cuisine.

## Élimination et choix
| Critère | Tablier | Échoppe | Bar |
|---|---|---|---|
| Singularité (propre à ce traiteur) | forte : broderie du logo réel | faible : toute étiquette de buffet | moyenne |
| Faisabilité photo | 3 photos nettes du tablier, 01 en qualité 5 | 1 photo, carte illisible | 1 photo |
| Lisibilité de la carte (formules) | poches = une formule chacune | bonne | moyenne |
| Système de composants (R1) | 5 composants (bavette, cordon, poche, surpiqûre, écusson) | 2 | 2 |

Direction 2 éliminée (pourrait servir à un autre traiteur). **Choix : 1, le tablier brodé.** Objet directeur : `photos/01-serveuse-tablier-coupes.jpg` (le tablier y est visible en entier, de la bavette au bas).

Refero (socle D) : non téléchargé dans cette phase (budget de réponses) ; l'exécution s'appuie sur les photos et la skill section-layout-systems. À reprendre en phase 2 si utile.

## Implementation principles
- Typographie : capitales romaines évasées (Cinzel 600) pour la voix d'affiche, reflet des capitales du logo ; Figtree pour la lecture.
- Couleur : noir tablier, blanc cassé de la broderie, orange du paraphe en accent unique.
- Espacement : blocs serrés comme une tenue de service ; grands respirs seulement autour des scènes.
- Image : photos de service en grand, découpées par la bavette une fois par page ; photos amateur ou petites en format réduit.
- Hiérarchie : h1 en capitales d'affiche, chaque page ouvre sur son propre geste (tablier, poche, cordon, écusson, plan).
