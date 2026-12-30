# Direction artistique : La Dolce Vita, Boninne (raw-skills)

Skill appliquée : `website-art-direction` (étape « stop for approval » remplacée par un choix motivé : agent autonome, aucune question).

## Cadre et limites des preuves
- Pages : accueil, carte, maison (esprit du lieu), infos, 404. Public : familles de Boninne et de l'est namurois, clients sur place, à emporter, en livraison.
- Preuves visuelles : `photos/05-logo.png` (659 × 517, logo réel), `photos/histoire.jpg` (800 × 534, pizza devant la bouche du four, probablement de stock), `site-actuel/desktop-haut.png`.
- Manques : aucune photo réelle de la salle, de la façade, de l'équipe ou d'un plat de la maison ; aucun avis affiché ; aucune année d'ouverture.

## Audit de l'existant
Observations
- One-page noir et or. Le logo occupe le héros dans un rectangle noir posé sur une photo de pizza floutée.
- Logo : médaillon central d'une pizza coupée en huit parts, tenu par deux rinceaux de vigne dorés (feuilles et vrilles) ; drapeau italien au-dessus ; second médaillon en bas avec la botte italienne ; lettrage « LA DOLCE VITA » à empattements gravés, « BONINNE » en capitales espacées.
- Baseline en italique doré : « Des pizzas artisanales cuites au feu de bois ».
- Carte en trois PDF seulement ; navigation en capitales sans empattement.

Hypothèses
- Le noir et or sont la vraie identité de la maison ; un site clair et rustique la trahirait.
- Le médaillon « pizza en huit parts » est l'élément le plus propre au lieu : il dit à la fois le produit et le logo.
- La photo du four, seule image de produit, ne supporte pas le plein écran (800 px) : elle doit être cadrée petit et serré.

## Trois directions, chacune tirée d'un objet réel
1. **Le médaillon aux huit parts** (objet : le médaillon central du logo, `photos/05-logo.png`). Chaque page s'ouvre sur un médaillon cerclé d'or tenu par les rinceaux réels du logo ; la carte se lit « part par part » (familles numérotées en parts). Système : médaillon, rinceau, part, cartouche. Risque : un cercle répété peut lasser ; parade : un seul grand médaillon par page, des parts en petit.
2. **La bouche du four** (objet : l'arche du four à bois, `photos/histoire.jpg`). Arches comme masques d'image et haut de section, braises en matière. Risque : photo probablement de stock ; une arche vaut pour toute pizzeria au feu de bois. **Éliminée** (pourrait servir à un autre restaurant).
3. **La planche à l'écorce** (objet : la planche de bois à bord d'écorce, `photos/histoire.jpg`). Fonds bois, bords irréguliers. Risque : image de stock, matière générique, contredit le noir et or du logo. **Éliminée**.

## Choix
| Critère | 1 Médaillon | 2 Four | 3 Planche |
|---|---|---|---|
| Singularité (propre à Boninne) | forte : logo réel | faible | faible |
| Faisabilité avec les photos | forte : le logo est net, la photo tient dans un médaillon de 340 px | moyenne | faible |
| Lisibilité de la carte | forte : familles en « parts » numérotées, sur fond crème | moyenne | moyenne |
| Aptitude au système (R1) | 4 composants | 2 | 1 |

**Retenue : 1, « Le médaillon aux huit parts ».** Concept en une phrase : *la pizza coupée en huit que la maison a mise au cœur de son logo devient la mécanique du site : chaque page s'ouvre sur ce médaillon tenu par ses rinceaux dorés, et la carte se sert part par part.*

Objet directeur : médaillon central du logo, fichier `data/restaurants/pizzeria-de-boninne/photos/05-logo.png` (zone 286–377 × 118–209 px), rinceaux zone 117–547 × 84–236 px.

## Exécution (Refero, sans MCP)
Références de méthode retenues (craft embarqué de `refero-design`) : verrou de référence = menus de trattorias à lettrage didone et filets dorés ; une seule audace par page ; grille éditoriale à 12 colonnes ; pas de cartes à ombre.

## Principes d'implémentation
- Typographie : Bodoni Moda (affiche, écho des empattements gravés du lettrage) et Figtree (lecture, écho des capitales espacées de « BONINNE »).
- Couleur : noir du logo, or du logo, crème « farine » pour la carte et la lecture, braise de la photo en seconde matière.
- Espacement : sections amples sur fond noir, carte dense mais aérée sur crème.
- Images : une seule photo de produit, toujours dans le médaillon ; le logo réel en en-tête ; les rinceaux réels comme ornements.
- Hiérarchie : un médaillon par page, un titre d'affiche par page, des parts numérotées pour l'ordre.
