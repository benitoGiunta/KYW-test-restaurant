# La Cittadella Pizzeria · direction (raw-skills, phase 1)

Skill appliquée : `website-art-direction` (SKILL.md lu et suivi ; l'étape « stop for approval » est remplacée par la consigne « décide, note tes hypothèses »).

## Cadre et limites de la preuve
- Site : 4 pages (accueil, carte, maison, infos) + 404. Public : habitants de Namur qui commandent une pizza à emporter ou en livraison, réservent parfois une table.
- Matière visuelle : 7 fichiers de `data/restaurants/la-cittadella/photos/`, captures `site-actuel/`, `dossier.md`. Faits : `donnees.json` seulement.
- Manques : aucune photo de salle, de façade ni d'équipe ; une seule vraie photo de plat (01, rendu banque d'images) ; deux mises en scène de boîte avec pizza (02, 07) ; deux boîtes promo avec faux bouton et curseur (03, 04) ; deux visuels graphiques (05, 06). Pas d'avis, pas d'Instagram.

## Audit
Observations
- Le seul objet propre au lieu, visible sur 02, 03, 04 et 07, est **la boîte à pizza en carton** : couvercle kraft clair, logo manuscrit « La Cittadella », petit drapeau tricolore, capitales espacées « PIZZERIA », tranche imprimée sur le côté.
- Le site actuel est un gabarit de plateforme de commande (bleu acier et orange, titres serif, bandeau cookies plein écran). Les boutons « Commander » sont au centre du métier.
- L'activité est la vente à emporter et la livraison (3 zones, code ECO-10), avec réservation de table en ligne.

Hypothèses de design
- Un client d'une pizzeria de livraison reconnaît d'abord la boîte : c'est ce qu'il reçoit à sa porte.
- La photo 01 (fond blanc) peut se poser « sur le carton » par un mode de fusion multiply, ce qui intègre un rendu banque d'images dans une matière réelle.

## Trois directions
1. **Le couvercle** (objet : la boîte à pizza « La Cittadella », photos 03 et 07). Le site est une boîte : fond kraft à fibres, panneaux aux coins coupés comme le carton prédécoupé, lignes de pliage en pointillé, drapeau tricolore du logo comme onglet de section, tranche imprimée en bandeau, étiquette de commande pour les prix. Système de composants direct (R1), propre à une pizzeria de livraison qui imprime son nom sur ses boîtes.
2. **La tranche tricolore** (objet : le drapeau vert-blanc-rouge du logo, photo 05). Bandes verticales vert, blanc, rouge qui structurent chaque page. Rejetée : un drapeau italien peut servir à n'importe quelle pizzeria du pays, ce n'est pas un objet du lieu.
3. **L'horaire barré** (objet : le visuel des horaires, photo 06, jours rayés à la main). Système de jours barrés et de pastilles « Midi / Soir ». Rejetée : le visuel ne donne pas les horaires de `donnees.json` (contradiction), l'objet est un graphique de réseau social et ne porte ni la carte ni l'histoire.

## Choix motivé
| Critère | Couvercle | Tranche tricolore | Horaire barré |
|---|---|---|---|
| Singularité (le nom imprimé sur l'objet) | forte | faible | moyenne |
| Faisabilité avec les photos | 01, 02, 07 servent ; le carton se dessine en CSS | aucune photo utile | 06 seulement |
| Lisibilité d'une carte de 87 lignes | étiquettes et panneaux, rubriques repliables | bandes qui gênent la lecture | aucune réponse |
| Aptitude à devenir un système (R1) | 4 composants naturels | 1 motif | 1 motif |

Retenue : **Le couvercle**. Concept en une phrase : *La Cittadella imprime son nom sur chaque boîte qui part de l'avenue des Combattants ; le site se lit comme cette boîte, du couvercle à la tranche.*

Objet directeur : la boîte à pizza au logo « La Cittadella », fichier `photos/07-boite-pizza-large.jpg` (boîte ouverte, logo lisible, tranche visible) et `photos/03-boite-promo-10pct.jpg` (couvercle entier vu de dessus, référence du logo).

Refero : non téléchargé dans cette phase (budget de réponses) ; l'exécution s'appuie sur la skill section-layout-systems et sur les règles R1 à R22.
