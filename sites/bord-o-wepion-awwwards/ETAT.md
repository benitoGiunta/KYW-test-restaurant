# ETAT · bord-o-wepion · awwwards · fin de la phase 2 (construction-2)

## Fait
- DESIGN.md : brief, 3 concepts notés, Concept Card, système, checklist points 1 à 18.
- Scaffold Astro + engine (copié du site edgard livré), polices Boska et Switzer, tokens.css, site.css, Base.astro (head complet, JSON-LD Restaurant), Header, Footer (KywFooter), Photo, Rond.
- Contenu : `src/data/site.ts` (coordonnées, horaires, signatures, Écailler, services, histoire), `src/data/carte.ts` (60 plats réels générés de donnees.json), `src/lib/photos.ts` (21 photos du client).
- Pages : accueil, carte, histoire, réservation, 404, toutes en mise en page statique complète. Build OK (`pnpm build:site`, 5 pages), sortie dist/bord-o-wepion/awwwards/.
- Mesures 1440×900, 1280×720, 1024×768, 390×844 : aucun débord horizontal, h1 à gauche ≥ gutter, CTA du hero visible (y 545 à 1440×900, 645 à 390×844).

## Fait en phase 2 (17/12/2026)
- Pilote `src/motion/bord.ts` + `src/motion/idle.ts`, appelés par `setup.ts` : liseré SVG tracé autour de chaque assiette (intro au hero, scroll ailleurs), marli de pointillés qui coule au repos (hero, cercle du pied, 404), accéléré au survol, penché par le pointeur, décalé par le défilement.
- `Rond.astro` : cercles SVG `rond__lisere`, `rond__survol`, `rond__pointille` (props `trace`, `pointille`) ; bordure CSS gardée comme repli statique (`html:not(.motion)`).
- Transition iris depuis le point de clic (0,8 s / 0,85 s). Intro du hero : h1, assiette, bloc CTA.
- Micro-interactions réécrites sous `@media (hover: hover)` + `:focus-visible` + `:active` (fin de site.css) ; nav en `box-shadow` inset (plus de saut) ; téléphone du pied souligné ; survol du lien KYW.
- En-tête étroit : marque réduite au O sous 24,3 rem, nav `nowrap`, « Réserver » 44 px. Pas de menu mobile (décision dans DESIGN.md).
- DESIGN.md : section phase 2 et points 19 à 47 (sauf 35, 41, 45 : phase 3).
- Mesures (Playwright, scratchpad) : aucun débord à 320, 375, 390 sur les 5 pages, aucune cible < 24 px, 0 erreur console, intro réglée à 2,6 s, réduit sans texte caché ; build OK.

## Reste (phase 3)
- Shoot complet (agent captures) : vérifier `idleMotion` (marli du hero), `hover.noHoverChange` (index : lignes non cliquables, survol décoratif ; liens `aria-current` de la nav qui s’épaississent), contraste, `settledMs`.
- OG composée (public/og.png est encore un aplat provisoire).
- Audit, jury, RAPPORT.md, points 35, 41, 45 et 48 à 63, `pnpm index`.
- Hero bureau : bande vide d’environ 150 px entre le nom et l’accroche à 1440×900 (rangée 1 de la grille plus haute que le h1, l’assiette couvre deux rangées) ; à juger en phase 3.

## Décisions et pièges
- Pas de loader, pas de GL (justifié en Concept Card).
- Vignettes rondes de l’index d’accueil : photos décoratives (alt vide), non appariées aux plats (les photos du client ne nomment pas les plats) : à signaler dans RAPPORT.md.
- Données douteuses non corrigées : adresse n° 29 (restaurants.json : 27), téléphone 081/812 229 (restaurants.json : +32 483 16 36 71), lien de réservation « à confirmer », menu Saint-Valentin non repris (édition à confirmer), « Semih » sans nom de famille.
- Le ponton, le parking public et le plain-pied viennent du site client ; « un parking public à proximité » sur /reservation/ est une paraphrase.
- Nom de photo : 18-plat-creme-sombre et 08-table-ronde renommés sans accent dans src/assets/photos.
- Serveur de test port 4417 (phase 1) et 4437 (phase 2) : arrêtés en fin de phase.
- Les lignes de l’index d’accueil ne sont pas des liens : leur survol (liseré tracé, nom en bordeaux) est décoratif.

## Phase 3 (17/12/2026) : QA
- Fait : LCP mobile 3620 à 1060 (accroche plus masquée), phrases répétées supprimées, cibles .lien 24 px, OG composée, audit 0 FAIL, RAPPORT.md écrit, build OK.
- Reste : critique jury indépendant (non fait), recapture carte et cibles .lien, relire 4 contrastes à vérifier de l'accueil, points 35, 41, 45, 48 à 63 de DESIGN.md non cochés avec preuve.
- Serveur 4400 arrêté.
