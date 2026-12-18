# Revue legacy · Foodzilla (foodzilla-zaventem) · passe 1
Verdict : BLOQUANT

Lecture en une ligne de l'idée du site : sans objet, il n'y a aucun site à lire (pas de paquet Astro, pas de `dist/`, pas de capture).

## Constat de départ (preuves)
- `sites/foodzilla-zaventem-legacy/` ne contient que `ETAT.md` et `RAPPORT.md` : ni `package.json`, ni `src/`, ni `DESIGN.md`, ni `comp.md`.
- `dist/foodzilla-zaventem/` n'existe pas (`ls dist | grep -i food` ne renvoie que `oh-happy-food`, autre restaurant).
- `QA-revue1.md` absent, aucun `.shots/` pour ce slug : l'agent « captures » n'avait rien à capturer.
- `ETAT.md` (phases 1, 2, 3 du 18/12/2026) et `RAPPORT.md` : site volontairement non construit, QA sans objet.
- Cause confirmée à la source : `data/restaurants/foodzilla-zaventem/dossier.md` § Matière à site = « Aucune (rien de vrai et spécifique sur un restaurant) » ; `donnees.json` : téléphone, e-mail, carte, horaires, photos nuls ; `data/restaurants.json` (champ `preuve`) : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ». Foodzilla.be est un annuaire de plats à emporter, la société BCE 0769648973 est en faillite depuis le 20/05/2025.
- Aucun serveur lancé, aucun build, aucun shoot : rien à mesurer, aucun PID à arrêter.

## Scores /10
Non notés : pas de livrable. Design, usabilité, créativité, contenu, technique : sans objet (0 pièce à juger ; une note serait inventée).

## Findings
- **F0-1 · Livrable absent** · `sites/foodzilla-zaventem-legacy/` (aucun `package.json` ni `src/`) · preuve : `ls`, absence de `dist/foodzilla-zaventem/` · le build de l'étape A ne peut pas réussir, donc finding bloquant F0 selon le prompt. Correction attendue : aucune correction de site possible ; la publication est interdite tant qu'une recherche client n'a pas établi une activité de restauration réelle (nom, carte, contact, photos), puis une reprise de la phase 1.
- Aucun autre finding : texte, fonctionnel, accessibilité, performance, SEO non évaluables.

Décompte : F0 = 1, F1 = 0, F2 = 0, F3 = 0.

## Appréciation de la décision de non-construction
La décision des phases 1 à 3 est juste : un site legacy complet serait entièrement fictif (règle « rien d'inventé », `commun.md` § Données réelles). Je ne recommande pas de construire. Hypothèse retenue : l'orchestrateur doit signaler ce restaurant comme « non développé » et exclure la variante de la publication (aucune entrée à ajouter dans `dist/` ni dans `dist/index.html`).

## Ce qui est bien (à ne pas casser)
1. Arrêt net et documenté (ETAT.md, RAPPORT.md) plutôt qu'un site inventé.
2. Aucune fausse donnée ni fichier orphelin dans `sites/` ou `dist/` (rien à publier par erreur).
3. Les trois variantes (portfolio, awwwards, legacy) sont traitées de la même façon : même décision, même motif.
