# REVUE-1 : foodzilla-zaventem, portfolio, passe 1 (18/12/2026)

## Verdict : BLOQUANT (F0 = 1, F1 = 0, F2 = 0). Aucun site à relire.

## Constats vérifiés
- `sites/foodzilla-zaventem-portfolio/` ne contient que `ETAT.md` et `RAPPORT.md` : ni `src/`, ni `astro.config.mjs`, ni `package.json`.
- `scripts/q.sh relecteur-build node scripts/build-site.mjs sites/foodzilla-zaventem-portfolio` : exit 1, « Pas de astro.config.mjs dans … » (journal `.logs/relecteur-build.log`).
- `dist/foodzilla-zaventem/` n'existe pas ; aucun `QA-revue1.md` ni planche (contrairement à l'énoncé de la tâche) ; l'agent captures n'avait rien à shooter.
- Aucun serveur lancé, aucune capture, rien modifié hors ce fichier.

## Findings
- **F0-1 (bloquant) : le build échoue parce que le site n'existe pas.** Cause amont, volontaire et justifiée : le dossier de recherche (`data/restaurants/foodzilla-zaventem/dossier.md`, ligne 3) conclut « aucune activité de restauration identifiable. Site non développable » (foodzilla.be est un annuaire de plats à emporter édité par Waaks ; BCE 0769648973 « Saveur Racine Brasill » en faillite ouverte le 20/05/2025). `donnees.json` est vide (carte, horaires, histoire, téléphone, e-mail, avis, photos : null ou []) et `photos/index.json` = [].
- Le champ `preuve` de `data/restaurants.json` (rang 91) prévoit ce cas : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ». Les ETAT/RAPPORT des phases 1 à 3 sont cohérents avec cela.
- Aucune revue de texte (section B) ni fonctionnelle (section C) n'est possible : rien à comparer au dossier, rien à capturer. Aucun finding T-faux, T-invente, F1 ou F2 ne peut être émis sans inventer.

## Ce que je ne recommande pas
- Corriger ou « débloquer » en construisant un site sur des données inventées (nom, carte, photos) : contraire aux règles de données fictives de `agents/lecons/commun.md` (ligne 19) et au champ `preuve`.

## Décision requise du porteur
- Abandonner le slug `foodzilla-zaventem` (retirer les variantes de la liste des sites attendus), ou fournir un vrai restaurant (nom, adresse, carte, photos) puis relancer construction-1.

## Hypothèses
- L'énoncé annonçait `QA-revue1.md` et des planches « déjà faits » ; ils n'existent pas, ce qui est cohérent avec l'absence de site. Je n'ai pas cherché à les régénérer.
- Phase de test : `agents/` non modifié.
