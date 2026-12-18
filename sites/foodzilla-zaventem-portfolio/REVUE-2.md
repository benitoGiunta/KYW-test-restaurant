# Revue portfolio · Foodzilla (Zaventem) · passe 2 (18/12/2026)
Verdict : BLOQUANT
Lecture en une ligne de l'idée du site : sans objet, aucun site n'existe (ni source, ni build, ni capture).
Scores /10 : non notés (rien à noter ; une note sans site serait inventée).

## Vérification de REVISION-1
| Correction annoncée | Vérifié | Preuve |
|---|---|---|
| F0-1 : décision « impossible », aucun fichier de site créé | Confirmé | `ls sites/foodzilla-zaventem-portfolio` : ETAT.md, RAPPORT.md, REVISION-1.md, REVUE-1.md seulement. Pas de `src/`, `package.json` ni `astro.config.mjs`. |
| Rebuild non lancé car il échouerait | Confirmé | `scripts/q.sh relecteur-build2 node scripts/build-site.mjs sites/foodzilla-zaventem-portfolio` : exit 1, « Pas de astro.config.mjs dans … » (journal `.logs/relecteur-build2.log`). |
| Cause amont : dossier « Site non développable » | Confirmé | `data/restaurants/foodzilla-zaventem/dossier.md` l. 3 ; `donnees.json` : nom « Foodzilla », adresse Imperiastraat 8 1930 Zaventem, tout le reste null ; `photos/index.json` = []. |
| `dist/foodzilla-zaventem/` absent | Confirmé | `ls dist/foodzilla-zaventem` : inexistant. |
| `QA-revue2.md` et planches annoncés par l'énoncé | Absents | Aucun `QA*` dans le dossier du site : l'agent captures n'avait rien à shooter. Je n'ai rien régénéré. |

## Findings
- **F0-1 (bloquant, inchangé depuis la passe 1) : le livrable est absent, le build échoue.** La révision n'a pas pu le corriger et ne le devait pas : construire reviendrait à inventer nom, carte, horaires et photos (contraire à `agents/lecons/commun.md` l. 19). Rien à corriger côté code.
- F1 : 0. F2 : 0. F3 : 0. Aucun finding T-faux ou T-invente n'est émissible faute de contenu publié. Revue de texte (§ B) et fonctionnelle (§ C) : sans objet.

## Ce qui est bien
- Le slug n'a pas été comblé par des données inventées : `donnees.json` et `photos/index.json` restent vides.
- REVISION-1 est honnête et sa décision est étayée par des preuves vérifiables.
- Les ETAT et RAPPORT des phases précédentes sont cohérents entre eux.

## Décision requise du porteur (inchangée)
Abandonner le slug `foodzilla-zaventem` (le retirer de la liste des sites attendus, la publication ne doit rien contenir pour ce slug), ou fournir un vrai restaurant (nom, adresse, carte, photos) et relancer construction-1. Il n'y a pas de passe 3 utile avant cette décision.

## Hypothèses
- Phase de test : `agents/` non modifié. Aucun serveur lancé (donc aucun PID à tuer). Aucune capture.
