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
