# Dossier client : Yang Guo Fu (Yangguofu Malatang Namur)

Recherche du 01/12/2026 (phase de test 3). Règle : rien d'inventé, `inconnu` ou `(à confirmer)` sinon.

## Site actuel
- https://yangguofubelgium.be, PHP sur template Colorlib (crédit en pied de page), jQuery, Bootstrap, FR/EN, 0 erreur console, 51 requêtes (capture-site.mjs, 01/12/2026). Pas de balise `title` sur l'accueil ; `description` : « Le Malatang est un plat de rue chinois populaire » (site).
- Structure : one-page ; hero plein écran sombre (titre « YANGGUOFU MALATANG NAMUR », adresse, téléphone, bouton « Commande en ligne »), explication du malatang, « Composez votre propre malatang » en 4 étapes, tarif au poids, « Recommandations du chef » (4 bouillons), 6 sauces, contact et horaires. Pages : `contact.php`, `online_order/` (200, sans texte exploitable : module de commande probablement chargé en script, à confirmer).
- Palette observée : noir ardoise, orange brûlé du logo, blanc ; polices sans empattement condensées (titre), icônes en filets orange.
- Réservation de table : aucune. Commande en ligne : bouton vers `online_order/`.
- Points faibles : template générique, carte sans prix d'ingrédient, aucune photo de salle, dimanche absent des horaires.

## Photos
10 fichiers dans `photos/` (index.json) : 8 visuels de plats/marque (645 à 1920 px, qualité 3 à 5), logo (200 px), vignette de sauce. Ce sont des visuels de l'enseigne, pas des photos du local namurois (salle, façade, équipe : aucune). Vignettes d'étapes (300 px) non retenues. Pas de filigrane tiers constaté.

## Identité
- Nom public : « Yangguofu Malatang Namur » (site) ; logo « YANGGUOFU 楊國福 ». BCE : dénomination « YANG YA » (restaurants.json), n° 1014211115.
- Enseigne internationale Yangguofu : un communiqué Business Wire (déc. 2024) mentionne une première boutique en Espagne en 2023 et une ouverture dans dix pays européens ; site `yangguofubelgium.be` et une fiche Ixelles existent (à confirmer : franchise ou succursale).
- Histoire locale, fondateurs, date d'ouverture, équipe : inconnu.
- Cuisine selon le site : « Chinois, Thaïlandais, Vegan Friendly ». Services : Wifi. Paiement : Visa, Master, espèces, sans contact.

## Offre et carte
- Bol au poids : 3,49 € / 100 g, commande minimum 400 g (site) ; une recherche tierce cite 3,50 €.
- Étapes : bol et pince, choisir ingrédients et boissons, choisir une saveur, préparer sa sauce (site).
- Bouillons : os de bœuf aux herbes classique (léger, moyen ou extra épicé) ; tomates aigre-doux (vegan) ; mélange pimenté au beurre de cacahuète (vegan, léger) ; tom yum épicé et acidulé.
- Sauces : 6 compositions détaillées (voir donnees.json).
- Liste des ingrédients et prix des boissons : inconnu.

## Pratique
- Adresse : Rue Saint-Jacques 30, 5000 Namur (site, pied de page, Tripadvisor, MapQuest).
- Téléphone : 081 60 08 89 (site et Tripadvisor) ; restaurants.json donne +32475948889 (autre numéro, non repris).
- Horaires du site : lundi au samedi 12:00-15:00 et 18:00-22:00 ; dimanche non mentionné (à confirmer). Namur CentreVille donne d'autres plages (11:30-17:30, 15:00-22:00) : contradiction, à confirmer.
- E-mail : non affiché sur le site ; celui de restaurants.json est personnel, non repris.
- Livraison : fiche Uber Eats existante ; Too Good To Go (paniers surprise) présent (résultats WebSearch).

## Réputation
Notes de tiers relevées par WebSearch, non vérifiées, donc `null` dans donnees.json : Tripadvisor 2,9/5 sur 7 avis (remarques : trop cher, tables sales ; un avis loue le concept et le bouillon d'os de bœuf) ; Nonoresto 8,6 sur 109 avis (goût de certains bouillons irrégulier) ; Uber Eats 4,8 sur 4 avis ; Too Good To Go 4 sur 27 avis. Google : inconnu.

## Réseaux
Facebook, Instagram, TikTok : non liés depuis le site, non cherchés plus loin. Abonnés : inconnu.

## Presse
Aucune mention trouvée (Gault&Millau, L'Avenir, Sudinfo). Distinctions : inconnu.

## Concurrence
Non documentée (quota de recherche économisé ; Restaurant Guru liste des restaurants chinois namurois, à compléter si besoin).

## Ce qui manque
Horaire du dimanche, photos du lieu, histoire, équipe, GPS, réseaux, avis vérifiés, prix des suppléments, contenu de `online_order/`.

## Matière à site
1. Le malatang (麻辣烫) est un plat de rue chinois originaire du Sichuan.
2. On y choisit soi-même ses ingrédients, cuits dans un bouillon épicé et parfumé.
3. Le bol se compose en quatre gestes : bol et pince, ingrédients et boissons, saveur, sauce.
4. Le prix est de 3,49 € les 100 g, à partir de 400 g.
5. Quatre bouillons au choix, dont deux vegan : tomates aigre-doux et mélange pimenté au beurre de cacahuète.
6. Le bouillon d'os de bœuf aux herbes se commande léger, moyen ou extra épicé.
7. Six sauces à composer, de la sauce classique à la saveur du Sichuan.
8. Adresse : Rue Saint-Jacques 30, 5000 Namur.
9. Ouvert du lundi au samedi, de 12 h à 15 h et de 18 h à 22 h (selon le site).
10. Paiement par carte, sans contact ou espèces ; Wifi.

Trous à combler en données fictives marquées illustratives : dimanche, photos de salle, histoire, équipe, avis.
