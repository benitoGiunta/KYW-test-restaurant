# The Royal Snail, variante portfolio : DESIGN

## Choix du gabarit
Matrice (notes sur 5, positionnement / ambiance / contenu / carte / signature) pour les gabarits retenus ; les autres sont écartés
d'emblée (cuisine asiatique, pizza, fruits de mer, bar de nuit, scène : sans rapport avec une table d'hôtel).

| Gabarit | Position. | Ambiance | Contenu | Carte | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- |
| velours | 4 | 4 | 3 | 4 | 4 | 19 |
| ardoise | 4 | 3 | 4 | 5 | 3 | 19 (déjà 3 fois utilisé : écarté) |
| comptoir | 3 | 3 | 2 | 2 | 3 | 13 |
| cahier | 3 | 3 | 3 | 3 | 3 | 15 |
| journee | 3 | 3 | 3 | 3 | 3 | 15 |

**Décision : Velours.** Restaurant d'un hôtel 4 étoiles, cuisine bistronomique, menu 4 services à 62 € : le ton feutré, précieux
et l'idée de chapitres chiffrés (4 services, 62 euros, 30 euros, 1 heure) s'y prêtent. Ardoise est à égalité mais déjà utilisé trois fois
(UTILISATION.md). Velours n'avait aucun restaurant.

## Adaptation
- **Ground** : le vert sapin devient un aubergine `#2b2033` (moquette violette de la salle de séminaire, coussins rouges des chambres),
  fond profond `#130e18`, cuivre conservé. Contrastes mesurés : ivoire 12,5:1, cuivre clair 8,9:1, cuivre 5,5:1 sur l'aubergine. Le logo
  source est noir et blanc (222 px) : le cercle du logo porte le sigle « RS » (favicon, en-tête, pied).
- **Chiffres monumentaux (preuves dans `site.chiffres`)** : 4 services, 62 euros, 30 euros (lunch), 1 heure (service possible en une heure).
  Chapitres « 2 chefs » et « année » retirés : un seul chef, année d'ouverture inconnue.
- **Citation** : aucun avis cité n'est récupérable ; la section devient un énoncé tiré de la carte (sans guillemets) plus la note
  Trouve Ton Resto (4,4 sur 5, 16 avis). Pas de témoignage inventé.

## Sections
- Conservées : hero, bande de fiches (renommée « Référencé par » : Michelin et Visit Namur listent le restaurant, aucune distinction confirmée),
  chapitres, onglets (maintenant « L'hôtel »), galerie N&B, clôture.
- Retirées : portraits de deux chefs, « Le samedi » (privatisation), bons cadeaux, équipe de salle.
- Ajoutées : page **La carte** (`/carte/`, deux formules en prix monumentaux puis carte complète en deux colonnes, classes `.carte*`),
  page **La maison** (`/maison/`, ex-histoire), page **L'hôtel** (`/hotel/`, ex-privatisation : chambres avec prix, wellness, séminaire).
- Réservation : bouton vers la page restaurant du site client (outil à confirmer), téléphone ; pas de formulaire.

## Photos
13 sources, aucune de plat ni de salle de restaurant certaine. Hero : terrasse sur la piscine. Chapitres : table dressée, verres,
terrasse. Galerie N&B : bar, jacuzzi, table, sauna, mur végétal. Brigade N&B pour la page La maison (alt neutre, personnes non nommées).
Aucune photo de plat : à fournir par le client.

## Adéquation estimée : 68 %
1. Ton feutré et chapitres chiffrés cohérents avec une table d'hôtel et un menu en 4 services.
2. Carte complète et prix réels intégrés, horaires et adresse du dossier.
3. Photos du lieu cohérentes avec l'ambiance (terrasse, salle, bar).
Limites : aucune photo de plat, histoire du restaurant et du chef inconnues, un seul chef (le gabarit est pensé pour un duo), pas
d'avis citable, le restaurant partage son site avec un hôtel (identité propre à définir).
