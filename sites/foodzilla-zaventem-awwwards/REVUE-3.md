# Revue awwwards · Foodzilla (Zaventem) · passe 3
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : sans objet, aucun site n'existe (ni `src/`, ni `DESIGN.md`, ni `dist/foodzilla-zaventem/awwwards/`).

## Vérification de REVISION-2.md (18/12/2026)
| id | correction annoncée | vérifié | résultat |
|---|---|---|---|
| F0-1 Site absent / build impossible | « impossible », aucun changement | `ls sites/foodzilla-zaventem-awwwards/` = ETAT, RAPPORT, REVISION-1, REVISION-2, REVUE-1, REVUE-2 (ni `src/`, ni `.shots/`, ni `DESIGN.md`) ; `ls dist/` : aucun dossier `foodzilla-zaventem` | non corrigé, l'impossibilité est confirmée |
| F0-2 Aucune donnée client exploitable | « impossible », aucun changement | `donnees.json` l.61 `activite_restauration: false`, l.62 `statut_bce` (faillite depuis le 20/05/2025, aucune activité), l.63-65 `manques` « Aucun restaurant Foodzilla identifiable : site non développable » ; `data/restaurants/foodzilla-zaventem/` inchangé depuis 09:36 (aucune donnée nouvelle) | non corrigé, l'impossibilité est confirmée |

Les totaux de REVISION-2 (0 corrigé, 0 refusé, 2 impossibles) sont exacts. Construire quoi que ce soit obligerait à inventer carte, contact, photos, histoire (T-invente). Aucune régression : `git status` ne montre aucune modification dans `agents/` ni `gabarits/`, `dist/` ne contient rien pour ce restaurant.

## Constat de départ
- `QA-revue3.md` annoncé par la consigne est absent, comme les planches et `summary.json` : l'agent « captures » n'avait rien à photographier.
- Build (§ A), serveur, shoot, audit : non lancés (pas de source). Aucun PID à arrêter.
- Contrôles B (texte, faits, mention, noindex) et C (fonctionnel, axe, performance, slop) non exécutables.

## Scores /10
Non attribués : rien à noter (design, usabilité, créativité, contenu, technique). Un score serait une fausse mesure.

## Findings
- **F0-1 · Site absent / build impossible** (reste ouvert) · preuve : listing du dossier, `dist/` sans `foodzilla-zaventem` · correction attendue : aucune au niveau du site ; une recherche client doit d'abord établir un vrai restaurant (nom, carte, contact, photos), sinon clore la variante.
- **F0-2 · Aucune donnée client exploitable** (reste ouvert) · preuve : `donnees.json` l.61-65 · correction attendue : ne pas développer.
- **Orchestration (hors site, signalé aux passes 1 et 2)** : une troisième passe de revue a encore été lancée alors que ETAT.md, RAPPORT.md et deux REVISION portent « site non construit / impossible ». Le workflow devrait stopper construction, captures, revue, révision et publication dès ce marqueur et clore la variante.

Totaux : F0 = 2, F1 = 0, F2 = 0, F3 = 0.

## Ce qui est bien
- La décision de ne pas construire respecte le champ preuve de `data/restaurants.json` et la règle de non-invention : aucune donnée fictive n'existe.
- REVISION-1 et REVISION-2 sont honnêtes et sourcées, sans correction cosmétique de façade.
- Aucune publication, `dist/`, `agents/` et `gabarits/` inchangés.

## Hypothèses
- Aucune donnée nouvelle depuis la passe 2 (dossier client inchangé depuis 09:36, aucune recherche relancée).
- Aucune publication à faire.
