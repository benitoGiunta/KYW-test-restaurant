# ETAT · dolce-vita-wepion · raw-skills · fin de phase 2 (construction-2)

## Fait
- Harnais : skills du dossier copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero 89174b8, design.md 326ec86, web-typography 5702729, Emil 3ee2f06). Modern Web Guidance non interrogé (budget de réponses).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (enseigne 02, néon 03, faïence 09-10), choix motivé : **l'enseigne en drapeau** (02 + logo 99).
- `DESIGN.md` : lint `@google/design.md` 0 erreur (4 avertissements « orphaned-tokens / primary », sans effet), export `css-vars` → `src/styles/tokens.css`. Palette du lieu, deux voix (Fraunces 600 italique / Instrument Sans 400-600, 55 Ko woff2 auto-hébergés), composants R1 (potence, plaque, assiette, ligne d'enseigne, flèche SVG), table photo → emplacement, « Outils raw-skills » (O3, O5, O7, O8, O12 retenus), R1 à R22 dans Do's and Don'ts.
- `PLAN-SECTIONS.md` : sections par page, formes exclusives, R11/R13/R15/R16.
- Pages : accueil (scène enseigne + assiette margherita, signatures avec prix, néon + citation, diptyque salle/terrasse, notes, appel), carte (86 lignes : sélection illustrée, index collant, filtre CSS `:has()` sans JS, familles `<details>`), la maison (côte à côte, duo à potence, devise, fait maison), infos (enseigne entière, numéro géant unique, horaires en plaques, plan SVG stylisé, réseaux), 404 de marque (plaque décrochée).
- `src/data.js` lit `data/restaurants/dolce-vita-wepion/donnees.json` et normalise (prix « 16,50 ou 22 € », heures « 12 h à 14 h », descriptions parasites « À table » / « Les pizzas » retirées).
- R19 : garde dans `Base.astro` + `verifier-livraison.mjs` → OK (5 pages, og 1200×630 composées, favicons, JSON-LD, noindex, mention KYW unique via `@kyw/footer`, aucune image JPEG/PNG servie hors og/kyw).
- Build : `scripts/q.sh drw-build node scripts/build-site.mjs sites/dolce-vita-wepion-raw-skills` passe.
- R12 : 86 plats, 86 prix sur la ligne du plat.

## Fait en phase 2 (construction-2)
- Mouvement R10 (skill emil-design-eng ; détail dans DESIGN.md « Motion ») : entrée de l'accueil (potence tracée, enseigne qui pend, assiette posée), révélation au défilement (plaques qui pendent, assiettes posées, potences tracées ; `src/scripts/enseigne.js`), signature « la plaque se balance » au frôlement (WAAPI, sens et vitesse du pointeur), transition de page `view-transition-name: titre-page` sur chaque h1 (560 ms, ancien titre effacé avant le nouveau), en-tête partagé.
- Survols : contrôle Playwright de tous les liens des 5 pages (pied KYW exclu) : chacun change ≥ 2 propriétés (corrigé : lien de la page courante dans la nav, disque du logo, numéro géant sans letter-spacing).
- Reduced motion : aucune classe `motion`, 0 `data-pend`, 0 animation (mesuré) ; `@view-transition` seulement sous `no-preference`.
- Mobile / R22 : débordement corrigé sur la carte (index collant en `minmax(0, 1fr)`, 1224 px → 768) et sur la 404 à 390 (plaque inclinée plus étroite) ; `--entete-h` (68 px, 88 px sous 760 px) pour `top` de l'index collant et `scroll-padding-top`. scrollWidth = largeur à 390, 768, 1280, 1440 sur les 5 pages.
- R17 (390×844) : accueil h1 442-587, CTA bas à 722 ; assiette du héros ne passe plus sous la potence. h1 de chaque page au-dessus du pli.
- R19 : `verifier-livraison.mjs` OK (55,1 Ko de polices) ; 0 glyphe Unicode d'icône dans dist/.
- Build : `scripts/q.sh drw2-build node scripts/build-site.mjs sites/dolce-vita-wepion-raw-skills` passe.

## Reste prévu en fin de phase 2 (traité en phase 3)
- QA complète section C de regles.md par l'agent captures puis phase 3 : R3 (vides 1440×900), R5 (naturalWidth), R8, R9, R11 (hauteur mobile de la carte), R18, R20 (relecture visuelle), CONTROLE.md (tableau R1-R22).
- Vérifier sur capture image par image la transition de page entre chaque paire de pages (seul accueil → carte contrôlé : aucune superposition de titres).
- Pas de CTA collant mobile : restaurant de table (commande à emporter secondaire) ; la pastille du numéro dans l'en-tête sticky tient ce rôle. À réévaluer si la revue le demande.
- Modern Web Guidance non consulté (budget de réponses).

## Décisions et hypothèses
- Objet directeur : enseigne en drapeau (photo 02), visible en entier sur infos ; disque aux couverts (logo 99) = composant assiette et logo d'en-tête.
- Réservation : téléphone uniquement (donnees.json) ; numéro géant une seule fois (infos) ; CTA géranium.
- R14 : pas de nombre d'avis Google (500+ / 483 contradictoires), pas de date exacte d'ouverture (année 2017 seule, concordante), pas de nom de famille du chef, pas de statut ouvert/fermé, pas de couverts.
- Photos écartées : 01 (doublon de la façade, enseigne coupée), 06 (doublon de 05), 09 (burrata estivale sans plat correspondant à la carte).
- Familles de la carte ouvertes par un script d'une ligne à partir de 900 px (sans JS : seule l'ardoise ouverte, tout reste accessible au clic).
- Pas de commit : le dossier de travail n'est pas un dépôt git dans cet environnement.
- Phase 2 : le h1 et l'image du héros ne passent jamais par l'opacité 0 (LCP) ; seuls accroche et CTA s'estompent.
- Phase 2 : le contrôle des survols lit l'état de repos 80 ms après avoir éloigné la souris ; un échec isolé sur un lien du pied pendant sa révélation est un faux positif (revérifié à part).

## Phase 3 (construction-3) · terminé
- QA faite : `CONTROLE.md`, `RAPPORT.md`. Build et verifier-livraison OK. Rien à reprendre ; restes connus dans RAPPORT.md.
- Piège : `&nbsp;` dans une prop ou une expression Astro casse le build ou s'affiche tel quel ; utiliser le caractère U+00A0.
