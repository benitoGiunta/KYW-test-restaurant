# Anti-slop : incorrect, awwwards (23/12/2026)

Impeccable 4.13.20 : avant 5 signalements (1 slop, 5 distincts) ; après 2 (1 slop, 2 distincts).
DA inchangée : palette, Archivo et Martian Mono, grille, concept « demi-tour ».

## Changements
- Texte (10 passages) : chutes à deux-points, triade, question rhétorique, formules creuses, note interne sur Estelle, pile technique du colophon.
- UI : libellés mono en casse de phrase sans interlettrage ; `--t-xs` 12 → 13 px ; interlettrage du CTA 0,04 → 0,01 em.
- Qualité : interligne 1,3 (baseline, titres de presse, texte 404) ; balancement de repos du Я éteint avant 5 s (reprend au geste suivant).
- Bug : un mot à Я pouvait se couper au milieu (« JOU / ЯS ») sans mouvement : `retourne.ts` rend le mot insécable.
- Faux contenu : aucun.

## Faits corrigés
- Réservation : « de 14,50 à 24,50 € la pizza » oubliait la Kidz à 8,50 € (`src/data/carte.json`, conforme à `donnees.json`).

## Gardés
- `tight-leading` 1,02 (`.manifeste__texte`) : phrase-affiche composée comme un titre display.
- `flat-type-hierarchy` (h2/h3 13 px, corps 14 px) : libellés mono ; l'échelle des titres est protégée.
- Capitales des titres et du CTA, lettres A / E de l'équipe, « à l'endroit ? » : identité.
- « Chescesake » : graphie de `donnees.json` (à signaler au restaurant).
- Horaires sans « à confirmer » alors que `donnees.json` le note : retrait décidé en CORRECTION-1, non rouvert.
