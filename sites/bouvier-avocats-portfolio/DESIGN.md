# Cabinet d'avocats Bouvier · variante portfolio

Gabarit : `gabarits/avocats-d07` (la roue). Modèle de données réduit à un seul fichier, `src/data/site.ts`.

## Choix du gabarit
Cabinet de 6 avocats, généraliste (particuliers et entreprises). Matière disponible : 5 questions de FAQ écrites à la
première personne, une trentaine de situations courtes (« Cela peut inclure »), 6 portraits, 3 photos de lieu, histoire
depuis 1967, honoraires sans montant. Ni publications, ni barème, ni pièces à apporter.

| Gabarit | Note /5 | Raison |
|---|---|---|
| d01, d08, d15 | 1 | corpus de questions trop court (5) |
| d02 | 2 | demande des phrases « je » par matière à inventer |
| d03, d06 | 1-2 | demandent un barème ou des tarifs chiffrés |
| d04 | 2 | accroche propre au cabinet absente |
| d05 | 1 | aucune juridiction publiée |
| d09 | 3 | la séparation particuliers / entreprises n'est pas faite par le cabinet |
| d10 | 2 | scènes dessinées pour d'autres matières, sans photos de lieu |
| d11, d14 | 2 | situations urgentes ou réponses à deux voies absentes |
| d12 | 2 | pièces à apporter non publiées |
| d13 | 3 | plus de 10 matières : le sommaire ne tient plus |
| **d07** | **4** | FAQ et situations courtes publiées, généraliste, portraits |

Adéquation estimée : 75 %. Pour : questions du cabinet en crans, situations par matière, portraits. Limites :
matières sans situation publiée (absentes de la roue), textes propres au cabinet rares, roue longue (38 crans).

## Adaptation
- Pages : accueil (roue), Matières (une page, ancres), Le cabinet, Questions, Honoraires, Contact, Rendez-vous,
  Mentions, 404. Retirées : pages par situation et par matière (trop minces), assistante nommée.
- Titre : nom du cabinet (la question « Qu'est-ce qui vous arrive ? » du gabarit est retirée, déontologie § 2.6).
- Crans : 5 questions publiées (sans matière ni avocat attribués), puis les situations par matière.
- Lisibilité de la roue (révision 2) : la pastille suit l'arc, la ligne ne s'incline que du quart de l'angle ; tout cran affiché fait au moins 17 px rendus et 0,75 d'opacité, et un cran dont la ligne toucherait le fondu est masqué. Angles resserrés sous 480 px de haut (au moins deux voisines de chaque côté) ; la phrase choisie réduit son corps si elle recouvrirait ses voisines (20 px au moins).
- « Droit familial » et « Droit de la famille », « circulation routière » et « circulation » : libellé de chaque fiche.
- Curateur et administrateur de biens : mandats sur les fiches, pas des matières ; sans durée.
- « Matières préférentielles » : Thibault, Geoffroy et Henri seulement (terme de leur fiche d'annuaire).
- Couleurs tirées du logo : ocre `#FBE1B5`, gris-bleu `#DDE2EC`, gris chaud `#EEEBE4`, encre `#262A36` ; favicon tiré du
  logo ; OG : façade et logo. Polices du gabarit (Bespoke Slab, General Sans), auto-hébergées.
- Photo `14-bureau-dossiers.jpg` écartée (dossiers visibles).
- Mouvement : entrée et glisser de la roue conservés ; l'oscillation de repos sans fin est supprimée.

## Phase 2 : mouvement, interactions, mobile
- Signature : la roue est bouclée (le cran 38 précède le cran 1), la moitié haute n'est plus vide ; aplat ciel, paille
  ou menthe selon le cran. Le nom et les coordonnées passent au-dessus sur toute la largeur : boutons visibles à 700 px de haut.
- Rappels de la roue : arc à crans en tête des pages intérieures (bureau, 1,4 s, une fois), portraits tournés d'un cran au
  survol, menu qui pivote à l'ouverture, rideau de transition en rotation.
- Navigation sous 1101 px : panneau `popover` « Menu » (marche sans JS), en-tête à 73 px à toutes les largeurs.
- États : ancre visée repérée, champs en erreur, message après préparation de l'e-mail (rien n'est annoncé envoyé).
- Mouvement réduit : liste défilante, aucune animation.
