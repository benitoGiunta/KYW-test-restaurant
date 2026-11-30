# DESIGN : Ko Lanta, variante portfolio (gabarit « Encre »)

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / matière dispo / type de carte / réservation / signature). Restaurant : thaï Asian fusion, salle contemporaine d'une trentaine de couverts, 56 plats, 16 photos (9 plats, 4 salle), réservation par téléphone, pas d'équipe ni d'avis connus.

| Gabarit | Note | Raison |
| --- | --- | --- |
| encre | 4,5 | table asiatique calme ; rouleau = signature adaptée à une carte numérotée ; page « À emporter » déjà dans le gabarit (réelle ici) ; carte longue via la page Carte |
| ardoise | 3,5 | carte longue très lisible mais ambiance brasserie ; déjà 3 restaurants |
| velours | 3 | fine dining, exige chefs, services et chiffres vrais : absents |
| nocturne | 2,5 | bar de nuit, aucune photo de jour : salle ici très claire |
| comptoir | 2,5 | omakase, carte courte : carte de 56 plats incompatible |
| forno, braise, journee, guinguette, collage, affiche, cahier, maree, quatre-mains, verger | 1 à 2 | cuisine, ambiance ou matière sans rapport (four, feu, duo de chefs, produits de saison, scène, etc.) |

Décision : **encre**. Déjà donné à ferme-blanche-d-asie et sanga, mais seul gabarit à la fois asiatique, calme et compatible avec la matière (pas d'équipe). `gabarits/UTILISATION.md` non modifié (dossier gabarits interdit en phase de test) : à ajouter « kolanta » à la ligne encre.

## Art direction
- Tokens : ivoire `#f6f1e6`, encre devenue bleu nuit `#161a35` (bleu nuit du site actuel et du dépliant), sceau en **bordeaux `#7b1e34`** (enseigne de la façade, sets de table), seul aplat de couleur du site. L'or du logo n'est pas repris en couleur (contraste insuffisant sur ivoire) : il vit dans les photos.
- Typo inchangée (Shippori Mincho B1, Spectral) ; sceau « KL » ; favicon KL bordeaux ; OG : canard à l'orange.
- Photos : 16 images en WebP (1800 px max) + variantes 960 px. Presque toutes en portrait : hero accueil et page Carte sur les deux photos paysage (canard, soupe rouge).
- Copy : français, vouvoiement, aucune phrase au-delà du dossier.

## Sections
- Conservées : hero, 01 manifeste, 02 rouleau (12 vrais plats, 5 avec photo : Tom Yum, nems, canard à l'orange, pad thaï), maison, « À table » (quinconce), Venir, pages Carte, Réserver, 404.
- Remplacées : « Les chefs » (aucun nom connu) par « La salle » (3 photos) ; citation Michelin supprimée (aucune presse, aucun avis cité) ; page Histoire devenue « La maison » ; page Réserver sans formulaire (téléphone seul) ; page « À emporter » réelle, ajoutée au menu.
- Ajoutées : carte complète de 56 plats en 9 catégories avec numéros du dépliant et piments (19, 26, 34, 42 = un piment ; 20, 27, 31, 35, 43 = deux), menus A et B en formules.
- Composants modifiés : `Rouleau` (pastille « exemple » seulement si `placeholder`), `Plan` (nouveau schéma : Meuse, chaussée de Dinant, centre paramédical, club nautique), `Header` (+ À emporter), `Footer`.

## Hypothèses
- Adresse du site (chaussée de Dinant 717, Wépion) et non le siège BCE.
- 9 catégories : « Nouilles, riz et légumes » et « Fruits de mer » découpent la dernière rubrique sans titre de la carte.
- Photo soupe rouge associée à Tom Yum, rouleaux à Nems, canard à Piaw wan, nouilles au pad thaï (probables, titres des légendes restent neutres).
- Boissons, desserts, e-mail, GPS, avis, équipe, année : non affichés (aucune donnée inventée, aucun `placeholder: true` nécessaire).

## Adéquation estimée : 78 %
1. Gabarit calme et précis, cohérent avec une table asiatique contemporaine ; rouleau sert une carte numérotée. 2. Palette bleu nuit / bordeaux fidèle à l'enseigne et au dépliant. 3. Contenu 100 % réel (carte, horaires, photos).
Limites : photos portrait et peu de salle large, pas d'équipe ni d'avis, plan schématique, pas de GPS.
