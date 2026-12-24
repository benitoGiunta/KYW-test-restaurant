# ETAT englebert-law awwwards (construction-3, 24/12/2026)

## Fait
- Phase 1 : DESIGN.md (concept « le trait qui se lève »), site.ts sourcé, engine (sans GL), pages /, matieres/, cabinet/, rendez-vous/, honoraires/, mentions/, 404.
- Phase 2 :
  - Pilote `src/motion/trait.ts` (variable `--b`) : mot du hero caviardé à l'encre puis découvert (intro), mots `data-trait` de la citation et de la 404 à l'entrée, nom du pied découvert en fin de page (scrub), bande de matière qui entre du côté du pointeur. `startIdle()` vide : immobilité décidée.
  - Transition `src/motion/setup.ts` : trois barres orange (rideau `<i>` x3), < 1 s par sens.
  - Menu mobile `<dialog>` (Base.astro + `src/motion/menu.ts`) sous 800 px, téléphone en pleine largeur sous le logo.
  - Reveals : `data-split="lines"` sur les h2, `data-reveal` sur figures et registres sous le premier écran (h1 jamais animés : LCP).
  - Survols sous `(hover: hover)`, focus identiques, `:active`, lien du pied KYW souligné au survol, `.split-line` pour capitales accentuées.
  - Favicon SVG des trois traits + apple-touch-icon 180 px.
  - Contrôles Playwright (1440, 390, réduit) : 0 erreur console, 0 bloc caché après défilement, menu (aria-expanded, Échap, retour du focus, navigation), scrollWidth 390, réduit sans texte caché. Build OK.

## Phase 3 (construction-3, 24/12/2026) : terminée
- Corrigé : superposition texte/photo (matières, téléphone), boutons du hero à 1280x720, cibles tactiles, marge photo cabinet, og.jpg ; scrub du nom du pied retiré.
- Build OK, audit 0 FAIL. RAPPORT.md écrit.
- Reste : jury indépendant (non fait) ; publication par le superviseur.

## Décisions et pièges
- Ne pas présenter De Backer ni Adam ; ne pas reprendre « Mes causes ».
- Grep déontologie : « spécialisation » prouvée (site et CV) ; « garantie » dans un texte du cabinet sur la procédure (pas une promesse).
- Le formulaire est un mailto avec mise en garde. Photos © Alexis Haulot : mention à conserver.
- Le caviardage se fait par `background` (dégradé encre de taille `--b`) et non par un `::after` : le mot coupé sur deux lignes garde une bande par ligne (`box-decoration-break: clone`). Rien n'est caché avant le script (premier frame = état final).
- Pas de loader, pas de GL, pas de curseur suiveur (décisions de la Concept Card).
