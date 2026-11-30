# ETAT, Côté Meuse awwwards (fin phase 2)
## Fait
Phase 1 : concept « Trois ponts », DESIGN.md, 5 pages statiques, moteur, polices, favicon (SVG, PNG 32, apple-touch-icon).
Phase 2 : module pilote `src/motion/ponts.ts` (jauge des ponts fixe à gauche : remplissage, crans aux changements de pont, nom et couleur du pont courant ; ligne de flottaison du hero en repos sur `gsap.ticker`, influencée par le pointeur ; intro du hero sans rien cacher ; compteurs 24, 44+, 670) ; reveals `data-split`/`data-reveal="clip"`/`data-intro` ; deux traitements de survol (plein qui monte, trait qui monte) sous `(hover: hover)` + `:focus-visible` + `:active` ; `::selection` accent ; rideau avec le nom du bateau ; mobile histoire recomposé (`.hist > *` pleine largeur) ; masques SplitText pour capitales accentuées ; colonne de jauge au bureau (`.wrap` + 20 px à gauche dès 1101 px) ; astérisque des horaires insécable. Checklist 19 à 47 dans DESIGN.md. Build OK, `pnpm index` lancé.
Contrôles Playwright (script de scratchpad) : 0 erreur console ni requête échouée ; `scrollWidth` = largeur à 1440, 390, 320 sur 5 pages ; 0 élément caché après défilement ; réduit : ni Lenis ni `.motion`, 0 texte caché ; repos 0,25 % de pixels en 1,5 s.
## Reste (phase 3)
QA complète par l'agent captures (shoot, axe, LCP, `report.json` : points 35, 36, 39, 44, 45, 47 à prouver par champs) ; OG recomposée ; RAPPORT.md final ; contraste de `.jauge__nom` (muted) à vérifier sur chaque pont.
## Décisions
Pas de loader, pas de GL, pas de follower de curseur ; menu mobile sans overlay (3 liens tiennent à 320) ; jauge sans libellé sous 1101 px (rail seul à 4 px du bord au téléphone) ; hero de l'accueil sans `data-split` (LCP), montée d'un cran par la variable `--monte`.
## Pièges
`@font-face` en `/cote-meuse/awwwards/fonts/…` ; `.flottaison` doit garder `overflow: hidden` (le chemin glisse de 480 unités) ; `.hero__media` en `overflow: visible` (la photo est clippée par `picture`) ; `skipLinkFirst` faux négatif attendu (« Aller au contenu »).
