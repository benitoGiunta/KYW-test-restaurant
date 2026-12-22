# Critique des directions · Entreprises générales · tour 4 (22/12/2026)

**Verdict global : A_REPRENDRE** · 14 OK · 1 A_REPRENDRE (d04) · 0 A_REMPLACER.

Historique : tour 1 · A_REPRENDRE (1 OK, 14 A_REPRENDRE, 0 A_REMPLACER). Tour 2 · A_REPRENDRE (6 OK, 9 A_REPRENDRE, 0 A_REMPLACER). Tour 3 · A_REPRENDRE (10 OK, 5 A_REPRENDRE, 0 A_REMPLACER).

Les 5 reprises du tour 3 sont faites (d01, d04, d05, d10, d15). Il reste un défaut dans d04 : sa nouvelle règle de phases fait publier « finitions » sur un gros œuvre. La correction tient en une phrase, rien n'est à repenser.

## Diversité (recalculée depuis `directions.json`)

- Règle 1 (P, T, S, M, verbe) : 105 paires, 67 sans code commun, 38 à un seul, aucune à deux.
- Règle 2 : 12 valeurs de S, 6 claires (P1, P2), 4 sombres ou évolutives (P3, P4). Conforme.
- Règle 3 : V2 principal 6 fois, V5 5 fois. Règle 4 : chaque segment a au moins 4 directions ; G1 3, G2 7, G3 5. Conforme.
- Règle 5, planche des 15 étalons en vignettes de 320 px : seuls d01 et d02 (dwell, même fond olive) se confondent. Leurs heros décrits se séparent (coupe au trait à gauche contre colonne de questions).
- Niveau : les 15 étalons sont entre 7,5 et 7,8. Aucun `A_REMPLACER`.

## Verdicts

| Id | Verdict | Preuve principale |
| --- | --- | --- |
| d01-coupe-de-mur | OK (réserve) | `#ECE8E0` sur terre 14,69:1, muted 4,98:1 ; coupe à gauche, plus la composition de dwell ; « résistance, durée » retirées |
| d02-questions-franches | OK | Inchangé |
| d03-nom-du-patron | OK (réserve) | Inchangé |
| d04-registre-des-chantiers | A_REPRENDRE | Règle « sinon finitions » : `annexe-03/04` n'ont aucune menuiserie ni finition |
| d05-parcelle-aux-cles | OK (réserve) | « La maison à la baie cintrée » : `neuf-01` et `neuf-08` du même album, aucun « livré » |
| d06-projet-en-quatre-questions | OK | Inchangé |
| d07-pierre-du-pays | OK (réserve) | Inchangé |
| d08-piece-par-piece | OK (réserve) | Inchangé |
| d09-agrandir-a-la-main | OK | Inchangé |
| d10-deux-etats | OK (réserve) | « Façade et menuiseries posées » ; paire en portraits au ratio natif, pignon entier |
| d11-carnet-de-chantier | OK (réserve) | Inchangé |
| d12-maison-thermique | OK (réserve) | Inchangé |
| d13-appareil-de-briques | OK (réserve) | Inchangé |
| d14-regles-de-chantier | OK (réserve) | Inchangé |
| d15-maison-par-maison | OK (réserve) | Recadrage 4:5 de `neuf-01` vérifié (arche entière) ; `sanitaire-07` retirée ; plus d'élément partagé |

## Reprise

| # | Id | Quoi changer | Pourquoi |
| --- | --- | --- | --- |
| 1 | d04 | Dans `donnees_exemple_necessaires` (et `risques`), remplacer « sinon finitions » par une liste par réalisation : annexe en brique foncée = « gros œuvre » seul ; « finitions » seulement si une photo montre menuiseries posées, revêtement ou abords finis ; « Avant travaux » (`transformation-01`) n'est pas une phase « gros œuvre » | `annexe-02/03/04` montrent des baies vides et de la terre nue ; `annexe-03/04` (`avant: false`, sujet sans « gros œuvre ») donneraient « gros œuvre → finitions » sur la deuxième ligne du registre, qui est la signature. `donnees.json` dit : « Gros œuvre en blocs et acier, parement en brique foncée » |

## Réserves des OK (à traiter à la construction, sans nouveau tour)

- **d01** : à la mi-bascule terre vers chaux, aucune encre n'est sûre (à 50 % : clair 3,25:1, encre 4,66:1, et moins pour l'encre juste avant). Faire une bascule franche, ou deux zones (terre en bas, chaux en haut, comme dans `concept.screenshot`) avec chacune son encre.
- **d03** : `concept.screenshot` montre une feuille « Services » à moitié dépliée à l'accueil, alors que le dépliage n'a lieu qu'à la navigation. L'accueil au repos est le cartouche seul.
- **d05** : `garage-piscine-02` fait 309 x 550 px : ne pas l'agrandir dans l'étape « fondations ».
- **d07** : retirer `transformation-03` (849 px) des photos plein cadre ; pour la case « Pierre bleue », préférer `exterieur-05` à `neuf-03`.
- **d08** : ouvrir l'enfilade sur `neuf-08` (le photographe est visible dans le miroir de `sanitaire-06`). N'allumer « Toiture, isolation et façade » que si le travail se voit.
- **d10** : `transformation-01` et `03` sont prises sous des angles différents : garder la mention « paire à confirmer » visible à l'écran, pas seulement dans les risques.
- **d11** : pas de « mot du fondateur » à la première personne, aucune citation n'existe.
- **d12** : légender `annexe-01` « toit plat », pas « EPDM ».
- **d13** : sur mobile, une brique photo par rang (175 x 88 px est illisible).
- **d14** : « Devis gratuit » ne prouve pas la « Transparence du devis à la fin de chantier » : laisser la règle nue ou marquer la preuve illustrative. La colonne « commune » serait vide.
- **d15** : « texte, grande photo, vignettes » reprend l'ordre de l'étalon koto : placer les vignettes sous le texte ou inverser les colonnes.

## Suite du tour 4 (orchestrateur, 22/12/2026)

Reprise n° 1 appliquée à la main dans `directions.json` (d04 : phase lue photo par photo, plus de « sinon finitions », « avant travaux » hors phases). Les 15 directions sont retenues pour la construction.
