# Anti-slop : el-greco legacy (23/12/2026)

## Mesures (impeccable@4.13.20 detect, dist/el-greco/legacy)
| | total | slop | distincts |
|---|---|---|---|
| avant | 15 | 15 | 3 |
| après | 15 | 15 | 3 |

## DA protégée
Papier avoine, encre chaude, bleu encre ; Bodoni Moda, Geist, Geist Mono ; index de prix au premier écran ; repères sur « Saveurs grecques ».

## Changements
- Texte : récit « Depuis 1986 » débarrassé de ses formules (« passion et fierté », « bien plus que des recettes », « héritage riche et précieux »), titres et chapeaux raccourcis (accueil, histoire, boissons).
- Faux contenu : « le restaurant vous rappelle » retiré (rien n'est envoyé) ; le formulaire le dit, bouton « Vérifier la demande ». Cela revient sur CORRECTION-1 point 2.
- UI : bandeau de réservation, adresse e-mail affichée en lien.
- Qualité : libellés des boutons recentrés (accueil « Réserver une table », contact « Appeler le restaurant ») : la règle `.lieu a, .contact a` écrasait `.btn`.

## Signalements gardés
- `overused-font` Geist (6) et Geist Mono (3) : polices de la DA.
- `cream-palette` (6) : palette protégée (thème Specimen, DESIGN.md).

## Faits
- Aucun corrigé. Horaires (et JSON-LD) toujours « à confirmer » dans donnees.json : à valider avec le client.
