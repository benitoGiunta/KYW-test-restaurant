# DESIGN : Yangguofu Malatang Namur (variante portfolio, gabarit « affiche »)

## Choix du gabarit
Matrice (sur 5) : positionnement street food / carte courte / horaires lisibles d'un coup d'oeil / signature d'empilement / contenu photo disponible (8 visuels de plats, aucune salle ni équipe).

| Gabarit | Position. | Ambiance | Contenu dispo | Carte | Résa/commande | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| affiche | 5 | 5 | 4 | 5 | 4 | 5 | 28 |
| braise | 4 | 4 | 3 | 3 | 3 | 4 | 21 |
| encre | 4 | 3 | 3 | 4 | 3 | 3 | 20 |
| nocturne | 2 | 3 | 2 | 2 | 3 | 3 | 15 |
| ardoise | 3 | 3 | 3 | 3 | 3 | 2 | 17 |
| comptoir | 2 | 2 | 3 | 2 | 2 | 3 | 14 |

Décision : **affiche**. Raisons : (1) le malatang est un plat de rue à composer, l'empilement couche par couche du gabarit
illustre exactement les quatre gestes du bol ; (2) l'orange brûlé du logo remplace le rouge, aplats francs et carte courte
(4 bouillons, 6 sauces) tiennent en bento ; (3) le gabarit n'exige ni galerie de salle, ni équipe, ni histoire, que le dossier
n'a pas. Braise (bouillons) arrive second mais exige un fond sombre thermique et des photos détourées. Gabarit non encore
attribué au sens de `gabarits/UTILISATION.md` : utilisé une fois (makimono), dossier protégé donc non mis à jour (voir ETAT.md).

## Sections
- Accueil : hero (nom contour « Yangguofu » + plein « Malatang », bol SVG, marquee des bouillons et sauces) · définition du
  malatang (avec 麻辣烫 et pinyin) · bol empilé en 5 couches (bol, ingrédients, saveur, sauce, piment ; prix 3,49 € les 100 g) ·
  bento « Saveurs » (4 bouillons + 2 sauces) · horaires (7 cartes) · quatre gestes · galerie inclinée des 8 visuels · venir.
- Carte : hero jaune · « Au poids » (tarif + 4 étapes) · bouillons et sauces en bento · CTA.
- Le malatang : hero vert · concept (4 paragraphes tirés du dossier) + valeurs · « Bon à savoir » (paiement, wifi, dimanche) · images.
- Venir : hero (commande en ligne, téléphone) · horaires · adresse, itinéraire, photo.
- 404 : « Affiche arrachée » conservée.
- Retirés (aucune matière) : histoire des fondateurs, équipe, avis, réseaux, réservation (aucune dans le dossier), à emporter,
  menu du jour, formulaire de démonstration.
- Ajoutés : page « Le malatang » (remplace « Deux potes »), page « Venir » (remplace « Réserver »), bloc « Bon à savoir ».

## Art direction
- Palette : `--rouge` = orange brûlé du logo #e04a00 (nom de jeton conservé, contrat du moteur) ; jaune piment, vert coriandre,
  crème, encre inchangés. Typographie Archivo du gabarit ; caractères chinois en police système (Noto Sans SC puis repli).
- Composants modifiés : `Plat.astro` (bol de malatang SVG, 5 couches), `Bento.astro` (caractères chinois, numéro à la place du
  prix absent), `Header` (Le malatang, Venir, Commander), `Footer` (e-mail, repère et réseaux rendus facultatifs).
- Pas de prix inventé : les cartes bouillon et sauce portent un numéro, jamais un prix.

## Adéquation estimée : 82 %
Raisons : signature d'empilement fidèle au concept ; couleur de marque reprise ; contenu 100 % issu du dossier.
Limites : aucune photo du local namurois ni de l'équipe, prix des ingrédients et boissons inconnus, dimanche non communiqué,
photos de plats de 645 px pour quatre d'entre elles.
