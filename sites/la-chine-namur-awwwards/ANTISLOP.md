# Anti-slop, La Chine (Namur), awwwards (23/12/2026)

## Mesures (impeccable 4.13.20)
- Avant : 2 signalements, 0 slop, 2 distincts. Après : 2, 0 slop, 2 distincts (les deux faux positifs ci-dessous).

## Changements
- Texte : chapô du héros, 4 notes des « numéros à retenir » (redites du nom du plat), fin de la page Histoire (deux questions rhétoriques), récit familial, 404, réservation, invite du pied, méta-description.
- UI : capitales espacées (libellés du pied, des chiffres et invites téléphone) passées en casse de phrase ; `--t-xs` 12 → 13 px ; règle `.sceau__legende` inutilisée retirée.
- Mouvement : la rotation au repos du cadran et du sceau s'arrête après 5 s par page (le pointeur, le défilement tactile et le compteur les font toujours tourner).

## Signalements gardés
- `low-contrast` 1,2:1 (#f3e9d2 sur #e8d9bd) : chiffres SVG du cadran, posés sur leur disque sombre ; le détecteur lit le fond de la figure.
- `cramped-padding` « sceau » : sceau rond à texte centré (signature).

## Gardés par DA
- « Réserver, c'est un appel. », « Ici, on dit le numéro. », « La maison en trois numéros » (concept « Composer ») ; texte circulaire en capitales du sceau ; grands numéros (vrais numéros de la carte).

## Faits
- Aucune correction. Horaires, remise de 10 % et numérotation concordent avec donnees.json, dossier.md et carte.json.
