# Audit Hallmark · Le Zorba (Jambes) · 17/12/2026

Source : http://www.zorbajambes.be/ (WordPress, thème Restaurantz de WEN Themes), HTML des 7 pages et captures sauvegardés dans `data/restaurants/zorba-jambes/site-actuel/` ; le CSS externe n'a pas été sauvegardé, les rendus du linter montrent donc un repli de polices (les tells se lisent sur les captures). Genre inféré : editorial (restaurant familial, photographies de plats et de façade, ton traditionnel).

## Lecture en quatre lignes
1. Pour quoi : trouver l'adresse, les horaires et la carte du restaurant grec de Jambes, puis téléphoner (réservation par téléphone seulement).
2. Ce qui reste : la façade de soir, la salle aux nappes rouges, les photos de plats, la phrase d'accueil de la famille Sopa Ekrem & Fils, les horaires, le téléphone, « tous nos plats sont à emporter », l'offre événements.
3. Ce qui se lit généré : gabarit de thème WordPress (hero photo + titre centré 17 mots, bloc horaires centré, scripts en italique décoratifs, logos de cartes de paiement en pied), pur blanc (7b), échelle d'espacement hors grille (24b), pas d'état :active (26b), pied « All rights reserved » (19).
4. Ce qui est cassé : carte uniquement en 8 images PNG (non lisible, non indexable), URL `?page_id=`, aucune meta description, coquille « Plats à empoter », message « fermés jusqu'au 27/08/2026 » périmé, un script qui lève une erreur au chargement, une 404 console, site en 503 le 03/12.

## Structure d'origine
Accueil en une page (hero photo, horaires, adresse + carte Google, plats à emporter, événements, logos de paiement, lien Facebook) ; 6 pages : Notre carte (parent), Entrées, Plats, Les grillades, Les desserts, Contact. Nav : Home, Notre carte (menu déroulant), Contact. Pas d'animation de scroll. Images : 1 hero, salle, gros plan de viande. Mobile 375 : nav repliée, titres du hero à 17 mots, liens « WEN Themes » qui passent sur deux lignes.

## Findings par tier (before.txt : 293 FAIL, 74 REFLEX, 40 WARN sur 7 fichiers, dominés par le rendu sans CSS)
- Floor : render (script qui lève), 7 pages sans meta description (F23).
- Reflex : 7b pur blanc ; 24b espacement hors échelle ; 26b pas de :active ; 39b champ de 1440 hors 44 à 52 px ; 49b liens qui passent à la ligne à 375 ; 72 texte collé au bord (formulaire) ; 79 vide sous le hero ; 83 photos à 91 % de la page.
- Jugées : 58 (h1 de 17 mots), 19 (« All rights reserved »), F21 (h1 puis h3), F19 (4 graisses), 41 (surface sombre), 77 (une seule section).

## Axes d'amélioration (par coût)
Faible : meta description, titre de page propre, coquille, retrait du message périmé, carte en texte. Moyen : hiérarchie de titres, états, :active, cibles tactiles. Seul le full règle : composition (photo, plaque, rangées ruled), carte indexable en rangées, système typographique, pied.
