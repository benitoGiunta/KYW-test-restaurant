# Dossier Bos Taurus (recherche-client, 13/12/2026)

## Site actuel
- https://www.bostaurus.be, site Zenchef (rid 376775) : one-page avec photo plein écran, menu Photos, Carte du moment, Suggestions du moment, Accès/Contact, boutons Réserver et Bons cadeaux, sélecteur de 12 langues (capture-site, infos.json).
- Bandeau cookies tarteaucitron plein écran à l'arrivée ; widget flottant « Réserver une table » (desktop-haut.png).
- Technos détectées : Zenchef, jQuery, vue/ogl (à confirmer, faux positifs fréquents). Audit KYN : chargement mobile 3,4 s, page 3,9 Mo (data/restaurants.json).
- Pages internes : /photos/, /informations-contact/, /bons-d-achats/ (vide à la capture), mentions légales, accessibilité. Captures dans `site-actuel/`, HTML dans `site-actuel/pages/`.
- Carte en deux PDF Zenchef : `site-actuel/carte-1.pdf` (carte) et `carte-2.pdf` (suggestions), texte extrait en `.txt`.

## Photos
28 photos utilisables 1400x840 (Zenchef, galerie du site), dédoublonnées (une doublon retirée), détail dans `photos/index.json`. Salle (boiseries orange, banquettes, cave à vin), plats (croquettes, côtes, filets, pâté), équipe, bar. Pas de logo téléchargeable (le logo « BOS TAURUS » en texte serif ; un taureau stylisé apparaît sur tabliers et beurre, photos 03, 09). Qualité très bonne.

## Identité
- Nom : Bos Taurus (société ROSE BONBON, BCE 0842117079). Cuisine : restaurant belge, viandes, boeuf maturé, Wagyu. Baseline, histoire, chef, année d'ouverture : inconnu.
- Décor : mur de mosaïque cuivrée, tableau de vache highland, mur de signatures, salle en longueur (photos).

## Offre et carte
Carte du moment (PDF) : croquettes de boeuf 28 €, scampis panko 26 €, burger Wagyu A5 50 €, duo de solettes meunière 35 €, lard braisé 24 h 30 €, tagliata Black Angus 41 €, filet pur de Salers 42 €. Sauces 4 €, suppléments croquettes 4 €, frites 2,50 €, mayonnaise 1 €. Suggestions : cecina de Wagyu 49 €, carpaccio Holstein 30 €, os à moelle 22 €, foie gras 28 €, pâté croûte 28 €, ribeye 52 à 55 €, filet Wagyu Kagoshima 90 € / 200 g, côtes à l'os 130 à 150 € / kg. Détail complet dans donnees.json. Règles affichées : un plat principal par personne minimum, un seul paiement par table, addition déposée pour 23:30 maximum, viandes cuites bleues ou saignantes.

## Pratique
- Rue du Lombard 50, 5000 Namur (site, GPS 50.465602, 4.87172). Attention : restaurants.json donne le siège BCE à Yvoir.
- Tél. 081 23 13 15, bostaurus.namur@gmail.com. Réservation Zenchef. Bons cadeaux.
- Horaires : mardi à samedi 18:00-22:00, fermé lundi et dimanche. Paiements : carte, sans contact, Bancontact.

## Réputation
Google 4,7/5 pour 160 avis (Rankeat, 22/08/2025) ; autre fiche Rankeat 4,65/213 : à confirmer. Rang 33 sur 129 à Namur (Rankeat). Aucun extrait d'avis lisible mot pour mot.
Vérification du 01/01/2027 (résumés WebSearch, à confirmer, jamais à citer) : Google 4,5/5 sur 214 avis (sluurpy.com/fr/namur/restaurant/2235989/bos-taurus) ; TableBooker environ 9,3/10 sur 53 avis (tablebooker.com). Thèmes : viande généreuse et cuisson réussie, patron ancien boucher, carte courte, prix parfois jugés élevés, une critique sur un accueil « militaire » (tripadvisor.fr, fiche d8125452).
**Alerte à vérifier avec le client** : un avis de 2025 évoquerait un départ de l'emplacement après un 15 août (résumé WebSearch, non confirmé). Le site officiel affiche toujours Rue du Lombard 50 le 01/01/2027. La même fiche Tripadvisor porte aussi une ancienne adresse d'URL « La P'tite Croquette, Profondeville » : des avis anciens peuvent concerner cet établissement.

## Réseaux
Instagram @bostaurusnamur ; Facebook profil 100028941476662. Abonnés et dates : inconnu (inaccessibles).

## Presse
Aucune trouvée.

## Concurrence
Recherche du 01/01/2027 (à confirmer, activité actuelle non vérifiée) :
- Grill des Tanneurs (Namur, quartier des Tanneries) : côte à l'os et entrecôtes d'Irlande (mapstr.com/place/J9EnFjzE1Yg).
- Cœur de Bœuf (Profondeville) : steakhouse à viandes maturées, hors Namur (rankeat.fr/restaurants/coeur-de-boeuf-profondeville).
- Panorama (citadelle de Namur) : côte à l'os à la carte, restaurant de vue (résultats WebSearch).

## Ce qui manque
Voir `manques` dans donnees.json.

## Matière à site
1. Bos Taurus est un restaurant de viande de boeuf au cœur de Namur, rue du Lombard 50.
2. La salle en longueur mêle boiseries orange, banquettes en cuir et suspensions chaudes.
3. La carte tient sur une page et change « du moment ».
4. Les petites croquettes de boeuf sont au boeuf effiloché 12 h, anguille fumée et chutney de pommes.
5. La carte propose un burger de Wagyu A5 au cheddar affiné et à la sauce maison.
6. Les côtes à l'os maturées viennent du Danemark (Himmerland) et d'Espagne (Rubia Gallega).
7. Le filet pur de Salers, d'origine Auvergne, est servi en 250 g.
8. Les viandes sont cuites bleues ou saignantes.
9. Le restaurant ouvre du mardi au samedi, de 18 h à 22 h.
10. On réserve en ligne ou au 081 23 13 15.
Trous à combler en données fictives marquées : histoire, chef, baseline, avis, desserts et boissons.
