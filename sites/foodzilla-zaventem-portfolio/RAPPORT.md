# RAPPORT : foodzilla-zaventem, portfolio, construction-3 (QA, 18/12/2026)

## QA : sans objet
- Le dossier du site ne contient que ETAT.md et ce rapport : ni `src/`, ni `package.json`, ni `dist/foodzilla-zaventem/portfolio/`. Aucun `QA-build.md` (l'agent captures n'avait rien à shooter).
- Aucune correction, aucun rebuild, aucune capture, aucun serveur lancé. Aucun build à faire passer : il n'y a pas de site.
- Cause (phases 1 et 2) : le dossier de recherche conclut à l'absence d'activité de restauration identifiable (foodzilla.be = annuaire de plats à emporter ; BCE 0769648973 en faillite ouverte le 20/05/2025). Construire obligerait à inventer nom, carte, histoire, photos.

## Placeholders
- Sans objet (aucune page). Toutes les données du restaurant (nom, adresse, carte, horaires, photos, contacts, avis) manquent : `donnees.json` est vide.

## Décision requise du porteur
- Abandonner le slug, ou fournir un vrai restaurant (nom, adresse, carte, photos), puis relancer construction-1.
