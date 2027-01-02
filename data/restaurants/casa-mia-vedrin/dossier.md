# Casa Mia (Vedrin, Namur) — dossier recherche-client (17/12/2026)

Sources principales : site casamiavedrin.be (capture 17/12/2026), fiche la-carte.be (présentation, horaires, menus.html, boissons.html, photos.html), OpenStreetMap/Nominatim (GPS), BCE (restaurants.json).

## Site actuel
- casamiavedrin.be : page unique de 1,2 ko : photo de salle, h1 « Casa Mia à Vedrin », h2 « Pizzeria », liens FR/NL vers la fiche la-carte.be (casamiavedrin.be). Titre « Casa Mia - Pizzeria Vedrin Belgique », description « Casa Mia Pizzeria Rue de la Sitrée 1 ». Fond gris anthracite, texte blanc, liens orange sur pavé bleu-gris. Aucune technologie, aucune erreur bloquante, aucun contact ni horaire ni carte sur le domaine.
- Points faibles : site vide de contenu, carte uniquement en images (octobre 2023), dépendance à un annuaire tiers. Point fort : belle photo de salle.
- Pages internes utiles (fiche la-carte.be) capturées dans `site-actuel/pages/{la-carte,menus,boissons,photos}/` ; images de la carte dans `site-actuel/carte-images/` (12 planches 990 px).

## Photos
14 photos retenues dans `photos/` (index.json). Seules 3 photos dépassent 600 px (salle 800 px, plateaux 940 px, table et étagères 620 px) ; les autres (287 à 600 px) sont des vignettes de galerie : usage réduit. Moins de 4 photos de plus de 600 px : les agents de production compléteront par des photos libres marquées placeholder. Vignettes écartées : doublons et plans flous.

## Identité
- Nom public : Casa Mia (enseigne source « Pizzeria Casa Mia »). Entité BCE : Famiglia Dell'Aquila, 0838109791.
- « Située en plein cœur du village de Vedrin en province de Namur depuis plus de 12 ans » ; « l'endroit de la simplicité, de la convivialité et de la générosité » ; équipe familiale (la-carte.be).
- Carte « variée : un grand nombre de pizzas, pâtes et succulentes escalopes » (la-carte.be). Pizzas cuites au four à bois (photos du four ; à confirmer pour le type de chauffe).
- Ambiance : salle sombre (tables noires, murs rouge brique/anthracite) et salle à nappes vichy rouges ; terrasse ; wifi.
- Baseline, histoire détaillée, fondateurs, noms : inconnu.

## Offre et carte (version 10/10/2023, la-carte.be)
150 lignes dans `donnees.json` : entrées chaudes (16 à 18,50 €), entrées froides (17 à 24 €), 5 salades (16 à 18,50 €), 5 viandes (22 à 25,50 €, accompagnées de tagliatelles ou pommes de terre au four, viandes de la Boucherie Originelle « circuit court »), 43 pizzas (9 à 16,50 €), 17 pâtes (12 à 15 €, supplément tortellini 2 €), 12 desserts (4,50 à 9 €), boissons (apéritifs, digestifs, chauds, softs, 8 bières en bouteille dont Blanche de Namur, Orval, Houppe). Tiramisu uniquement vendredi à dimanche. Menus du jour/formules : inconnu. Prix à confirmer (carte de 2023).

## Pratique
- Rue de la Sitrée 1, 5020 Vedrin (GPS 50.5031, 4.8730, Nominatim). Tél 081 21 50 22. E-mail famigliadellaquila@dellaquila.be (fiche la-carte.be ; adresse de la société, à confirmer avant publication).
- Horaires : lundi et mardi fermé ; mercredi, jeudi, samedi, dimanche 18h-22h ; vendredi 12h-13h30 et 18h-22h.
- Suggestions : plats végétariens, plats enfants, service traiteur, parking public, terrasse, wifi. Paiements : Visa, MasterCard, Maestro, Bancontact.
- Réservation : aucun outil en ligne trouvé (téléphone supposé, à confirmer). Livraison/take-away : inconnu.

## Réputation
- Google : 4,4/5 sur 471 avis ; Tripadvisor : 4,1/5 sur 63 avis (agrégateur wanderlog.com/place/details/2931991, consulté le 01/01/2027, à confirmer à la source ; la fiche Tripadvisor indexée donne 62 avis, classée « Namur »).
- Extrait cité tel quel (titre d'avis Tripadvisor, date inconnue, à confirmer) : « Meilleure pâte à pizza jamais mangée ! » (tripadvisor.fr, r715655210).
- Tendances rapportées (paraphrases, ne pas citer) : accueil aimable, portions généreuses, prix raisonnables ; attentes parfois longues, erreurs de service, quelques avis jugeant les pizzas quelconques (wanderlog.com ; index de recherche Tripadvisor).

## Réseaux
Facebook : https://www.facebook.com/1492433131067959 (inaccessible sans connexion, abonnés et dernier post inconnus). Fiche Google : https://g.page/pizzeria-casa-mia-vedrin. Instagram/TikTok : aucun.

## Presse
Aucune trouvée.

## Concurrence
Pizzerias de Namur (aucune trouvée à Vedrin ni Saint-Servais ; notes rankeat.fr, consulté le 01/01/2027, à confirmer) :
- Barbetta's : pizzeria de quartier avec microbrasserie, 4,8/5 (425 avis).
- Mamma Mina : trattoria-pizzeria italienne, 4,8/5 (148 avis).
- Terra Mia : pizzeria annonçant un four à bois, 4,8/5 (50 avis).

## Ce qui manque
Voir `donnees.json` > manques.

## Matière à site
1. Casa Mia est une pizzeria familiale installée au cœur du village de Vedrin depuis plus de douze ans (la-carte.be, 2026).
2. La maison revendique simplicité, convivialité et générosité.
3. La carte compte une quarantaine de pizzas, de la Margharita à 9 € aux recettes du chef.
4. La pizza maison « Casa Mia » associe mozzarella, jambon, taleggio, oignons et parmesan.
5. Les pâtes vont du macaroni jambon-crème aux tagliatelles saveurs d'Italie.
6. Les escalopes panées se servent avec tagliatelles ou pommes de terre au four.
7. Les viandes de la carte viennent de la Boucherie Originelle, mention « circuit court, mangeons local ».
8. Le tiramisu maison est servi les vendredi, samedi et dimanche.
9. Le restaurant est fermé le lundi et le mardi et ouvre à midi le vendredi seulement.
10. Parking public, terrasse, plats enfants et plats végétariens sont signalés.
Trous à combler par des données fictives marquées : avis clients, baseline, histoire détaillée, équipe, photos haute définition, réservation en ligne.
