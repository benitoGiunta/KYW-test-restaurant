# Rapport QA, gecko-thai raw-skills

Build OK, 5 pages ; R19 OK ; axe 0 violation (5 pages, 390 et 1440). Détail : CONTROLE.md.

## Corrigé en phase 3
- Adresses : flèches d'itinéraire géantes sur le plan (règle `.plan svg` trop large) ; texte crème sur orange dans les étiquettes (passé en encre) ; numéro géant coupé sur deux lignes ; « Grez-Doiceau » coupé au trait d'union.
- Carte : prix du krupuk de Namur absent ; titre d'ouverture sur 4 lignes ; tableau des prix focalisable au clavier.
- Accueil : titre affirmant une popularité non sourcée remplacé par « Quatre numéros pour commencer ».
- 404 : carré centré.
- Toutes pages : repères ARIA (pied du restaurant, barre de commande mobile).

## Relecture R20
Tableaux (horaires, prix) avec marges ; boutons lisibles ; ornements au repos corrects ; accents des titres non rognés ; aucune image sous 200 px hors blasons.

## Non fait
- Lint `@google/design.md` et export CSS, Refero, web-typography, Modern Web Guidance (socle D non téléchargé hormis Emil).

## Éléments manquants (formule client)
- Photos de la salle et des façades : à fournir par le restaurant.
- Avis propres à Grez-Doiceau, année d'ouverture de Grez-Doiceau, réseaux sociaux : non présentés sur le site.
- Photos des tickets de l'accueil : illustratives de la famille du plat.
- Position de Namur sur le lien d'itinéraire : à vérifier avec le restaurant.
