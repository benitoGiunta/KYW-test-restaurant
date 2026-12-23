# Anti-slop, pizzeria-treviglio legacy (23/12/2026)

Impeccable 4.13.20 : avant 5 signalements (0 slop, 5 distincts) ; après 4 signalements (0 slop, 4 distincts).

## Changements
- Carte (`src/data/carte.json`) : 36 descriptions débarrassées des tics (« Savourez », « irrésistible », « à la perfection », « explosion de saveurs »…). Noms, prix et ingrédients conservés.
- Accueil, à propos, contact : « véritable four à bois », la phrase sur la « passion », la répétition de « four à bois » et le deux-points de relance retirés.
- Formulaire : mention visible avant saisie qu'il n'envoie rien.
- Pied : note technique « vignettes de 300 px agrandies » retirée.
- Qualité : interlignage du texte mis en avant porté de 1,08 à 1,3.

## Fait corrigé
- Lien Itinéraire : les coordonnées du site (50.45969, 4.84142, reprises du site actuel) s'écartaient de `donnees.json` geo (50.4605329, 4.7977141). Le lien cherche désormais le nom et l'adresse de `donnees.json`.

## Gardés
- Numéros 01 à 06 de l'index : signature déclarée dans DESIGN.md.
- `undersized-ui-text` 9,6 px (Antipasti…) : faux positif, mesuré au navigateur à 14 px (accueil) et 19 à 31 px (carte).
- Avis repris mot pour mot (texte de clients), devise, fond lie-de-vin, or, polices.
- Mention du pied KYW en 12 px : paquet commun, hors périmètre.
