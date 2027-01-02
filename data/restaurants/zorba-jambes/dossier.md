# Le Zorba (Jambes) — dossier de recherche

Collecté le 17/12/2026. Sources : site officiel zorbajambes.be (S), flyer et pages de carte A4 du site (C), Trouve Ton Resto (TTR), WebSearch (WS). Facebook, Tripadvisor : inaccessibles.

## Site actuel
- http://www.zorbajambes.be/ , WordPress, thème Restaurantz (WEN Themes) (S). Accueil + 6 pages (carte, entrées, plats, grillades, desserts, contact) en `?page_id=`. Capture : `site-actuel/`.
- Accueil : bandeau photo de la façade de soir, texte « Maison existante depuis 1972, depuis 1982, Monsieur, Madame Sopa Ekrem & Fils vous souhaitent la bienvenue », horaires, adresse, « Tous nos plats sont à emporter », événements, lien Facebook.
- Carte : uniquement en images PNG (8 pages A4), transcrite dans `donnees.json` ; originaux dans `carte-img/`.
- Points faibles : carte non indexable, URL `?page_id=`, pas de meta description, coquille « Plats à empoter », message de fermeture « jusqu'au 27/08/2026 » périmé, 503 constaté le 03/12/2026, une erreur 404 console. Points forts : belles photos de plats, informations pratiques claires.
- Réservation : téléphone seulement (C), formulaire de contact.

## Photos
9 photos exploitables dans `photos/` (façade soir, salle, 7 plats), toutes issues du site client ; voir `photos/index.json`. Pas de logo vectoriel (le nom est composé en lettres bleues sur le flyer). Photo de la famille sur le flyer : basse résolution, non reprise. Façade : la vitrophanie d'une agence voisine est visible.

## Identité
- Nom : Le Zorba (enseigne « Le Zorba Jambes »), BCE 0423055008 « Restaurant LE ZORBA » (restaurants.json). Devise du flyer : « Depuis 1972 » (C).
- Famille Sopa Ekrem & Fils aux commandes depuis 1982 (S). Cuisine grecque, spécialité de la maison : brochettes à la grecque ; grillades au feu de bois (C).
- Ambiance : salle classique, nappes rouges et blanches, bar en fond (photo) ; terrasse avec parasols (photo de façade, à confirmer pour aujourd'hui).

## Offre et carte
Voir `donnees.json` (82 lignes sur 9 catégories, suppléments compris). Fourchettes : entrées froides 16 €, entrées chaudes 16-21 €, plats 22-30 €, grillades 24-31 €, menu junior 10-15 €, desserts 9-12 €. Plats servis avec salade mixte et accompagnement au choix (pâtes grecques, frites maison, pomme de terre au four beurre à l'ail) (C). Doggy bag 1 €. Prix moyen annoncé ≈ 25 € par personne hors boisson (TTR, à confirmer ; la carte donne plutôt 40-50 € avec entrée et boisson).

## Pratique
- Avenue du Bourgmestre Jean Materne 179, 5100 Jambes (S). GPS 50.45555, 4.87495 (TTR). Tél. 081 30 31 98, info@zorbajambes.be (S).
- Horaires (S) : lundi et mercredi à dimanche 11:30-14:00 et 18:00-22:00, fermé le mardi. Flyer 2023 : ouvert 11h30-15h et 18h-23h, cuisine fermée à 14h et 22h (C) ; TTR : 22h30. À confirmer.
- Réservations uniquement par téléphone ; table de 6 personnes maximum le soir (C, 2023). Événement : le samedi soir, 10 personnes maximum, menu sur demande (S).
- Tous les plats sont à emporter (S). Paiement : 1 table = 1 addition = 1 Bancontact (C) ; cartes Visa, Mastercard, Bancontact, Maestro, Sodexo (logos du site).
- Parking et transports : inconnu.

## Réputation
- Restaurant Guru : 4,2/5 sur 1085 avis ; La Carte : 4,0/5 sur 402 ; Foursquare 6,1/10 sur 12 (WS, tiers, à confirmer). Google : null. Avis cités par WS en paraphrase : personnel aimable, ambiance familiale, portions généreuses ; critiques : plats parfois décevants, service lent, tarama jugé fade. Aucun extrait citable tel quel.

## Réseaux
Facebook https://www.facebook.com/LeZorbaJambes/ (lien du site ; abonnés et dernier post inconnus). Aucun Instagram ni TikTok trouvé.

## Presse
Rien trouvé.

## Concurrence
- Mykonos Restaurant, Namur : grec, 4,3/5 sur environ 1467 avis Google (rankeat.fr, consulté le 02/01/2027, à confirmer).
- La Taverne du Grec, Sambreville (environ 18 km) : 4,68/5 Rankeat, 493 avis Google (rankeat.fr, 02/01/2027).
- Calypso, Sambreville (environ 18 km) : 4,31/5 Rankeat, 888 avis Google (rankeat.fr, 02/01/2027).

## Ce qui manque
Voir `manques` dans `donnees.json`.

## Contrôle du 02/01/2027
Site en ligne (HTTP 200), message « fermés jusqu'au 27/08/2026 » toujours affiché (périmé, ne pas reprendre). Prix des entrées, plats, juniors, grillades et boissons recoupés avec `carte-img/`. La vitrophanie visible sur la façade date l'affiche voisine de juillet 2014 : photo ancienne (à confirmer). Aucun avis Google ni fiche Le Zorba Jambes trouvée par les deux nouvelles recherches (les résultats « Le Zorba » d'Ath, Tournai ou Mouscron sont d'autres établissements).

## Matière à site
1. Le Zorba, restaurant grec à Jambes, depuis 1972.
2. La famille Sopa Ekrem & Fils tient la maison depuis 1982.
3. Les brochettes à la grecque sont la spécialité de la maison.
4. Les grillades cuisent au feu de bois.
5. Le mezze réunit calamars et scampis frits, tarama, tzaziki, feuille de vigne froide, feta et salade.
6. Chaque plat est servi avec une salade mixte et un accompagnement au choix : pâtes grecques, frites maison ou pomme de terre au four beurre à l'ail.
7. Les desserts comptent baklava, kadaïfi, noix de coco et yaourt à la grecque au miel et aux noix.
8. Le café grec se commande sketos ou metrios.
9. Tous les plats sont à emporter.
10. Réservation par téléphone au 081 30 31 98 ; fermé le mardi.
Trous à combler en données illustratives marquées : avis, nombre de couverts, parking, menu événement, logo.
