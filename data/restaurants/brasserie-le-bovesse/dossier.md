# Brasserie Le Bovesse (Namur) — dossier de recherche

Recherche du 11/12/2026. Sources : site officiel lebovesse.be (capture du jour), PDF « Carte des boissons », Nominatim, Schlouk Map et Cirkwi (via WebSearch). Facebook, Instagram, Google, TripAdvisor, TheFork non consultés (inaccessibles hors connexion).

## Site actuel
- https://www.lebovesse.be, pas de redirection. Site Duda (CDN de.cdn-website.com), jQuery/Bootstrap, widget Zenchef, bandeau « Business Booster powered by Proximus » (infos.json). 0 erreur console, 120 requêtes.
- 3 pages : Accueil (one-page : hero photo d'escalope, À propos, boutons Notre menu / Menu des fêtes, Terrasse et vérandas, Notre cuisine, À emporter, Réservation, Contact et horaires), Menu, Contact (captures : site-actuel/).
- Palette observée : vert sapin (à l’œil sur la capture), or/sable, fond gris clair, logo noir et blanc ; titres en Noto Serif, texte Poppins/Quicksand (feuille de style).
- Réservation : widget Zenchef (rid 379188) ; au-delà de 18 personnes : téléphone ou e-mail (site). Il masque une partie du contenu en haut à droite.
- Points faibles : TVA « BE0000000000 » (placeholder), textes génériques, coquilles dans la carte (« CRème », « tomtes », « Carbonnera »), audit KYN : mobile lent 3,9 s et page de 2,5 Mo, logo 379 px, section À emporter sans moyen de commande.
- Points forts : photos nettes 1920 px, carte complète avec prix en HTML, grande terrasse et véranda.

## Photos
14 photos exploitables de 1920 px + logo (379 px) + affiche de Noël, dans photos/ avec index.json : 5 plats (qualité 5), 9 salle/véranda/terrasse (qualité 2 à 4, clients reconnaissables : recadrer ou flouter, usage d'ambiance). Une image stock Wix (salades en boîtes) écartée. Aucune photo de façade nette ni de chef identifié.

## Identité
- Nom : Brasserie Le Bovesse (graphie du logo « Brasserie Le BovessE »). Société : Brasserie Bovesse M.A.F.I., BCE 1005213869 (restaurants.json).
- Sous-titre : « Brasserie - restaurant à Namur » (site). Affiche de Noël : « La Bonne adresse dans tous les contextes » (coquille probable, à confirmer).
- Histoire, fondateurs, chef, année d'ouverture : inconnu. Le site parle d'un « talentueux chef » sans nom.
- Cuisine : brasserie traditionnelle belge/française, « plats traditionnels revisités » (site).
- Ambiance : « grande terrasse », véranda couverte, 100 couverts au total (site).
- Quartier : cœur administratif de Jambes, Namur (Cirkwi).

## Offre et carte
Carte complète transcrite dans donnees.json (12 rubriques : suggestion du mois, préférées, entrées, viandes, sauces, petite restauration, salades, junior, poissons, moules Jumbo en saison, desserts, extrait boissons). Prix : plats 18,50 à 29 €, poissons 22,50 à 37,90 € (sole), moules 24,90 à 27,90 €, pâtes 14,50 à 20,50 €, desserts 7,50 à 11 €, menu enfant 10,50 €. Accompagnement compris pour viandes, poissons, moules. Suggestion du mois (gibier : marcassin, faisan) en décembre 2026.
- Menu de Noël 55,00 € : kir ou apéritif maison ; terrine de marcassin, confiture d'oignons, toasts ; brochettes de biche sauce poivre vert, légumes, gratin dauphinois ; bûche de Noël ; café ou thé offert (affiche, photos/15-menu-noel.jpg).
- Boissons : PDF (site-actuel/carte-boissons.pdf) : vin maison 21,60 € la bouteille, vins par région (Bordeaux, Rhône, Alsace, Loire, Bourgogne) de 29,50 à 43,50 €, champagne Laurent Perrier 95 €, apéritifs 6 à 8,50 €. Bières et softs non transcrits.
- À emporter : mentionné sur la page d'accueil, modalités inconnues.

## Pratique
- Adresse d'exploitation : Avenue Gouverneur Bovesse 4F, 5100 Namur (site, Schlouk Map « 4/F »). L'adresse de restaurants.json (Rue du Tilleul 42, Sint-Genesius-Rode) est le siège BCE : ne pas l'utiliser.
- Téléphone +32 81 30 76 65 ; e-mail info@lebovesse.be (site). Le widget cite aussi une adresse hotmail de gestion (non reprise).
- Horaires (site) : lundi à jeudi 9h-23h ; vendredi et samedi 9h-minuit ; dimanche et jours fériés 9h-23h. Schlouk Map : 9h-23h30 chaque jour ; Cirkwi : 8h-24h (à confirmer).
- GPS : 50,4601 ; 4,8761 (milieu de rue, Nominatim, à confirmer).
- Parking, transports : inconnu.

## Réputation
Google, TripAdvisor, TheFork : non consultables, `null`. Schlouk Map : aucun avis. Aucun extrait d'avis disponible.

## Réseaux
Facebook (lien de partage depuis le site), Instagram @brasserie_le_bovesse. Abonnés et dernier post : inconnu.

## Presse
Aucune mention trouvée (L'Avenir, DH, guides). Récompenses : aucune.

## Concurrence
Noms relevés par WebSearch le 01/01/2027, segment non vérifié en détail :
- Brasserie du Quai, Namur (référencée au Guide Michelin, guide.michelin.com).
- Les Terrasses de l'Écluse, brasserie à Jambes (résultats WebSearch, à confirmer).
- Chez Mich, Jambes (résultats WebSearch, à confirmer).

Compléments (même recherche) : Cirkwi (cirkwi.com, point d'intérêt 1514727) cite un plat du jour, un menu spécial week-end, un parking et une terrasse fermée et chauffée en saison (à confirmer, non repris sur le site). Koifaire affiche un seul avis, très négatif, et le numéro 081 28 01 83 : fiabilité faible, non repris.

## Ce qui manque
Voir `manques` de donnees.json : avis, histoire, équipe, presse, bières, formules du midi, statistiques sociales.

## Matière à site
1. Brasserie et restaurant à Namur, au cœur du quartier administratif de Jambes.
2. Grande terrasse et véranda couverte, 100 couverts au total.
3. Ouvert dès 9 h tous les jours, jusqu'à 23 h (minuit le vendredi et le samedi).
4. Une carte de brasserie complète : viandes, poissons, moules Jumbo en saison, salades, pâtes, desserts maison.
5. Le mix grill spécial Bovesse se partage à deux ou à quatre.
6. Viandes, poissons et moules sont servis avec frites, pâtes, croquettes ou pommes au four.
7. Une suggestion du mois en gibier : civet de marcassin, filet de faisan.
8. Bolognaise, boulettes sauce tomate, tiramisu, mousse au chocolat et crêpes sont faits maison.
9. Menu junior à 10,50 €, toutes les pâtes en version junior.
10. Menu de Noël à 55 € avec terrine de marcassin et brochettes de biche.
Trous à combler en données fictives marquées : avis clients, histoire, équipe, presse, parking.
