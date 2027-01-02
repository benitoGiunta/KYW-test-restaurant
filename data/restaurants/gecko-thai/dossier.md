# Gecko Thai Kitchen & Take Away — dossier de recherche (13/12/2026)

## Site actuel
- http://www.geckothai.be, site Weebly (jQuery, Bootstrap ; détections ogl/next = faux positifs), 0 erreur console (capture `site-actuel/`, pages dans `site-actuel/pages/`).
- Structure : accueil = choix du restaurant (deux logos orange Namur / Grez-Doiceau sur fond bois illustré), puis pages Namur, Grez-Doiceau, Galerie, Contact, Traiteur ; la carte est une page par établissement + une page par catégorie. Pas de h1 sur l'accueil. Pied « HOME MADE BY GECKOS :) ». Palette orange vif, noir, beige bois ; police Montserrat (capture).
- Commande en ligne : Grez-Doiceau uniquement, nouveau site depuis le 28/10/2025 (order.geckothai.be) ; Namur : téléphone ou sur place (site officiel).
- Points faibles : accueil sans contenu, carte fragmentée, peu de photos, pas de h1.

## Photos
15 fichiers dans `photos/` (index.json) : 10 photos de plats du shooting d'août 2021 (nom de fichier `202108shoot…`), 2 portraits d'équipe en sépia, 1 stand traiteur (filtré), 2 logos. Largeur max 800 px (plats) : qualité correcte, pas de photo de salle ni de façade (à remplacer par placeholders libres).

## Identité
- Nom public : « GECKO - Thai Kitchen & Take Away » ; BCE 0757476859 (siège Grez-Doiceau, Chaussée de Wavre 331).
- Deux établissements : Namur (Rue de la Halle 1, depuis 2013 selon le site, « cœur de la vieille ville », piétonnier, quelques tables et terrasse) ; Grez-Doiceau (en face du Colruyt, « frère cadet »). Équipes citées : Noï, Sirikate, Yunaing (Namur) ; Hall, Nadee (Grez-Doiceau) (site officiel).
- Positionnement : cuisine thaïlandaise « rapide, saine et authentique » ou fusion, « pas de précuit, pas de réchauffé », ingrédients frais (site).

## Offre et carte
Carte complète avec prix TVA incluse dans `donnees.json` (Grez-Doiceau en `carte`, Namur dans `etablissements[1].carte`) : soupes 10-13,50 € (GD), salades 15,50 €, entrées 11,50-14,50 €, plats principaux selon accompagnement (GD 14,50-18,50 € ; Namur cornet 8,50-10 € ou boîte/assiette 14,50-17,50 €), desserts 6,50 €, boissons dès 2,50 €. Prix Namur légèrement inférieurs. Piment : plats marqués, « plus épicé » sur demande. Allergènes : pictogrammes, demander sur place. Traiteur : repas festifs sur mesure (site, page Traiteur).

- Vérification du 01/01/2027 contre le HTML capturé : ajout des plats 68 et 70 (deux cartes), des entrées 37 et 40 (GD) et des Krupuk ; prix des plats principaux désormais dans `prix` (GD 79 : 10 € ; Namur 79 : 9 €) ; soupe 14 GD corrigée (10 à 12,50 € selon garniture).

## Pratique
- Grez-Doiceau : 010 / 68 07 02, mardi 17:00-21:30, mer-dim 11:00-14:00 et 17:00-21:30 (jours fériés inclus), lundi fermé.
- Namur : 081 / 41 48 88, mar-sam 11:30-14:30 et 17:30-21:30, dim, lundi et fériés fermé.
- E-mail : info@geckothai.be (page Contact). Préparation environ 30 min.
- Hypothèse : `restaurants.json` donne l'adresse BCE de Grez-Doiceau mais le téléphone de Namur ; les deux sont documentés, Grez-Doiceau retenu pour l'adresse principale.

## Réputation
Aucune note Google/TripAdvisor récupérée (inaccessibles). Restaurant Guru Grez-Doiceau : 3,7 sur 136 votes (à confirmer, via WebSearch). Namur : avis TripAdvisor positifs en paraphrase (juillet 2022, janvier 2024) ; Wanderlog cite curry rouge, pad thaï, poulet cajou. Aucun avis cité tel quel à cette date.
- Ajout du 01/01/2027 : Gecko Namur 4,6/5 sur 521 avis Google (à confirmer, via Wanderlog) ; 5 extraits cités tels quels dans `donnees.json`, tous de Namur, à ne pas attribuer à Grez-Doiceau. « 7 tables » et « pas de carte de crédit » (avis de 2017) à confirmer. (https://wanderlog.com/place/details/1013882/gecko)

## Réseaux
Aucun lien Facebook/Instagram sur le site : inconnu. Liens du site : fiches TripAdvisor et Google Maps de chaque établissement.

## Presse
DH (30/01/2022) article sur la cuisine thaïlandaise, lien non vérifié (à confirmer). Namur Tourisme référence Gecko. Récompenses : inconnu.

## Concurrence
Hors périmètre de recherche (Grez-Doiceau/Namur) : non documenté ; Petit Futé cite Sawasdee et Mekong parmi les thaï namurois (à confirmer).

## Ce qui manque
Avis chiffrés, réseaux, ouverture de Grez-Doiceau, photos de salle/façade, menus fixes, presse, concurrents.

## Matière à site
1. Le Gecko est un traiteur thaïlandais à emporter, avec deux adresses : Namur et Grez-Doiceau.
2. Gecko Namur existe depuis 2013.
3. À Grez-Doiceau, le Gecko se trouve le long de la chaussée de Wavre, en face du Colruyt.
4. « Pas de précuit, pas de réchauffé » : les plats sont cuisinés avec des ingrédients frais.
5. Les plats peuvent être préparés plus (ou moins) épicés sur demande.
6. À Grez-Doiceau, on commande par téléphone ou en ligne avec date et heure de collecte au choix.
7. À Namur, on commande par téléphone ou sur place, dans quelques tables et en terrasse en été.
8. Les commandes sont normalement prêtes dans la demi-heure.
9. La carte propose soupes, salades, entrées, plats principaux, desserts et boissons, dont le Gecko's Mix.
10. Le Gecko prépare aussi des repas festifs sur mesure à Namur et dans le Brabant wallon.

Trous à combler avec des données fictives marquées : avis, réseaux, photos de salle et façade, concurrents.
