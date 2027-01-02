# Rapport — grains-de-folie (raw-skills)

## QA
- Build : OK, 6 pages ; `verifier-livraison.mjs` : OK R19.
- axe (390 px, 6 pages) : 0 violation. Aucun débordement à 390, 768, 1280, 1440.
- Audit (agent captures) : 0 FAIL, 2 WARN (robots/sitemap, faux positifs sous chemin de base). La violation de contraste « 404 » venait de la réponse brute du serveur de test.
- Corrections de la phase 3 : netteté des photos recadrées (`sizes`), composition équipe et cartons, lisibilité des h1, numéro insécable, tracé de la Meuse.
- Détail R1–R22 : `CONTROLE.md`.

## Éléments manquants (formule client, aucun placeholder visible)
- Prix : « Sur devis ».
- Horaires : « Sur devis, pour vos événements ».
- Année de création et ancienneté : omises (sources contradictoires).
- Communes de 5 salles : non affichées.
- Garden party et food truck : description neutre.

## Hypothèses à valider avec le client
- Adresse et téléphone du site actuel (Ciney, +32 490 11 25 52) plutôt que ceux du siège (Namur).
- Le titre dit « à Namur ».

## Limites
- `dist/` pèse 18 Mo (nombreuses variantes d'images).
- Socle D (Refero, DESIGN.md lint, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé en phases 1 et 2.
- Couverture des accents de la police Cinzel non vérifiée par outil (rendu correct sur captures).

## À confirmer par le client (révision 1, R12)
- Ville : le site annonce « à Namur » (titre, H1) alors que l'adresse affichée est Rue de la Croix Limont 11, 5590 Ciney ; la BCE donne Rue des Pieds d'Alouette 39, 5100 Namur.
- Téléphone : le site reprend +32 490 11 25 52 (site du traiteur) ; `donnees.json` donne aussi +32 497 02 13 46.
