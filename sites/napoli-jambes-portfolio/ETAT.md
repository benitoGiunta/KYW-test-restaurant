# ETAT : napoli-jambes, portfolio, phase 3 sur 3 (QA) terminée

## Fait (phase 1 + phase 2)
- Phase 1 : gabarit **affiche** adapté, 5 pages, carte réelle (143 articles), pizza tartiflette en 5 couches. Voir DESIGN.md.
- Phase 2, corrections de fond trouvées en navigateur :
  - Hero : la pizza sortait de l'écran (x = 9759 px) car la colonne auto de `.hero` prenait la largeur du marquee. `minmax(0, 1fr)` sur `.hero` et `.hero__grille` ; titre sur toute la largeur (parent en `display: contents`), baseline + CTA à gauche, pizza (32 rem) à droite ; mobile en colonne, titre à 14 vw.
  - Signature « ça s'empile » : le trigger ScrollTrigger était la scène sticky (start > end, saut d'un coup). Trigger = `.empile`. Vérifié : couches 1 à 5 apparaissent en scrub, items 01 à 05 s'allument, prix en fin de course. Liste ramenée à `min(--t-xl, 3.4vw)` (elle chevauchait la pizza en 1440). Prix en `15cqi` + nowrap.
  - Prix « dès 11,00 € » des tailles : conteneur `cqi`, 2 colonnes (au lieu de 3 avec une vide), plus de débordement mobile. Adresse du « Venir » à 8,2 vw en mobile (« BOURGMESTRE » était rogné).
  - En-tête 768 à 1023 : pastille masquée (le menu « COMMANDER » était rogné), `nowrap` sur les liens.
- Motion ajouté (src/motion/drivers.ts) : `heroPlat` (les 5 couches de la pizza tombent à l'intro, puis parallaxe au pointeur, souris seulement) ; `carteCats` (barre de catégories collante sous l'en-tête, catégorie courante `aria-current`, défilement horizontal de la barre en mobile, clic = tween gsap + `jumpTo` car Lenis ne suit pas les ancres) ; `carteRecherche` (recherche instantanée nom + description, sections vides masquées, état annoncé `role=status`, message « aucun résultat », bouton Effacer, focus rendu).
- États : hover liste de la carte (jaune), chips actives/hover/active, focus-visible sur le champ, `[hidden]` forcé, cibles tactiles 44 px (chips, liens en `pointer: coarse`).
- Reduced-motion : intro et parallaxe coupées, pile complète et liste allumée, claque/cercles sans animation, scrolls d'ancre immédiats, transitions CSS à 0.
- Mesures (script maison, 3 viewports x 4 pages x reduced/non) : aucun débordement horizontal (`scrollWidth` = largeur), 0 erreur console ; clics réels de l'en-tête 1440 sur 4 pages : 0 KO ; bas de page 1440 (index et carte) : logo KYW, mention maquette visibles, `noindex, nofollow` ; seule cible < 40 px : « Réalisé par » du paquet kyw-footer (24 px, hors périmètre).
- Build OK : `scripts/q.sh nj2-build node scripts/build-site.mjs sites/napoli-jambes-portfolio`. `pnpm index` NON lancé (laisser à la session mère pour éviter les conflits sur dist/index.html).

## Reste (phase 3 et agent captures)
- Captures complètes + audit (non faits ici, consigne) ; vérifier la planche carte 375 (hauteur 21 000 px) et le loader.
- Photos : toujours le logo et l'image générique Takeaway (4 recadrages marqués illustratifs) ; `photos.mjs sheet/get` non tenté (réseau, sobriété). À tenter en phase 3 si le budget le permet (placeholder: true, crédit colophon).
- RAPPORT.md (placeholders, shoot/audit) à écrire en phase 3. `gabarits/UTILISATION.md` : ajouter `affiche : makimono, napoli-jambes` (consigne : ne pas toucher gabarits/).
- Défauts du gabarit affiche (hero/marquee, trigger empile) consignés dans data/usage/test-3/lecons-proposees/napoli-jambes.md, gabarit non modifié.

## Pièges
- Lenis : `window.scrollTo` et `lenis.scrollTo(nombre)` ne déplacent rien en test ; utiliser `page.mouse.wheel` en boucle, ou `jumpTo`.
- Le `scrollWidth` ne détecte pas un élément hors écran à `overflow-x: clip` : mesurer `getBoundingClientRect().x` des éléments clés (le hero l'a prouvé).
- Hypothèses inchangées de la phase 1 (nom, horaires, avis, Takeaway : voir DESIGN.md).

## Phase 3 (QA)
- Fait : lecture QA-build.md et planche accueil ; image pizzas-four allégée ; 404.html réelle vérifiée (axe 0) ; RAPPORT.md écrit ; build final OK.
- Reste : photos réelles, UTILISATION.md, `pnpm index` et publication par la session mère.
