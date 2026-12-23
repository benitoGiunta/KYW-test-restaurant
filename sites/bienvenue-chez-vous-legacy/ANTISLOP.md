# Anti-slop : bienvenue-chez-vous / legacy (23/12/2026)

## Mesure Impeccable 4.13.20 (dist/bienvenue-chez-vous/legacy/)
- Avant : 10 signalements (7 slop, 3 quality), 2 distincts.
- Après : 7 signalements (7 slop), 1 distinct.

## Changements
- Texte : 21 réécritures (accueil, présentation, resto, boutique, traiteur, 404, bloc de réservation, métas) :
  empilements d'adjectifs et triades, chutes à deux-points, titres formules, « N'hésitez pas », « incontournables ».
- UI : ombre dure retirée de la plaque du hero et de l'encadré Box (`--shadow-card`, supprimé ; DESIGN.md la cite
  comme jeton, pas comme signature). Bordures 2 px et filet or gardés.
- Faux contenu : aucun trouvé (pas d'avis, de statistique ni de formulaire).
- Contrôle : captures 1440 et 390 (accueil, présentation, traiteur), aucun débordement, site reconnaissable.

## Gardés
- `cream-palette` (7) : palette crème protégée (DESIGN.md).
- Flèche vermillon des « Aussi chez nous » : signature déclarée dans DESIGN.md.
- Titres avec point final, « Passionomique », citations et voix du chef : identité et texte du client.
- Liste « Depuis / Le lieu / En salle / Le chef » : section déclarée dans DESIGN.md.

## Faits
- Aucun fait modifié sur le site.
- À signaler : `donnees.json` menus 6 et 7 intervertit les noms des deux box. Le site d'origine
  (`site-actuel/textes/box-tapas.txt` : Box Bienvenue chez vous, 199 € / 174 € ; `repas-hebdo.txt` : Box Tapas,
  109 €) confirme ce que le site affiche.
- Horaires et téléphone restent « à confirmer » dans `donnees.json` (sources tierces).
