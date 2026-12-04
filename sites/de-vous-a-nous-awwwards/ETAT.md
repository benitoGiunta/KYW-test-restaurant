# ETAT : de-vous-a-nous · awwwards · construction-2 (phase 2 sur 3)

## Fait (phase 1)
- Concept « La lettre qui change », système, 5 pages statiques, données réelles, 17 photos client, build et index (voir DESIGN.md 1 à 18).

## Fait (phase 2, 04/12/2026)
- Signature : `src/components/Lettre.astro` + pilote `src/motion/lettre.ts` (intro du h1 « à vous » → « à nous », pile du pied au scroll, 404 qui hésite) ; repos `src/motion/idle.ts` (respiration ± 3 %, pointeur ± 6 %, vitesse au toucher).
- Transition `src/motion/setup.ts` : rideau bois, « vous » qui passe à « nous », 0,8 s / 0,95 s.
- Menu mobile `src/motion/menu.ts` + `Header.astro` (≤ 48rem : marque, Réserver, Menu) ; vérifié au clavier (Playwright).
- Reveals `data-split`/`data-reveal`/`data-intro` sur toutes les pages ; hovers sous `(hover: hover)` + `:focus-visible` ; zoom photo non cliquable retiré ; pied KYW souligné au survol.
- Build OK (`scripts/q.sh build pnpm build:site sites/de-vous-a-nous-awwwards`), `pnpm index`. Console : 0 erreur (bureau, mobile, réduit). Mobile 390 : `scrollWidth` = 390.
- DESIGN.md : checklist 19 à 47 (35, 36, 45 à prouver par report.json en phase 3).

## Reste (phase 3)
- Shoot complet (agent captures), lire `report.json` : hover (`noHoverChange`, `colorOnly`), `idleMotion`/`idleAt`, `reduced.*`, axe, cibles, LCP, `settledMs`.
- og.png à régénérer depuis le hero (le h1 est identique au repos), RAPPORT.md.

## Décisions et pièges
- Pas de loader, pas de GL, pas de follower (Concept Card).
- La lettre : la vraie lettre est transparente (`-webkit-text-fill-color`), le rouleau `::before` calé à droite (le « v » italique est plus étroit que le « n » : calé à gauche il laissait un trou « v ous »). `--pos` en `1lh` : la hauteur suit l'interligne de chaque titre.
- En `.motion`, la lettre démarre un cran avant (`--pos: calc(var(--rest) - 1)`) en CSS, donc aucun saut n → v au démarrage ; sans JS ou en réduit elle vaut `--rest`.
- Le menu est dans `.tete` (contexte d'empilement) avec `z-index: -1` : la barre (marque, Réserver, Fermer) reste lisible au-dessus de l'overlay.

## Phase 3 (04/12/2026)
- Fait : correctifs contraste pied, rideau en réduit, meta description ; build et audit 0 FAIL ; RAPPORT.md écrit.
- Reste : critique jury indépendant (pas d'outil Agent), capture ciblée histoire/réservation, contraste 404 du paquet kyw-footer.
