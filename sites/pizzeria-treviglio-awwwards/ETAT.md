# ETAT : pizzeria-treviglio awwwards, fin de la phase 3 (QA faite)

## Fait (phase 1)
- DESIGN.md (concept A « Trois couches », Concept Card, système, plan), 5 pages, contenu réel, build.

## Fait (phase 2)
- `src/motion/margherita.ts` (module pilote) : variable `spin` distribuée aux `[data-spin]` (anneau « Margherita · sauce tomate · mozzarella · basilic · 11 € » autour de la pizza du hero, Margherita en couches de l'accueil, 404), accélérée par le défilement, inclinée par le pointeur, `startIdle()` un tour en 120 s, pause hors écran (IntersectionObserver), rien en mouvement réduit.
- Signature « napper » : transition de page en trois couches (rosso, bianco, verde) en `clip-path: circle()` depuis le point de clic, retrait en anneaux concentriques vers le centre (0,94 s / 0,80 s) ; intro de la pizza du hero (rond qui grandit + quart de tour) ; ronds photo et Margherita qui se nappent à l'entrée de section.
- `src/motion/menu.ts` + `Header.astro` : menu mobile (≤ 900 px) « Menu » / « Fermer », `aria-expanded`, couche verde plein écran, focus piégé, Échap, focus rendu ; « Réserver » reste visible en en-tête (44 px).
- Hovers 3 rôles (CTA nappe depuis le pointeur, soulignés, lignes d'index glissantes + rond de sauce), `:focus-visible` et `:active` équivalents, `@media (hover: hover)`.
- Titres h2 en `data-split="lines"`, `.hero__bar` en `data-intro`.
- Finitions : `::selection` par couche, favicons PNG 32 et 180, insécables des horaires, survol du pied KYW.
- Tests Playwright ciblés (serveur port 4472, arrêté) : 0 erreur console ; transition et retour arrière OK ; menu OK ; débordement 0 sur les 5 pages à 390 ; réduit : 0 élément caché. Build OK.
- DESIGN.md : checklist 19 à 47 (phase 2) avec preuves.

## Reste (phase 3)
- Shoot complet par l'agent captures, puis lecture : `idleMotion`/`settledMs` (l'anneau de texte tourne : vérifier que `settledMs` reste non null ; sinon ralentir `TOUR_S` dans `margherita.ts`), `hover.noHoverChange`, contraste (anneau bianco sur rosso, `--c-muted` sur rosso), cibles, axe, LCP.
- Pages carte, à propos, réservation, 404 : pas relues en capture complète en phase 2.
- OG à regénérer après les changements du hero (`public/og.png`).
- RAPPORT.md (phase 3).

## Décisions
- Pas de loader, pas de GL, pas de curseur suiveur (Concept Card : le premier écran est déjà le meilleur).
- Pas d'épinglage : le concept est en couches successives, pas en scène.
- Le rond du hero n'est pas mis en repos (photo texturée : trop de pixels changés pour `settledMs`) ; c'est l'anneau de texte qui tourne.

## Pièges
- Une chaîne Bash qui contient un script non enveloppé par `scripts/q.sh` (planche.py, node) est refusée en entier, heredoc compris : écrire le script avec l'outil Write.
- `planche.py` recadre les captures mobiles : mesurer la position réelle (`getBoundingClientRect`) avant de conclure à un débordement.

## Phase 3
Fait : corrections contraste rosso, cibles pied, débordement anneau, hovers logo ; rebuild et audit 0 FAIL. Reste : critique jury indépendant (Agent absent), OG à regénérer si le hero change.
