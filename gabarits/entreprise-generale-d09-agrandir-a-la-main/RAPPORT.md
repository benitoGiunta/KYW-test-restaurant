# Rapport d09

Concept : la maison vue en axonométrie, sur laquelle le visiteur pose lui-même le volume qu'il veut ajouter.

## Contrôles (phase 3)
- Audit : 0 FAIL, 9 WARN (phrases reprises entre plateau et sections ; sitemap et robots non vus sous `base`).
- axe : 0 violation sur 6 pages à 1440 et 390 px, mouvement réduit.
- Aucune erreur console, aucun débordement (6 pages, 1440 et 390 px ; agrandissements vu par la capture de build).
- Mesures de la capture de build : CLS 0, LCP mobile 0,95 s, 59 images par seconde.
- Page la plus lourde : réalisations, environ 2,6 Mo.

## Corrigé en phase 3
- Photos recompressées (3,6 Mo vers 3,0 Mo).
- « Lundi Au Vendredi » en « Lundi au vendredi ».
- Deux repères `contentinfo` : le bloc coordonnées devient une `section`.
- Survol ajouté au nom dans l'en-tête et au sommaire des volumes.

## Placeholders
- Titres des réalisations illustratifs (marqués). Étapes de méthode 1, 3, 5 et TVA à 6 % marquées « exemple ».
- Aucun prix, délai ni assurance. Aucune photo de carport publiée.

## Ce qui manque
- Photos de carport, communes, années et surfaces des réalisations.
- Confirmation des titres et de la méthode par le client.
- Recadrage possible des photos qui portent le filigrane du client.

## Reste ouvert
- À 1440 px le titre du hero passe sur trois lignes et l'accent du « À » touche presque la ligne du dessus.
- À 1024 et 820 px la réserve peut se trouver sous le pli.

## Leçons structurelles
- La « 404 » de la capture de build est la page brute de la racine : contrôler `404.html` du gabarit directement.
- Un pied de page client en `<footer>` suivi de `KywFooter` crée deux repères `contentinfo`.
- `text-transform: capitalize` met une majuscule à chaque mot : pour les jours, utiliser `::first-letter`.
