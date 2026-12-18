# ETAT : foodzilla-zaventem, portfolio, construction-1 (18/12/2026)

## Décision : site NON construit (volontairement)
Le dossier de recherche (`data/restaurants/foodzilla-zaventem/dossier.md`) conclut : aucune activité de restauration identifiable.
- foodzilla.be est un annuaire de plats à emporter (éditeur Waaks), pas un restaurant.
- BCE 0769648973 « Saveur Racine Brasill » : faillite ouverte le 20/05/2025, aucune activité enregistrée, aucune coordonnée.
- `donnees.json` : carte, horaires, histoire, photos, téléphone, e-mail, avis tous vides ; `photos/index.json` = [].
- `data/restaurants.json` (rang 91, champ `preuve`) : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ».

Construire ici obligerait à inventer nom, carte, histoire et photos : contraire à la règle des données fictives (commun.md).

## Fait
- Lecture de sobriete.md, variante-portfolio.md, lecons communes et construction, dossier, donnees.json, fiches des gabarits.
- Aucun gabarit copié, `gabarits/UTILISATION.md` non modifié, aucun build, aucun serveur lancé.

## Reste
- Décision du porteur : abandonner ce slug, ou fournir un vrai restaurant (nom, adresse, carte, photos) avant toute construction. Si un restaurant réel est identifié, relancer la passe construction-1.

## Hypothèses
- Le dossier daté du 18/12/2026 est complet et à jour ; pas de recherche complémentaire (hors rôle).

# ETAT : construction-2 (phase 2, 18/12/2026) : sans objet
- Constat : `sites/foodzilla-zaventem-portfolio/` ne contient que ETAT.md (ni `src/`, ni DESIGN.md, ni package.json). La phase 1 n'a rien construit, volontairement ; la conclusion du dossier (aucune activité de restauration identifiable, faillite ouverte, annuaire Waaks) est confirmée (`dossier.md` ligne 3).
- Fait : rien à animer ni à finir. Aucun gabarit copié, aucun build, aucun serveur, `agents/` et `gabarits/` intacts. Pas de build à faire passer : il n'y a pas de site.
- Reste : décision du porteur (abandonner le slug, ou fournir un vrai restaurant) avant toute relance de construction-1.
- Hypothèse : construire sur des données inventées (nom, carte, photos) violerait la règle des données fictives (commun.md) ; l'agent captures n'a rien à shooter.

# ETAT : construction-3 (phase 3 QA, 18/12/2026) : sans objet
- Constat : toujours aucun site ni QA-build.md. Rien corrigé, rien rebuildé, aucun serveur. RAPPORT.md écrit (QA sans objet, placeholders : tout manque).
- Reste : décision du porteur (abandon ou vrai restaurant) avant relance de construction-1.
