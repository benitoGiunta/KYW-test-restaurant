# La Toque Noire Ristorante · raw-skills · direction (skill website-art-direction)

## Cadre et limites des preuves
- Site : 4 pages (accueil, carte, maison, infos) + 404. Public : habitants de Temploux et de Namur ouest, clients Takeaway qui cherchent la table derrière la livraison.
- Preuves visuelles disponibles : `photos/05-logo.png` (465 × 320, toque noire, paraphe, script « La Toque Noire », liseré vert / rouge autour de « RISTORANTE ») ; `photos/01-hero-takeaway-generique.jpg` (photo de banque Takeaway, écartée) ; `site-actuel/` (gabarit Takeaway).
- Manque : aucune photo de la salle, de la façade ni des plats. Le dossier cite des « voûtes et ornements » sans preuve : non utilisé.

## Audit de l'existant
Observations :
- Le site actuel est une page de commande Takeaway : hero de banque d'images, onglets de catégories, panier ; aucune identité propre hors du logo.
- Le logo est le seul objet réel du lieu : toque noire plissée (6 plis clairs, bandeau), paraphe en croissant sous la toque, script manuscrit, capitales très espacées « R I S T O R A N T E » entre deux filets vert et rouge.
- La carte est longue (66 lignes, 10 familles), tous les prix connus.
Hypothèses de design :
- Le noir de la toque sur blanc papier suffit à faire une identité forte sans photo.
- Le liseré tricolore dit « Italie » sans drapeau ni cliché.

## Trois directions (chacune sur un objet réel nommé)
1. **La toque plissée** (objet : la toque du logo, `05-logo.png`). Les plis verticaux de la toque deviennent une matière (bandes noires plissées), la toque vectorisée devient la scène de l'accueil, son bandeau sert de cadre aux titres. Risque : lourdeur du noir ; carte lisible si elle reste sur fond clair.
2. **Le liseré « RISTORANTE »** (objet : les deux filets vert et rouge qui encadrent le mot, `05-logo.png`). Tout est titré par un liseré : mot espacé entre deux filets. Sobre, très lisible pour la carte. Risque : seul, il est trop discret pour une scène pleine page.
3. **Le paraphe** (objet : le croissant calligraphié qui porte la toque, `05-logo.png`). Le trait en croissant souligne chaque h1 et découpe les sections en courbe. Risque : effet « manuscrit » générique s'il est séparé du reste du logo.

Élimination : la 3 seule pourrait servir à n'importe quelle table « artisanale » ; elle est gardée comme composant, pas comme direction.

## Comparaison et choix
| Critère | 1 Toque | 2 Liseré | 3 Paraphe |
|---|---|---|---|
| Singularité (propre à CE lieu) | forte : c'est le nom même | moyenne | faible |
| Faisabilité sans photo | forte (vectorisation du logo) | forte | forte |
| Lisibilité de la carte | bonne si carte sur crème | très bonne | bonne |
| Système de composants (R1) | plissé, toque, bandeau | liseré | paraphe |

**Choix : 1 + 2, « La toque posée sur son liseré ».** Concept en une phrase : *le nom du lieu est un objet, une toque noire posée sur un liseré vert et rouge ; le site est cette toque, en grand, et ce liseré, partout.* L'objet directeur est le logo réel `data/restaurants/la-toque-noire/photos/05-logo.png`, vectorisé (contours tracés par OpenCV, aucun redessin), visible en entier sur l'accueil et la 404.

Refero (exécution, après le choix) : références de tables à identité typographique sans photo ; retenu : contraste extrême d'échelle Didone / sans humaniste, fonds crème et noir alternés, aucun cadre autour des blocs.

## Principes d'implémentation
- Typographie : Bodoni Moda (didone italienne, écho des pleins et déliés du script du logo) pour l'affiche ; Karla (sans humaniste, écho des capitales espacées « RISTORANTE ») pour la lecture.
- Couleur : noir toque, crème papier, vert et rouge du liseré (vert seulement dans le liseré ; rouge = seul accent d'action).
- Espacement : grands blancs verticaux, titres en débord, pas de cartes.
- Image : stratégie R7 « système typographique fort » + logo vectorisé ; aucune photo (la seule photo fournie est une banque d'images).
- Hiérarchie : un h1 Bodoni énorme par page, un seul effet d'échelle > 100 px par page.
