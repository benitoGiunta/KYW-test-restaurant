# DIRECTION · Le Méchoui (raw-skills, phase 1, 02/01/2027)

Méthode : skill `website-art-direction` (copiée dans ~/.claude/skills, appliquée à la lettre ; pas d'arrêt pour validation : mode sans question, choix motivé ci-dessous).

## Périmètre et limites de preuve
- Pages : accueil, carte, avis, infos & accès, 404. Public : habitants et bureaux du quartier de la gare de Namur qui commandent à emporter ou en livraison.
- Preuves visuelles : `photos/02-logo.png` (seul objet réel du lieu), `photos/01-hero-grillades-generique.jpg` (image de banque de la plateforme, pas une photo du restaurant), `site-actuel/desktop-haut.png`.
- Manques : aucune photo du lieu ni des plats, aucune histoire, aucune équipe. Ils limitent la direction à la typographie, au logo et à la carte.

## Audit de l'existant
Observations :
- Le logo est un bloc noir sur blanc : « RESTAURANT » en capitales serif très espacées, un **filet horizontal** sur toute la largeur, puis « Le Mechoui » en grand serif.
- Le site actuel est une page de commande de plateforme : vert pétrole, prix orange, panier à droite, bandeau de cookies plein écran. Rien n'y est propre au lieu, sauf le logo.
- La carte compte 59 lignes ; plusieurs plats sont **composés de pièces enfilées** (couscous royal : brochette, côte, merguez, ragoût, poulet ; mixed grill : brochette, côte, merguez, méchoui, kefta, poulet).

Hypothèses de design :
- Le filet du logo se lit comme une broche (le méchoui est une pièce rôtie à la broche) : c'est un objet graphique propre au lieu.
- Les clients choisissent d'abord une famille (couscous, tajine, grill) puis une garniture : la carte doit se lire par rubriques et par compositions.

## Trois directions
1. **La broche de l'enseigne** (objet : le filet du logo, `photos/02-logo.png`). Le filet devient une tige terminée par une pique ; les pièces des plats composés y sont enfilées. Composants : Enseigne, Broche, Pique, Braise. Force : ne vaut que pour un lieu nommé « Le Méchoui » dont le logo porte ce filet et dont la carte aligne des brochettes. Risque : rester décoratif si la broche ne porte pas de vraies données ; réponse : elle porte toujours des pièces réelles de la carte.
2. **Le ticket de commande** (objet : la colonne « Votre commande » du site actuel, `site-actuel/desktop-haut.png`). Carte en ticket de caisse, total qui s'additionne. Éliminée : la colonne panier est celle de la plateforme, pas du restaurant ; elle vaudrait pour n'importe quel restaurant de la plateforme.
3. **La planche blanchie** (objet : la planche de bois blanc de `photos/01-hero-grillades-generique.jpg`). Fonds bois clair, plats posés dessus. Éliminée : l'image est une photo de banque, pas le lieu ; direction transposable à tout grill.

## Choix
| Critère | 1 Broche | 2 Ticket | 3 Planche |
|---|---|---|---|
| Singularité (propre au lieu) | forte : logo + nom + carte | faible | faible |
| Faisabilité avec les photos | aucune photo requise (R7 : système typographique) | oui | repose sur une photo de banque |
| Lisibilité de la carte | compositions lisibles pièce par pièce | bonne | moyenne |
| Aptitude à devenir un système (R1) | 4 composants, sur chaque page | 2 | 1 |

**Retenue : 1, la broche de l'enseigne.** Concept en une phrase : *le filet qui sépare « RESTAURANT » de « Le Mechoui » sur l'enseigne devient la broche où s'enfilent les pièces de la carte.*

Objet directeur : le filet du logo, `data/restaurants/le-mechoui/photos/02-logo.png` (visible en entier dans l'en-tête de chaque page).

Refero (exécution) : non téléchargé dans cette phase (budget de réponses) ; à passer en phase 2 pour affiner la mise en page de la carte.
