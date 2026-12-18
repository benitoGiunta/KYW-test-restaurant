# Revue portfolio · Foodzilla (Zaventem) · passe 3 (18/12/2026)
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site : sans objet, aucun site n'existe (ni source, ni build, ni capture).
Scores /10 : non notés (une note sans site serait inventée).

## Vérification de REVISION-2
| Correction annoncée | Vérifié | Preuve |
|---|---|---|
| F0-1 : « impossible », aucun fichier modifié ni créé | Confirmé | `ls sites/foodzilla-zaventem-portfolio` : ETAT, RAPPORT, REVISION-1/2, REVUE-1/2 seulement ; ni `src/`, ni `package.json`, ni `astro.config.mjs`. |
| Rebuild non lancé car il échouerait | Confirmé | `scripts/q.sh relecteur-build3 node scripts/build-site.mjs sites/foodzilla-zaventem-portfolio` : exit 1, « Pas de astro.config.mjs » (`.logs/relecteur-build3.log`). |
| Cause amont : dossier « Site non développable » | Confirmé | `dossier.md` l. 3 : foodzilla.be est un annuaire de livraison ; l'adresse Imperiastraat 8 relève d'une SNC en faillite depuis le 20/05/2025 sans activité enregistrée ; `photos/index.json` = `[]`, `photos/` vide. |
| `dist/foodzilla-zaventem/` absent | Confirmé | `ls dist/foodzilla-zaventem` : inexistant. |
| QA-revue3.md et planches annoncés par l'énoncé | Absents | Aucun `QA*` dans le dossier, aucun `.shots*` pour ce slug : rien à shooter. Rien régénéré, aucun serveur lancé (pas de PID). |

## Findings
- **F0-1 (bloquant, inchangé depuis la passe 1) : livrable absent, build en échec.** Rien à corriger dans le code : construire obligerait à inventer nom de plat, carte, horaires, photos (`agents/lecons/commun.md` l. 19). Aucune correction de la révision n'est contestée.
- F1 : 0. F2 : 0. F3 : 0. Revues de texte (§ B) et fonctionnelle (§ C) sans objet : aucun contenu publié, donc aucun T-faux ni T-invente émissible.

## Ce qui est bien
- Le slug n'a pas été comblé par des données inventées (`donnees.json` et `photos/index.json` vides).
- REVISION-1 et REVISION-2 sont honnêtes et leurs preuves se recontrôlent.
- Aucune publication ne contient ce slug (`dist/foodzilla-zaventem` absent).

## Décision requise du porteur (inchangée, 3e passe)
Retirer `foodzilla-zaventem` de la liste des sites attendus (entrée `data/restaurants.json` l. 1919) et clore le lot sans publication pour ce slug, ou fournir un vrai restaurant (nom, adresse, carte, photos) et relancer la construction. Une passe 4 n'apporterait rien avant cette décision.

## Hypothèses
Phase de test : `agents/` non modifié ; aucune leçon structurelle nouvelle (pas de fichier lecons-proposees créé).
