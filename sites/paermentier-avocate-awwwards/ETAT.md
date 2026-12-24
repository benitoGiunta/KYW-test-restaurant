# ETAT : paermentier-avocate-awwwards (phase 2 sur 3, 24/12/2026)

## Fait
- Phase 1 : DESIGN.md (Concept Card « L'esperluette »), engine verbatim sans GL, 6 pages, polices, favicon, og.png.
- Phase 2 :
  - `src/motion/setup.ts` (appelé par `start(setupMotion)` dans `Base.astro`) : transition, repos, pilote, remplissages, menu.
  - Signature `src/motion/esperluette.ts` : `--joint` 0 → 1 à l'intro (les pans se rejoignent sur la couture, le & se pose), puis pivot du & selon la traversée du duo, le pointeur et une respiration lente (`idle.ts`, gsap.ticker, pause hors écran).
  - Transition `src/motion/couture.ts` : pans turquoise et prune qui se ferment sur la couture 7/12 avec le & (0,8 s), puis s'écartent (0,9 s). Markup du rideau dans `Base.astro`.
  - Hovers (`styles/motion.css`, `motion/remplir.ts`) : remplissage depuis le pointeur (boutons, registre), trait tiré (nav, marque, numéro), liens texte soulignés au repos avec bande au survol ; mêmes états au focus, repli CSS hors `.motion`, `:active` au toucher.
  - Menu mobile (≤ 760 px) `src/motion/menu.ts` : bouton Menu/Fermer, panneau prune plein écran, focus bouclé, Échap. En-tête mobile sur une ligne (61 px).
  - Finitions : lien d'évitement masqué (bas à -16 px), favicon PNG 32 et apple-touch-icon 180, survol du lien du pied KYW.
  - Build OK (`scripts/q.sh paermentier-aw2-build pnpm build:site …`). Mesures Playwright : 0 erreur console, débordement 0 sur 6 pages à 390/800/1024/1440, réduit : 0 texte caché. Captures ciblées dans `.shots/p2/` (non commitées).
  - DESIGN.md : checklist 19 à 47 (35 et 45 à prouver en phase 3).

## Reste (phase 3)
- QA navigateur complète (agent captures), audit, jury, RAPPORT.md, `pnpm index`, checklist 9, 35, 45, 42 à 63.
- Lire `hover.noHoverChange` (le remplissage se fait par ::before et `--fr` : vérifier par un survol réel avant de compter un faux positif) et `idleMotion`/`idleAt` (le & ne bouge que de quelques pixels : possible `idleMotion: false`, cf. leçon le-royal).
- LCP : les h1 portent `data-split` + `data-intro` (choix phase 1) ; si LCP mauvais, retirer `data-intro` du h1 d'accueil.

## Décisions et hypothèses
- Pas de formulaire (aucun e-mail publié), pas de page Honoraires, pas de loader, pas de GL, pas de suiveur de curseur.
- Repos : seule l'esperluette bouge (petit pivot) ; tout texte immobile.
- Barreau non prouvé : « avocate » seul. Aucun « spécialisé ». Le pied KYW porte la seule mention illustrative.
- Grep déontologique sur dist : seules occurrences = encodage d'URL OpenStreetMap (`%2021`, `5020%`), sans objet.
