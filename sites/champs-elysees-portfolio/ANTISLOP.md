# Anti-slop : champs-elysees, portfolio (23/12/2026)

Impeccable 4.13.20 : 91 signalements (61 slop, 33 distincts) → 49 (23 slop, 25 distincts).
DA inchangée : palette, Zodiak/Satoshi, mise en page, concept « table de terrasse ».

## Changements
- Texte : « vraie brasserie », chute « la région est dans l'assiette », doublon « moderne et contemporaine »,
  « De l'avenue au verre », 404 redondante, mention de source de la carte.
- UI : 6 eyebrows retirés ; libellés en casse de phrase ; bandeau d'état fixe (mobile : état et jours) ;
  badge qui tourne au survol de la table seulement ; flottement des objets limité à un cycle ;
  rebond gardé pour le héros et les boutons seulement (DESIGN.md), retiré ailleurs.
- Qualité : interligne des cartes presse 1,35 ; signature de citation à l'encre sur paille.
- Bugs corrigés : rail mobile affiché aussi sur desktop (`.rail` écrasait `.table__rail`) ; le bandeau disait
  « Fermé aujourd'hui » après la fermeture d'un jour d'ouverture.

## Signalements gardés
- cream-palette : palette du site actuel, protégée.
- italic-serif-display : italique d'accent Zodiak, signature.
- bounce-easing (1) : boutons, rebond déclaré dans DESIGN.md.
- cramped-padding : bandeau, sections pleines et mot « À table ! » rogné (faux positifs).
- low-contrast au survol (remplissage `::before`) et crème sur corail (non retrouvé au repos) : faux positifs.
- low-contrast 1,4:1 : mot géant « Presse », décoratif (aria-hidden).
- Capitales de la carte, de la nav, des boutons et du badge : typographie et signature du DESIGN.md.
