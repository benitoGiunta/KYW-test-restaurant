# ETAT · brasserie-du-quai-raw-skills · fin de phase 2 (01/01/2027)

## Fait (phase 1)
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (casier du bar, baie vitrée, plateau de l'écailler), choix « le casier » (`11-bar.jpg`, `16-deco-machine-a-ecrire.jpg`) sur critères écrits.
- `DESIGN.md` : front matter jetons, implementation principles, palette relevée sur les photos (R9), Gambetta + Switzer (R8), 4 composants R1 (Casier, Rayonnage, Tablette, Etiquette) et leurs pages, table photo → emplacement (R5), R1–R22 en Do's and Don'ts, « Outils raw-skills » (O2 adapté, O5, O7, O11, O12 retenus ; les autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, fonds, R11/R13/R15/R16 logés.
- Pages : accueil (scène rayonnage pleine page avec la Meuse, étagère des 6 plateaux, trois classiques, citation Michelin, appel de fin), carte (sélection illustrée, index collant en rayonnage, 11 familles `<details>`, 75 lignes), maison (baie, trois espaces, mur des niches, cuisine), infos (numéro en très grand, seule occurrence ; horaires en deux saisons selon la date de build ; plan stylisé SVG ; contact et avis), 404 de marque.
- `src/data.ts` : tout vient de `donnees.json` (prix normalisés fr-BE, horaires saisonniers, histoire réduite à la phrase sûre).
- Livraison R19 : og.png 1200×630 composé (`generer-images.mjs`, sharp), favicons, canonical, JSON-LD Restaurant, polices 55,1 Ko préchargées, AVIF/WebP. `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh brasserie-du-quai-raw-skills-build node scripts/build-site.mjs sites/brasserie-du-quai-raw-skills` : OK (5 pages).
- Contrôles par script : 0 glyphe Unicode d'icône (R21) ; tous les prix de donnees.json présents sur la carte (R12) ; aucune mention « à confirmer » rendue.

## Fait (phase 2)
- R10 mouvement signé (détail dans DESIGN.md § Mouvement) : `src/styles/mouvement.css`, `src/scripts/mouvement.js`, `src/scripts/carte.js`. Entrée « le casier s'éclaire » (accueil, CSS pur) ; révélation au défilement (casiers qui s'allument, planches et tablettes qui se posent, une fois, rien de masqué dans le premier écran) ; signature « tirer le casier » (index de carte → famille ouverte, casier qui s'avance, plaque courante allumée, index qui suit la lecture) ; transition de page entre documents (`@view-transition`) avec `photo-tete` et `titre` partagés, 520 ms, ancien titre sorti avant l'entrée du nouveau.
- Survols à 2 propriétés : 100 liens mesurés à 1440 (Playwright, getComputedStyle avant/après), 95 OK ; les 5 restants = logo d'en-tête (couleur sur le lien + rotation/échelle du médaillon SVG enfant, non vue par la mesure sur le seul `<a>`). Pied KYW intact.
- R11 : filtre « Chercher un plat » (révélé par JS, état vide « Aucun plat ne correspond… »), `<details>` animés par `::details-content`. Hauteur carte à 390 : 3 996 px (< 6 000).
- R16 : le bouton plein de l'en-tête passe en contour quand le bouton de la page est à l'écran (IntersectionObserver) : 1 seul bouton plein par écran mesuré sur les 5 pages à 390 et 1440.
- R4 : `--t-1` porté à `clamp(3rem, 1.6rem + 4.4vw, 5.75rem)` : h1 des pages intérieures 88,96 px à 1440 (accueil 128,96 px).
- R17 à 390×844 : logo, h1 entier, photo et CTA dans le premier écran sur accueil, carte, maison, infos. 404 : pas de photo (le casier vide est le sujet de la page, choix assumé).
- R22 : aucun débordement à 390, 768, 1280 sur les 5 pages.
- Reduced motion : 0 animation en cours, pas de classe `mvt`, 0 élément à opacité 0 (accueil, maison). Sans JS : 0 élément caché.
- R21 : 0 glyphe d'icône dans dist/ (compté en Python ; un `grep` sans locale UTF-8 donne de faux positifs sur € et ·).
- Build OK, `verifier-livraison.mjs` OK (polices 55,1 Ko).

## Reste (phase 3)
- QA navigateur complète par l'agent « captures » : R3 vides du premier écran, R20 relecture composant par composant, contraste des étiquettes laiton, chevauchement du h1 sur le casier photo.
- `CONTROLE.md` (tableau R1–R22) et relecture R20.
- Transition de page : vérifiée accueil → carte (pagereveal.viewTransition = true, 4 images) ; la photo de tête passe au-dessus du contenu pendant ~300 ms (opaque, pas de texte superposé) ; à regarder sur maison ↔ infos.
- Socle D : seul Emil Kowalski téléchargé (emil-design-eng, choreograph lus) ; Refero, design.md lint, web-typography, Modern Web Guidance non faits.
- Plan d'accès stylisé (infos) : positions illustratives à vérifier ou simplifier.

## Décisions et hypothèses
- Photos : héros accueil 05 (terrasse Meuse), maison 07 (salle vitrée), carte 02 (tartare), infos 06 (terrasse portrait) : un héros différent par page. 03-plat-viande non utilisé (plat non identifiable sur la carte) ; les trois classiques de l'accueil montrent seulement la sole en photo, croquettes et vol-au-vent en casiers texte.
- Plan d'accès stylisé : positions relatives du pont, de la rue et de la brasserie illustratives (aucune donnée de plan) ; à vérifier ou simplifier en phase 3.
- Avis : seuls les chiffres publiés (Google 4,3 / 1 832 ; Resto.be 9,3/10 / 2 752) ; paraphrases Tripadvisor et Gault&Millau (non confirmé) écartées ; propriétaires (non confirmés) omis.
- Fêtes 2026-2027 (passées) et carte à emporter : non affichées.
- Horaires : identiques tous les jours → phrase ; saison courante marquée « En ce moment » selon le mois de build (R14).
- Polices copiées d'autres sites du dépôt (gambetta-500, switzer-400/600), pas de font.mjs.
- `pnpm-lock.yaml` modifié par l'install : non commité.
- Phase 2 : le h1 géant de l'accueil n'est pas apparié dans la transition de page (écart d'échelle → titre agrandi superposé au chapeau au vol) ; seuls les h1 de pages intérieures partagent `titre`.
- Phase 2 : pas de CTA collant mobile (brasserie à réservation, pas de commande) ; la barre d'onglets du bas et le bouton d'en-tête suffisent.
