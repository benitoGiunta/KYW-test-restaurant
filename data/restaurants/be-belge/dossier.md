# Be Belge… et d'ailleurs — dossier de recherche (20/11/2026)

## Site actuel
- https://bebelgeetdailleurs.be (WordPress, thème Enfold enfant, RevSlider WebGL, GSAP/three, jQuery ; pied « RestoFactory »). Site, capturé le 20/11/2026 (`site-actuel/`).
- Accueil one-page : en-tête blanc avec logo, slider plein écran sur photo du jardin et bâtiment, bouton « Réservez maintenant », horaires, adresse, téléphone, formulaire de contact, bandeau cookies. Pages : /menu/, /carte/ (contenu identique : Menu du Chef), /banquets-et-receptions/, /photos/ (vide dans le HTML), /reservation/ (iframe Zenchef rid=382492).
- Palette observée : blanc, violet foncé et ocre (logo), fond photo sombre. Police script pour le logo.
- Points faibles : carte limitée à un menu du chef périmé (13/08 au 06/09/2026), aucune photo de plat, hero sombre et tramé, bandeau cookies, galerie vide.

- Revérifié le 27/12/2026 (curl de l'accueil, /menu/, /carte/, /reservation/) : horaires et Menu du Chef inchangés, toujours daté du 13/08 au 06/09/2026 (prix et plats à confirmer auprès du client).

## Photos
12 fichiers dans `photos/` (index.json) : 10 photos (salle, jardin, terrasse, braséro, enseigne, bar) en 2000 px, 2 logos. Aucune photo de plat ni de personnes : prévoir des photos libres placeholder pour les plats. Doublons et texture de fond écartés.

## Identité
- Nom public : « Be Belge… et d'ailleurs » (logo « be Belge … et d'ailleurs »). Exploitant BCE : CATAX, n° 0697768609 (restaurants.json).
- Texte d'accueil du site : « Il n'y a pas de bon repas si le vin n'y coule pas ! Bonjour les Gourmets ! Nous avons le plaisir de vous accueillir dans notre nouveau petit nid ! » (site). Histoire, chef, date d'ouverture : inconnus.
- Cuisine : belge et de saison avec influences d'ailleurs (listings Tripadvisor/Resto.be, à confirmer).

## Offre et carte
Menu du Chef « proposé du 13 août au 6 septembre 2026 » (site /carte/) : 3 services 57 €, vins 28 € ; 4 services 72 €, vins 35 €. Plats et suppléments : voir `donnees.json` (carte). Prix moyen 40 à 80 € (Restaurant Guru, à confirmer).

## Pratique
- Avenue de Marlagne 203, 5000 Namur (Wépion) ; GPS 50,4517812 / 4,8421921 (Restaurant Guru). Tél. +32 81 47 00 95 ; info@bebelgeetdailleurs.be (site).
- Horaires (site) : lundi et mardi fermé ; mercredi 12:00-13:30 ; jeudi et vendredi 12:00-13:30 et 19:00-20:30 ; samedi 19:00-20:30 ; dimanche 12:00-13:30.
- Réservation : Zenchef. Privatisation : repas assis de 15 à 34 personnes, walking dinner de 20 à 40, jours adaptables (site /banquets-et-receptions/).

## Réputation
Google 4,8 (127 avis), Tripadvisor 4,9 (32), Facebook 5/5 (29) selon Restaurant Guru, non affichés par le site : laissés `null` dans donnees.json. Extraits : « Excellent Restaurant. Très bel accueil. Une cuisine raffinée. » (Restaurant Guru, Alain Cheniaux, date inconnue) ; « Merveilleux ! » (idem). Non repris dans donnees.json (source tierce).

## Réseaux
Facebook : lien du site (abonnés, dernier post : inconnus). Instagram, TikTok : inconnus.

## Presse
Aucune trouvée.

## Concurrence
Même secteur (Wépion), d'après des listings vus par WebSearch le 27/12/2026, à confirmer ; liste établie par proximité, sans étude des cartes.
- Carré d'Herbes, chaussée de Dinant 780 : listé comme gastronomique €€€.
- L'O à la Bouche, rue Armand de Wasseige 1 : cuisine moderne/française €€ (guide Michelin, https://guide.michelin.com/gb/en/namur/wpion/restaurant/l-o-a-la-bouche368734).
- Le Lodge, chaussée de Dinant 931 : cuisine belge.

## Ce qui manque
Chef et équipe, histoire, photos de plats, carte hors menu du chef, boissons, avis vérifiables, Instagram, presse.

## Matière à site
1. Un restaurant de l'Avenue de Marlagne, à Wépion, entouré d'un jardin d'arbres et de pelouse.
2. Une salle au mur de pierre, avec cheminée et tables dressées.
3. Une terrasse ombragée, avec un foyer à feu.
4. Un Menu du Chef en 3 services à 57 € ou 4 services à 72 € (période du 13/08 au 06/09/2026).
5. Une sélection de vins en accord : 28 € (3 services) ou 35 € (4 services).
6. Saint-Jacques en deux préparations, taillées à cru aux agrumes ou poêlées au beurre blanc.
7. Filet de canette, abricot caramélisé à la lavande, jus corsé à la Kriek Boon.
8. Ouvert du mercredi au dimanche, déjeuner et dîner le jeudi et le vendredi.
9. Privatisation de 15 à 34 convives assis, ou walking dinner de 20 à 40.
10. Réservation en ligne par Zenchef ; téléphone 081 47 00 95.
Trous à combler en données fictives marquées : histoire, chef, avis, photos de plats, boissons, carte du soir.
