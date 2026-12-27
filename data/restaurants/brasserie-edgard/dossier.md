# Brasserie Edgard (« Mr Edgard ») — dossier client

Recherche du 20/11/2026, complétée le 27/12/2026 (avis, concurrence, réseaux). Un fait non trouvé est écrit `inconnu`.

## Site actuel
- https://www.brasserieedgard.be : WordPress + Elementor, agence Link-Eat (pied de page). Titre : « Mr Edgard - Brasserie Restaurant à Saint-Servais (Namur) » (site, capture 20/11).
- Pages : Accueil, La carte (ancres entrées, viandes, poissons, pâtes, salades, enfants, desserts), Lunch & Suggestions, Menu groupe (menu, carte réduite, formulaire), Galerie, Contact.
- Accueil : slider plein écran sur la façade de nuit, logo blanc centré, menu scindé à gauche et à droite, bouton rose flottant « Réservez votre table » (Barestho). Texte : « Pour un petit creux ou une grande faim, un dîner d’affaires ou un repas en famille… nouveau cadre contemporain » (site).
- Palette observée : bleu ciel de la photo, logo blanc et orange, bouton rose-rouge (#DC0044 dans le widget). Police : sans-serif standard.
- Mobile : hero très haut, façade recadrée ; menu burger.
- Technos détectées : wordpress, elementor, swiper, jquery ; « next », « ogl », « lottie » à confirmer (faux positifs fréquents).
- Points faibles : menus dupliqués dans le HTML, « Cuisine fermé » (faute), prix sans « € » sur quelques plats.

## Photos
32 fichiers dans `photos/` (30 photos 640 à 2368 px, 2 logos SVG), index dans `photos/index.json`. Salle, terrasse, façade, 6 plats, 1 dessert, 1 boisson. Les galeries 15 et 17 renvoient 404. Aucun filigrane vu.

## Identité
- Nom public : « Mr Edgard » / « Brasserie Edgard » ; baseline du site : « Votre Brasserie Restaurant à Namur ». BCE 0809.946.832, dénomination DAVST (restaurants.json).
- Histoire, année d’ouverture, fondateurs : inconnu (société DAVST constituée le 20/02/2009, busibee.be : ne pas en faire une année d’ouverture). Le site parle d’un « nouveau cadre contemporain ». Chef cité : « Titi » (cassolet) (à confirmer).
- Cuisine : brasserie belge et française, carpaccios, croquettes, moules de Zélande, brochettes géantes, pâtes fraîches, burgers, crêperie et glacier.
- Ambiance : salle en bois sculpté, banquettes cuir, baies cintrées, terrasse couverte, d’après les photos. Couverts : inconnu.

## Offre et carte
71 plats structurés dans `donnees.json` (prix source : site, 20/11). Entrées 15 à 32 €, plats 20,50 à 35,90 € (Porketto 68 € pour 2), pâtes 19,90 à 22,90 €, desserts 8,50 à 12,50 €, enfants 13,50 €. Lunch du lundi au vendredi midi : plat du jour 14,50 €, plat + dessert 21,50 €. Menu groupe (table de plus de 10, max 16) : 49 € / 39 € / 34 €. Suggestions du moment : choucroute de la mer 32,50 €, cassolet 34 €, moules de Zélande 27,90 à 31,90 €. Moules « prix du jour » sur la carte. Carte de boissons : absente.

## Pratique
- Adresse : Chaussée de Waterloo 473, 5002 Saint-Servais (Namur) ; GPS 50.4722, 4.8331 (lien Google Maps du site). Parking, transports : inconnu.
- Tél. +32 81 46 08 00. E-mail : info@brasserieedgard.be (restaurants.json) ; « les réservations par email ne seront pas enregistrées » (site).
- Horaires : tous les jours 10h00-22h30 ; cuisine fermée 15h-18h sauf week-end et jours fériés (site). Terrasse en été.
- Réservation : Barestho (brasserieedgard.reservation.barestho.com). Groupes : formulaire. Emporter : supplément emballage 0,60 € (carte). Livraison : inconnu. Langues : français.

## Réputation
Aucune note n’est affichée par le site client : `avis` reste `null` dans `donnees.json`.
- Google : 4,2/5 sur 1 358 avis, relayé par Rankeat (https://rankeat.fr/restaurants/brasserie-mr-edgard-namur, consulté le 27/12/2026) (à confirmer).
- TripAligner : 4,3/5 sur 461 avis, source de la note non indiquée (tripaligner.com, 27/12/2026) (à confirmer).
- Tripadvisor, Facebook : inaccessibles. Extraits d’avis : aucun texte accessible, aucun inventé. Schlouk Map : aucun avis.

## Réseaux
Facebook : https://www.facebook.com/brasserieedgardnamur/ (abonnés, dernier post : inconnu). Instagram, TikTok : aucun lien. Tripadvisor : lien sur le site.

## Presse
Aucune mention ni distinction trouvée (recherches des 20/11 et 27/12/2026).

## Concurrence
- Brasserie Entre nous, Passage de la Gare, Namur : cuisine de pub sans prétention, Google 4,4/5 sur 302 avis (wanderlog.com, 27/12/2026).
- Brasserie du Quai, rue du Quai 9 : cuisine traditionnelle et produits de la mer, grande terrasse au bord de la Meuse (guide.michelin.com, via WebSearch 27/12/2026).
- Brasserie François, Namur : brasserie à décor parisien avec terrasse ; adresse contradictoire selon les fiches (place Saint-Aubain 3 ou rue du Président 42) (à confirmer, mapstr.com et exploremeuse.be).

## Ce qui manque
Histoire, avis, abonnés, presse, boissons, couverts, parking : voir `manques` de `donnees.json`.

## Matière à site
1. Brasserie ouverte tous les jours de 10h00 à 22h30 à Saint-Servais.
2. Cuisine fermée de 15h à 18h, sauf week-end et jours fériés.
3. Salle contemporaine en bois sculpté et terrasse couverte.
4. Des carpaccios à l’italienne, à la française et à la grecque.
5. Moules de Zélande en saison, marinière, crème à l’ail ou gorgonzola, avec frites maison.
6. Brochettes géantes de bœuf, d’agneau ou de volaille.
7. Épaule de porcelet « Porketto » à partager à deux.
8. Pâtes fraîches : Del Mare, Al Ragù, quattro fromaggi.
9. Lunch en semaine : plat du jour 14,50 €, plat + dessert 21,50 €.
10. Menus de groupe de 10 à 16 personnes, de 34 à 49 €.
Trous à combler en données fictives marquées : avis, histoire, équipe, boissons.
