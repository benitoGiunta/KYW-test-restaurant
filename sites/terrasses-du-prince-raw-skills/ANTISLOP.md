# Anti-slop : Les Terrasses du Prince, raw-skills (30/12/2026)

## Mesure Impeccable 4.13.20 (total / slop / défauts distincts)
- Avant : 12 / 10 / 8 (quality 2).
- Après : 6 / 5 / 2 (quality 1).

## Changements
- UI : 5 surtitres au-dessus des h1 retirés (accueil, maison, carte, infos, 404) ; capitales espacées retirées (`.surtitre`, en-têtes des horaires) ; interligne des noms d'étiquettes 1,15 → 1,3.
- Faits déplacés depuis les surtitres : « Brasserie contemporaine » devant l'adresse (accueil), « à l'entrée de Gembloux » dans le chapô (maison), « Erreur 404 » dans le chapô (404).
- Texte : « trois façons de déjeuner », « ceux qui s'y sont attablés », « ce midi ou ce soir », « le tartare vous attend », triades des chapôs maison et carte, « se sont attablés », chute à deux-points sur la carte et ses fournisseurs, jeu de mots de la 404.
- Chapô maison : noms des deux exploitants et « 2021 », d'après `data/restaurants/terrasses-du-prince/donnees.json` (`histoire`).
- Faux contenu : aucun trouvé. Flèches déjà en SVG, aucune boucle.

## Signalements gardés
- `cream-palette` (5, une par page) : palette du lieu déclarée dans DESIGN.md (DA protégée).
- `cramped-padding` sur `.mur` (1) : scène à fond perdu voulue, les lés touchent les bords ; le texte a son retrait.

## Gardé par choix (signature ou identité)
- « Posée lé après lé », « Ce pan de mur n'existe pas », « Venez voir le mur de près » : concept du papier peint.
- Boutons en arche, étiquettes, lés, frise : composants du système.

## Contrôles
- `verifier-livraison.mjs` OK ; débordement nul sur 5 pages à 1440 et 390 → 800 → 390 ; captures relues (bureau et mobile).
- DESIGN.md (R10) cite encore le « surtitre » dans l'entrée animée : il n'existe plus sur l'accueil.
