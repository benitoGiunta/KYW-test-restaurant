# Anti-slop : napoli-jambes portfolio (23/12/2026)

Impeccable 4.13.20 (total / slop / défauts distincts) : avant 168 / 7 / 18 ; après 89 / 7 / 10.

## Changements
- Texte : triade de « La maison », question « On vous livre ? », 404, chutes à deux-points (commande, étapes, note) réécrites ; mention « Horaires communiqués par le restaurant ».
- UI : libellés en casse de phrase (capitales gardées sur les titres d'affiche) ; numéros de galerie et flèches décoratives retirés.
- Mouvement : bandeau et disque ne bougent plus qu'au défilement ; lévitation du plat limitée à deux passages.
- Contraste : rouge #e3352b → #e83c30 (encre sur rouge 4,6:1) ; `--rouge-texte` #c42a21 pour le petit texte (CTA de nav, disque, survol de marque).
- Qualité : interlignage 1,3 (accroche, liste de la carte), pied KYW 13 px, « Commandez » ne se coupe plus.

## Signalements gardés
- `hard-offset-shadow` (70) : ombres dures, langage d'affiche du gabarit.
- `cream-palette` (5) : palette protégée.
- `low-contrast` :hover 1,0:1 : faux positif (fond `::before` masqué au repos, survols mesurés au navigateur).
- `low-contrast` 3,5:1 : grands textes seulement (seuil 3:1), aucun petit texte en défaut au navigateur.
- `tight-leading` 0,95 : titres display.
- `shape-assembled-illustration` : pizza en couches, signature déclarée.
- `cramped-padding` : bandeau et plan à bords francs, voulus.
- Numéros 01-05 de l'empilage et 1-3 des étapes : vraie séquence.

## Faits
Aucune correction (carte, prix, horaires, téléphone et note conformes à `data/restaurants/napoli-jambes/donnees.json`).
Les horaires divergent selon les annuaires (`horaires_note`) : ceux du site du restaurant sont conservés.
