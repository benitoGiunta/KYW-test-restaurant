# ETAT : foodzilla-zaventem, variante legacy, construction-1 / phase 1 (18/12/2026)

## Décision : site NON construit

## Fait
- Lecture de sobriete.md, variante-legacy/commun.md + phase-1.md, lecons/commun.md + construction.md.
- Lecture de data/restaurants/foodzilla-zaventem/{dossier.md, donnees.json, photos/index.json, site-actuel/infos.json} et de l'entrée de data/restaurants.json (champ « preuve »).
- Constat : aucune activité de restauration identifiable. foodzilla.be est un annuaire de plats à emporter (Waaks), pas un restaurant. La société BCE 0769648973 « Saveur Racine Brasill » est en faillite depuis le 20/05/2025, sans activité enregistrée. Carte, horaires, téléphone, e-mail, photos, histoire, équipe : null ou vides.

## Pourquoi je m'arrête
- `data/restaurants.json` (preuve) : « si aucune activité n'est identifiable, ne pas inventer : l'orchestrateur le signale et le site n'est pas développé ». Le dossier conclut de même (« Matière à site : aucune »).
- Règles KYW (commun.md, Floor 46a) : rien d'inventé. Un site legacy complet (concept, carte, pages) serait entièrement fictif, sans ancre réelle. Même décision que la variante awwwards.

## Hypothèse
- Les instructions de phase demandent de livrer sans poser de question ; l'ordre de ne pas inventer (preuve du restaurant) prime sur la demande de construire.

## Reste (si le porteur confirme malgré tout)
- Une recherche client doit d'abord établir un vrai restaurant (nom, carte, contact, photos), puis reprendre la phase 1.
- Non produits : AUDIT.md, DESIGN.md, comp.md, site.ts, pages, build, dist/. Aucun serveur lancé, aucun deal/draw (journal .hallmark/log.json non touché), agents/ intact.

## Phase 2 (construction-2, 18/12/2026) : rien à construire
- Relu ETAT.md de la phase 1 ; il n'existe ni DESIGN.md, ni comp.md, ni src/, ni package Astro : la phase 2 (hero review, états, nav, formulaire, reveal, responsive, reduced-motion, build) n'a rien sur quoi travailler.
- Décision confirmée : `data/restaurants/foodzilla-zaventem/dossier.md` § Matière à site = « Aucune (rien de vrai et spécifique sur un restaurant) » ; téléphone, horaires, carte, photos absents. Construire la phase 1 à la place de l'agent précédent reviendrait à inventer tout le contenu (Floor 46a, commun.md § Données réelles).
- Aucun serveur lancé, aucun build, aucune modification de agents/, gabarits/ ou autres restaurants. `data/restaurants/foodzilla-zaventem/` reste non suivi (hors périmètre).
- Reste : identique à la phase 1 (recherche client préalable, puis reprise de la phase 1).

## Phase 3 (construction-3, 18/12/2026) : QA sans objet
- QA-build.md inexistant, aucun site à corriger ni à capturer. RAPPORT.md écrit (QA sans objet, 0 placeholder).
- Décision inchangée : site non développé tant qu'une recherche client n'a pas établi un vrai restaurant. Aucun serveur, aucun build, agents/ et gabarits/ intacts.
