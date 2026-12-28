# ETAT · brasserie-edgard-raw-skills · fin de phase 2 (28/12/2026)

## Fait en phase 1 (rappel)
DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; pages accueil, carte, maison, infos, 404 ; données depuis donnees.json ; livraison R19 (og 1200×630, favicons, canonical, JSON-LD, polices 41,3 Ko, AVIF/WebP) ; `verifier-livraison.mjs`.

## Fait en phase 2
- **R10, mouvement signé** (`src/styles/mouvement.css`, CSS seul, aucun JS ajouté ; courbes emil-design-eng : ease-out `0.23,1,0.32,1`, ease-in-out `0.77,0,0.175,1`) :
  - entrée : deux volets de bois s'écartent sur le passe-plat de la scène (950 ms, volet droit décalé de 70 ms), cernes tracés du cœur vers l'extérieur (`--trace` enregistré par `@property`, retard `--r` par cerne, non uniforme, posé dans `Cernes.astro`), surtitre / h1 (dévoilement par clip-path, sans opacité) / chapeau / actions à 300, 380, 620, 760 ms. Mêmes volets sur le passe-plat de tête de la carte ; texte d'ouverture des pages intérieures qui monte (h1 exclu : il est porté par la transition) ;
  - révélation au défilement : cernes (midi, formules, plan d'accès, bois des passe-plats) et veines séparatrices tracés à l'entrée (`animation-timeline: view()`, sous `@supports`) ; passe-plats de la salle et des espaces qui s'ouvrent (clip-path) au défilement ;
  - signature : survol ou focus d'un passe-plat = l'ouverture s'élargit dans le bois (scale 1,035, ombre plus profonde), la photo recule (1,06 → 1), le bois tourne autour du nœud (−4°) ; `.passe-plat { overflow: clip }` ;
  - transition de page entre documents (`@view-transition { navigation: auto }`, pas de routeur client) : titre partagé `view-transition-name: titre`, groupe 560 ms, ancien titre sorti en 200 ms puis nouveau entré à 240 ms (pas de superposition lisible), racine en fondu séquentiel, en-tête stable (`entete`, durée 0) ;
  - survols : tous les liens de l'en-tête, du contenu et du pied du restaurant changent ≥ 2 propriétés (mesuré : 0 lien faible sur accueil, carte, infos ; lien actif de la nav corrigé : couleur + interlettrage) ; nœuds qui tournent au survol des lignes de l'affiche ; `:active` à 0,97 sur les boutons. Pied KYW intact ;
  - `prefers-reduced-motion: reduce` : 0 animation (mesuré), cernes peints entiers, pas de transition de page. Aucune boucle infinie.
- **R16** : un seul bouton plein visible par écran (mesuré aux 5 pages, 390 et 1440) : sur l'accueil l'en-tête passe en contour (`body:has(.scene)`) ; ailleurs le bouton de l'en-tête passe en contour quand le bouton plein de la page est à l'écran (`timeline-scope` + `view-timeline-name`, actif aussi en reduced motion ; repli : en-tête plein). Numéro en grand une seule fois (infos). Restaurant sans commande : pas de CTA collant mobile.
- **R17** : à 390×844 l'accueil montre logo, façade, h1 entier (424–547 px) et « Réserver une table » (bas à 704 px). Échelle h1 d'accueil ramenée à `clamp(2.5rem, 1rem + 6.2vw, 7rem)` (40 px à 390, 105 px à 1440) avec « de Mr Edgard, » insécable : fin du « DE » orphelin. Surtitre de la scène sur une ligne en mobile.
- Débordement horizontal de 76 px à 390 sur l'accueil (prix de l'affiche en `nowrap`) corrigé : 0 px sur les 5 pages aux deux largeurs.
- 404 : « son chemin. » (deux-points orphelin retiré).
- Build `scripts/q.sh brasserie-edgard-raw-skills-build node scripts/build-site.mjs sites/brasserie-edgard-raw-skills` : OK ; `verifier-livraison.mjs` : OK.

## Reste (phase 3)
- QA complète par l'agent « captures » (non lancée ici) : relire en particulier la transition de page image par image, la scène d'accueil à 1440 (le panneau de texte en bois forme maintenant un bloc plus court au-dessus de la façade : juger s'il faut l'allonger ou le fondre), et la carte en 390 (hauteur, index collant sous l'en-tête).
- CONTROLE.md : tableau R1 à R20 avec preuves, relecture R20.
- `DESIGN.md` : lint / export `@google/design.md` non lancés.
- `pnpm index` laissé à la session mère.

## Décisions et hypothèses
- Transitions entre documents natives plutôt qu'Astro ClientRouter : aucun JS, et les entrées CSS rejouent à chaque page. Navigateurs sans support : navigation normale.
- Socle D : seules les skills Emil (emil-design-eng, improve-animations, choreograph, fix-layout-shift) ont été téléchargées (@3ee2f06, dans `~/.claude/skills/`) ; leurs valeurs de courbes et durées sont reprises telles quelles.
- Mesures faites par script Playwright ciblé (scratchpad), pas par shoot complet.
