# ETAT : foodzilla-zaventem, variante awwwards, construction-1 (18/12/2026)

## Décision : site NON construit

## Fait
- Lecture de data/restaurants/foodzilla-zaventem/{dossier.md,donnees.json,photos/index.json,site-actuel/infos.json}.
- Constat : aucune activité de restauration identifiable. foodzilla.be est un annuaire de plats à emporter (Waaks), pas un restaurant. La société BCE 0769648973 « Saveur Racine Brasill » est en faillite depuis le 20/05/2025, sans activité enregistrée. Carte, horaires, téléphone, e-mail, photos, histoire, équipe : tous null ou vides (`activite_restauration: false`, `manques: site non développable`).

## Pourquoi je m'arrête
- `data/restaurants.json` (champ preuve) : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ». Le dossier conclut de même.
- Les règles KYW interdisent d'inventer des faits (plats, prix, chef, avis). Il n'y aurait rien de réel à mettre sur la carte, l'histoire ou la réservation : tout le contenu serait fictif, et le concept n'aurait pas d'ancre réelle.

## Reste (si le porteur confirme malgré tout)
- Une recherche client doit d'abord établir un vrai restaurant (nom, carte, contact, photos). Sinon, ne pas développer.
- Pas de DESIGN.md, site.ts, pages, build ni dist/ produits. Aucun serveur lancé. Aucun commit sur agents/.

# construction-2 (18/12/2026)

## Décision : phase 2 sans objet, site toujours NON construit
- Relu ETAT.md (phase 1) et contrôlé les données : `donnees.json` donne `activite_restauration: false`, carte vide, horaires, téléphone, photos absents ; `data/restaurants.json` (champ preuve) impose de ne pas développer sans activité identifiable.
- Pas de DESIGN.md, ni de pages, ni de `src/` : aucun mouvement, signature, interaction, menu mobile ni finition à poser. Aucun build lancé (rien à construire, `dist/foodzilla-zaventem/awwwards/` inexistant), aucun serveur, rien dans `agents/`.
- Checklist § Sur-utilisation points 19 à 47 : sans objet (aucun site).

## Reste
- Phase 3 et agent « captures » : sans objet tant qu'une recherche client n'établit pas un vrai restaurant.
- Orchestrateur : arrêter le pipeline de cette variante dès qu'ETAT.md porte « site NON construit ».

# construction-3 (18/12/2026)

## Décision : phase 3 (QA) sans objet, site toujours NON construit
- QA-build.md absent (l'agent « captures » n'a rien eu à photographier) ; pas de src/, de DESIGN.md ni de dist/foodzilla-zaventem/awwwards/. Aucun build, serveur, capture ni audit lancé.
- Critères de sortie (audit, jury, OG, favicon, checklist 42 à 63) : sans objet. Aucun score produit.
- Placeholders : aucun (rien n'a été écrit). Rien modifié dans agents/.

## Reste
- Une recherche client doit d'abord établir un vrai restaurant (voir construction-1). Sinon, clore la variante.
