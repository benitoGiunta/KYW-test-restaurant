# État : avocat-buy awwwards, fin de phase 2 sur 3

## Fait
Phase 1 : brief, concept « La ligne lue », DESIGN.md, engine, 7 pages, favicon, og.jpg.
Phase 2 : module pilote src/motion/regle.ts (règle de lecture jaune sur chaque registre, liée au défilement, au pointeur et au focus ; doigt d'encre au repos), src/motion/setup.ts (transition surligneur, appel unique), intro `.hl` (surligneur sous le h1 de chaque page, hero compris), titres de section en data-split="lines", photos secondaires en data-reveal="clip", hovers sous (hover: hover) + focus-visible + active, favicon PNG 32 et apple-touch-icon 180, survol du lien KYW. Build vert. Contrôle Playwright (bureau 1440, mobile 390, réduit) : 0 écart (débordement, règle, doigt, intro, navigation, texte caché, erreurs console).

## Reste (phase 3)
QA complète (shoot, audit, jury), points 35, 36, 45 de DESIGN.md par report.json, points 42 à 63.
À regarder : grands écrans (vide au-dessus du nom du hero) ; idleMotion et settledMs du doigt (64 px/s, 4rem × 6 px) ; contraste du texte .meta sur la règle jaune.

## Décisions
Pas de loader ni de GL. Nav toujours visible, pas de menu mobile (quatre liens sur une ligne à 390). Pied = talon jaune. Le registre garde son surlignage CSS au survol quand la règle ne tourne pas (mouvement réduit, sans JS).
Captures de contrôle : .shots/p2-*.png (non commitées).
