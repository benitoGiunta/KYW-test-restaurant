# Direction artistique : Pizzeria Napoli Jambes (variante raw-skills)

Skill appliquée : `website-art-direction` (lue en SKILL.md, appliquée à la lettre ; l'étape « Stop for approval » est remplacée par la consigne du workflow : décider seul et noter l'hypothèse).

## Cadre et limites des preuves
- Pages : accueil, carte, la maison (esprit du lieu), infos pratiques, 404.
- Public : habitants de Jambes et de Namur qui commandent une pizza à emporter ou en livraison.
- Preuves visuelles : `photos/05-logo.png` (logo réel, 465 × 320), `photos/01-hero-generique-takeaway.jpg` (photo générique de la plateforme, 2130 × 1420, pas une photo du lieu), `site-actuel/desktop-haut.png` (page Takeaway).
- Manques : aucune photo de la salle, de la façade, des boîtes ou des pizzas de la maison ; aucune histoire. Les faits viennent seulement de `donnees.json`.

## Audit
Observations
- Le logo est le seul objet propre au lieu : « Pizzeria » en petit, « Napoli » en grand dans un didone à fort contraste avec un filet incisé dans les fûts, et dessous un **nœud papillon tricolore** (vert #009140, blanc, rouge #e31412) aux ailes plissées en bandes qui convergent vers un nœud central rond.
- Le site actuel est la page standard Takeaway : bleu pétrole, prix orange, aucune identité ; la carte (144 lignes, 9 familles) est complète.
- La carte double presque toutes les pizzas : même nom en 30 cm et en 50 cm (29 sur 30 pizzas, 12 sur 14 spéciales).
Hypothèses de design
- Le nœud papillon dit « service » (le serveur, le livreur attentionné cité par un client) et ses deux ailes peuvent porter les deux tailles de pizza : 30 cm à gauche, 50 cm à droite, le nom au nœud.
- Le didone incisé du logo donne la voix d'affiche ; une sans-serif ronde et nette donne la voix de lecture.

## Trois directions (chacune sur un objet réel nommé)
1. **Le nœud papillon tricolore** (`photos/05-logo.png`, bas du logo). Système : masque d'image en forme de nœud (la photo dans les deux ailes), « ailes de prix » sur la carte (30 cm | nom | 50 cm), séparateur-nœud entre sections, plis tricolores en bord de section. Propre à ce lieu : aucun autre restaurant du lot n'a ce nœud ni la carte en deux tailles jumelles.
2. **Le lettrage incisé « Napoli »** (`photos/05-logo.png`, haut). Système : titres didone à filet intérieur, numérotation des rubriques en capitales incisées, cadres à double trait. Risque : un didone filé sert à n'importe quelle trattoria ; seul, il ne passe pas le test « autre restaurant ».
3. **Le carré blanc du logo sur la photo** (`site-actuel/desktop-haut.png`). Système : étiquettes carrées blanches posées sur des aplats, comme une vignette de commande. Risque : l'objet vient de la plateforme Takeaway, pas du lieu ; direction écartée.

## Comparaison (critères écrits)
| Critère | 1 Nœud | 2 Lettrage | 3 Carré |
|---|---|---|---|
| Singularité (test « autre restaurant ») | forte | faible | nulle |
| Faisabilité avec 1 photo générique + 1 logo | forte (le nœud se dessine, la photo va dans le masque) | forte | moyenne |
| Lisibilité de la carte (144 lignes) | forte : les ailes réduisent 30 + 50 cm à une ligne par pizza | moyenne | moyenne |
| Aptitude à devenir un système (R1) | 4 composants | 2 | 1 |

**Choix : direction 1, le nœud papillon tricolore**, avec la voix d'affiche de la direction 2 (didone tiré du logo). Concept en une phrase : *« À Jambes, Napoli noue chaque pizza en deux tailles, comme le nœud papillon de son logo. »*

## Objet directeur
- Fichier : `data/restaurants/napoli-jambes/photos/05-logo.png` (nœud tricolore sous le mot « Napoli »).
- L'objet est montré en entier : logo réel dans l'en-tête de chaque page, nœud redessiné en entier dans la scène d'accueil.

## Refero (exécution)
Le socle D (Refero, design.md, web-typography, Modern Web Guidance, Emil Kowalski) n'a pas été téléchargé dans cette phase (règle de sobriété, 40 réponses) : hypothèse notée dans ETAT.md. Principes d'exécution retenus sans lui : composition par masques CSS (clip-path), grille de carte en trois colonnes, titres didone à 88 px et plus.

## Principes d'implémentation
- Typographie : Bodoni Moda (affiche, 600 à 900) et Figtree (lecture, 400 à 700).
- Couleur : crème, encre, vert profond du nœud ; accent rouge du nœud pour l'action « Commander ».
- Espacement : sections larges, carte serrée et alignée sur les ailes.
- Image : une seule photo, en héros de l'accueil seulement, dans le masque du nœud, signalée « photo d'illustration ».
- Hiérarchie : h1 didone dominant, puis ailes de prix, puis texte.
