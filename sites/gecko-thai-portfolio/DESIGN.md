# Gecko Thai Kitchen, variante portfolio : DESIGN.md

Gabarit de départ : **Affiche** (`gabarits/affiche/`, DESIGN.md d'origine : règles dures sur les aplats, les dents, la motion). Le moteur, le motion et les composants du gabarit sont conservés ; contenu, palette d'accent et structure sont adaptés.

## Choix du gabarit

Notes sur 5 (positionnement / ambiance / matière disponible / carte / commande / signature), lecture des FICHE.md :

| Gabarit | Pos. | Amb. | Matière | Carte | Cmd | Sign. | Total | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| affiche | 5 | 5 | 4 | 4 | 4 | 4 | **26** | street food, aplats orange, horaires en titre, page « à emporter » native, plat qui s'empile = boîte |
| forno | 3 | 3 | 4 | 4 | 3 | 3 | 20 | pizzeria au four, le « compte à rebours du service » ne vaut que pour un lieu |
| journee | 3 | 3 | 3 | 3 | 3 | 4 | 19 | exige des moments de journée que le dossier ne documente pas |
| cahier | 3 | 2 | 3 | 3 | 4 | 3 | 18 | traiteur, mais kraft et annotations d'origine sans matière sur les producteurs |
| guinguette | 3 | 3 | 3 | 3 | 3 | 3 | 18 | terrasse et famille, déjà donné à une trattoria |
| comptoir, velours, encre, nocturne | 1 à 2 | | | | | | ≤ 14 | gastronomique ou feutré : contre-sens pour un take-away |

Décision : **Affiche**. Quatre raisons : (1) le Gecko est un traiteur à emporter, le gabarit a une page « à emporter » et un langage d'affiche de rue ; (2) l'orange du logo remplace le rouge sans toucher aux rôles du moteur ; (3) la carte est longue (numérotée 11 à 79), le bento par catégorie la tient ; (4) horaires et commande se lisent en une seconde, ce que le client a de plus utile. Gabarit pris une seule fois jusqu'ici (makimono, comptoir mis à part).

## Sections

- **Conservées** : hero orange, définition (devenue « Home made by Geckos »), « Ça s'empile » (devenu « Une boîte, cinq couches », Pad Thai), bento de la carte, horaires, « Comment ça marche », galerie inclinée, « Venir ».
- **Retirées** (aucune matière dans le dossier) : avis, équipe nominative avec rôles, formules et menu du jour (aucun menu fixe), formulaire de réservation, plan schématique (propre à la Meuse de l'exemple).
- **Ajoutées** : horaires et étapes doublés par établissement ; page `/carte/` avec tarifs Namur et Grez-Doiceau côte à côte et tableau des boissons ; `/commander/` (cartes d'adresses avec logos) ; `/a-emporter/` (formats cornet, boîte, assiette, traiteur) ; `/maison/` (histoire, accueil par établissement, traiteur).

## Composants créés ou modifiés

`Bento` (prix le plus bas des deux adresses en grand, détail par adresse dessous, n° de carte) ; `Horaires` (props `horaires`, `lieu`) ; `Header` (pastille « Namur · ouvert jusqu'à », les deux pastilles dans le menu mobile) ; `Footer` (deux adresses et leurs horaires) ; tableau `.boissons`, `.adresses`, `.equipe--deux` (base.css) ; JSON-LD en deux `Restaurant`.

## Art direction

- Accent : `--rouge` devient l'orange du logo `#f2601c` (nom de jeton conservé : contrat du moteur). Encre dessus 5,6:1. `--orange-texte: #b0400d` prévu pour tout texte courant orange sur crème (à brancher en phase 2 si besoin).
- Jaune, vert (feuille thaïe) et crème inchangés. Archivo extra-large conservé.
- Titre sur deux registres : « Gecko » en contour, « Thai Kitchen » en plein.
- Photos : 10 plats du shooting d'août 2021 en WebP (800 px, pas d'agrandissement), 2 portraits d'équipe en sépia, 2 logos. Aucune photo de salle ni de façade : rien n'est mis à la place (pas de placeholder visuel).
- Les cinq couches du plat restent le dessin SVG du gabarit (boîte, nouilles, garniture, soja et cacahuètes, piment), abstrait volontairement ; les libellés viennent des descriptions du site officiel.

## Adéquation estimée : 82 %

Raisons : (1) gabarit et idée de signature (la boîte qui s'assemble) collent au take-away ; (2) contenu 100 % issu du dossier, aucune invention ; (3) deux adresses traitées partout. Limites : pas de photo de salle ni de façade, pas d'avis ni de réseaux (sections absentes), dessin générique des couches au lieu de PNG détourés, et les prix en deux colonnes alourdissent le bento sur mobile (à vérifier en phase 2).
