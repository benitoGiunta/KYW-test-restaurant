# ETAT · avocats-heger legacy (phases 1 et 2 sur 3, 2026-12-24)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, stamp, 14 pages.
- Phase 2 : nav sticky + menu popover sous 68rem, états, registre-signature, formulaire (validation, mailto, mise en garde), mobile, reduced motion, registre pleine hauteur au bureau, pages matière (lien honoraires, matière préremplie), build OK.
- sloplint render : 0 FAIL, 0 REFLEX, 1 WAIVED (59). Hero review en auto-notation (pas d'outil Agent).

## Reste (phase 3)
- Captures complètes par l'agent « captures », QA (contrastes, clavier), RAPPORT.md, preflight, entrée `.hallmark/log.json` (theme.mjs log), `pnpm index`, publication.
- Lectures Hallmark non faites (budget) : redesign.md, gates.md (hors lignes citées), flow.md, anatomy.md, macrostructures, layout.md, comp.md, design-md.md, imagery.md, craft.md, responsive.md, review-hero.md.

## Décisions et hypothèses
- Nom public : Heger Association ; adresse : Route de Louvain-la-Neuve 4 (BCE).
- Tarifs repris en entier ; « rien à débourser » et chiffres d'expérience retirés.
- Rattachement avocat/matière déduit des matières listées ; aucun pour le pénal.
- Me van Helleputte : barreau actuel non précisé. Mémos : renvoi au site du cabinet.
- Aucun reveal (Ink : seul l'état bouge). Pas de switcher ni de bloc horaires (rien à distinguer, horaires non publiés).
- `novalidate` posé par le script : sans script, la validation native reste.

## Pièges
- `.hallmark/` ignoré par git : `git add -f` pour les comps.
- Port 4321/4417 souvent pris par d'autres agents : astro glisse au port suivant, lire le journal du serveur avant de mesurer (sinon on mesure un autre serveur, parfois un `dist/` périmé).
