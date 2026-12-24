# État après la phase 1 (construction-1, 24/12/2026)

## Fait
- DESIGN.md (brief, concepts, Concept Card « La quatrième chaise », système, wireframes, points 1 à 18).
- Scaffold, engine (verbatim engine.md, sans GL), Hanken auto-hébergée, `src/data/site.ts`.
- Pages : `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/honoraires/`, `/mentions/`, 404. Build OK.
- Mesure à 1440, 1280, 1024, 390 : aucun débordement, aucune requête en échec sur les 7 pages.

## Reste
- Phase 2 : `src/motion/setup.ts` est vide. Chaise au trait (`.chaise [data-trait]`), pose des trois places (verbe « prendre place »), assombrissement des autres places au survol d'un nom (desktop : la photo est une seule image, découper en 3 calques ou voile en `clip-path`), hovers, transitions (`#curtain`).
- Phase 3 : QA navigateur complète, audit, jury, RAPPORT.md, points 42 à 63.
- Détails à voir : les noms sous la photo passent sous la flottaison à 1440×900 ; « avocats » doré du logo peu lisible à petite taille (logo du client, décoratif, `alt=""`).

## Décisions
- Pas de loader ni de GL. Photo 04 (chaises retournées) ; découpes centrées par personne pour le téléphone.
- Matières sans attribution par avocat (déduite dans donnees.json) ; texte seulement pour la médiation (faits datés et définition générale).
- Honoraires repris en entier, sans les références au droit français ; « success fee » précisé comme complément.
- Écartés : « experte », « trouvons toujours la solution », « meilleur résultat », actualités, fiche « avocats.be », aide juridique, langues, PMR.
- Dates contradictoires de « Commissaire au Syndic des curateurs » (2021 / 2022) : date non affichée.
- Grep déontologie : « expert » (débours d'expert) et « réussite » (« prime de réussite » du cabinet) sont légitimes.
