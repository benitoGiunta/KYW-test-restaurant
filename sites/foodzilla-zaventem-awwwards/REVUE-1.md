# Revue awwwards · Foodzilla (Zaventem) · passe 1
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : sans objet, aucun site n'existe (ni `src/`, ni `DESIGN.md`, ni `dist/foodzilla-zaventem/awwwards/`).

## Constat de départ
- Le dossier du site ne contient que `ETAT.md` et `RAPPORT.md` (construction 1 à 3 : « site NON construit »).
- `QA-revue1.md` annoncé par la consigne est absent ; aucun `.shots*`, aucune planche, aucun `summary.json`. Rien à lire ni à photographier.
- `dist/foodzilla-zaventem/` n'existe pas : le build (§ A du prompt) ne peut pas réussir, ce qui est un F0 par définition du prompt.
- Cause amont : `data/restaurants/foodzilla-zaventem/donnees.json` ligne 61 `activite_restauration: false` (carte, horaires, téléphone, e-mail, photos vides) ; foodzilla.be est un annuaire de plats à emporter, la société BCE 0769648973 est en faillite depuis le 20/05/2025 ; `data/restaurants.json` (champ preuve) impose de ne pas développer.

## Scores /10
Non attribués : rien à noter (design, usabilité, créativité, contenu, technique). Inventer un score serait une fausse mesure.

## Findings
- **F0-1 · Site absent / build impossible** · preuve : `ls sites/foodzilla-zaventem-awwwards/` = ETAT.md, RAPPORT.md ; `ls dist/foodzilla-zaventem` : introuvable · correction attendue : aucune au niveau du site. Il faut d'abord qu'une recherche client établisse un vrai restaurant (nom, carte, contact, photos). Sinon, clore la variante.
- **F0-2 · Aucune donnée client exploitable (T-invente certain si on construisait)** · preuve : `donnees.json` : `activite_restauration: false`, `manques: site non développable` · correction attendue : ne pas développer ; toute carte, histoire ou réservation serait fictive (règle « ne pas inventer »).
- **Orchestration (hors site)** : la passe de revue a été lancée sur une variante déjà déclarée « non construite » par ETAT.md ; le workflow devrait arrêter le pipeline (construction, captures, revue, correction, publication) dès qu'ETAT.md porte « site NON construit ».

Totaux : F0 = 2, F1 = 0, F2 = 0, F3 = 0 (contrôles B et C non exécutables).

## Ce qui est bien
- La décision de ne pas construire est cohérente avec le champ preuve de `data/restaurants.json` et avec la règle de non-invention ; aucune donnée fictive n'a été publiée.
- ETAT.md et RAPPORT.md sont clairs et concordants sur les trois phases.
- Aucun commit sur `agents/`, aucun serveur lancé (pas de PID à arrêter).

## Hypothèses
- Je n'ai pas relancé de shoot ni de build : sans source, la commande échouerait sans rien apprendre.
