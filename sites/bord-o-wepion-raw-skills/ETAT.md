# ETAT · bord-o-wepion · raw-skills · phase 3 terminée

## Fait
Phases 1 à 3. QA et corrections (voir CONTROLE.md, RAPPORT.md). Build final et `verifier-livraison.mjs` OK.

## Reste (facultatif)
Réserves listées dans RAPPORT.md. Pas de commit ni de publication (hors périmètre de la phase).

## Pièges
- `img { height: auto }` dans global.css est nécessaire : sans lui, l'attribut height d'astro:assets annule `aspect-ratio`.
- Les offres datées dépendent de la date de build : rebuild après le 1er janvier pour retirer le Comptoir de l'Écailler.

## Décisions
Téléphone 081/812 229, réservation aurorarestaurant.pro. Pas de CTA collant mobile. Étiquette du héros masquée en mobile.
