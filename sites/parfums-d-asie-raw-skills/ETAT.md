# ETAT · parfums-d-asie-raw-skills · phase 2 sur 3 (30/12/2026)

## Fait en phase 1 (non refait)
- DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; objet directeur : **la lanterne carrée suspendue** (photos 00, 01, 02, 05) ; composants cadre-lanterne, médaillon, cordon, halo.
- 5 pages (accueil, carte, la salle, infos, 404), données importées de `donnees.json` (122 lignes, 128 prix, 6 menus), R19 complet (`verifier-livraison.mjs`).

## Fait en phase 2
- **R10 mouvement** (`src/styles/mouvement.css`, `src/scripts/lanterne.js`, détail dans DESIGN.md « Mouvement signé ») : entrée de l'accueil (cordon, allumage de la lanterne, halo, texte), révélation au défilement (balancement amorti des lanternes `[data-balance]`, cordons de titre), interaction signature (lanterne de la scène qui suit le pointeur + médaillons qui s'allument au survol), transition de page entre documents avec éléments partagés `titre` (h1) et `tete` (cadre-lanterne de tête), 560 ms, sortie puis entrée.
- Survols ≥ 2 propriétés : mesurés par Playwright sur accueil, carte, infos (18 à 24 liens par page) : tous à 2 propriétés ou plus après correction (nav courante : + box-shadow ; logo : + translation du lien).
- Reduced motion : mesuré, classe `.anime` absente, h1 sans animation, opacité 1 ; `@view-transition` seulement sous `no-preference`.
- **R11** : filtre texte de la carte (nom ou numéro, révélé par JS) ; « canard » → 14 plats, « 40 » → 1 plat. Une seule famille ouverte à l'ouverture + lignes resserrées en mobile : carte 390 = **5 801 px** (< 6 000 ; 6 737 avant).
- **R16 / R17** : en-tête mobile sur deux rangées (logo + bouton Réserver, puis navigation) ; sur l'accueil, le bouton d'en-tête n'apparaît qu'après la scène (un seul appel principal par écran ; sans JS il reste masqué sur l'accueil, les appels de la page restent). 390 × 844 mesuré : accueil h1 522-625 px + CTA + image dans l'écran ; carte, salle, infos, 404 : h1 entier + CTA dans l'écran ; image dans l'écran sauf infos et 404.
- R4 : h1 accueil 120 px à 1440 ; R18 : h1 intérieurs à 200-220 px du haut. R22 : aucun débordement à 390, 768, 1280, 390 → 800 → 390 (4 pages).
- Build OK, `verifier-livraison.mjs` : OK R19 (polices 55,1 Ko).

## Reste (phase 3)
- Captures complètes (agent « captures ») puis CONTROLE.md (R1-R22 avec preuves) et relecture R20.
- R17 infos : pas de photo dans le premier écran mobile (le numéro en très grand y tient le rôle visuel, le plan stylisé est plus bas) ; à trancher en phase 3 (remonter le plan, ou cadre-lanterne réduit de la photo 04, déjà en frise sur « La salle »).
- R8 contrastes calculés et R5 (naturalWidth en DPR 2) non mesurés par script.
- Socle D non téléchargé (Refero, design.md lint, web-typography, Modern Web Guidance) ; seules les skills Emil Kowalski l'ont été (phase 2).
- `pnpm index` laissé à la session mère.

## Décisions et hypothèses
- Phase 1 : voir DESIGN.md (pas de photo de plat ; 00 en cadre ≤ 1240 px ; commande et livraison non affichées ; réservation par `tel:` ; logo recoloré rouge-lanterne ; Lanterne.astro ne lit pas `src.width`).
- Restaurant de salle (réservation par téléphone), pas de commande en ligne sûre : pas de CTA collant mobile ; le bouton d'en-tête collant en tient lieu.
- La révélation ne masque rien (balancement seulement) pour que les captures pleine page et le rendu sans JS restent complets.
- Transition : navigation entre documents native (pas de ClientRouter) ; sans prise en charge, navigation normale.

## Pièges
- Lanterne.astro : `priorite` ajoute `lanterne--tete` (élément partagé `tete`) ; `balance={false}` sur la scène (elle a sa propre entrée).
- `.index-carte` mobile : `top: var(--entete-h-m, 5.9rem)` calé sur l'en-tête à deux rangées (95 px mesurés, léger recouvrement sous l en-tête voulu) ; à revoir si l'en-tête change.
