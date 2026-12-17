# ETAT pizzeria-treviglio · portfolio · phase 2/3 (17/12/2026)

## Fait en phase 1
Gabarit forno adapté, données réelles (`site.ts`, `carte.json`), 7 pages, palette brun/farine/tomate, 8 photos réelles, build OK, noindex, mention Maquette KYW, pied KYW.

## Fait en phase 2
- Motion du gabarit relu et vérifié : loader four, rideau, hero, levée (--p scrubée), marquee lié à la vélocité, compte à rebours, fiches en stagger. 0 erreur console (hors 404 volontaire).
- Signature « braise » : hero avec respiration de lueur (opacité 3,6 s) et zoom lent de la photo (22 s), flèche « Descendre » qui bat ; levée avec grain + vignette en multiply qui masque l'agrandissement d'une source de 300 px (plus marqué à p=1).
- Interaction ajoutée : filtre de recherche sur `/pizzas/` (sans accent, nom + description, `role=status` annonce « N pizzas sur 25 », message si aucun résultat, champ masqué sans JS). Testé : 25 → 1 → 0 → 25.
- Réservation : lien vers le formulaire de contact du site actuel (`site.reservation.url`, présent au dossier).
- Logo client affiché sur `/histoire/` (figure transparente, alt descriptif).
- Mobile : débordement horizontal corrigé sur l'accueil (étiquette `fiche__tag` en nowrap faisait 401 px à 390) ; 0 débordement à 360 et 390 sur 7 pages ; cibles tactiles 44 px (marque, nav, flèche, liens d'actions) sous `pointer: coarse`.
- Reduced motion : 0 animation infinie, rien de masqué (accueil, pizzas), levée affichée dans son état final, compte à rebours à la minute.
- Clics réels sur les 5 liens d'en-tête depuis les 6 pages : OK. Bas de page en 1440 (accueil, pizzas, réservation) : bande du site, mention « Maquette KYW… » et logo KYW visibles.
- Build OK (`scripts/q.sh`, journal `.logs/tg2-build.log`). Serveur de test (PID 5474) arrêté.

## Reste (phase 3 / captures)
- Shoot complet et audit (axe, LCP, clavier) : non faits (agent captures).
- Levée en 1440 reste molle (source 300 px) : limite de données, pas de correctif possible sans nouvelles photos ; ne pas la noter comme régression.
- Photos libres placeholder : non ajoutées (rien d'illustratif marqué `placeholder: true`).
- `gabarits/UTILISATION.md` (ajouter pizzeria-treviglio à la ligne forno) et `pnpm index` : non faits (gabarits/ interdit, index partagé avec les autres sites du lot).
- Faux positifs attendus : 404 de `shoot --crawl` sans h1/lang ; `skipLinkFirst`.

## Pièges
- Fiche `.fiche__tag` (nowrap) fait déborder la grille mobile : `minmax(0, 1fr)` + tag en bloc sous 768 px.
- `scrollIntoView` sur le filtre le place sous l'en-tête fixe : `scroll-margin-top: 9rem`.

## Phase 3/3 QA (17/12/2026)
Fait : lecture QA-build + planche accueil ; contraste note du pied KYW surchargé ; capture ciblée mobile 390 de la section signatures (OK) ; rebuild OK (journal .logs/tg3-build.log) ; RAPPORT.md écrit. Serveur de test arrêté. Reste : `pnpm index`, commit/publication par la session mère.

## Relecteur-site passe 1 (17/12/2026)
Fait : REVUE-1.md écrit (verdict A_CORRIGER, 0 F0, 2 F1, 5 F2, 7 F3). Reste : révision des F1 (liens du manifeste en aria-hidden sur l'accueil ; photos 300 px agrandies en plein cadre) puis F2. Pièges : QA-revue1 ne couvrait que 3 pages et ses « pas de robots/sitemap » et contraste de la 404 sont des faux positifs.
