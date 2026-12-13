# ETAT · Bos Taurus legacy · construction-1 (phase 1 sur 3)

## Fait
- Environnement, `AUDIT.md` (sloplint `--before` sur le HTML d'origine), deal 3 thèmes (Spore retenu), draw 25e362, scaffold `tokens.css`/`base.css`, stamp, `DESIGN.md` (Picks, Approche, Thème, Composants, Sur-utilisation), `comp.md`.
- Contenu : `src/data/site.ts` (carte complète, suggestions, horaires mar-sam 18 h à 22 h, règles de la maison tirées de `carte-1.txt`).
- Pages : `/` (hero Stage, énoncé, figure du kilo, carte, suggestions, salle, horaires et accès, clôture) et `404`. L'original est une one-page : /photos/ et /informations-contact/ y sont repliées.
- Polices Young Serif et Instrument Sans auto-hébergées (`public/fonts`), photos WebP 800/1400 dans `public/photos` (15 sources converties, 5 utilisées : hero 24, carte 05, salle 22 et 14 ; les autres sont disponibles pour la phase 2).
- Build OK : `dist/bos-taurus/legacy/` (index + 404), sloplint src : 0 FAIL, 1 WARN 23. noindex et mention KYW présents sur les deux pages.

## Reste (phases 2 et 3)
- Aucune vérification visuelle faite (pas de capture) : contrôler hero 1440×900, 1280×720, 390 ; débordements `scrollWidth` à 320/360/390 ; le `padding-inline-start` calculé du hero est à mesurer.
- Comps c1/c2 non construits (stamp et `comp.md` le disent). Une photo `cote-frites` est déclarée dans `site.ts` mais non utilisée.
- Phase 2 : script `is-today` sur les horaires, un reveal, menu mobile (liens masqués sous 60 rem), barre de réservation fixe mobile, états hover/focus/active complets.
- Phase 3 : sweep jury, contrastes mesurés, `RAPPORT.md`, crédits photo, `pnpm index` et publication par la session de correction.

## Décisions et hypothèses
- Hero Poster du draw remplacé par Stage (sources 1400 px). Switcher midi/soir et créneaux en boutons refusés (pas de donnée).
- Note Google omise (4,7/160 vs 4,65/213 à confirmer). Sélecteur de langues, widget flottant et bandeau cookies non repris.
- Liens bons cadeaux, mentions légales et accessibilité pointent vers bostaurus.be. Prix non datés dans le PDF d'origine : aucune date affichée.
- `gabarits/` et `agents/` non touchés. Aucune publication.
