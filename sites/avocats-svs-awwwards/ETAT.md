# ETAT : avocats-svs, awwwards, phase 2 (construction-2) terminée

## Fait (phase 1)
- DESIGN.md (Concept Card « Le trait »), données, pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/mentions/`, 404, favicon, og.png, polices.

## Fait (phase 2)
- Pilote `src/motion/trait.ts` (variable `phase` sur gsap.ticker, `startIdle()`, pointeur) : reflet qui parcourt le grand trait du hero, encre qui coule sur le fil actif ; grand trait tracé à l'intro et penché vers le pointeur.
- Plan « matière, fil, avocat » : fils tirés à l'entrée (stagger 60 ms), fil actif tiré en framboise au survol et au focus (CSS `:has`, sans JS), pouls d'encre vers l'avocat.
- Transition de page `motion/setup.ts` : panneau d'encre mené par un trait framboise, de gauche à droite.
- Reveals : `data-split="lines" data-intro` sur les h1, `data-split` sur les h2, `data-reveal` sur deux blocs sans lien.
- États : trois traitements (trait prolongé, soulignement tiré, nom décalé), hover sous `(hover: hover)`, focus et `:active` ; lien du pied KYW souligné.
- Menu mobile `<dialog>` sous 40 rem ; en-tête 390 sur une ligne (logo, téléphone, Menu).
- Favicon PNG 32 px et apple-touch-icon 180 px.
- Mesures Playwright (script jetable) : 0 erreur console, aucun débordement à 390 et 320 sur 6 pages, menu conforme, réduit : 0 texte caché et rien ne bouge.
- Build OK (`scripts/q.sh svs-aww2-build pnpm build:site sites/avocats-svs-awwwards`).

## Reste (phase 3)
- Shoot complet (agent captures), points 35, 36, 41, 45 par `report.json`, audit, axe, RAPPORT.md, points 42 à 63.
- `pnpm index` non lancé en phase 2 (dist/index.html partagé avec les agents frères) : à faire en clôture.

## Décisions et pièges
- `pathLength="1"` + `vector-effect: non-scaling-stroke` sur un SVG étiré (`preserveAspectRatio="none"`) donne des tirets faux dans Chromium : longueur à l'écran mesurée en JS (`--L` en px, ResizeObserver), repli CSS `--L: 2000px`.
- Repos : la phase 1 avait décidé l'immobilité ; révisé pour un reflet lent sur le seul grand trait et le pouls du fil actif (DESIGN.md § Mouvement).
- Pas de suiveur de curseur, pas de GL, pas de loader.
- Le dialog du menu est dans `.entete` : `.entete .wrap` s'y applique, d'où `.menu .wrap { flex-wrap: nowrap; align-items: stretch }`.
