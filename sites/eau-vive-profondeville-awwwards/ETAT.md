# ETAT : L'Eau Vive, variante awwwards, construction-2 (phase 2 sur 3)

## Fait (phase 1)
- DESIGN.md (concepts, Concept Card « La ride », système, plan), scaffold Astro 5, engine, tokens, pages /, /carte/, /histoire/, /reservation/, 404, pied composé + KywFooter, JSON-LD, favicon, OG.

## Fait (phase 2)
- Module pilote `src/motion/ride.ts` (agitation de la surface ; rides de contact dans le calque `#rides` persistant ; repos des sources `[data-ride]` toutes les 6 s ; anneaux `.rings__g` penchés vers le pointeur) appelé une fois par `src/motion/setup.ts`.
- Transition « goutte » (rideau rouge en `clip-path: circle()` depuis le point de contact, trois anneaux nappe), intro des h1 (`data-split="lines" data-intro`) et pose de l'assiette du hero avec trois rides.
- Reveals déclaratifs (titres de section, corps sans lien, index des menus, mur de ronds, photos de lieu et d'équipe), parallaxe légère (`.lieu__petite`, `.plein__img` de l'accueil).
- Hovers par rôle (rond qui affleure dans les CTA, trait pour nav, menu et liens, ride du rond collant à la carte), tous sous `(hover: hover)` + `:focus-visible` + `:active` ; `::selection` accent ; lien du pied KYW souligné au survol.
- Menu mobile plein écran sous 40 rem (`src/motion/menu.ts`), ouvert en ride depuis le bouton : la nav de trois liens débordait à 320 et 360 px.
- Build passe. Vérifications maison (scratchpad, serveur 4417) : 0 erreur console, 0 requête en échec ; repos 0,24 % de pixels en 1,2 s ; 0 texte caché après défilement (accueil, carte) ; `scrollWidth` = fenêtre à 320, 360, 390 sur 4 pages ; menu : `aria-expanded`, piège, Échap, retour du focus, navigation ; réduit : 0 caché, 0 ride, 0 % de pixels changés. Captures ciblées : `.shots/phase2/planche.png`, `planche-mobile.png`.

## Reste (phase 3)
- Shoot et audit complets (agent captures), `report.json` : `hover.noHoverChange`, `idleMotion`, `settledMs`, `reduced.*`, `smallTargets`, contraste de chaque état (points 35, 36, 39, 45, 47 du DESIGN.md).
- RAPPORT.md, `pnpm index` (non lancé ici : `dist/index.html` partagé avec les sessions sœurs), publication par la session de correction.
- À surveiller : LCP de l'accueil (h1 caché jusqu'au démarrage du script par `data-split`, sans loader) ; titre de la 404 et liens du menu.

## Décisions et pièges
- Pas de loader, pas de GL, pas de curseur suiveur (curseur natif). Header en absolu.
- GSAP `fromTo` avec `attr: { cx, cy }` seulement dans « from » écrit `cx=""` (erreur console SVG) : poser `cx`/`cy` par `setAttribute` et ne tweener que `r`.
- Contenus douteux non corrigés (carte du PDF, année de reprise, parking, Gault&Millau, avis) : voir phase 1.
- Polices : chemins `/eau-vive-profondeville/awwwards/fonts/...` en dur dans tokens.css.
