# Dossier Lunch Garden (recherche-client, 18/12/2026)

Site client bilingue : /nl et /fr (le français existe, constaté le 02/01/2027). Sources : site actuel (capture 18/12/2026, payloads Nuxt/Sanity), recherche web.

## Décision d'établissement
`data/restaurants.json` donne l'adresse du siège BCE (Da Vincilaan 2, 1930 Zaventem, Lunch Garden Belgium, BCE 1018976684). Lunch Garden est une chaîne d'environ 42 brasseries (site). Hypothèse : la maquette est centrée sur le restaurant de Jambes (Namur), seul établissement namurois listé : Avenue Prince de Liège 57, 5100 Jambes (site, /nl/restaurants/jambes). Activité de restauration établie : oui.

## Site actuel
- Multi-pages Nuxt/Vue, contenu Sanity ; pages : restaurants, menu, klantenkaart, kids, deals, groepen, over-ons, contact, sparen, traiteur-eindejaar, jobs (jobs.lunchgarden.be). Agence : Brigada (pied de page).
- Bandeau cookies CookieFirst au centre dès l'arrivée ; héros photo (famille à table) ; palette vert profond (~#00362f) et crème, titres serif condensés, texte sans-serif.
- Pas de réservation en ligne ; groupes ≥15 pers. : formulaire, 10 % de remise. Pas de prix sur la plupart des plats.
- Points faibles : site de marque, pas de page locale riche (Jambes : horaires, téléphone, équipements, avis de fêtes seulement).

## Photos
39 images professionnelles téléchargées du CDN Sanity du site (photos/index.json) : salle animée, familles, équipe, plats sur table de bois, buffet, kids. Aucune du restaurant de Jambes. Pas de filigrane tiers. Logo : `photos/logo.svg` (FR, crème, pour fond foncé).

## Identité
- Nom : Lunch Garden ; baseline « Daar vinden we elkaar. » (site). « Belgisch, lokaal en toegankelijk. »
- Histoire : 1966 « Resto GB » (groupe GIB), nom Lunch Garden en 1993 ; faillite le 20/01/2025 puis reprise partielle par CIM Capital (Wikipédia FR via recherche, à confirmer).
- Valeurs (site /over-ons) : respect, ondernemerschap, teamwork, engagement, evolutie, kwaliteit.

## Offre et carte (site, /nl/menu, /nl/deals, /nl/kids)
- Catégories : Ontbijt, Tea Time, Lunch & Diner (suggesties, grill, salades, pasta & wok), Belgische klassiekers, Kids.
- Classiques : hamrolletjes met witloof, vol-au-vent, balletjes in tomatensaus, zeesteak met tartaarsaus ; moules en saison ; rumsteak blanc-bleu belge.
- Prix connus : Verwenontbijt (dimanche) 18,99 € (enfants 6,99 €) ; Kids Menu 6,99 € ; Dinsdag Deal scampi diabolique 9,99 € ; Student Deal 9,99 € ; XXL +3 € ; Voordeelmenu +3 / +6 € ; Kids Avonden 3,50 € (mer. et dim. dès 17h). Autres prix : inconnu.
- Spaarkaart « Lunchies » (kids), carte client (klantenkaart), traiteur de fin d'année, 10 % remise le dimanche sur ticket Carrefour.

## Pratique (Jambes)
- Adresse : Avenue Prince de Liège 57, 5100 Jambes ; GPS 50,4633 / 4,88917 (site).
- Téléphone 0490/47.59.25 (site) ; un annuaire tiers donne +32 81 30 97 72 (à confirmer). Contact général : info@lunchgarden.be, 02 700 07 00.
- Horaires : tous les jours 8:30-21:30 ; 24 et 31/12 8:30-15:30 ; 25/12 fermé ; 1/01 11:00-20:00 (site, 18/12/2026).
- Équipements : wifi, enfants, PMR, parking, emporter, aire de jeux.

## Réputation
- Google : inconnu. Tripadvisor Jambes : 2,9/5, 17e à 21e sur 22 à Jambes (extrait de recherche, à confirmer). Sluurpy : plus de 1570 avis (à confirmer).
- Tendance : prix bas et portions généreuses d'un côté ; propreté et qualité irrégulières (avis 2024) de l'autre.

## Réseaux
Facebook (lunchgarden.be), Instagram (lunch.garden), LinkedIn, YouTube : URL du site ; abonnés et fréquence inconnus.

## Presse
inconnu (hors faillite/reprise 2025).

## Concurrence à Namur
Pizzeria Don Antonio (Jambes, italien familial) ; Brasserie de l'Hôtel de Ville (Jambes) ; Brasserie Entre Nous (Namur centre). Recherche web, à confirmer.

## Ce qui manque
Voir `donnees.json` > `manques`.

## Complément 02/01/2027
- Version française du site récupérée (payloads /fr) : `donnees.json` > `carte` est désormais en français (libellés du site), la version néerlandaise est dans `carte_nl`.
- Le petit-déjeuner à volonté du dimanche (18,99 €) n'est PAS proposé à Jambes : ne pas l'afficher.
- Tea Time 14h30-17h (carte chaude réduite). Les suggestions datées (14/12-03/01) expirent le 03/01 : ne pas les présenter comme permanentes.
- Note Google toujours introuvable.

## Matière à site
1. Lunch Garden accueille tout le monde, 7 jours sur 7, y compris les dimanches et jours fériés (site).
2. Le restaurant de Jambes ouvre chaque jour de 8h30 à 21h30 (site).
3. La carte met en avant les classiques belges : vol-au-vent, boulettes sauce tomate, hamrolletjes met witloof (site).
4. Le Kids Menu coûte 6,99 € jusqu'à 12 ans (site).
5. Chaque mardi après 17h, scampi diabolique à 9,99 € (site).
6. Le Student Deal à 9,99 € associe un plat et une boisson pour les moins de 28 ans (site).
7. Parking gratuit, wifi, accès PMR et aire de jeux au restaurant de Jambes (site).
8. Groupes dès 15 personnes : 10 % de remise et facturation possible (site).
9. La baseline en français est « On s'y retrouve tous » (site /fr).
10. Lunch Garden compte environ 42 restaurants en Belgique (site).

Trous à combler en données fictives marquées : prix des plats courants, avis clients, photos de la salle de Jambes, logo.
