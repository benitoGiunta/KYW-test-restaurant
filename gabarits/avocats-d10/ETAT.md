# avocats-d10 « Panneaux empilés » : état

## Phase 1 (structure et contenu) : faite le 23/12/2026
- `DESIGN.md` écrit. Build OK : 27 pages, `dist/gabarits/avocats-d10/`.
- Pages : accueil (pile de 9 panneaux, index, équipe, honoraires), matières + 9 fiches, mémos + 9 listes, avocats, honoraires, rendez-vous (`?matiere=<id>` préremplit), contact, mentions, 404.
- Fichiers clés : `src/data/pile.ts`, `src/lib/scenes.ts`, `components/{Scene,Tete,Index,Header,Jumele,Footer,Vignette}.astro`, `styles/{tokens,base,pages}.css`.
- Données : `site.ts` du socle (durées relatives neutralisées), `memos.ts` (111 liens). Exemple marqué : étapes et documents du rendez-vous. Aucune photo libre ; portraits du cabinet en N/B.

## Phase 2 (signature et mouvement) : faite le 23/12/2026
- `src/motion/pile.ts` (branché par `motion/setup.ts`) :
  - Bureau (≥ 900 x 701, motion) : le panneau recouvert recule (scale 0,94, origine en haut) et s'assombrit (`--ombre` → 0,5 sur `.pan::after`), scrubé sur l'arrivée du suivant. start/end calculés sur le flux (somme des `offsetHeight`, top sticky lu par `getComputedStyle`), pas sur le rendu sticky.
  - Mobile (< 900) : chaque panneau se pose en entrant (y 40 → 0, scale 0,97 → 1, scrub).
  - Clavier : décision prise contre « seul le panneau actif tabbable » (cachait le contenu aux lecteurs d'écran) : tous les liens restent tabbables, un focus dans un panneau recouvert ramène ce panneau en tête de pile (saut immédiat, `scrollToTarget(y, true)` ajouté au moteur). Vérifié : focus sur le panneau 01 depuis le 03 → scrollY 0, lien visible.
  - Tracé des scènes à l'entrée : classe `.is-trace` posée par ScrollTrigger (`top 82%`), dessin en CSS.
- `src/styles/motion.css` (importé dans `Base.astro`) :
  - Tracé : `pathLength="1"` + `stroke-dasharray: 1 1.1`, offset 1,05 → 0 (pas de point de cap rond au départ). Ordre `--i` posé par `Scene.astro` : céladon d'abord, ocre en dernier. `data-trace="load"` (panneau 01, panneaux de tête) = keyframes CSS sans JS ; `"scroll"` = caché seulement après `.is-booted` (aucun flash, scènes visibles si le JS tombe).
  - Moment mémorable : le sanglier (`.scene--bail-voisinage .scene__ag`) fouille le champ une fois tracé (groin qui plonge deux fois toutes les 5 s) ; son corps est rempli de tourbe et masque les sillons (desktop et 390 px vérifiés).
  - Entrée du panneau 01 et des panneaux de tête : translateY 28 px + scale 0,985 en 0,8 s, sans opacité (hero peint au premier rendu) ; bords en stagger (`--k`) qui sortent de sous le panneau. `.feuille--ouverture, .tete { isolation: isolate }` (sinon le panneau 01 passait au-dessus du 02 à 390 px).
  - Jumelé : la moitié survolée se remplit d'ocre par le bas ; `:active` scale 0,97 (boutons aussi).
  - Transition de page (`setup.ts`) : panneau brun à coins arrondis qui monte, la page quittée recule (scale 0,96) ; reduced motion = fondu du moteur.
- Reduced motion : scènes tracées d'emblée, pas de scrub ni d'entrée, sticky CSS conservé (vérifié sur l'accueil et une fiche).
- `public/favicon.svg` (pile de trois panneaux) et `public/og.jpg` (1200x630, panneau 02 et sanglier, 42 Ko) propres au gabarit.
- Captures ciblées (port 4518, script `scratchpad/d10p2-cap.mjs`) : 0 erreur console, scrollWidth 390 = 390. Planche à côté de l'étalon avvr : tient sur composition (panneaux, tenue sombre) et détail ; pas de photo, assumé (scènes au trait).
- Build OK après la phase 2.

## Phase 3 (QA) : points à vérifier
- Panneau 01 : hauteur à 1440x900, 1280x800 et 1024x768 (il grandit si le contenu dépasse ; les 8 bords doivent rester visibles).
- Sticky désactivé sous 700 px de haut (le scrub aussi, même media) ; 390 px : barre basse, menu `details`, index replié.
- Accueil bureau : grand vide entre les questions et les boutons de chaque panneau (actions en `margin-top: auto`) ; à juger sur les captures, éventuellement centrer le bloc.
- `public/photos/` contient encore les JPG pleine taille du socle (portrait-*.jpg, bureau-*.jpg…) : supprimer ceux qu'aucun HTML ne cite.
- Puis `apercu.png` (attendre ~6 s : tracé et entrée), `FICHE.md`, `RAPPORT.md`, et `pnpm index` à la clôture.

## Phase 3 (QA) : faite le 23/12/2026
- Index replié sur l'accueil seulement (CLS mobile de `/matieres/` corrigé), photos inutilisées supprimées, méta-descriptions des fiches.
- Audit 0 FAIL ; `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits ; `dist/gabarits/avocats-d10/` à jour.
- Reste (clôture) : `pnpm index`, commit.
