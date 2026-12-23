# Anti-slop : napoli-jambes awwwards (23/12/2026)

Impeccable 4.13.20 : avant 2 signalements (0 slop, 2 distincts), après 2 (0 slop, 2 distincts).

## Changements
- Texte (12 passages) : titres formulaires (« Les pizzas qu'on cite », « Deux ronds, un choix », « De la boîte à la porte »,
  « La maison, en faits »), chutes à deux-points, « tout commence par une question », « La pizza, elle, est toujours là ».
- UI : libellés (surtitre, nav, cotes, pied, définitions) en casse de phrase, sans interlettrage.
- Mouvement : défilement au repos des pointillés limité à 5 s (la poussée du pointeur et le 30 → 50 cm restent).
- Qualité : cibles 44 px (marque, nav, sauts de rubrique, bouton Commander, liens du pied).

## Gardés
- `low-contrast` #b3281a sur #d9c6a2 (3,9:1) : seulement sur du grand texte (seuil 3:1, vérifié au navigateur).
- `cramped-padding` « .vide » (404) : rond pointillé au texte centré, faux positif.
- Titre « Pour 1,9 fois le prix, 2,8 fois la pizza », « Trente ou cinquante », capitales du display et des boutons : signature et DA.
- Surtitre du héros : conservé (dit « pizzeria » et le lieu), passé en casse de phrase.
- Texte à 12 px : mention du pied KYW (`packages/`, hors périmètre).

## Faits
- « 144 lignes » → « références » (143 ; le 144e article de donnees.json est « Votre commande » à 0 €, un artefact du panier).
- « Réservation de table : Non, fonctionne à la commande » → « Pas de réservation de table en ligne »
  (donnees.json, positionnement : salle non documentée).

## À signaler
- Photo du héros : image générique Takeaway (`lib/photos.ts`) sans légende visible sur la page, contrairement au commentaire.
