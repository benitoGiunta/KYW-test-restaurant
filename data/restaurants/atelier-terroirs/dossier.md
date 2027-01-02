# Dossier client : L'Atelier Terroirs

Recherche du 11/12/2026. Sources : site atelierterroirs.be et ses pages internes (capturées le 11/12/2026), fetes.atelierterroirs.be, BCE (kbopub, n° 1034351382), Nominatim (GPS), `data/restaurants.json`. Tout fait non trouvé est `inconnu`.

## Site actuel
- Site Odoo (pied de page « Généré par Odoo »), titre « Réservation et Horaires - L'Atelier Terroirs Namur (Suarlée) » (site).
- Structure : accueil (hero photo du bar, logo mascotte, boutons Réserver et Menu des Fêtes, bandeau Carte-cadeau en ligne, agenda « Découvrez nos événements à venir », horaires, texte cuisine, texte bar, newsletter), La Carte, Événements, Salles, Plats à emporter, Partenaires vignerons, Contact, Réservation ; menu des fêtes sur le sous-domaine fetes.atelierterroirs.be (site).
- Palette : vert profond (barre de navigation, boutons), terracotta (« Terroirs »), crème. Polices : serif à empattements (titres, nav) et sans-serif (texte). Mascotte : moulin à poivre dessiné (site).
- Réservation : bouton flottant « Réserver une table » et page /reservation, téléphone +32 81 840 625 (site).
- Points faibles : défilement horizontal mobile (422 px pour 390 px) et chargement mobile 4,1 s (audit KYN dans restaurants.json) ; message d'erreur Odoo visible en accueil (« Votre snippet dynamique s'affichera ici… ») ; bandeau de cookies qui masque le bas de l'écran ; agenda vide (« Aucun événement n'est planifié ») ; logo du hero vert sur photo, peu lisible ; aucune adresse dans le texte des pages.
- Captures : `site-actuel/` (desktop, mobile, pleine page) ; pages internes en HTML dans `site-actuel/pages/` ; carte en texte dans `site-actuel/menus.txt`.

## Photos
20 fichiers dans `photos/` (voir `photos/index.json`) : 6 photos d'ambiance et de bar (bar, terrasse, table dressée, planche, cocktail, café), 3 de salles de réunion, 3 de plats à emporter, 3 de vins (images possiblement fournies par les domaines, à confirmer), logo PNG et 4 illustrations de la mascotte. Aucune photo de plat de la carte. Photo de Noël stock (pexels) écartée.

## Identité
- Nom public : « L'Atelier Terroirs » ; société ATER srl (« Copyright © ATER srl », site ; BCE : dénomination ATER, activité depuis le 12/02/2026).
- Baseline : inconnu. Histoire, chef, équipe : inconnu. Seul nom cité : Etienne Dricot, contact pour les vins (site, page vignerons).
- Cuisine de terroir belge ; « une formule du moment » et des suggestions « au rythme des saisons » (site).
- Café de spécialité : 3 cafés signés Maison Delahaut ; bières locales dont la Blanche de Namur ; cocktails maison renouvelés au fil des saisons (site).

## Offre et carte
Carte complète dans `donnees.json` (entrées 15 à 24 €, plats 19 à 32 €, desserts 10 à 12 €, menu du moment 24 € en 2 services et 29 € en 3 services du 07/12 au 20/12/2026). Spécialités : vitoulets (boulettes porc et bœuf), sauce Sambre & Meuse, joue de veau à la Bertinchamps, avisance à la moutarde Bister. Produits locaux nommés : truite du jardin d'Annevoie, petits-gris de Warnant, foie gras d'Upigny. Menu des Fêtes : 46 € / pers. pour entrée + plat + bûche Pierret, suppléments homard et Saint-Jacques (fetes.atelierterroirs.be). Plats à emporter de 7,50 à 13,50 € au comptoir de 10h à 16h, commande en ligne « prochainement » (site). Carte-cadeau en ligne (site). Tableau « spécialité artisanale à la trancheuse » non lisible.

## Pratique
- Adresse : Rue des Hayettes 3, 5150 Floreffe (BCE depuis le 12/02/2026 ; GPS 50,4226 / 4,7538 Nominatim, section Sovimont). Le titre du site dit « Namur (Suarlée) » : contradiction, à confirmer.
- Horaires (site) : lundi à mercredi 10h-16h (midi) ; jeudi et vendredi 10h-23h ; samedi 18h-23h ; dimanche fermé. Un extrait de recherche donnait d'autres plages (à confirmer).
- Téléphone +32 81 840 625 ; e-mail info@atelierterroirs.be (restaurants.json).
- Salles de réunion : Sel&Poivre (40-45 pers., dès 350 € HTVA la demi-journée, 500 € la journée), Sel (20-25 pers., dès 180 € / 300 € HTVA), Poivre (dès 180 € HTVA la demi-journée) ; écran, wifi, tableau blanc, extras repas ; pas d'accessibilité PMR (site).
- Parking, transports, langues, privatisation du restaurant : inconnu.

## Réputation
Notes Google, TripAdvisor, TheFork : non trouvées, `null`. Aucun extrait d'avis exploitable.

## Réseaux
Facebook (profil id 61586873099791) et Instagram (@atelierterroirs) liés par le site ; abonnés, fréquence et dernier post : inconnu.

## Presse
Aucune source trouvée.

## Concurrence
Proximité géographique (Floreffe), segment non vérifié comme identique (recherche web du 01/01/2027) :
- Racines, Rue Émile Lessire 1, Floreffe : cuisine moderne, €€ (guide.michelin.com, fiche racines-1196712).
- Brasserie du Moulin, abbaye de Floreffe : bière brassée sur place et produits artisanaux (wanderlog.com/place/details/3668695).
- Le Baromètre, au pied de l'abbaye de Floreffe (cirkwi.com/fr/point-interet/2639480-barometre).
La Maison Delahaut (Rue Marie Curie 1, Suarlée), torréfacteur avec restaurant (parismatch.be, 28/10/2021), fournit les cafés de L'Atelier (site).

## Ce qui manque
Voir `manques` dans `donnees.json` : adresse à confirmer, avis, réseaux, histoire et équipe, presse, photos de plats, tableau trancheuse.

## Matière à site
1. La mascotte de L'Atelier Terroirs est un moulin à poivre, déclinée en chef, sommelier, barista et père Noël.
2. La carte propose des vitoulets, boulettes de porc et de bœuf en sauce brune ou sauce Sambre & Meuse, avec frites maison.
3. L'entrée « Os à moelle à l'ail persillé » demande environ 15 minutes de cuisson.
4. L'Atelier sert des bouchées de petits-gris de Warnant à l'ail et un éclair à la mousse de truite fumée du jardin d'Annevoie.
5. Le bar propose trois cafés de spécialité signés Maison Delahaut et la Blanche de Namur.
6. Le restaurant revend les cuvées de quatre vignerons : La Bastide Saint-Dominique, Meyer Jean-Luc & Bruno, Château La Prise et Domaine Passot.
7. Le menu du moment se compose en deux services à 24 € ou en trois services à 29 €.
8. Des plats faits maison à emporter sont disponibles au comptoir de 10h à 16h, de 7,50 à 13,50 €.
9. Trois salles de réunion se louent à la demi-journée ou à la journée, de 20 à 45 personnes.
10. Le Menu des Fêtes à 46 € se compose d'une entrée, d'un plat et d'une bûche Pierret.

Trous à combler par des données fictives marquées « illustratif » : avis clients, histoire et équipe, baseline, photos de plats, abonnés et presse.

## Vérification du 01/01/2027
- Horaires inchangés sur le site. Carte relue sur /menus : les suggestions ne comptent plus que le carré de porcelet (gratin dauphinois, 27 €) et le baba au rhum (11 €).
- Le menu « 07/12 au 20/12 » est toujours affiché, donc périmé ; le Menu des Fêtes est à traiter comme saisonnier.
- La page des plats à emporter nomme le « comptoir de Peppère » (probablement le nom de la mascotte, à confirmer).
- Salles : la page les nomme Poivre, Sel et Sel&Poivre ; les séances sont 8h-12h (demi-journée) et 13h-17h ; le texte dit « journée complète (13h-17h) », à confirmer.
- Captures des pages internes : `site-actuel/pages/{menus,salles,emporter,contact}/`. La carte de contact est bloquée tant que les cookies facultatifs ne sont pas acceptés.
- Avis et presse : toujours rien trouvé.
