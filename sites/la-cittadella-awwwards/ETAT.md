# ETAT : la-cittadella · awwwards · phase 2 (construction-2) terminée

## Fait (phase 2)
- Pilote `src/motion/anneaux.ts` + `idle.ts` : tracé des 3 anneaux par masque SVG (intro au hero et à la 404, scrubbé aux zones et au pied), pastilles et zones qui s'allument, repos (anneau 3 en 120 s, pizza au pointeur). Détail : DESIGN.md « Mouvement livré ».
- Transition « disque qui rayonne » depuis le point de clic (`setup.ts`), menu mobile plein écran accessible (`menu.ts`, `Header.astro`), bouton « Appeler » de 44 px dans la barre mobile.
- Hovers par rôle sous `(hover: hover)` + `:focus-visible` (site.css, bloc « Phase 2 »), lien du pied KYW souligné au survol.
- Reveals : `data-split="lines"` sur les h2 `.h-l` et le statement, `data-reveal` sur la photo de la boîte et les listes de plats, promo du hero en `data-intro`.
- Favicon PNG 32 et apple-touch-icon 180 (`public/`), liés dans Base.astro.
- Build OK ; contrôle Playwright (1440, 390, 360, réduit) : 0 erreur console, `scrollWidth` = largeur, menu conforme, anneaux complets en fin d'intro et en fin de page.

## Reste (phase 3)
- Shoot complet et `report.json` : points 35, 36, 39, 41, 44, 45, 47 ; lire `hover.colorOnly` (CTA primaire : l'encre reste #0c2217, le fond passe de tomate à mozzarella par `::before`).
- `RAPPORT.md`, sloplint, LCP (vérifier que le tracé n'a pas d'effet), contraste de `.cta--ligne` sur clair, arcs du pied derrière les horaires.

## Pièges
- `vector-effect: non-scaling-stroke` + `stroke-dasharray` en `pathLength=1` sur le même cercle donne des anneaux hachés : le tracé passe par un masque par anneau.
- Le port 4471 était pris par un autre agent : serveur de contrôle lancé sur 4587.
