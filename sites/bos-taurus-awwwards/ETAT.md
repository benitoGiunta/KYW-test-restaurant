# ETAT : bos-taurus-awwwards, fin de la phase 2 (construction-2)

## Fait (phase 1)
Concept « herd-book » (verbe poinçonner), système, contenu réel, 5 pages statiques : voir DESIGN.md.

## Fait (phase 2)
- `src/motion/` : `setup.ts` (transition « coup de poinçon » : disque sang de bœuf depuis le point de clic, puis trou percé au centre), `registre.ts` (pilote : poinçon des boucles du registre, de la 404 et du hero ; boucle pendante du hero au repos, poussée du pointeur), `idle.ts`, `menu.ts` (menu plein écran du téléphone).
- Reveals `data-split` sur les h2 de toutes les pages, `data-reveal` sur les photos hors premier écran ; h1, accroche et photo du hero peints au premier rendu.
- Hovers sous `(hover: hover)` + `:focus-visible` + `:active` ; en-tête opaque ; menu « Menu » sous 720 px.
- Mobile : débordements corrigés à 320, 360, 390 (mot du pied, h1, registre, cartes d'action de la réservation) ; cibles ≥ 24 px, 44 px pour Réserver et Menu.
- Build vert (`scripts/q.sh build pnpm build:site sites/bos-taurus-awwwards`), `pnpm index` relancé. DESIGN.md § Sur-utilisation phase 2 (19 à 47) avec preuves.

## Reste (phase 3)
- Shoot complet (agent captures), points 26, 29, 35, 36, 39, 45 par `report.json` ; `idleMotion` à vérifier (la boucle pendante mesure ~110 px, rotation de ±4° max).
- À 320 px, le nom de race (`.reg__race`, « HIMMERLAND ») dépasse sa colonne de ~30 px à l'intérieur de la ligne (pas de débordement de page) : passer le prix sous la pièce sous 380 px.
- OG typographique à composer ; favicon PNG 32 et apple-touch-icon 180 absents (SVG seul).
- `RAPPORT.md` à écrire.

## Décisions (phase 2)
- Ni loader, ni GL, ni curseur suiveur, ni aperçu au curseur sur la carte (vignettes en ligne sur tous les écrans).
- Menu du téléphone ajouté malgré la note de phase 1 (prompt phase 2 § 7).
- Le petit point au repos dans chaque bouton est le trou de la boucle ; il se poinçonne (plein) au survol et au focus.
