# ETAT · brasserie-francois-raw-skills · fin de phase 2 (30/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) et appliquées.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (sous-main noir et or, plafond de l'étage, casserole de moules), critères écrits, choix : **sous-main noir et or au monogramme BF** (`site-actuel/desktop-haut.png`, `photos/11-logo.png`).
- `DESIGN.md` : frontmatter design.md, `npx @google/design.md lint` = 0 erreur (1 avertissement : jeton `muted-on-secondary` non référencé par un composant), export `css-vars` → `src/styles/tokens.css`. Palette du lieu avec fichiers, deux voix (Oswald / Libre Caslon Text), composants R1 (Anneau, Ruban, Sous-main) et pages, table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » (retenus : O1 adapté, O6, O7, O10, O12 ; écartés avec raison).
- `PLAN-SECTIONS.md` : 4 pages + 404, motifs par section, R11/R13/R15/R16 logés.
- Pages : `/` (scène pleine page h1 + anneau moules, 5 plats à prix, salle, valeurs en sous-main, appel), `/carte/` (index collant en rubans, vedette moules en sous-main, 2 signatures en anneau, 9 familles en `<details>` fermés, 63 lignes), `/etage/` (côte à côte salle classée, réceptions, grille de tarifs du brunch), `/infos/` (terrasse, tableau des horaires en sous-main, plan stylisé à anneau, numéro géant unique), `404` de marque.
- Données : `src/data.ts` lit `donnees.json` ; états selon la date de build : choucroutes seulement en décembre-janvier, tarifs du brunch 2026 → 2027, brunch hors juillet-août. Vin maison dédoublonné (R15). E-mail « à confirmer » omis (R14).
- Polices woff2 auto-hébergées : oswald.woff2 (variable) + caslon.woff2 = 45,4 Ko. og.png 1200×630 composé (logo + moules en anneau), favicon.svg, favicon-32, apple-touch-icon.
- Build OK (`scripts/q.sh bf-rs-build node scripts/build-site.mjs sites/brasserie-francois-raw-skills`) ; `verifier-livraison.mjs` : R19 complet ; glyphes R21 = 0 ; tous les prix de la carte retrouvés (R12).

## Fait en phase 2 (30/12/2026)
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/` et appliquées : `--ease-out` (0.23, 1, 0.32, 1) / `--ease-in-out` (0.77, 0, 0.175, 1), propriétés nommées (jamais `all`), UI < 300 ms, survols sous `(hover: hover) and (pointer: fine)`, aucun changement de largeur au survol (CLS).
- `src/styles/mouvement.css` (nouveau) + `src/scripts/site.ts` (nouveau, vanilla) ; `html.motion` posé en tête par script inline seulement sans reduced motion → sans JS ou en reduced motion, tout est peint (mesuré : 0 animation, 0 élément transparent, 0 `.revele` en reduced motion sur 4 pages).
- R10 : (1) entrée de l'accueil en vague 0/110/200/280/340/380 ms : anneaux d'or tracés (`pathLength=1`, dasharray 1 1.1), photo ouverte en cercle, ruban glissé, h1 en deux temps ; pages intérieures : entrée du seul titre ; entrée coupée quand on arrive par transition (`pagereveal` → `.sans-entree`). (2) Révélation au défilement : anneaux hors héros qui se tracent, sceau BF des sous-mains qui se pose (IntersectionObserver, une fois ; rien n'est masqué s'il est déjà à l'écran). (3) Signature : l'anneau avance d'un cran (24°, cercle médian −36°) à chaque plat survolé (`[data-cran]` : vedette, signatures de la carte, brunch) ; accueil : la pastille numérotée devient un petit anneau d'or tourné. (4) Transition de page cross-document `@view-transition` : h1 partagé (`view-transition-name: titre`, groupe 560 ms), ancien titre sorti en 200 ms, nouveau entré à 240 ms (aucune superposition), en-tête figé (`entete`), racine sortie puis entrée ; `navigation: none` en reduced motion. (5) Survols à 2 propriétés : nav (soulignement qui pousse + couleur, page courante 2→4 px), bouton (bouts pliés en ruban NAMUR par clip-path + fond, flèche), liens (décalage du soulignement + flèche), rubans d'index (trait 2 px + levée), numéro, pied du restaurant (décalage + épaisseur), logo (échelle + rotation). Mesure infos : 19/19 liens à ≥ 2 propriétés. Pied KYW non touché.
- R16 : « Réserver » de l'en-tête passé au trait (rempli au survol) → une seule action pleine par écran. Numéro géant toujours unique (infos). CTA collant mobile non requis (restaurant à table).
- R11 : filtre « Chercher un plat » (affiché par JS, `hidden` sinon), cherche aussi dans le titre de famille, ouvre les familles trouvées, état vide avec suggestion, restaure l'état d'ouverture quand on vide ; l'index ouvre la famille visée (clic et adresse) et suit la lecture (`.est-actif`, bande ramenée). Hauteur carte 390 : 5 393 px (< 6 000).
- R9 : sceau BF à cheval sur la frontière en haut de la salle (accueil) et de chaque appel de fin de page.
- R17 (390×844) : accueil logo 49 / image 375 / h1 484 / CTA 625 px, rien coupé ; anneau du héros moins chevauchant (−1,75 rem) pour que « Brasserie » ne passe plus sur le blanc de la photo. En-tête opaque. Index de carte à `top: 6.2rem` (en-tête mobile mesuré à 101 px).
- R22 : aucun débordement à 390/768/1280 sur les 5 pages, 390 → 800 → 390 : 390. R4 : h1 accueil 151 px à 1440 ; R18 : h1 intérieurs à 197 px du haut. Console : 0 erreur. R19 : `verifier-livraison.mjs` OK ; glyphes R21 : 0.
- Mesures : `.logs/bfrs2-mesure.mjs`, `.logs/bfrs2-vt.mjs`, `.logs/bfrs2-reduit.mjs` (serveur `serve.mjs dist --port 4731`).

## Reste (phase 3)
- Captures complètes (agent captures) puis contrôle image par image de la transition de page (les captures Playwright ne saisissent pas bien les images intermédiaires du morph cross-document).
- Pages intérieures à 390 : le CTA plein est sous le pli ; l'action du premier écran est le « Réserver » au trait de l'en-tête (à juger en phase 3).
- R20, `CONTROLE.md` (R1–R22 avec preuves), `pnpm index`.

## Reste noté en fin de phase 1 (traité en phase 2 sauf R20/CONTROLE)
- R10 mouvement : séquence d'entrée, révélation de l'anneau au défilement, interaction signature (anneau qui tourne d'un cran au survol des plats), transition de page à élément partagé (h1), survols à 2 propriétés sur tous les liens (pied compris : vérifier), reduced-motion.
- R11 : filtre de carte (JS en amélioration) ; ouvrir la famille ciblée quand on clique l'index (les ancres pointent sur des `<details>` fermés : script `open` au clic) ; mesurer la hauteur mobile (< 6 000 px).
- R16 : CTA collant mobile non requis (pas de livraison) ; vérifier « une action principale par écran » sur captures.
- R3/R4/R17/R18/R22 : mesures en navigateur (premier écran 1440×900 et 390×844, h1 ≥ 88 px, h1 intérieur < 500 px, débordements 390/768/1280). Point à surveiller : en mobile l'en-tête passe sur deux lignes (nav en défilement) ; `.index-carte` collant à `top: 6.6rem` est une estimation à mesurer.
- R9 : changements de section « dessinés » encore sobres (seulement filets/bords) : ajouter un bord en arc d'anneau entre sections en phase 2.
- R20 + CONTROLE.md (tableau R1–R22 avec preuves) en phase 3. `pnpm index` non lancé (phase intermédiaire).

## Décisions et hypothèses
- 4 pages + 404 : le brunch et la salle classée forment la page « L'étage » (esprit du lieu), le brunch se tenant dans la salle de l'étage (donnees.json, `manques`).
- Photo 02 écartée (même sujet que 03), 12 écartée (texte incrusté, qualité 2). Héros : 06 (accueil, anneau 480 px ≤ 683), 09 (étage), 10 (infos) ; la carte s'ouvre sans photo héros (typographique).
- Notes d'avis (Petit Futé, Google) non affichées : « à confirmer » dans la source.
- Refero, web-typography, Modern Web Guidance et Emil Kowalski non téléchargés en phase 1 (budget de 40 réponses) ; à charger en phase 2 pour le mouvement (Emil) et la vérification typographique.
- Une flèche SVG unique (`Fleche.astro`) pour CTA et liens externes, « (nouvel onglet) » masqué (R21).
