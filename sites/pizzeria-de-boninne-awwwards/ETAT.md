# ETAT construction-2 : pizzeria-de-boninne, awwwards (30/11/2026)
## Fait (phase 1)
Brief, Concept Card « la bouche du four », système, 5 pages statiques, données réelles (86 plats), build. Détail : DESIGN.md.
## Fait (phase 2)
- Pilote `src/motion/four.ts` + `idle.ts` : l'arche du hero grandit au défilement (scale 1 à 1,1), la photo recule, lueur de braise (`.hero__heat`) qui vacille ; pointeur et temps en entrée ; flamme du pied qui respire ; règle des heures qui se remplit (`--fill`).
- Transition « enfourner » (`setup.ts`) : porte en arche brique montante, 0,75 s / 0,8 s ; menu fermé avant.
- Menu mobile plein écran (< 48 rem) : `Header.astro`, `motion/menu.ts`, mesuré (aria-expanded, focus piégé, Échap, retour du focus).
- Reveals : h2 en `data-split`, statement, médias secondaires en clip ; 404 avec intro.
- Hovers sous `(hover: hover)` + `:focus-visible` + `:active` ; `.link` s'épaissit ; pied KYW souligné au survol ; `::selection` braise ; favicon PNG 32 et apple-touch 180.
- Build passe ; contrôles : aucune erreur console, scrollWidth 390 = 390, réduit sans texte caché ni Lenis, repos 0,44 % / 1,5 s.
## Reste (phase 3)
Shoot complet et report.json (points 35, 36, 39, 45 ; LCP), `public/og.png`, axe, audit, RAPPORT.md, points 42 à 63, `pnpm index`.
## Pièges et hypothèses
- LCP : h1 (`data-split data-intro`) et arche (`data-reveal="clip" data-intro`) sont cachés jusqu'à l'intro (décision phase 1, signature) ; si le LCP mesuré est mauvais, retirer `data-intro` du h1 d'abord.
- ScrollTrigger `start: 0` n'est pas actif à scroll 0 et `onToggle` ne part pas pour un élément visible au chargement : `start: -1` + `onRefresh` (four.ts).
- Repos : au-delà de ~0,5 % de pixels en 1,5 s, `settledMs` risque null ; amplitude de dérive réglée à 0,25 %.
- Port 4417 occupé par un autre agent ; serveur propre sur 4433.
