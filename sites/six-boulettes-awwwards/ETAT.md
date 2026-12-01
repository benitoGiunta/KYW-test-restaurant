# ETAT : 6Boulettes awwwards, phase 3 (QA) terminée

## Fait (phase 3)
Audit 0 FAIL ; LCP mobile corrigé (2316 ms), cibles tactiles 44 px, WARN carte corrigé ; RAPPORT.md écrit. Reste : critique jury indépendant, 13 contrastes à voir, 404 à photographier. Voir RAPPORT.md.

# (historique) phase 2

## Fait (phase 1)
- Concept « le ticket de composition », système, polices, tokens, engine verbatim (sans GL), 5 pages, contenu réel, 28 photos client. Voir DESIGN.md.

## Fait (phase 2)
- Pilote `src/motion/ticket.ts` (variable `ticket.fill`, `startIdle`, pointeur, une horloge `gsap.ticker`), appelé une fois par `src/motion/setup.ts`.
- Signature : section des quatre étapes épinglée au bureau (≥ 60 rem, scrub) ; chaque photo se remplit depuis le bas, les lignes du ticket se cochent, la barre tomate avance, le total roule jusqu'à 12,60 € pendant la sauce. Au téléphone : bande `scroll-snap`, photos qui se remplissent une fois. Repli statique : tout coché, 12,60 €.
- Intro du hero (cadre du bol qui se remplit, bol qui tourne et se pose, « 6 » qui tombe), h1 et CTA jamais cachés. Repos : perforation du ticket qui défile sur la légende du hero (plus vite au défilement).
- Transition de page « ticket » (monte 0,7 s, se détache 0,8 s, bords dentelés), menu mobile plein écran ≤ 40 rem (`src/motion/menu.ts`), `data-split="lines"` sur les h2, `data-reveal` sur l'index des bols et les faits.
- Hovers par rôle sous `(hover: hover)` + `:focus-visible`, `:active` ; lien KYW souligné au survol.
- Finitions : `public/og.png` composé, `favicon-32.png`, `apple-touch-icon.png`, liens dans Base.
- Build OK ; mesures Playwright (DESIGN.md § Phase 2) : 0 erreur console, aucun débordement horizontal, épinglage tenu à 1440×900 et 1280×720, menu accessible, réduit sans contenu caché.

## Reste (phase 3)
- Captures et audit complets (agent captures), lire `report.json` : points 35, 36, 39, 44, 45 de DESIGN.md (noHoverChange, idleMotion/settledMs, reduced, skip link, contraste des lignes non cochées à 0,45 pendant le scrub).
- RAPPORT.md, jury (auto-notation), `pnpm index` relancé après le dernier build.

## Pièges
- Le pinned dépend de `--tete-h: 4,6rem` (hauteur d'en-tête mesurée 74 à 76 px) ; sous 50 rem de haut, photos d'étape à 19 svh.
- Le port 4417 était déjà pris par le serveur d'un agent frère : choisir un port libre et vérifier le journal du serveur (« serving … ») avant de mesurer.
