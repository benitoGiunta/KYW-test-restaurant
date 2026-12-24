# Anti-slop : Côté Meuse portfolio (23/12/2026)

## Mesure Impeccable 4.13.20
Avant : 92 signalements, 15 slop, 23 défauts distincts. Après : 33, 8 slop, 5 distincts.

## Changements
- Texte : 22 reformulations (titres, chapôs, 404, groupes, carte, histoire) ; citation Paris Match entre guillemets.
- UI : surtitres et numéros décoratifs des plats retirés, capitales espacées passées en casse de phrase, flèches retirées,
  pulsations en boucle arrêtées, étiquette « Voir » retirée des photos non cliquables.
- Faux contenu : formulaire étiqueté (champs non transmis au module) et champs non obligatoires.
- Qualité : textes à 13 px minimum, interlignage 1,3, fond de repli sombre sous les textes clairs, légende du plan lisible,
  libellé « maintenant » non rogné, nom du pied de page ajusté en mouvement réduit.

## Faits corrigés (source : data/restaurants/cote-meuse/donnees.json, horaires « heures inconnues »)
- Les heures inventées (19h à 22h, 12h à 15h, badge « Ouvert jusqu'à… ») ne s'affichent plus : « midi » / « soir »,
  « Heures communiquées par le restaurant ». Axe de la marée : matin, midi, après-midi, soir (segments schématiques).

## Signalements gardés
- cream-palette (8) : palette protégée.
- cramped-padding sections, héros, footer (23) : sections pleine largeur, le retrait est porté par `.wrap` (faux positif).
- cramped-padding plan__svg (2) : tracés volontairement jusqu'au bord du plan.
- Houle animée en continu, badges « Bon à savoir », trois mots-univers, loader : signatures de DESIGN.md.
- Mot du chef (« passionné ») et baseline : texte du client. Citations Paris Match : presse, non retouchées.
