# Anti-slop : dumont-bouge portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20)
Avant : 13 signalements, 2 slop, 6 distincts. Après : 13, 2 slop, 6 distincts (tous gardés ; les tells corrigés sont hors détecteur).

## Changements
- Texte : accroches brunch, carte, 404 et formulaire sans chutes à deux-points ni question ; citation « La maison » sans « bien plus que » ni « passionnés » ; 4 liens « Voir la carte » nommés par destination.
- UI : surtitres retirés (brunch, carte, maison, 404, réservation), flèches décoratives retirées, pastille Dagobert en phrase, cartes métiers en liste à filets, capitales des titres de familles retirées.
- Faux contenu : formulaire étiqueté (rien n'est transmis), champs non obligatoires, bouton « Ouvrir le formulaire de réservation ».
- Qualité : pulsations limitées à moins de 5 s, focus visible des champs, --t-xs et frise à 13 px, badge d'en-tête non tronqué à 390 px.

## Signalements gardés
- cream-palette : palette protégée (aube).
- cramped-padding « footer » : nom géant du gabarit, faux positif.
- all-caps-body (2) : titres courbés des médaillons, signature du gabarit, aria-hidden.
- tight-leading (1,10 et 0,95) : titres en police display.

## Faits
- Formule Français : ajout de « ou froide » et « jus d'orange frais » (site-actuel/embeds/menu.html:286, carte de donnees.json).
- À trancher : donnees.json donne aussi la formule Dumont à 13,50 € (bloc menus) contre 13,80 € (carte et embed) ; 13,80 € gardé.
