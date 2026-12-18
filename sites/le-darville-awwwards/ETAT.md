# ETAT : le-darville · awwwards · phase 1 (construction-1), 18/12/2026

## Fait
- Brief, 3 concepts notés, Concept Card « La Balade » (cheminer), système, plan de composition, checklist 1 à 18 : `DESIGN.md`.
- Scaffold Astro 5 (engine copié de le-royal sans GL, sans loader), tokens, `site.css`, `Base.astro` (head, JSON-LD Restaurant sans horaires, noindex), `Header`, `Footer` (+ `KywFooter`), `Photo`.
- Contenu réel dans `src/data/site.ts` (carte de décembre 2026, menus, jours de service, congés 2027, équipe, Villa) ; aucun `placeholder`.
- 5 pages : `/`, `/carte/`, `/histoire/`, `/reservation/` (tel, Zenchef externe, mailto, formulaire mailto), `404`.
- 19 photos du client redimensionnées (1800 px max, 141 à 516 Ko) ; polices Zodiak et Switzer ; favicon, apple-touch, og.png.
- Build OK (`pnpm build:site sites/le-darville-awwwards`, 5 pages, `dist/le-darville/awwwards/`). Mesure 1440/1280/1024/390 : aucun débordement, h1 à `left` >= 42 px.

## Reste (phases 2 et 3)
- Phase 2 : sentier tracé au défilement (SVG scrubé, bornes allumées), révélations (`data-split`, `data-reveal` déjà posés), hovers finaux, aperçu des photos sur l'index de la carte, état de repos ; transition (rideau vert, déjà branché dans `motion/setup.ts`).
- Phase 3 : QA navigateur, axe, LCP, clavier, captures, RAPPORT.md, points 42 à 63, hero à 3 s à remesurer (CTA à 1003 px à 1440x900 avant réduction du padding du hero).
- À contrôler : OG (`og.png` composée avec la police Georgia de secours) ; `pnpm index` (dist/index.html racine) à lancer par la session mère.

## Décisions et hypothèses
- Aucune heure de service affichée (inconnues) ; pas d'`openingHoursSpecification`.
- Prix de desserts absents : ligne sans prix, mention sur la page carte.
- Distinctions, avis, note Google : non affichés (non confirmés). Citation de presse : titre exact de L'Avenir (7 juin 2020), dossier.md.
- Julien Bouillé affiché avec « à confirmer ».
- `agents/` non modifié (mode figé).
