# Dossier Ko Lanta (Wépion, Namur)

Recherche du 30/11/2026. Source principale : site kolanta.be (capture du jour). Un fait non trouvé est écrit « inconnu ».

## Site actuel
- https://kolanta.be, pas de redirection (capture-site.mjs, `site-actuel/`). Template PHP Colorlib (Bootstrap, jQuery) ; pages index.php, menu.php, photo.php, contact.php.
- One-page : hero plein écran (slider, titre « Bienvenue chez Ko Lanta », boutons « Menu à emporter » et « À la carte »), bandeau téléphone / adresse / horaires, « à propos de nous », menus, galerie, contact. Palette bleu nuit et or, titres en capitales espacées.
- Carte : deux images JPEG (`f1/alacarte_2025.jpeg` 1252 x 12412 px, `f1/menu_emporter.jpeg` dépliant 1754 x 2480 px), transcrites à l'œil dans donnees.json (copies dans `carte-src/`). Pas de PDF.
- Points faibles : carte en image non indexable, texte du hero dupliqué 7 fois dans le HTML, lien Réservation commenté, crédit Colorlib, aucune description de photo.
- Titre `<title>` « Ko Lanta » ; description « Restaurant Thaïlandais Asian Fusion ».

## Photos
16 photos exploitables dans `photos/` (source : kolanta.be/images/), détail dans `photos/index.json`. 4 photos de salle, 1 façade, 2 enseignes, 9 plats (dont 16-plat-soupe-rouge, bannière du slider au style différent : probablement une image de banque, à confirmer ; illustration seulement). Les photos de la carte (stock) ne sont pas reprises. Pas de logo isolé (seulement l'enseigne dorée sur ko7.jpg).

## Identité
- Nom : Ko Lanta (enseigne), BCE 0476431534 (TVA BE0476431534 sur contact.php). Baseline : « Restaurant Thaïlandais • Asian Fusion » (site).
- Adresse du site : Chaussée de Dinant 717, 5100 Wépion, derrière le centre médical, en face du club nautique côté Meuse (site). `data/restaurants.json` indique « Chemin du Vieux Port 20 » : c'est le siège BCE, l'adresse du restaurant est celle du site (hypothèse retenue).
- Ouverture : « tout nouveau restaurant » (site) ; TikTok annonce un mardi 13 août, donc 2024 probablement (à confirmer). Chef et équipe : inconnus.
- Texte du site : plats « préparés avec des ingrédients frais et authentiques », chefs qui « combinent les techniques classiques avec une touche contemporaine » ; salle pour famille, amis, occasions spéciales.

## Offre et carte
Voir `donnees.json` (56 plats numérotés 1 à 53a, 2 menus). Fourchette : potages 9,90-10,90 ; entrées 9,90-16,90 ; plats poulet 18,90, boeuf et scampi 20,90, canard 22,90-24,90 ; fruits de mer 26,90-30,00 ; végétarien 12,90-16,90. Menu A 38,90, Menu B 49,90 (carte et dépliant). Riz blanc servi avec tous les plats ; piment signalé (1 ou 2 piments) ; homard sur réservation 24 h, 2 personnes minimum. Boissons et desserts : inconnus. Plats à emporter : oui (menu à emporter sur le site).

## Pratique
Tél. 081/13 88 53. Horaires : tous les jours 12h00-14h30 et 18h30-22h30, fermé le mardi (site et dépliant). Réservation par téléphone uniquement (site). E-mail : inconnu. GPS : 50.42967, 4.86640 (Nominatim, adresse Chaussée de Dinant 717, 30/12/2026). Parking, transports : inconnus ; le panneau visible sur 06-enseigne indique un parking « strictement réservé aux membres du R.Y.C.S.M. », ne pas l'annoncer aux clients. Langues : français.

## Réputation
Google : inconnu (non affiché par le site). Recherche web du 30/11 : Tripadvisor environ 4,6/5 sur 12 à 15 avis, un avis à 3/5 (cuisine jugée « plus chinoise que thaïe », glutamate, vapeurs pas maison), le reste positif (accueil, service, entrées) ; Nonoresto 9/10 sur 210 avis, petite salle d'une trentaine de couverts. Tout est à confirmer (pages non ouvertes, paraphrase d'un moteur). Aucun extrait cité tel quel.

## Réseaux
Facebook (profil id 61562111467408, « Restaurant Ko Lanta »), Instagram restaurant.kolantanamur, TikTok @restaurantkolanta (liens du site et de la recherche). Abonnés et dates de dernier post : inconnus.

## Presse
Aucune trouvée. Récompenses : aucune.

## Concurrence
Recherche web du 30/12/2026, segment thaï à Namur (annuaires, à confirmer) :
- Mekong (Jambes/Namur) : restaurant thaï, curry rouge salué (wanderlog.com).
- Sawasdee (chaussée de Liège 403, Jambes) : cuisine thaïe ; fiche Petit Futé marquée « Fermé » en 2025 (à confirmer).
- Gecko (rue de la Halle, Namur centre) : restauration rapide thaïe et fusion.
Voisin à Wépion, autre segment : Chez Chen, chinois (guide.michelin.com).

## Ce qui manque
Note Google, e-mail, année exacte, équipe, boissons et desserts, allergènes.

## Matière à site
1. Ko Lanta est un restaurant thaïlandais Asian fusion installé chaussée de Dinant 717 à Wépion.
2. Le restaurant se trouve derrière le centre médical, en face du club nautique, côté Meuse.
3. Il est ouvert tous les jours, sauf le mardi, de 12h00 à 14h30 et de 18h30 à 22h30.
4. Le pad thaï, les currys massaman, rouge et vert et les soupes Tom Yum et Tom Kha figurent à la carte.
5. Tous les plats sont servis avec du riz blanc.
6. Les currys sont signalés d'un ou deux piments selon leur force.
7. Le Menu A est proposé à 38,90 € et le Menu B à 49,90 €, dessert de la maison compris.
8. Le homard grillé à l'ail et oignon se commande 24 h à l'avance, pour deux personnes minimum.
9. Des plats à emporter sont à venir chercher sur place.
10. Les réservations se font par téléphone au 081/13 88 53.

Trous à combler avec des données fictives marquées : avis, boissons, desserts, équipe, e-mail.
