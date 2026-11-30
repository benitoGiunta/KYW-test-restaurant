# ETAT : loco-lunch awwwards, phase 3 (construction-3, QA) terminée

## Fait (phase 1)
- DESIGN.md, scaffold Astro 5, engine (sans GL), pages `/`, `/carte/`, `/histoire/`, `/reservation/` (Commander), 404, données, photos.

## Fait (phase 2)
- `src/motion/idle.ts` (entrée de repos), `src/motion/carreaux.ts` (module pilote « bascule » : mosaïque du héros et de la 404, mur des 15 carreaux), `src/motion/setup.ts` (transition « carreaux » 8 tuiles).
- Rideau : `.curtain__grille` de 8 carreaux dans `Base.astro` (remplace `.curtain__panel`).
- Reveals : `data-split="lines" data-intro` sur les 5 h1, `data-split` sur les h2, `data-reveal="clip"` sur les photos de paire, `data-reveal="up"` sur la lede du mur.
- Survols par rôle sous `(hover: hover)` + `:focus-visible` + `:active` (fin de `site.css`) ; lien du pied KYW souligné.
- 404 : plus de carreau rose (confondu avec le trou), trou en pointillés qui change de place.
- Contrôle Playwright (script de scratchpad) : 0 erreur console ou requête, h1 visibles sur 5 pages après intro, échange de carreaux au repos constaté, mur à plat après la cascade, transition carte 1675 ms, scrollWidth 1440 et 390 sur 5 pages, menu mobile (ouverture, Échap, retour du focus), réduit : `hidden=0`, ni Lenis ni transform.
- Build OK (`scripts/q.sh aww2-build pnpm build:site sites/loco-lunch-awwwards`).

## Reste (phase 3)
- Shoot complet (agent captures), `report.json` : `idleMotion`, `settledMs` non null (échange toutes les 2,2 s, fenêtre calme 1,7 s), `noHoverChange`, contraste, cibles, LCP (h1 et mosaïque animés à l'intro : vérifier que le LCP reste bas ; repli possible : retirer `data-intro` du h1).
- OG composée avec la vraie police, JSON-LD, RAPPORT.md, checklist 42 à 63, points 35, 36, 45.

## Décisions
- Pas de loader, pas de GL, pas de follower de curseur. Mosaïque du héros `aria-hidden` (art d'identité, images décoratives) pour que l'échange de place ne réordonne pas des textes alternatifs.
- Repos actif : échange de deux carreaux toutes les 2,2 s, seulement si la mosaïque est à l'écran.

## Pièges
- `scrollWidth` > viewport venait du pied en `font-size` 37vw : plafonné à 30vw.
- Display Clash : `letter-spacing` < -0.035em colle les mots, ajouter `word-spacing`.
- Survols en `translate`/`rotate` (propriétés individuelles), jamais `transform`, pour ne pas croiser GSAP.

## Fait (phase 3)
- Corrections : overflow horizontal du mur, CLS mobile (boutons empilés, polices de repli), cibles du pied. Voir RAPPORT.md. Build OK, `pnpm index` fait.

## Reste
- Critique jury indépendant, captures complètes carte, histoire, réservation, logo sans survol, remplacement des illustratifs éventuels.
