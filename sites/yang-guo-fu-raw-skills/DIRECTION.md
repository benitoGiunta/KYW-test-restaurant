# Yang Guo Fu (Namur) · variante raw-skills · direction

Skill appliquée : `website-art-direction` (audit, 3 directions, choix motivé). Pas d'arrêt pour approbation : mode agent, décision écrite ici.

## Cadre et limites des preuves
- Site vitrine de 5 pages (accueil, carte, le malatang, infos, 404) pour un comptoir de malatang au poids, rue Saint-Jacques 30 à Namur.
- Public : étudiants et actifs du centre de Namur, clientèle du midi et du soir, habitués de la commande en ligne.
- Preuves visuelles : `data/restaurants/yang-guo-fu/photos/` (10 fichiers), `site-actuel/` (captures du site Colorlib). Faits : `donnees.json` seulement.
- Limites : aucune photo de la salle, de la façade ni de l'équipe de Namur ; tous les visuels sont des visuels de marque de l'enseigne (studio). Pas d'histoire, pas d'avis, pas de réseaux. Pas de réservation : commande en ligne et téléphone.

## Audit du site actuel
Observations :
- En-tête noir avec le logo (pastille orange 楊, « YANGGUOFU 楊國福 » en capitales blanches condensées), héros plein écran sur la photo ardoise `01-hero-bol-bouillon-roche.jpg`, titre « YANGGUOFU MALATANG NAMUR » en capitales condensées centrées, bouton orange.
- Gabarit Colorlib générique : blocs centrés, même rythme partout, crédit du gabarit en pied.
- Les visuels de marque sont très saturés (orange, rouge, jaune) et de qualité studio, mais en 645 px pour les quatre bouillons.
- L'affiche `04-affiche-orange-logo.jpg` porte les trois signes propres de l'enseigne : fond orange plein, **pavage géométrique ton sur ton** (motif répété en relief), **colonne verticale bilingue** « 楊國福 / YANGGUOFU » à côté de la pastille.
Hypothèses de design :
- Le parcours client est un rituel en quatre gestes (bol et pince, ingrédients, saveur, sauce) : le site peut le rendre lisible mieux que le gabarit actuel.
- Le prix au poids (3,49 € les 100 g, minimum 400 g) est la vraie offre : il doit être visible dès le premier écran.

## Trois directions, chacune tirée d'un objet réel
1. **L'affiche orange** (`04-affiche-orange-logo.jpg` + `09-logo.png`). Concept : « chaque page est une affiche de l'enseigne ». Système : la pastille devient un sceau (prix, étapes, numéros), le pavage devient la matière des bandeaux, la colonne verticale bilingue devient le bord de chaque ouverture. Palette orange de l'affiche, ardoise de la photo 01, crème du papier. Risque : l'orange plein fatigue ; contrainte de contraste (blanc sur orange à 4,6:1 seulement).
2. **La coupelle à sauce en quartiers** (`10-sauce-classique.png`). Concept : « le bol se compose par secteurs ». Système : disques découpés en parts (piment, coriandre, sauce), grilles radiales pour les étapes et les sauces. Risque : la photo source fait 200 px (inutilisable en grand), le disque à parts devient vite un camembert de tableau de bord, la carte (43 lignes) se lit mal en radial.
3. **Le napperon tressé sous le bol** (`02-bol-crevettes-mais.jpg`, `08-bouillon-tom-yum.jpg`). Concept : « la table de rue ». Système : trame de paille en texture, bols vus de haut en masques ronds. Risque : le napperon n'apparaît que sur deux visuels de studio, il pourrait servir à n'importe quel restaurant asiatique (élimination par le critère de singularité).

## Choix
| Critère | 1 Affiche | 2 Coupelle | 3 Napperon |
|---|---|---|---|
| Singularité (propre à Yangguofu) | forte : pastille, pavage et colonne sont les signes de l'enseigne | moyenne | faible (éliminée) |
| Faisabilité avec les photos | l'affiche fait 992 px, logo réel, photos de bols saturées qui tiennent sur orange et ardoise | source 200 px | deux photos |
| Lisibilité de la carte | grille régulière + sceaux de prix | radiale, mauvaise | neutre |
| Aptitude à devenir un système (R1) | 4 composants nets (sceau, pavage, colonne, fenêtre ronde) | 2 | 2 |

**Retenue : direction 1, l'affiche orange.** Objet directeur : l'affiche orange de l'enseigne, fichier `data/restaurants/yang-guo-fu/photos/04-affiche-orange-logo.jpg` (montrée en entier sur la page « Le malatang »), avec la pastille du logo `09-logo.png`.

Phrase du concept : **« Chez Yang Guo Fu, on remplit son bol au poids ; le site se compose comme l'affiche de l'enseigne : une pastille qui tamponne, un pavage orange qui porte, une colonne verticale qui signe. »**

## Exécution (Refero)
Refero téléchargé (`~/.claude/skills/refero`) ; références retenues pour l'exécution seulement : affiches typographiques à colonnes verticales CJK/latin, menus de comptoir à prix au poids (ticket de pesée). Aucune n'a servi de direction.
