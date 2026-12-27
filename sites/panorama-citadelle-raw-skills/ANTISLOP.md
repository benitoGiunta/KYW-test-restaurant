# Anti-slop : panorama-citadelle, raw-skills (27/12/2026)

## Mesures Impeccable 4.13.20 (dist/panorama-citadelle/raw-skills/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 24 | 20 | 4 | 12 |
| Après | 17 | 14 | 3 | 5 |

## Changements
- UI : 7 surtitres retirés (accueil, lieu x3, carte, infos, 404). Le chef, seul fait porté par celui de la carte, passe dans le chapô.
- UI : libellés en casse de phrase (horaires, groupes, terrasse, réserver, rubriques), à 17 px (niveau existant de l'échelle).
- Contraste : le seul signalement (3,8:1, surtitre du héros) disparaît avec le surtitre.
- Texte : titres-slogans et question rhétorique remplacés (accueil, carte, 404), « Découvrir le lieu » devient « Voir la salle et la terrasse », « On en a parlé » devient « Dans la presse ».
- Horaires : « (horaires à confirmer) » devient « Confirmez l'horaire par téléphone au moment de réserver » (sources contradictoires, donnees.json « horaires »).
- Faux contenu : aucun repéré.

## Signalements gardés
- `cream-palette` (5) : gravier #E9E4D8, palette du lieu déclarée au DESIGN.md.
- `dark-glow` (9) : ampoules des guirlandes, signature du concept.
- `cramped-padding` (3) : fil de guirlande posé en haut de section (voulu) et plan SVG ; faux positifs.
- Flèches ↗ : gardées, elles indiquent un lien externe.
- « Une expérience culinaire au sommet de la Citadelle » : accroche du client (baseline de donnees.json), voix gardée.

## Contrôle
Build OK. Captures 1440 et 390 en mouvement réduit (accueil, lieu, infos ; carte et 404 en 1440) : aucun débordement horizontal signalé, site reconnaissable.
