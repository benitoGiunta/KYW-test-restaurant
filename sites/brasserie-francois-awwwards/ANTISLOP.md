# Anti-slop, brasserie-francois awwwards (23/12/2026)

## Mesures (impeccable 4.13.20, total / slop / défauts distincts)
- Avant : 7 / 6 / 3. Après : 6 / 5 / 2.

## Changements
- Texte : formules « ville-lumière » et « plus prestigieux établissements » retirées, chutes à deux-points, deux titres de section, métas réservation et 404.
- UI : surtitre « Erreur 404 » retiré (mention reprise dans le chapô) ; étiquettes, nom de niveau et repère en casse de phrase ; repère 11 px porté à 13 px.
- Boucles : le câble du monte-plats ne défile qu'avec la page, rebond sinusoïdal du symbole retiré (le pointeur agit toujours).
- Qualité : la liste des saisons (dont les gibiers) reste lisible par lecteur d'écran sur bureau (le graphique est aria-hidden).

## Faits corrigés (source : data/restaurants/brasserie-francois/donnees.json, horaires)
- Dimanche : service 12 h à 15 h ajouté à côté du brunch (septembre à juin) ; « 23 h30 » corrigé en « 23 h 30 ».

## Signalements gardés
- `repeating-stripes-gradient` (×5) : câble du monte-plats, signature déclarée dans DESIGN.md.
- `low-contrast` #f3e9d6 sur #ece3d0 : faux positif, aucun élément rendu avec ce couple (mesuré au navigateur, 4 pages, 1440 et 390).
- Cotes « Étage / Salle / Terrasse » en tête de niveau : signature. Baseline « L'âme et le décor… » : texte du client.

## À signaler
- Les gibiers « saison automnale 2026 » sont encore affichés après le 21/12 ; prix du brunch adulte et adolescent à changer au 01/01/2027.
- E-mail info@ marqué « à confirmer » dans donnees.json (affiché tel quel).
