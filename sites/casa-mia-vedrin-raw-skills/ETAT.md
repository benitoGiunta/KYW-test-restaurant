# ETAT · casa-mia-vedrin-raw-skills · fin de phase 2 (01/01/2027)

## Fait (phase 1)
- DIRECTION.md, DESIGN.md (lint OK, tokens exportés), PLAN-SECTIONS.md ; objet directeur : la coupole tricolore du four (`photos/11-salle-nappes-vichy.jpg`, bouche `05-four-a-bois.jpg`).
- Site Astro 5 pages (accueil, carte 150 lignes, maison, infos, 404 de marque), composants Coupole, Carreaux, Bouche, Voûte, Repère ; og 1200×630, favicon, apple-touch-icon, JSON-LD, polices 53,6 Ko.

## Fait (phase 2)
- Skills Emil Kowalski (3ee2f06) copiées dans `~/.claude/skills/` ; courbes et durées reprises de emil-design-eng / choreograph (un seul mouvement par conteneur, décalages variés).
- **R19 débloqué** : la cause des JPG originaux dans `dist/_astro/` était la lecture de `img.width` dans `Photo.astro` (le proxy d'Astro 5 marque l'original « référencé » dès qu'une propriété est lue) ; lecture via `img.clone`, et import inutilisé de la photo 14 retiré. `verifier-livraison.mjs` : ✓ liste complète.
- **Mouvement R10** (`src/styles/site.css`, bloc « Phase 2 : mouvement » ; `src/scripts/casa.ts`) :
  - entrée de l'accueil : voûte carrelée qui monte en `steps(11)`, salle puis pizza qui sortent du four, action en dernier ; titre (LCP) immobile ;
  - révélation au défilement (IntersectionObserver, une fois) : carreaux posés un à un (`steps(14)`), photo qui monte dans sa coupole, voûte qui s'arrondit ;
  - signature « attiser la braise » : le pointeur ou le doigt déplace la lueur dans la bouche du four (héros accueil, Bouche des pages intérieures), `@property --bx/--ba` ;
  - transition de page native `@view-transition { navigation: auto }` : `titre` (h1) et `coupole` (coupole de tête) partagés, 560 ms, l'ancien texte sort (180 ms) avant l'entrée du nouveau (280 ms après) ; en-tête fixe (`entete`) ;
  - survols à 2 propriétés au moins sur tous les liens (nav : couleur + montée 2 px ; liens : épaisseur + décalage du soulignement + flèche ; boutons : fond + rayon + flèche ; index de carte : montée + repère tourné) ; pied KYW intact ;
  - tout est sous `prefers-reduced-motion: no-preference` + classe `html.motion` posée par script inline : sans JS ou en reduced motion, rien n'est caché ni animé (mesuré : 0 animation).
- **États** : filtre de carte actif (accents ignorés, familles vides masquées, compte annoncé en `role="status"`) ; une ancre `#famille` ouvre la famille repliée ; jour courant (Europe/Brussels) mis en avant sur infos (`aria-current="date"`, pastille « aujourd'hui »).
- **Mobile / R11** : famille Pizzas livrée fermée et ouverte par script inline dès 48 rem (pas de CLS) → carte mobile 4 835 px (< 6 000) ; tableau d'heures en `nowrap` à 390 px.
- **R18** : h1 intérieurs à 1440 : bas à 457 (carte, maison), 373 (infos), 373 (404) ; grille d'ouverture 8/4, `align-items: start` sur maison et infos, bouche moins haute, h1 intérieurs 88 px.
- **R17** : à 390×844, h1 entier (bas 294 à 377 px) et CTA dans le premier écran sur toutes les pages ; aucun débordement horizontal à 390 et 1440.
- Titre du héros : halo sombre (`text-shadow`) pour que la bande de carreaux de la voûte ne coupe pas la lecture.
- Build OK : `scripts/q.sh casa-mia-vedrin-raw-skills-build node scripts/build-site.mjs sites/casa-mia-vedrin-raw-skills`, puis `node sites/casa-mia-vedrin-raw-skills/verifier-livraison.mjs dist/casa-mia-vedrin/raw-skills` ✓.
- Contrôle ciblé (script `.logs/casa-raw-p2-check.mjs`) : AUCUN ÉCART (view-transition-name uniques, survols, CTA, pli, débordement, reduced motion, filtre, jour courant).

## Reste (phase 3)
- Captures complètes 1440/390 (agent captures), relecture R20 composant par composant, `CONTROLE.md` (R1–R22 avec preuves).
- Vérifier la transition de page image par image (Chromium ≥ 126 requis pour `@view-transition` ; ailleurs navigation normale).
- R3 accueil 1440 : vérifier les vides ; la voûte passe derrière le titre (halo ajouté, à juger sur capture).
- Contrastes mesurés (pastille « aujourd'hui », ligne brique du tableau : papier sur brique 8,1:1 attendu).

## Décisions et hypothèses
- Notes d'avis, citation « Meilleure pâte… » et e-mail non affichés (R14) ; réservation par téléphone seule ; pas de CTA collant mobile (restaurant à table, pas de commande) ; l'en-tête garde « Appeler ».
- « Margharita » gardé tel qu'écrit par la maison.
- Photos 03, 07, 10, 13, 14 écartées (voir DESIGN.md).
- Pas de GSAP ni de dépendance : CSS + TypeScript vanilla (bundle Astro).
