# Le 54 (Dave, Namur) — dossier de recherche

## Site actuel
- https://www.le54dave.be, capturé le 2026-11-10 (`site-actuel/`, `site-actuel/pages/`). Gabarit « Loyale » (Laravel/PHP, jQuery), développé par BeLead ; pied « © 2026 » (infos.json). Qualité : vitrine basique (2/5).
- Structure : barre latérale fixe (logo, menu Accueil / A propos / Menus / Réservations / Photos / Contact, pastille G&M 13,5|20, Facebook, Instagram, adresse) et slider plein écran de photos de salle en noir et blanc, très sombres. Pages courtes, une section chacune.
- Réservation : la page /reservations est vide ; formulaire de contact (nom, email, téléphone, message) et deux numéros sur /contact.
- Carte HTML (pas de PDF) : liste brute de plats sans intitulés de services.
- Points faibles : page réservations vide, Google Analytics UA obsolète, texte minimal, logo « default » du gabarit, photos de slider très sombres. Points forts : galerie de plats soignée, infos pratiques complètes sur /contact.

## Photos
- 15 photos exploitables + logo + pastille G&M dans `photos/` (index.json : sujet, source, qualité). Plats (langoustine, Saint-Jacques, tartare, velouté, dessert), gestes de cuisine, deux vues de salle. Aucune photo de façade, de chef ou d'équipe. Sujets des plats incertains marqués « à confirmer » ; les boîtes de caviar sont un produit, pas forcément le restaurant.

## Identité
- Nom public : Le 54 (« Le 54 Dave » dans le logo). Baseline : inconnu.
- Histoire : Michel et Véronique Collignon reprennent l'établissement avec leur fils Jonathan en 2010 et lui donnent une dimension plus gastronomique (le54dave.be/a-propos). Jonathan Collignon, diplômé de l'École hôtelière provinciale de Namur, passé par Le Vivier d'Oies (chef Godelet) puis un stage chez le chef Pauly (Coq aux Champs), autodidacte et créatif, promeut les artisans locaux (a-propos). Dénomination BCE : LE PERE MICHEL, BCE 0437634306 (restaurants.json).
- Cuisine : de saison et de marché, produits locaux, poissons et fruits de mer ; coquilles Saint-Jacques, risotto aux algues, calamars au curry de Chiang Mai, chicons, râble de lièvre (Gault&Millau).
- Ambiance : salle chaleureuse et confortable au bord de la Meuse (G&M) ; 34 couverts max (Trouve Ton Resto) ; terrasse.

## Offre et carte
- Menu du moment (site, /lacarte) : veau tonnato et/ou crevettes nobashi en raviole au curry, crème de dashi ; bœuf wagyu A5 100 g, sel au charbon (+ 40 €) ; cochon de lait ou zarzuela (Royale ½ homard + 25 € / Impériale ½ langouste + 35 €, min 2 pers.) ; « plaisir sucré ». 3 services 48 €, 4 services 65 € (site). G&M : 2 services 30 €, 3 services 48 €, 4 services 62 € (à confirmer).
- « Toute modification est susceptible d'entraîner un supplément » ; allergies adaptées si signalées à la réservation (site). Budget moyen 35 € (Trouve Ton Resto), ± 40 € (resto.be).

## Pratique
- Rue de Longeau 54, 5100 Dave (Namur) ; GPS 50.41887, 4.88509 (carte du site). Tél. +32 81 58 04 40 et +32 496 35 10 75 ; restaurantle54@gmail.com (site).
- Fermé mardi, mercredi toute la journée et samedi midi ; dernières commandes 13h00 et 20h00 ; ouvert les jours fériés ; réservation souhaitée (site). Plages 12:00-14:00 et 18:30-21:00 (Trouve Ton Resto, à confirmer). La-carte.be donne le lundi fermé (à confirmer).
- Parking aisé en face, terrasse, accessible PMR, Visa, MasterCard, chiens admis (site).

## Réputation
- resto.be : 9,2/10 sur 251 avis. Trouve Ton Resto : 4,07/5 sur 7 avis. Google, TripAdvisor, TheFork : non consultés.
- Extraits (Trouve Ton Resto) : « accueil chaleureux, d'une gentillesse... » (Virlet V.) ; « Les mets y sont bons et frais. Les présentations des plats donnent... » (Ornella S.) ; « pas une seule fois nous avons été déçu » (Lorry K.). Critiques relevées par recherche web (non vérifiées, paraphrase) : attente entre entrée et plat, menu unique sans choix, dessert faible, salle sombre.

## Réseaux
- Facebook : /Restaurant-LE-54--146193728765518/ ; Instagram : @le54dave (liens du site). Abonnés et dates de posts : inconnu.

## Presse
- Gault&Millau Belgique : 13/20 sur la fiche officielle, 13,5/20 sur le site du restaurant et resto.be (à confirmer). Autres presse et récompenses : inconnu.

## Concurrence
- Le Beau Rivage by Curtis, rue du Rivage 8, Dave : chef Curtis Maquet, cuisine française moderne, 1 étoile (guide.michelin.com via WebSearch, 2027-01-01 ; G&M 14/20, à confirmer).
- Carré d'Herbes, Wépion : français, gastronomique et saisonnier, G&M 14/20 (extrait WebSearch, 2027-01-01, à confirmer).
- Les Sens du Goût, Namur, à 3,8 km (resto.be, à confirmer).

## Vérification du 2027-01-01
- Carte, prix et horaires de /lacarte et /contact relus : conformes à donnees.json. La page /reservations est toujours vide.
- resto.be : 9,2/10 sur 251 avis et G&M 13,5/20 confirmés ; avis critique relevé par WebSearch (paraphrase) : plats arrivant souvent tièdes.
- Un agrégateur (lacarte.menu) affiche 4,5/5 sur 2203 avis sans source : non repris.
- Horaires du lundi, notes Google/TripAdvisor : toujours introuvables.
- Photo 15 (caviar d'une marque tierce) : à ne pas utiliser.

## Ce qui manque
Voir `manques` dans donnees.json.

## Matière à site
1. Le 54 est une table gastronomique de Dave, à deux pas de Namur.
2. Le chef Jonathan Collignon a repris la maison avec ses parents Michel et Véronique en 2010.
3. Diplômé de l'École hôtelière provinciale de Namur, il est passé par Le Vivier d'Oies.
4. Sa carte de saison est fréquemment renouvelée et valorise les artisans locaux.
5. La cuisine est raffinée, savoureuse et va à l'essentiel.
6. Le menu se décline en 3 services à 48 € ou 4 services à 65 €.
7. Le wagyu A5 et la zarzuela Royale ou Impériale se commandent en supplément.
8. Parking aisé en face, terrasse, accès PMR, chiens admis.
9. Fermé le mardi, le mercredi et le samedi midi ; ouvert les jours fériés.
10. Gault&Millau distingue la maison (13/20 ; 13,5 selon le site).
Trous à combler en données fictives marquées : baseline, avis Google, noms de desserts, photo de façade et d'équipe.
