# ETAT diabolo-events-awwwards
## Phase 1 (construction-1)
Fait : DESIGN.md, scaffold, engine verbatim, Base/Header/Pied, site.ts, 5 pages, polices, OG, favicon, build. Décisions : enseigne « La Piste Mettet » (Mettet) ; pas de loader ni GL ; pas d’avis ni chef ; liaison Diabolo Events / La Piste à confirmer ; réservation en lien externe + tel + mailto.
## Phase 2 (construction-2), 18/12/2026
Fait : `src/components/Circuit.astro` (tracé stylisé, mini et grand) ; pilote `src/motion/tour.ts` (progression de lecture vers mini-circuit + chrono de l’en-tête, 404 « Hors piste », grand circuit de repos 26 s/tour, allure au pointeur, pause hors écran) ; `src/motion/idle.ts` (recette motion.md) ; `setup.ts` (rideau à damier gauche vers droite, « Au stand », 0,8 s par sens) ; `src/styles/motion.css` (CTA balayage à damier, nav vibreur, liens de manches, liens texte, réduit, sélection, cibles) ; reveals `data-split`/`data-reveal`/`data-intro` sur toutes les pages ; favicon PNG 32 et apple-touch-icon ; build OK (scripts/q.sh build).
Vérifié (script Playwright ciblé, .shots/p2/) : 0 erreur console ni requête échouée, chrono Secteur 1/2/3 puis Tour bouclé, 404 Hors piste, repos en mouvement, réduit 0 texte caché, 390 sans débordement, Tab 1 = skip link.
Reste (phase 3) : shoot complet par l’agent captures, report.json (hover.noHoverChange, idleMotion, loaderMs n/a, contraste AA, cibles), RAPPORT.md, points 35, 45 de la checklist.
Décisions : pas de menu overlay (nav en ligne à 390 px, écrit dans DESIGN.md) ; grand circuit masqué sous 52rem ; tracé du circuit stylisé, pas le plan réel de Mettet (à dire dans RAPPORT.md).
Pièges : la progression transmise par onScroll peut valoir NaN sur une page qui ne défile pas (404) : garde `Number.isFinite` dans tour.ts ; `getPointAtLength` sur le chemin sans `pathLength` (la trace a `pathLength=1`, la géométrie non).
## Phase 3 (construction-3), 18/12/2026
Fait : corrections QA (en-tête, repos, LCP 1012 ms, méta, phrases répétées), build OK, audit 0 FAIL, RAPPORT.md écrit, sources et dist commités.
Reste : critique jury indépendant et seconde passe (non faits), contraste de la note du pied KYW sur la 404 (paquet), OG non régénérée.
Piège : l'autostash d'un agent frère a retiré mes modifications ; commiter vite.
