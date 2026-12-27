# Direction artistique : Yayami Sushi (D5)

Méthode : `website-art-direction` (étapes 1 à 5, l'étape 6 « stop for approval » est remplacée par un choix motivé sur critères écrits). Refero sert ensuite à l'exécution seulement (références embarquées, MCP absent).

## Cadrage
- Site : Yayami Sushi, rue de Bruxelles 15, Namur. 4 pages (accueil, carte, esprit, infos) + 404.
- Public : habitants et bureaux du centre de Namur qui commandent à emporter ou en livraison, souvent depuis un téléphone.
- Décision : le parti pris visuel du site vitrine.
- Contraintes : faits seulement depuis `donnees.json`. Pas d'histoire, pas d'avis, pas de réseaux, pas de photo de salle ni de façade, pas de réservation de table. L'action réelle est la commande en ligne (`/shop/`) et le téléphone.

## Inventaire des preuves (visuelles seulement)
- 23 photos de plats : 8 photos studio sur fond noir (17 à 23, très bonnes), 6 photos de barquettes et plats chauds faites au téléphone (02, 03, 09, 10, 11, 08), 4 détourages sur fond blanc trop petits (04 à 07), 5 photos amateurs ternes (12 à 16).
- Logo : capitales géométriques larges, blanches, dont les A n'ont pas de barre et portent une encoche rouge (`logo.png`).
- Site actuel : fond ardoise, baguettes, natte de bambou, fleurs de cerisier (`24-fond-sakura.jpg`, `site-actuel/desktop-haut.png`), titres en écriture manuscrite, rouge #df0505.
- Limites : rien sur le lieu physique (salle, façade, enseigne en rue). La matière visuelle réelle, c'est le contenant des commandes et le logo.

## Audit de l'existant
Observations
- Le héros actuel montre un décor (ardoise, sakura) et pas un plat. Le premier plat n'arrive qu'après le pli.
- Le fond noir des photos studio et le noir des barquettes donnent une cohérence réelle.
- Le rouge du logo est la seule couleur de marque. Il sert aussi au bandeau « fermé », ce qui l'associe à une alerte.
- La carte complète avec prix existe, mais en cartes de catégories identiques.
Hypothèses
- Le visiteur vient pour commander : le contenant (la barquette) parle davantage que le décor d'un restaurant qu'on ne voit jamais en photo.
- Les fleurs de cerisier et l'écriture manuscrite sont des codes « japonais » génériques, valables pour n'importe quelle enseigne.

## Trois directions, chacune sur un objet réel

1. **La barquette à cases** — objet : la barquette noire compartimentée dans laquelle partent les menus (`03-menu-matsu.jpg`, `09-plateau-barquette.jpg`, `02-chirashi-bowl.jpg`), avec ses coupelles de papier plissé (wasabi, gingembre, `03`) et son baran vert dentelé (`08-plateau-rond.jpg`).
   Concept : Yayami vend à emporter et livre (commande en ligne, livraison dès 30 €, −10 % à emporter) ; le site se compose comme la barquette où partent ses menus : des cases noires séparées par des arêtes moulées, chaque case tient une seule chose.
   Système : grille de cases à arêtes (composant « Case »), coupelle plissée en masque d'image, bord dentelé du baran pour les changements de section, fond noir laqué, riz, saumon. Typo d'affiche large tirée du logo.
   Risques : peut tourner au tableau de bord si les cases deviennent des cartes ; les cases doivent se toucher (arêtes), jamais flotter.
2. **Le logo YAYAMI** — objet : le logo (`logo.png`), ses A sans barre et leurs encoches rouges.
   Concept : l'encoche rouge du A devient le seul signe graphique (puces, curseurs, coupes de photo en biseau).
   Système : capitales larges, triangles rouges, coupes à 60°.
   Risques : système pauvre (un seul signe), décoratif, ne dit rien de l'offre ; les photos restent posées.
3. **L'ardoise et les baguettes** — objet : le plateau d'ardoise et les baguettes du héros actuel (`24-fond-sakura.jpg`).
   Concept : chaque page servie sur une ardoise.
   Risques : c'est un décor de banque d'images, avec fleurs de cerisier ; il servirait à n'importe quel restaurant japonais. **Éliminée** (transposable).

## Comparaison (critères écrits)
| Critère | Barquette | Logo | Ardoise |
|---|---|---|---|
| Singularité (tiré d'un fait propre à Yayami : vente à emporter, ses photos) | forte | forte | nulle (transposable) |
| Système de composants (R1, ≥ 3 composants réutilisables) | case, coupelle, baran, couvercle | encoche seule | plateau seul |
| Faisabilité avec les photos (R5, R6) | oui : les meilleures photos montrent des plats dans ou sur du noir | oui | non : le décor serait le héros |
| Lisibilité de la carte (47 plats + 9 menus) | la case = la rubrique, insécable par construction | neutre | neutre |

**Choix : la barquette à cases**, avec du logo la voix d'affiche (capitales larges) et l'encoche rouge réservée à l'action principale. La direction « logo » est absorbée comme détail, pas comme système.

## Références d'exécution (Refero, références embarquées : `typography.md`, `color.md`, `motion.md`, `anti-ai-slop.md`)
- Typographie d'affiche large et serrée en interlignage, corps de lecture contrastant ; pas de mot isolé en italique coloré (anti-slop Refero).
- Couleur : rôles fixes (le rouge = action, jamais un fond de section).
- Mouvement : 150 à 300 ms pour l'interface, une seule séquence d'entrée chorégraphiée.

## Implementation principles
- Typographie : Unbounded (large, géométrique, comme le logo) pour h1, h2 et chiffres d'affiche ; Zen Old Mincho pour la lecture (contraste de structure). Capitales seulement pour le nom.
- Couleur : noir laqué de la barquette, riz, saumon (fonds) ; rouge du logo = action seulement.
- Espacement : arêtes de 10 à 14 px entre cases, rayon intérieur des cases 18 px, marges de page 20 px (390) à 40 px (1440).
- Imagerie : un héros par page, photos dans des cases ou des coupelles, jamais avec filet.
- Hiérarchie : une case dominante par écran, les autres la servent.
