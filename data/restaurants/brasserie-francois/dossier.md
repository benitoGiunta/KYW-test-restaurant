# Dossier Brasserie François (Namur)

Recherche du 30/11/2026. Source principale : https://www.brasseriefrancois.be (capture du 30/11/2026). Un fait non trouvé est écrit `inconnu`.

## Site actuel
- Site multi-pages réalisé par E-net Business (pied de page du site). Technos détectées : jquery, ogl et next (faux positifs probables), widget Zenchef (réservation). 1 erreur console, 95 requêtes.
- Navigation : Accueil, Salle de réceptions et réunions, Notre carte, Nos brunchs, Contactez-nous, Réservez une table, Hébergement (lien externe bnbcity.be). Aucun module d'avis.
- Accueil : bandeau photo (table dressée, menu sous-main noir et or), logo BF doré, trois pictos (adresse, téléphone, horaires), textes d'histoire et de valeurs, terrasse. Palette observée : noir charbon, or, rouge bordeaux (widget Zenchef), blanc. Police condensée (type Oswald/DIN). Menu et en-tête fixes. Widget de réservation Zenchef en bas à droite, ouvert par défaut.
- La page « Notre carte » donne la carte sur 10 sous-pages HTML (carte, boissons, apéros, alcools coups de cœur, vins maison, blancs, rosés, rouges, bulles et champagnes, vins prestigieux) : sources conservées dans `site-actuel/pages/carte/`.
- Pas de PDF de carte. La page « menu traiteur » répond à vide (0 octet).
- Points faibles : peu de photos sur les pages internes, carte éclatée, widget couvrant l'écran, réservation par e-mail refusée le jour même et le week-end.

## Photos
12 fichiers dans `photos/` (index dans `photos/index.json`) : 8 photos de la galerie « carte » du site (1024 x 680, qualité professionnelle), salle de réceptions et terrasse (900 x 360, panoramiques), logo, bannière brunch (qualité 2). Au total 10 photos exploitables. Aucune photo de façade. Aucun filigrane vu. Les légendes se limitent à ce qui est visible.

## Identité
- Nom : Brasserie François ; SPRL, TVA BE 0472.125.922 (site, pied de contact).
- Baseline du site : « L'âme et le décor d'une brasserie parisienne au centre de Namur » (site actuel).
- Histoire : année d'ouverture, fondateurs, chef `inconnu`. Décor « refaçonné à la faveur des inspirations puisées dans les plus prestigieux établissements de la ville-lumière » (site actuel).
- Salle de réceptions à l'étage, « la seule salle de ce genre (classée) dans la capitale de Wallonie », polychromie et peintures allégoriques du 19e siècle, plafond de sept mètres, 9 m x 20 m (site actuel).
- Brunch : « une centaine de places » dans la salle à l'étage (site actuel).

## Offre et carte
- Carte transcrite dans `donnees.json` (choucroutes de décembre-janvier, apéritifs, huîtres, entrées, salades, moules, pâtes, poissons et crustacés, gibiers de l'automne 2026, coin du boucher, boissons en extraits). Source : `/restaurant/carte/carte-2026.html`, `/restaurant/carte/boissons.html`, apéros, coups de cœur, vins maison.
- Carte renouvelée tous les six mois, suggestions toutes les trois semaines (site actuel). Menu du jour en semaine : composition inconnue.
- Brunch du dimanche, 11 h-15 h : adulte 75 € (80 € dès le 01/01/2027), ado 12-16 ans 50 € (55 €), enfant 6-11 ans 25 €, bulles, vins, cafés et softs compris. Accueil : « chaque dimanche entre septembre et juin ».
- Spécialités : moules de Zélande (en saison), homarium, vol-au-vent de poule-mère, cassoulet façon Carcassonne (site actuel). Viande de « La Boucherie de la Ferme » à Pondrôme (carte).
- Bière artisanale de Namur « La Houppe » et gins namurois à la carte.
- Salle de réceptions : boissons, pause-café, cocktail, repas sur mesure.

## Pratique
- Adresse : Place Saint-Aubain 3, 5000 Namur (site, BCE). Accessible PMR, WiFi, terrasse avec trois cabanons de plage chauffés (site actuel).
- Téléphone : +32 81 22 11 23 (réservation) ; +32 477 69 13 75 en en-tête (brunchs).
- Horaires : 10 h à 23 h en semaine et le dimanche, 23 h 30 les vendredis et samedis ; repas de 12 h à 15 h et de 18 h à 23 h (23 h 30 ven. et sam.) ; pas de restauration entre 15 h et 18 h. 7 jours sur 7 (meta description).
- Réservation : widget Zenchef (jusqu'à 15 personnes), au-delà par téléphone ; pas de réservation par e-mail le jour même ni le week-end.
- Paiements : Maestro, Mastercard, Visa, Mister Cash, tickets-restaurant (logos du site).
- E-mail : `info@brasseriefrancois.be` vient de restaurants.json (le site le masque) (à confirmer).

- GPS : 50.463896, 4.860470 (OpenStreetMap/Nominatim, 30/12/2026).
- Vins : maison 6 €/verre, 20 € les 75 cl ; bulles de 10 € la coupe à 12,50 € ; sélection dans `donnees.json` (pages vins du site).

## Réputation
- Petit Futé : 4,5/5 sur 26 avis (extrait WebSearch, à confirmer). Google 4,2/5 via Sluurpy (à confirmer, nombre inconnu). Tripadvisor : inaccessible, note inconnue.
- Thèmes relevés par WebSearch (paraphrase, non citée) : décor parisien et service salués ; salle bruyante, prix jugés élevés, quelques critiques d'accueil et de cuisson ; choucroute maison et moules appréciées. Aucun extrait cité tel quel.

## Réseaux
- Facebook : lien sur le site, page inaccessible sans connexion (abonnés et dernier post inconnus). Instagram, TikTok : non trouvés.

## Presse
- Aucune mention de presse ni de guide trouvée. Récompenses : aucune connue.

## Concurrence
- Non investiguée faute de source solide : à renseigner si nécessaire (`inconnu`).

## Ce qui manque
Voir `donnees.json` → `manques` : année d'ouverture, chef, avis chiffrés, réseaux, menu du jour, traiteur, carte des vins transcrite en extraits seulement.

## Matière à site
1. La Brasserie François est installée Place Saint-Aubain 3, au cœur de Namur.
2. Elle respire « l'authenticité parisienne » : un décor refaçonné d'après les grands établissements de la ville-lumière.
3. La carte est composée de plats de tradition réalisés sur place par l'équipe en cuisine.
4. Les fournisseurs sont choisis de préférence en province de Namur, auprès de producteurs locaux.
5. Les moules de Zélande se dégustent en saison en cinq préparations, de la marinière à la façon thaï.
6. Un homarium complète l'assortiment, avec demi-homard grillé ou en Belle-Vue au prix du jour.
7. En décembre et janvier, les choucroutes arrivent d'Alsace en quatre versions, de 30 à 36 euros.
8. Le brunch du dimanche est un buffet sucré-salé, chaud et froid, à volonté, boissons incluses.
9. La terrasse compte trois cabanons de plage chauffés et reste accessible aux personnes à mobilité réduite.
10. La salle de réceptions à l'étage, classée, mesure neuf mètres sur vingt sous sept mètres de plafond.

Trous à combler avec des données fictives marquées : avis clients, histoire et fondateurs, équipe, menu du jour, photo de façade, nombre de couverts.
