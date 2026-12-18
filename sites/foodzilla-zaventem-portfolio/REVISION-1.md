# REVISION-1 : foodzilla-zaventem, portfolio (18/12/2026)

| id | décision | ce qui a été changé | preuve de vérification |
|---|---|---|---|
| F0-1 (le site n'existe pas, build en échec) | impossible (cause amont, pas une erreur de code) | aucun fichier de site créé | `ls sites/foodzilla-zaventem-portfolio` : ETAT.md, RAPPORT.md, REVUE-1.md seulement. `dossier.md` ligne 3 : « aucune activité de restauration identifiable. Site non développable » ; foodzilla.be est un annuaire (Waaks), `donnees.json` vide, `photos/index.json` = []. |
| F1 / F2 | aucun | | la revue n'en émet pas |

## Raison
La méthode « construire les pages manquantes » suppose un restaurant réel. Ici, tout nom, carte, horaire ou photo serait inventé, ce qui contredit `agents/lecons/commun.md` (données fictives) et le champ `preuve` de `data/restaurants.json` (rang 91 : ne pas inventer, site non développé). La revue le confirme (« Ce que je ne recommande pas »).

## Hypothèses
- Décision laissée au porteur : abandonner le slug, ou fournir un vrai restaurant puis relancer construction-1.
- Rebuild non lancé : il échouerait faute d'`astro.config.mjs`, sans rien prouver. `agents/` non modifié. Aucun serveur lancé. Site non publiable.
