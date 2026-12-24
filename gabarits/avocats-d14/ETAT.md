# ETAT · avocats-d14

## Phase 1 (structure et contenu) : faite
- `DESIGN.md`, polices auto-hébergées (`src/fonts/`, @font-face dans `tokens.css`), portraits WebP ronds, favicon et og.jpg.
- 17 pages : `/`, 9 `/matieres/<id>/`, `/memos/`, `/avocats/`, `/honoraires/`, `/rendez-vous/` (V1, prérempli `?matiere=&voie=`), `/contact/` (V2 `#exposer`), `/mentions/`, `404`.
- Signature statique : `components/Fourche.astro` (SVG 1440x810 ; bandes à 390 px), choix de voie en JS (clic, flèches, Entrée), l'autre voie en brume, « Revoir les deux voies ». Sans JS, les deux chemins sont visibles.
- Autres formes : `Chemin` (nœuds ; suite créance), `Cas` (bail), `Route` (en-tête à jalons des autres pages). Onglets « Les autres fils » (liste déroulante sous 768 px).
- Build OK (`node scripts/build-site.mjs gabarits/avocats-d14`) ; contrôle statique de `dist/` : liens, ancres, noindex, mention KYW, un h1 par page : 0 écart. Non commité.

## Phase 2 (signature, art direction, mouvement) : faite (23/12, opus)
- Intro de la fourche en CSS pur sous `html.motion` (classe posée dans le `<head>`, aucun flash) : tronc (pathLength 1, 0,5 s), évasement, deux voies (0,45 → 1,2 s), puis noms des voies et jalons corail ; le h1 n'est jamais animé (LCP). 390 px : la route verticale descend, les bandes s'ouvrent par clip-path.
- Choix d'une voie (`Fourche.astro`) : l'autre passe en brume (trait, nom, jalon), son détail se replie, défilement Lenis vers le détail (en-tête déduit), focus sur le détail ; le nom de la voie choisie vole jusqu'au titre du détail (FLIP manuel GSAP : mesure, bascule, rejeu de l'écart, 1,3 s expo.inOut). Pas de plugin Flip (inutile pour un seul élément).
- Tracé au scrub (`motion/trace.ts`) : la route des chemins à nœuds et des deux cas se dessine au défilement (`--p` 0 → 1, scrub 0,6, ≤ 150vh) ; chaque nœud corail s'allume quand le trait l'atteint (`is-atteint`). Sans JS ou mouvement réduit : route pleine, nœuds allumés.
- Route des pages intérieures : trait tiré à l'ouverture (1,1 s ; vertical à 390 px), jalons qui éclosent en séquence (`--i`). La signature se lit donc sur toutes les pages.
- Transition de page : une voie verte traverse l'écran de gauche à droite (setTransition dans `motion/setup.ts`).
- Survols (un traitement par rôle, `@media (hover: hover)` + `:focus-visible`) : boutons remplis depuis la gauche ; navigation, trait vert tiré sous le lien ; liens en texte, soulignement qui s'épaissit ; voies de la fourche, nom et jalon avancent de 14 px ; bandes et mini-liens, fond foncé + décalage ; onglets, trait en brume. `:active` scale 0,97.
- Idle : décision écrite de s'en passer (DESIGN : « aucun idle ») ; le calme de l'étalon le justifie.
- Art direction (planche face à sidweberlaw) : surtitre de matière, titre sur deux lignes (« Comment / *divorcer ?* »), accroche réelle du cabinet + « Exposer ma situation » en haut à droite (slot `aside` de la Fourche), compte des questions publiées sous chaque voie (≥ 1100 px), consigne « Choisissez une voie » sous la note. Correctifs : espace manquant « Commentdivorcer », h1 de la page famille centré (enveloppé dans `.wrap`).
- Vérifié par captures ciblées (port 4526) : 1440, 1024, 390 (accueil, famille, entreprises après défilement, honoraires), mouvement réduit : 0 débordement, 0 erreur console. Build OK. Non commité.

## Phase 3 (QA) : faite
- FICHE.md, RAPPORT.md, apercu.png écrits ; build OK, audit 0 FAIL. Serveur 4526 arrêté. Non commité.

## Révision 1 (23/12, après JURY-1) : faite
- 9 corrections faites, 2 F3 en partie (voir `REVISION-1.md`) : grille du hero sur `--marge` (112 px à 1440), h1 unique avec surtitre + fil d'Ariane dépliable sur les pages matières, jonction tronc/voies continue, jalons cliquables en serif, 3 × 3 matières, puces corail, « autres fils » sans divorce avec formes en SVG, fourche mobile en courbes, survols logo/aparté/onglets, « collaboratrice », contraste du pied KYW.
- Build OK. Non commité.

## Pièges et points à surveiller
- `--marge` est défini sur `.fourche__scene` (100 % = largeur de la scène) : tout nouvel élément posé sur la fourche s'y aligne.
- Les raccords courbes des bandes à 390 px débordent du `li` vers le haut : ne pas remettre de `clip-path: inset(0 …)` ni `overflow: hidden` sur `.fourche__bandes li`.
- Pas de préchargeur (retiré) : le tracé de la route sert d'intro ; le h1 et la route doivent rester peints au premier rendu.
- `.fourche__titre` et `.fourche__note` sont positionnés sur le SVG : vérifier 768, 1024, 1280 px.
- Jonction tronc 43 / voies 58 : un petit `path.route__jonction` évase le tronc ; à vérifier en grand.
- Page matière « famille » : h1 = nom de la matière, la question de la fourche est en h2.
- Route à 9 jalons (mémos) et questions des matières sans fil : vérifier la lisibilité des colonnes entre 768 et 1100 px.
- `fils` (forme et nœuds) à faire relire par le cabinet ; étapes et documents du rendez-vous marqués « exemple » ; chiffres d'ancienneté du site retirés (contradiction 80/90).
- Phase 2 : `.voie text` (fill blanc) l'emporte sur une classe seule ; tout nouveau texte SVG dans une voie se cible par `.voie .classe`.
- Playwright ne clique pas un `<a>` SVG par son centre (le `<svg>` intercepte) : cliquer `.voie text`.
