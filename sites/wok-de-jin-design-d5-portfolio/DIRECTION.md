# Wok de Jin · D5 · direction artistique (website-art-direction)

## Cadre et limites des preuves
- Site : vitrine de 5 pages (accueil, buffet et prix, maison, réveillon, infos) + 404. Public : familles, groupes, collègues de Namur et Jambes qui cherchent un buffet à volonté abordable. Décision : quel parti visuel fera reconnaître CE buffet.
- Preuves visuelles : 22 photos (`data/restaurants/wok-de-jin/photos/`), captures du site actuel, dossier (lu pour le visuel seulement). Faits : `donnees.json` uniquement.
- Manques : aucune note ni avis, aucune histoire, aucun réseau social, pas de liste de plats chiffrée (buffet à prix fixe). Conséquences : pas de bandeau de note, pas de frise, pas de récit fondateur. La page « maison » parle des espaces, pas d'une histoire.

## Audit de l'existant
Observations
- Le site actuel est un one-page noir et bordeaux, corail et doré, avec des idéogrammes décoratifs (福, 味, 火…) et une modale réveillon à l'arrivée.
- Les tarifs sont cachés derrière des onglets (un seul prix visible).
- Les photos sont réelles et nombreuses, mais de qualité inégale. Les meilleures montrent les bacs du buffet (06, 07, 08, 05, 22), la grande salle aux housses rouges (12, 13, 14) et les cuisiniers au wok (02, 03).
- Le logo est un disque noir avec une tête de lion gravée et le nom en script calligraphique (16-logo.png).

Hypothèses de design
- Le visiteur vient pour deux questions : combien ça coûte et qu'y a-t-il au buffet. Le prix doit être lisible tout de suite.
- Ce qui distingue ce lieu d'un autre restaurant asiatique, ce n'est pas le décor chinois (commun à la catégorie), c'est le **comptoir de bacs inox** qu'on longe avec son assiette, avec ses bacs à fond jaune (05, 22) et ses rails.

## Trois directions, chacune sur un objet réel
1. **Le comptoir de bacs** (objet : bacs gastronormes inox du buffet, photos 04, 05, 22, 07). Concept : on parcourt le site comme on longe le comptoir, bac après bac. Système : grille aux proportions des bacs GN (1/1, 1/2, 1/3), rails inox brossé comme séparateurs, fond jaune des bacs comme bandeau, étiquettes de bac pour les prix et les noms, couvercle qui glisse pour les révélations. Risque : tomber dans « tout en rectangle arrondi » ; parade : les bacs sont jointifs dans un comptoir (pas de cartes flottantes), arrondis de 6 px seulement, et le rail les tient.
2. **La housse rouge** (objet : housses de chaises rouges et plafond noir de la salle, 12, 13). Concept : velours rouge et laque noire. Système : aplats rouges, plis, typographie dorée. **Éliminée** : transposable à n'importe quel restaurant chinois à décor rouge, et c'est déjà la peau du site actuel.
3. **Le sceau du lion** (objet : logo rond à tête de lion, 16-logo.png). Concept : tampon, disques, gravure. Système : masques circulaires, trait gravé, noir et blanc. **Écartée** : le cercle est un tic générique, l'objet ne dit rien du buffet ni des prix, et il ne produit qu'un composant (le masque rond).

## Comparaison et choix (critères écrits)
| Critère | Comptoir de bacs | Housse rouge | Sceau du lion |
|---|---|---|---|
| Singularité (propre à ce buffet) | forte : le comptoir est l'offre même | faible (catégorie) | moyenne (logo) mais hors sujet |
| Faisabilité avec les photos | 9 photos de bacs, dont les 3 meilleures | 3 photos de salle | 1 logo 512 px |
| Lisibilité de la carte et des prix | la grille de bacs *est* une grille de prix | neutre | neutre |
| Système de composants (R1) | 5 composants (ci-dessous) | 2 | 1 |

**Choix : le comptoir de bacs.** Phrase du concept : *« Chez Wok de Jin, tout est posé dans des bacs inox qu'on longe avec son assiette : le site se lit comme ce comptoir. »*

Composants issus de l'objet (repris dans DESIGN.md) : bac (masque d'image aux proportions GN), comptoir (grille jointive de bacs), rail (séparateur inox brossé), étiquette de bac (nom + prix), couvercle (révélation et transition).

## Références d'exécution (Refero, après le choix)
Refero ne sert qu'à exécuter : comptoirs et étals vus de dessus, signalétique de cantine (étiquettes noires à lettres blanches condensées), tableaux de prix de self-service lisibles à distance. Retenu : prix en chiffres d'affiche, étiquettes condensées, alignement sur une grille modulaire. Écarté : les codes « street-food néon » (transposables).

## Implementation principles
- Typographie : Anton (condensée grasse, voix d'affiche, comme les étiquettes de bac et la masse noire du logo) + Source Serif 4 (voix de lecture aux pleins et déliés, qui répond au script calligraphique du logo).
- Couleur : jaune des bacs, rouge des housses (accent unique), noir du plafond, inox clair.
- Espacement : module de 8 px, gouttière de comptoir 8 px entre bacs, sections de 96 à 160 px.
- Images : sujet = la nourriture dans son bac ou en main du cuisinier, vue plongeante, couleurs franches, aucun flou ajouté.
- Hiérarchie : le prix et le nom de la formule d'abord, puis ce qu'il y a dans les bacs, puis le lieu.
