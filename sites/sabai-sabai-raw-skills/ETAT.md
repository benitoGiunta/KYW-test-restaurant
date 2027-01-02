# ETAT · sabai-sabai-raw-skills · fin de phase 2 (construction-2, 02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions sur objets réels, critères écrits). Objet directeur : **panier vapeur en bambou du chef Wong** (`photos/11-assortiment-dim-sum.webp`).
- Système : `DESIGN.md` (front matter de jetons, implementation principles, palette du lieu avec fichiers et pixels, deux voix Antonio 700 + Newsreader 400, composants R1 cerclage / couvercle / hublot / étage / pince, direction photo et table photo → emplacement, R1 à R22 en Do's and Don'ts, « Outils raw-skills » : O1, O4, O7, O9, O12 retenus).
- Plan : `PLAN-SECTIONS.md` (motifs par page, R11/R13/R15/R16 logées).
- Pages statiques : accueil (scène du panier), carte (sélection illustrée + index collant + 25 étages `details` repliables, 278 lignes), maison (tour des trois paniers, grande citation, signatures, valeurs, presse), infos (plan stylisé SVG, horaires en phrase, numéro en grand une seule fois), 404 de marque.
- Données : `src/data.js` lit `data/restaurants/sabai-sabai/donnees.json` directement (fr-BE, œ, espaces, apostrophes) ; tout plat cité est retrouvé par nom (le build échoue sinon).
- Livraison : og 1200×630 composées (5), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant (sans note Google), polices 44,8 Ko préchargées, R19 bloquant dans `Base.astro` + `verifier-livraison.mjs` : **OK**.
- Build : `scripts/q.sh sabai-sabai-raw-skills-build node scripts/build-site.mjs sites/sabai-sabai-raw-skills` passe (dist/sabai-sabai/raw-skills/).
- Contrôles rapides (un seul passage Playwright, pas de QA) : 278 lignes et 0 prix manquant (R12) ; scrollWidth = largeur à 1440 et 390 sur 4 pages ; h1 accueil 116,8 px à 1440 ; h1 intérieurs à 244 px du haut (R18) ; contrastes AA calculés (blanc/piment 5,28, bambou/ardoise 7,06, piment foncé/riz 5,97).

## Fait en phase 2 (construction-2, 02/01/2027)
- Mouvement R10 (`src/styles/motion.css`, `src/scripts/motion.js`, règles Emil Kowalski : emil-design-eng, choreograph, improve-animations, fix-layout-shift copiées dans `~/.claude/skills/`) :
  - entrée : le hublot de tête se pose (`scale(0.96)`→1) et son **couvercle tressé se soulève** (900 ms, une fois) ; dôme du titre et ses lignes montent à 60 ms d'écart ; bouffée de vapeur unique sur l'accueil ;
  - révélation au défilement : couvercles des petits hublots qui se lèvent, cerclages qui se serrent, titres de section qui montent (IntersectionObserver, une fois) ;
  - signature (carte) : « Chercher sous les couvercles » (filtre : ouvre les étages concernés, masque le reste, surligne le nom, compte annoncé en `aria-live`, index épuré) + « Soulever tous les couvercles / Refermer les paniers » ; index collant qui suit la lecture (`est-lu`, forme + couleur) ; ouverture d'étage animée ;
  - transition de page entre documents (`@view-transition`) avec le **hublot de tête partagé** (`view-transition-name: hublot-tete`, 560 ms) ; ancienne page sortie en 180 ms avant l'entrée de la nouvelle ; `pagereveal` coupe le couvercle à l'arrivée ;
  - survols : 124 liens/boutons/summary testés, 0 sous 2 propriétés (pied KYW exclu, intact) ; `:active` `scale(0.97)` sur les boutons.
  - Tout état caché vit sous `html.motion` (posé en ligne si `prefers-reduced-motion: no-preference`) : en reduced motion et sans JS, 0 élément à opacité 0, pas de calque, pas de VT, filtre absent (les `details` suffisent).
- Mesures (script Playwright ciblé, pas de shoot) : 0 erreur console ; 390×844 : h1 en bas à 308–561 px, hublot et CTA dans le premier écran sur les 5 pages (R17) ; 1440 : h1 accueil 117 px, h1 intérieurs ≤ 483 px (R18) ; carte mobile fermée 5 906 px (< 6 000, R11 ; padding des groupes réduit en mobile) ; `scrollWidth` = largeur à 390/768/1280/390→800→390 sur 5 pages (R22) ; images de la séquence d'entrée et de la VT vérifiées (aucune superposition illisible).
- DESIGN.md : section R10 réécrite + « Mouvement (phase 2) » ; front matter corrigé : `npx @google/design.md lint` → 0 erreur, 0 avertissement.
- Build + `verifier-livraison.mjs` : OK (R19/R21).

## Reste (phase 3)
- CONTROLE.md (R1 à R22 + relecture R20 sur les captures de l'agent « captures ») ; relecture orthographique automatique (R15).
- R3 : mesure DOM du vide du premier écran 1440×900 (à l'œil : scène pleine, hublot qui touche le bord droit avec son anneau visible).
- Skills non téléchargées : Refero, web-typography, Modern Web Guidance (optionnelles à ce stade).
- Pistes : surligner aussi la description quand le mot cherché n'est que dans la description (« scampi ») ; styler le bouton d'effacement natif du champ de recherche (bleu Chromium).

## Décisions et hypothèses
- Nom affiché « Thaï Café Forest » (logo non téléchargé : nom en texte HTML dans l'en-tête, R16).
- Téléphone 02 888 80 80 (numéro central de la chaîne, seul numéro de donnees.json) affiché sans le présenter comme propre à Forest ; note Google 4,1 omise (non confirmée, R14/O5 écarté).
- Histoire : 2003 / Ixelles attribué à La Libre (mai 2025) dans le texte, jamais affirmé seul ; noms des fondateurs omis (marqués « à confirmer » dans les données).
- « 7/7 » et « 8 pièces » déduits des données (7 horaires identiques ; description « 8 pièces » de l'Assortiment Dim Sum Wong).
- Réserver = lien `https://thai.cafe/fr/reserver` (seul outil réel) ; commander = carte en ligne `menu.thai.cafe/fr/forest`.
- Photos : uniquement les 18 du dossier, affichées ≤ 800 px (source 1200) ; aucun héros partagé entre pages (11 / 01 / 08 / 16 / 14).
- `pnpm-lock.yaml` était déjà modifié avant cette passe : non commité.
- Phase 2 : CTA collant mobile non ajouté : restaurant à table (réservation), l'en-tête sticky garde « Réserver » visible en mobile ; la commande en ligne reste un lien secondaire.
- Pièges : le couvercle d'un hublot est un `::after` sous `html.motion` ; tout nouveau hublot de tête doit porter `hublot--tete` (nom de VT unique par page).
