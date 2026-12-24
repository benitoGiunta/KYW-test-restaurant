# ETAT · humblet-avocats legacy · phase 1 (construction-1) terminée le 2026-12-24

## Fait
AUDIT, DESIGN, comp (c1), 12 pages statiques (`src/pages/`), données (`src/data/site.ts`), styles, photos WebP, build `dist/humblet-avocats/legacy/`. Pied KYW et noindex sur les 12 pages. Grep déontologie : reste « expert » (frais d’expert, honoraires), « prime de réussite » (mots du cabinet), « 21 % » (TVA), séquences `%` d’URL : légitimes.

## Reste (phases 2 et 3)
- Phase 2 : nav mobile (liens actuellement sur deux ou trois lignes sous 60rem, à traiter ; cible 44 px OK), états des boutons et champs, un reveal au plus, revues hero.
- Phase 3 : sloplint `--render` sur dist servi, QA navigateur (375/320/1440/1920 : hauteur du héros, pli), og/favicon, RAPPORT.md.
- `pnpm index` et publication : non faits ici (agent de publication).

## Décisions et hypothèses
- Thème brand (logo), draw 6beba4 avec échanges notés dans DESIGN.md.
- Route `expertises` renommée `matieres/`.
- Horaires : texte visible retenu (le JSON-LD du site dit autre chose).
- « Spécialisation de fin d’études » reformulée « Fin d’études orientée vers… » ; « experte », « agréée », durées en années retirés.
- « Commissaire au Syndic des curateurs » sans date (deux dates contradictoires à la source).
- Mentions : Ordre des avocats du barreau de Namur (déontologie § 7) ; aucun TVA ni assureur (non publiés).
