# Themisambre legacy · état après la phase 3

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, thème Specimen (rouge du logo, draw adb13a), 14 pages.
- Phase 2 : menu mobile, signature (filet double), rail des matières, formulaire et états, survols, mouvement réduit, favicon, og, JSON-LD.
- Build OK (dist/themis-ambre/legacy/). sloplint src + render accueil : 0 FAIL, 0 REFLEX.
- QA ciblée : 320 à 1440 sur 14 pages sans débordement ni cible < 44 px ; menu, formulaire, sans script vérifiés.

## Phase 3
- QA corrigée, sloplint 0 FAIL / 0 REFLEX ouvert sur 12 URL, RAPPORT.md écrit.

## Reste
- Entrée .hallmark/log.json, checklist DESIGN.md (points non vérifiés), contrôle kept, captures et axe de toutes les routes, polices woff2, publication.

## Pièges
- Pas de lien `<a>` dans un `<template>` : le compilateur Astro le déforme (contact : bloc `hidden` cloné).
- Serveur de QA : `node .claude/skills/jury/scripts/serve.mjs dist --port <libre>`, URL /themis-ambre/legacy/.

## Décisions
- Lien avec Me Coline Blanquart (entrée KYN) non publié : elle n'apparaît nulle part ; à trancher avant démarchage.
- Me Canvat : « Avocat » seul (titres contradictoires, barreau individuel non prouvé).
- Figure de Thémis du logo non reprise (§ 8).
- Portrait de Me Sohet : droits à vérifier.
- Horaires, premier rendez-vous, TVA : non publiés, absents.
- Grep déontologie : « expert-conseil » (débours), « succès » (honoraire de résultat 4.9, barème repris en entier) viennent des conditions du cabinet : gardés.
