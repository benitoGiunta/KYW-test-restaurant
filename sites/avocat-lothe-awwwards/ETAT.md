# ETAT : avocat-lothe, variante awwwards

## Fait (phase 1, 23/12/2026)
- Concept « Le rôle », DESIGN.md, engine (sans GL ni loader), tokens, `src/data/site.ts`.
- 7 pages : accueil, matières, cabinet, honoraires (avec aide juridique), rendez-vous, mentions, 404. Favicon, og.png.
- `scripts/q.sh build pnpm build:site sites/avocat-lothe-awwwards` passe ; mesures 1440, 1280, 1024, 390 : aucun débordement, aucune erreur console ni requête en échec.

## Reste
- Phase 2 : signature (rotation du lieu dans `[data-lieu]`, avec l'article « le » ou « la » : table `role` de site.ts), reveals, transitions, hovers, `src/motion/setup.ts`.
- Phase 3 : QA navigateur, axe, jury, audit, grep déontologie, RAPPORT.md, `pnpm index`.

## Décisions et points à confirmer
- Aucun téléphone affiché : site 0472/43.63.43, BCE 0472 43 16 06. À trancher par le cabinet (CTA « Appeler » impossible d'ici là).
- Coquilles corrigées ; « 6 avocats » (cassation) et « décharge entièrement » non repris ; « obtenir réparation » reformulé ; « art. 459 » non cité.
- SAJ et SPJ développés avec leur nom officiel (le site écrit « service d'aide judiciaire »).
- Tarif de 110 € repris avec ce qu'il couvre, la convention et la TVA.
- Numéro de TVA non affiché (non publié par le cabinet) ; seul le numéro BCE figure.
- Portraits en 255 px : affichés petits, jamais agrandis. Vue aérienne légendée « Namur », jamais présentée comme le cabinet.
