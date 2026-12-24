# Anti-slop : Chez Rouge, awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 5 | 5 | 1 |
| après | 5 | 5 | 1 |

## Changements
- Texte : titres « Trois plats de la carte » et « Réservez votre table » (au lieu d'une formule et d'une question) ; méta-descriptions, salle, intro de carte et 404 réécrites.
- Texte : doublons retirés (comptage des plats dans l'intro de carte, liste de la salle dans Histoire, seuil de 14 personnes répété).
- UI : bouton « Menu » en casse de phrase, sans capitales espacées.
- Mouvement : la ligne de rue et la respiration du panneau s'arrêtent 2,5 s après l'intro (moins de 5 s en tout) ; ensuite la rue n'avance qu'au défilement, panneau allumé. Remplace le « repos » sans fin de DESIGN.md.

## Gardé
- `repeating-stripes-gradient` (5 pages, 1 défaut) : ligne de sol pointillée (signature, DESIGN.md) et hachures des jours sans cuisine (état réel).
- Ligne « Namur / Rue Saint-Jean 7 » au-dessus du titre : composition de l'affiche.
- Titres en capitales Big Shoulders : typographie de la DA.
- « Ce trait ne mène nulle part » (404) et « La cuisine est dans la salle » : concept.

## Faits corrigés
- Méta de la carte : « de 10 à 28 euros » devient « de 9 à 28 euros » (croquette, 1 pièce 9 €, donnees.json).

## Vérifications
- Build ; captures 1440 et 390 (accueil, carte, réservation, 404) : aucun débordement, aucune erreur JS, écran immobile au repos.
