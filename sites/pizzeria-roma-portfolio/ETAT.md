# ETAT — pizzeria-roma-portfolio (phase 2 sur 3 faite : motion, interactions, mobile, finitions)

## Fait (phase 1)
- Gabarit guinguette ; contenu réel (`site.ts`, `carte.json` 94 plats, deux prix 33 / maxi 50 cm) ; 10 photos ; pages accueil, carte, la maison, livraison, contact, 404 ; palette orange / basilic ; objets part, Colisée, basilic ; favicon.

## Fait (phase 2)
- Mesures navigateur (1440, 390, 320 ; Playwright, 0 erreur console) : aucun débordement horizontal sur les 5 pages ; clics réels des 5 liens d'en-tête OK (elementFromPoint = `<a>`) ; bas de page 1440 : mention « Maquette KYW… » et logo KYW visibles.
- Carte : légende « 33 cm / maxi 50 cm » alignée sur les pastilles de prix (largeur commune `--wprix: 4.8rem`, écart de centre 0 à 2 px) ; sous 480 px le nom prend la ligne et les prix passent dessous (320 px : scrollWidth 375 → 320).
- Nouveau : puces de catégories collantes sur `/carte/` (`nav.puces`, ids `cat-*`, scroll-spy par IntersectionObserver, verrou 1,8 s après clic, défilement des puces en mobile) ; clic géré par `scrollToTarget` car l'ancre native de Lenis ne défile pas ici ; entrée en cascade courte des plats (`tailleCarte`, une fois, `clearProps`, 0 plat resté caché après défilement complet).
- États : survol d'une ligne de plat (fond paille, pointillé et pastille orange, désactivé en `hover: none`), puces et quartiers (hover, rotation), `:active` des boutons, focus visibles conservés ; reduced-motion : transitions coupées, plats et puces statiques, objets saisissables sans chute (testé en capture 1440).
- Mobile : nav fixe en bas resserrée (« Contact » n'était plus coupé : 305 px de large, tient à 360 et 390 ; à 320 elle défile de 13 px dans la pilule) ; Colisée du manifeste déplacé en bas à gauche (il recouvrait le titre « Du frais… » en mobile et en desktop), masqué en mobile.
- OG image refaite (1200×630, orange Roma, Colisée au trait, nom, accroche, « Maquette KYW »). `robots.txt` : Disallow (maquette, conforme).
- Build OK : `node scripts/build-site.mjs sites/pizzeria-roma-portfolio` ; `dist/pizzeria-roma/portfolio/` régénéré. Rien publié.

## Reste (phase 3 / captures)
- Shoot complet et audit (agent captures) ; contrastes à mesurer (orange `#F26A2E` sous encre, `#C2410C` en texte, marquee `.is-ouvert`/`.is-ferme` sur vert).
- « Livré » (mot géant flou → net) est presque entièrement masqué par les cartes en mobile et décentré par la rotation en desktop : à juger sur capture, éventuellement remonter le mot au-dessus des cartes.
- Signature « La table » : en desktop le titre est en partie recouvert par les tirages (comportement du gabarit) ; à confirmer à la revue.
- Finale « Buon appetito » du pied coupée par la bande KYW claire (gabarit, voulu ?) ; vérifier que ce n'est pas lu comme un défaut.
- sloplint non lancé ; `pnpm index` non lancé (à faire par la suite ou la session mère) ; `gabarits/UTILISATION.md` ligne `guinguette | pizzeria-roma` à reporter (gabarits/ protégé).

## Décisions et hypothèses
- Inchangées depuis la phase 1 (hero « Buon appetito ! », aucun avis, pas d'équipe ni de terrasse, réservation par téléphone et formulaire du site actuel).
- Variables `--c-corail` / `--c-canard` gardent leur nom (contrat du moteur).
- Pièges : Lenis `anchors: true` inopérant (voir ci-dessus) ; `.puces` collantes à `top: 5.4rem` desktop / `4.9rem` mobile calés sur la hauteur de l'en-tête (~83 / ~72 px) ; en desktop deux catégories partagent une ligne de grille (Viande | Desserts), d'où le verrou du scroll-spy.

## Phase 3 (QA) faite
- Mot « Livré » remonté, finale du pied recadrée (voir RAPPORT.md) ; 404 axe = artefact serve.mjs. Build OK, rien publié. Reste : `pnpm index`, UTILISATION.md (session mère).
