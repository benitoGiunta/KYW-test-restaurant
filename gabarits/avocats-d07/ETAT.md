# avocats-d07 · Roue des situations · état

## Fait (phase 1, 23/12/2026)
- DESIGN.md (concept, système, wireframes, généricité). Cahier : data/portfolio-avocats/directions.json (d07).
- Copie du socle, polices Bespoke Slab et General Sans dans public/fonts/, portraits recadrés carrés en WebP (public/photos/).
- Données : src/data/site.ts (étapes du cahier, illustratif) ; src/data/situations.ts (23 situations, ton, question FAQ ou sous-matière, textes d'interface).
- Composants : Roue (statique + listbox : clic, flèches, molette, boutons, snap mobile), Panneau, Pastille, Header (+ barre basse mobile), Footer.
- 40 pages : accueil, 23 situations, matières (index + 9), avocats, honoraires, rendez-vous (prérempli ?situation= / ?matiere=), contact, mentions, 404.
- Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d07` -> dist/gabarits/avocats-d07/. Non commité.

## Fait (phase 2, 23/12/2026)
- Signature (src/components/Roue.astro) : roue continue pilotée par `etat.pos` (20° par cran, centre de rotation à -31rem = centre de l'arc ::before), crans voisins réduits (scale 0.5) et estompés ; Draggable + InertiaPlugin sur un pivot (trigger [data-roue-liste]), snap par cran puis choisir() ; molette, flèches, boutons et clic tournent la roue (tween 0.8 s expo.out) ; l'aplat suit le cran le plus proche pendant le glisser (transition CSS 0.6 s) ; panneau en fondu montant au changement. Entrée : la roue arrive en tournant de 90° (1.8 s, timeline intro) ; au repos : oscillation de 2° toutes les 6 s jusqu'au premier contact (pointer, molette, clavier, focus). Graduations (.roue__axe, conic-gradient) qui tournent avec la roue, repère fixe (.roue::after).
- ≤ 800 px : liste à snap natif conservée, crans inclinés selon l'écart au centre (5° par largeur), entrée des 3 premiers crans en arc.
- Transition de page (src/motion/setup.ts) : l'aplat de la page quittée tourne sur un centre à gauche (70° -> 0) puis repart (-70°).
- États : .btn transition + :active ; cran au focus-visible ; cran voisin hover 0.7 ; curseur grab/grabbing. Étapes empilées légèrement inclinées (rotate par --i, aucune en mobile).
- Repli CSS des crans (data-ecart) limité à `(min-width: 801px) and (prefers-reduced-motion: no-preference)` : en reduced motion la liste complète réapparaît (bug corrigé).
- En-tête 801-1100 px : nav sur une 2e ligne (le bouton Rendez-vous débordait à 820).
- favicon.svg (paille, arc et repère) ; og.jpg = capture 1200x630 de l'accueil au repos.
- Captures ciblées (port 4512, script /tmp/claude-0/s/467410499116/scratchpad/d07/cap-d07.mjs) : 0 erreur console, aucun débordement à 1440/1024/390 ; bouton Rendez-vous du panneau à 503 px du haut à 1440x900 (visible sans défiler) ; glisser, clavier, transition et reduced motion vérifiés. Build OK.

## Reste (phase 2, non fait faute de réponses)
- Planche à deux contre l'étalon d.law non faite (pas de capture de l'étalon relue) ; passe « retire un accessoire » à faire en phase 3 si besoin.
- Graduations de la roue peu visibles à 1440 (traits de 0.3° sur 0.6rem) : à juger sur capture pleine résolution, épaissir si invisibles.
- Révélations : seules celles de la phase 1 (14 data-reveal) ; aucun data-split ajouté aux h2.
- 820 px recapturé après le passage de la nav sur 2 lignes : plus de débordement.

## Reste (phase 3)
- QA complète (aucune capture ni audit navigateur fait), apercu.png, FICHE.md, RAPPORT.md.

## Pièges et points à vérifier
- Jamais vu dans un navigateur : hauteur de la roue (34rem) et chevauchement des crans à contrôler, surtout avec les phrases longues (bail, infractions financières) à 1024 et 820 px.
- Desktop avec mouvement : transforms, opacité et visibilité des crans écrits en style inline par rendre() (classe .est-tournante) ; les règles data-ecart ne servent qu'au repli. Ne pas remettre de transition CSS sur .roue__cran en mode tournant.
- Le scratchpad est partagé avec d'autres agents : garder les fichiers sous scratchpad/d07/.
- Les résumés du site finissant par « : » sont nettoyés par phrase() (src/data/situations.ts).
- FAQ juridique non datée (dossier) : à faire relire ; mention « Extrait de la FAQ du cabinet ».
- sharp : lancer les scripts d'image avec le chemin de node_modules/.pnpm/sharp@*/node_modules.

## Phase 3 (23/12/2026) : faite
- CLS mobile 0,387 -> 0 (styles .js .scene), titres, horaires. Audit 0 FAIL. FICHE.md, RAPPORT.md, apercu.png.

## Révision 1 (23/12/2026) : faite
- JURY-1 : F1 et 7 F2 faits, F3 survols et premier rendez-vous faits, F3 transition non faite. Détail et preuves : REVISION-1.md.
- Roue : angle non linéaire (`angle()`, PAS 13°, PAS_LOIN 4°), rayon 40,5 rem (origine -40.5rem, crans à left 4.5rem, arc et axe 76.5rem centrés à -36rem) ; voisins sur une ligne (classe `.est-centre` posée par rendre(), largeur inline compensée) ; molette verticale rendue à la page.
- Piège : tout réglage qui ne vaut qu'avec JS se met sous `:where(.js)` + media query (CLS), pas sur `.est-tournante`.
- Build OK, non commité.

## Révision de collection (23/12/2026) : faite
- P6 rendu visible : aplat par situation en rotation ciel/paille/menthe (1re = ciel), sections « Trois choses à faire » et « Qui paie l'avocat ? » qui suivent (`[data-ton-suit]`, `teinter()` dans Roue.astro), pastilles d'aplat sur l'arc (bureau), cartes voisines colorées (mobile). og.jpg refait (ciel). Chiffres d'ancienneté : 0 dans dist. Détail : REVISION-collection.md.
- apercu.png non régénéré (clôture). Build OK, non commité.
