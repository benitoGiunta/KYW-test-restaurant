# ETAT : napoli-jambes awwwards, fin de la phase 2
## Fait
Phase 1 (voir DESIGN.md). Phase 2 : pilote `src/motion/carton.ts` (variable g de 30 à 50 cm), repos `src/motion/idle.ts` (pointillés qui défilent, pointeur), signature épinglée au bureau / scrubbée au téléphone dans la section « diam » (cote 30 à 50 cm, surface × 1,0 à × 2,8), intro du hero (l'anneau grandit de 0,6 à 1), reveals `data-split`/`data-reveal` sur toutes les pages, survols sous `(hover: hover)` + `:focus-visible`, `:active`, menu téléphone plein écran (`menu.ts`, copié de be-belge-awwwards), anneaux en SVG `pathLength=100`, favicon PNG 32 et apple-touch-icon 180, `.split-line` à marge haute pour les accents. Build OK. Contrôle Playwright (1440, 390, 390 réduit, 5 pages) : scrollWidth = largeur partout, 0 erreur console ni requête échouée, 0 texte caché en réduit, menu conforme (aria-expanded, piège, Échap, retour du focus, fermeture à la navigation).
## Reste (phase 3)
Shoot complet et audit (agent captures), `report.json` : noHoverChange, idleMotion/settledMs, reduced, contraste, cibles, LCP ; jury ; RAPPORT.md final.
## Décisions
Pas de loader, pas de GL, pas de curseur suiveur. Signature épinglée seulement ≥ 48 rem. Les prix ne sont jamais interpolés (seuls le diamètre et la surface comptent).
## Pièges
Un `import` placé après des `const` dans le frontmatter de Header.astro a cassé le build (« Unterminated string literal ») : imports en tête. Un anneau en bordure `dashed` qui tourne élargirait la page : SVG + `stroke-dashoffset`. Dans `.sauts` (carte), les liens dépassent la fenêtre mais dans un conteneur `overflow-x` (pas un débordement de page).
