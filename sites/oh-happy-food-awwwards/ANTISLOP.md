# Passe anti-slop (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/oh-happy-food/awwwards/)
- Avant : 16 signalements, 5 slop, 9 distincts. Après : 14, 5 slop, 8 distincts.

## Changements
- Texte : triades, chutes à deux-points et formules creuses retirées (accueil, offres, à propos, 404, formulaire, pied).
- Faits : stage des 21 et 22 décembre 2026 (dates passées) formulé « était annoncé », bouton « Demander les prochaines dates ».
- Faits : « livrée à votre table » retiré (aucune livraison dans donnees.json) ; « aucun horaire d'ouverture » → « Activité sur réservation ».
- Pied : « Une date, un atelier, dès huit personnes » → « Groupes privés dès huit personnes » (le minimum de 8 ne vise pas toutes les offres).
- Qualité : interligne de l'accroche des fiches 1,15 → 1,3 ; mot géant du pied qui débordait à 390 px réduit à 17vw.

## Signalements gardés
- cream-palette (×5) : fond « lait d'avoine », palette protégée (DESIGN.md).
- low-contrast :hover (×7) : faux positif, le disque vert (crème sur la section verte) couvre le bouton ; vérifié au navigateur.
- cramped-padding date-rond (×2) : faux positif, texte centré dans un cercle.
- Rotation lente de l'assiette au repos (sans bouton pause, WCAG 2.2.2) : signature déclarée, à arbitrer.

## À arbitrer
- Titre « Stage de décembre » et cercles 21/22 : remplacer dès que de nouvelles dates sont connues.
