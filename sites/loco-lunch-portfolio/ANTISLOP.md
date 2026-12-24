# Passe anti-slop : loco-lunch portfolio (23/12/2026)

## Mesure Impeccable 4.13.20 (--no-config)
Avant : 124 signalements (8 slop, 116 quality), 19 distincts. Après : 110 (8 slop, 102 quality), 10 distincts.

## Changements
- Texte (14) : définition, histoire, valeurs, détails des couches 04 et 05, chapeau Loco, avis, 404, « Réservez le vôtre », « En trois étapes ».
- UI : libellés, boutons, navigation, badges, descriptions de plats et plan en casse de phrase ; numéros 01-08 de la galerie retirés ;
  flèche du disque remplacée par « 11h » ; interlignages à 1,3 ; texte du disque et flèche des horaires en ink (contraste).
- Mouvement : lévitation du plat supprimée ; bandeau et disque avancent avec le défilement seulement ; rebonds retirés.
- Bug : le prix du Club restait affiché « ,50 € » pendant la scène « Ça s'empile » ; il apparaît désormais d'un bloc.
- Fait : « œuf » retiré de la liste des valeurs (donnees.json `valeurs` : la cinquième valeur est la folie).

## Gardés
- hard-offset-shadow (87) : ombre dure des affiches, identité du gabarit.
- cream-palette (6) : palette protégée.
- low-contrast :hover (13) : faux positifs (remplissage `::before` masqué au repos) ; survols vérifiés au navigateur, lisibles.
- cramped-padding (2) : bandeau et plan à fond perdu. shape-assembled-illustration (2) : Club dessiné et plan, concept.
- Couches 01-05, « 11h → 14h », capitales des titres display : signatures de DESIGN.md. Heading « Comment ça marche » : voix.
- « On en parle » : résumé des avis tiers (dossier.md), sans citation inventée.
