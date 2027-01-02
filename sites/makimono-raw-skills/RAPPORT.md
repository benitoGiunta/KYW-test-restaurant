# RAPPORT · Makimono · raw-skills (phase 3, 01/01/2027)

## QA
- Build OK (5 pages), `verifier-livraison.mjs` OK R19, aucun débordement à 390, 768, 800, 1280, 1440.
- Audit (agent captures, avant corrections) : 0 FAIL, 6 WARN (tirets dans les plages horaires, robots.txt et sitemap absents à la racine testée ; un sitemap est produit dans le dist du site). axe : 0 violation sur accueil et carte. la-maison et infos n'ont pas été passées par axe ni audit après correction.
- R1 à R22 : voir CONTROLE.md.

## Corrigé
- Accueil 1440 : titre chevauchant la Coupe (R3) ; un seul bouton plein au premier écran (R16).
- Titres intérieurs : « Saint-Loup » n'est plus coupé, bas du h1 au-dessus de 500 px.
- Carte et infos : alternance des fonds rétablie ; photo de carte dégagée du bord festonné.
- Mobile : pastilles des familles sur la même ligne, horaires sans coupure, citation et horaires du pied sans retour orphelin, images non agrandies.
- Infos : « Namur » répété retiré du chapeau.

## Limites
- Transition de page non vérifiée image par image ; survol tactile non testé sur un appareil réel.

## Éléments à confirmer avec vous (formulation client)
- Les données affichées sont illustratives tant que vous ne les avez pas validées.
- Téléphone : nous affichons le +32 483 03 88 47 ; merci de le confirmer.
- Prix du Korean Futo : 11,00 € retenu, à confirmer.
- Réservation : aucun service identifié ; le bouton principal mène à la commande en ligne.
- Note Google (4,6 sur 532 avis) et citation : à revalider à la mise en ligne.
- Le plan d'accès est un dessin schématique, le lien ouvre la carte réelle.
