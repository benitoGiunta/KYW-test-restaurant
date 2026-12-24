# ETAT · humblet-avocats legacy · phase 3 (construction-3) terminée le 2026-12-24

## Fait
- Phase 1 : AUDIT, DESIGN, comp c1, 12 pages, données, build.
- Phase 2 : menu Popover sous 68rem (fonctionne sans JS), signature « noms sous les chaises », héros resserré, états boutons/liens/champs, formulaire validé (select matière, aucun faux envoi), ancre matière marquée, motion calme et mouvement réduit, mentions légales en tête + bande.
- Contrôles : build OK ; sloplint `--render` 0 FAIL / 0 REFLEX / 0 WARN sur 10 routes ; QA 320 à 1920 sans débordement. Grep déontologie : « expert » (frais d'expert), « réussite » (prime de réussite, mots du cabinet), « 21 % » (TVA), séquences d'URL : légitimes.

## Phase 3 (construction-3) : terminée
- QA, favicon, og.jpg, lien X, chapeau Rendez-vous ; sweep 0 FAIL / 0 REFLEX ; journal Hallmark complété ; RAPPORT.md ; build final OK.

## Reste
- `pnpm index` et publication : agent de publication.

## Décisions et hypothèses
- Thème brand (logo), draw 6beba4 avec échanges notés dans DESIGN.md.
- Route `expertises` renommée `matieres/`.
- Horaires : texte visible retenu (le JSON-LD du site dit autre chose).
- « Spécialisation de fin d’études » reformulée ; « experte », « agréée », durées en années retirés.
- « Commissaire au Syndic des curateurs » sans date (deux dates contradictoires à la source).
- Mentions : Ordre des avocats du barreau de Namur ; aucun TVA ni assureur (non publiés).
- Ordre des personnes sur la photo (Bénédicte, Gaylord, Noémie) vérifié contre les trois portraits du cabinet.
