# DESIGN, La Cittadella Pizzeria, variante portfolio (gabarit Guinguette)

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / matière dispo / carte / réservation-commande / signature), après lecture des FICHE.md :

| Gabarit | Notes | Total | Remarque |
|---|---|---|---|
| guinguette | 5 / 4 / 4 / 4 / 4 / 4 | 25 | « pizzeria de quartier » cité dans la fiche ; objets au trait, peu dépendant des photos ; jamais utilisé |
| forno | 5 / 3 / 3 / 4 / 3 / 3 | 21 | four à bois et pâtes fraîches : la Cittadella ne documente ni four ni pâtes fraîches ; déjà donné à dolce-vita-wepion |
| journee | 3 / 3 / 2 / 3 / 3 / 3 | 17 | pensé pour 7 services par jour, ici deux plages |
| cahier | 2 / 3 / 2 / 3 / 3 / 3 | 16 | exige des producteurs nommés : inconnus |
| collage, velours, comptoir | 1 à 3 | ≤ 15 | scène, gastronomie, assiette unique : hors sujet |

Décision : **guinguette**. Raisons : unique gabarit qui nomme la pizzeria de quartier ; la signature (objets dessinés à saisir)
remplace des photos que le dossier n'a pas (1 vraie photo de plat) ; ton joyeux et familial adapté à la vente à emporter.
Forno écarté car déjà attribué à une pizzeria et fondé sur le four.

## Sections
- Conservées : hero poster, la maison, la table (signature), le menu (aperçu), horaires, pied de page finale, carte, maison, réservation, 404.
- Retirées : équipe (inconnue), avis (aucun réel : pas d'avis inventé), terrasse (non documentée), page « à emporter » d'exemple, carte longue d'exemple, formules (aucune).
- Ajoutées : section « Livraison » en cartes inclinées (zones et code ECO-10, données réelles) sur l'accueil à la place des avis ; page `/livraison/` (zones, code, emporter, commande en ligne) ; « la carte en chiffres » sur la page maison.

## Composants créés / modifiés
`Objet.astro` : 4 objets redessinés au trait (pizza, boîte à pizza, roulette, basilic), verre et bouteille conservés ; loader = boîte à pizza.
`src/data/carte.json` : carte réelle (87 lignes) tirée de donnees.json par script, lue par `site.ts`.

## Art direction
Tokens : lin chaud #f4ebd9, accent tomate #e23d2b (texte #b52a1a), vert basilic #2a6a3c (remplace le canard), paille #f3cf62 : tricolore
du logo, sans le drapeau. Titrage Zodiak, texte Satoshi (inchangés). Titre du hero « La Cittadella, pizza à Namur ». CTA principal : commande en ligne
(outil réel GloriaFood), secondaire : la carte ; réservation de table via le lien réel.
Photos : hero pizza (1 vraie photo) recadrée en 2 tirages carrés ; 4 mises en scène du site actuel (boîtes) marquées « mise en scène ».

## Adéquation estimée (phase 1) : ~72 %
1. Ton, objets et palette collent à une pizzeria de quartier qui livre ; carte et zones de livraison réelles.
2. Contenu honnête : aucun avis, nom ni chiffre inventé.
3. Limites : une seule vraie photo de plat (la table repose sur des mises en scène) ; pas de logo vectoriel ; horaires à confirmer (3 sources).
