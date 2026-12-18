# REVISION-2 · foodzilla-zaventem · legacy (18/12/2026)

Révision ciblée de REVUE-2 (F0 = 1, F1 = 0, F2 = 0).

| id | décision | ce qui a été changé | preuve de vérification |
|---|---|---|---|
| F0-1 Livrable absent | impossible | rien (aucun fichier de site créé) | `data/restaurants/foodzilla-zaventem/dossier.md` l. 3 : « aucune activité de restauration identifiable. Site non développable » ; l. 21-22 « Matière à site : Aucune » ; `ls sites/foodzilla-zaventem-legacy` = notes seulement ; `dist/foodzilla-zaventem` absent |
| F1, F2 | sans objet | néant | REVUE-2 : 0 finding |

Hypothèses : construire un site fictif contredirait la règle « ne pas inventer » (champ `preuve` de data/restaurants.json) ; l'orchestrateur exclut la variante de la publication et de `dist/index.html`. Pas de build, serveur ni capture (rien à vérifier). Verdict : non publiable. Reprise possible seulement après une recherche client établissant une activité de restauration réelle.
