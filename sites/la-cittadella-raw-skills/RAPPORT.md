# La Cittadella · raw-skills · rapport de QA

Build final : OK (5 pages), `verifier-livraison.mjs` OK. Détail R1 à R22 : CONTROLE.md.

## Corrigé en phase 3
1. Accueil bureau : rectangle gris autour de la pizza, photo petite, grands vides.
2. Infos : titre masqué par le plan.
3. Carte et maison : titre au-delà des 500 premiers pixels.
4. Textes : « 87 lignes », « végétarienne » au pluriel, « aux choix », phrase d'horaires en double, tirets des horaires.

## Vérifié
0 erreur console, pas de débordement, 87 prix, copie du code ECO-10, contenu visible sans JS.

## Limites
- Transition de page jugée sur planche seulement, pas image par image dans un navigateur non headless.
- `robots.txt` absent (avertissement d'audit sans effet sous le chemin de base).
- Skills Emil Kowalski, Refero et web-typography non téléchargées en phase 2.

## Éléments illustratifs ou manquants (formulation client)
- Peu de photos : trois vues de pizza ; des photos de la salle, du four et de l'équipe enrichiraient le site.
- Le plan d'accès est un dessin stylisé ; l'itinéraire exact s'ouvre par le lien.
- La citation du pizzaïolo est reprise telle quelle ; « d'origines italienne » est à relire avec vous.
- Mention « Maquette KYW, certaines données sont illustratives » au pied de chaque page.

## À signaler au client avant mise en ligne (revue 1, F2-6)
- Horaires affichés (source : page /contact) contredits par le visuel « horaires » du site (11h30-14h30, 17h30-23h00) et par un site tiers : à confirmer.
- Coordonnées GPS « à confirmer » : l'itinéraire vise désormais l'adresse postale.
- Aucune vraie photo exploitable hors la pizza d'accueil : photos de la maison à demander.
