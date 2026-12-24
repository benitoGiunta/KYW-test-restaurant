# Yves Printz, variante awwwards : DESIGN

## Brief
Sujet : Yves Printz, avocat au barreau de Namur depuis 1987, seul avocat présenté, cabinet à Salzinnes, six matières, honoraires publiés.
Publics : particuliers (famille, bail, voisinage, pénal), entreprises et administrés, personne pressée par une citation, confrère ou notaire qui oriente.
Métier : appeler, écrire, prendre rendez-vous, trouver sa matière, venir rue Patenier.
Ressources : portrait (640 x 480, jamais agrandi), trois photos du bureau, logo, textes du site.
Contraintes : statique, base /yves-printz/awwwards/, déontologie avocat. Absents, donc sections retirées : horaires, langues, accès, PMR, aide juridique, publications, FAQ. Consultation en ligne écrite non reprise.

## Trois concepts
Notes 1 à 5 (originalité, adéquation, faisabilité, portabilité : bas = mieux).
1. **La même farde** (territoire : matière du métier). Le dossier garde son nom sur la tranche, les matières sont ses intercalaires. Grille : un seul dossier, onglets décalés. Verbe : feuilleter. Typo : serif de greffe et grotesque. Palette : photos du bureau. Signature : intercalaires empilés (motion.md, sticky stack). Ancre : « L'avocat que vous avez choisi sera toujours celui qui s'occupera de votre dossier. » 4 / 5 / 5 / 2. **Retenu** : il porte la structure de toutes les pages et ne gêne pas l'appel.
2. **Le plateau de verre** (lieu). Chaque titre a son reflet, comme sur le bureau. Verbe : refléter. Signature : reflet en clip-path. Ancre : la photo du bureau. 3 / 3 / 4 / 3. Écarté : n'existe presque que dans le hero ; fournit le fond vert pâle.
3. **L'atelier** (métaphore du travail). Cabinet « artisan » : chaque bloc coté et mesuré comme une pièce d'établi. Verbe : ajuster. Signature : cotes tracées. Ancre : « en contrôlant parfaitement sa taille ». 4 / 3 / 4 / 3. Écarté ; fournit le titre de la section des valeurs.

Test de l'échange : « Votre dossier ne change pas de mains » ne vaut que pour un cabinet à un seul avocat qui l'écrit lui-même. Un autre avocat seul pourrait l'emprunter : l'ancre (citation exacte, photo de la farde verte) limite ce risque.

## Concept Card
Idée : un seul dossier à votre nom, tenu par la même personne ; les six matières en sont les intercalaires.
Métaphore : la farde verte posée sur le bureau.
Signature (et recette) : intercalaires qui se rangent les uns sur les autres en gardant leurs onglets (motion.md, sticky stack ; CSS sticky déjà en place, chorégraphie en phase 2).
Émotion (3 premières secondes) : quelqu'un de précis s'occupera de moi.
Verbe : feuilleter.
Capture : la farde verte à mi-défilement, trois onglets visibles.
Ancre : « L'avocat que vous avez choisi sera toujours celui qui s'occupera de votre dossier. »
Théâtre : loader non (une personne pressée veut le numéro) ; GL non (le papier se range, il ne se déforme pas).

## Système
Palette (bureau photographié) : ground #E9EEEB (plateau de verre), ink #12241D, muted #46594F, line #B3C4BB, accent #A32F1A (rouge du tableau), curtain #1F4D36 (farde verte) ; feuille #F8FAF9.
Typo : Gambetta 500 (titres, onglets exceptés), Switzer 400 et 600 (corps et interface). Échelle fluide dans tokens.css ; corps de 17 px au moins.
Grille : 12 colonnes, lignes fortes au tiers et aux sept douzièmes. Espacements : serré, courant, ample (.bloc, .bloc--serre, affiche). Rayon unique 3 px.

## Plan de composition
Accueil : [titre 7 col | photo 5 col] ; farde pleine largeur (signature) ; [porte-manteau 4 | énoncé et valeurs 7] ; [titre 4 | parcours daté 7] ; honoraires (index) ; appel (feuille sombre, numéro géant).
Matières : chapeau, farde complète. Cabinet : portrait et parcours, fonctions, photo large, valeurs. Honoraires : règles, table des frais, débours. Rendez-vous : numéro géant sur farde, adresse et formulaire mailto. 404 : intercalaire vide.
Mobile 390 : une colonne, navigation en bande défilante, intercalaires non collants aux onglets toujours décalés.
Test de généricité : le réflexe serait « hero photo plein cadre et grille de six cartes à icônes » ; remplacé par la farde.

## Mouvement (phase 2, fait)
Verbe « feuilleter ». Une famille d'easing : ease.out (expo.out) pour les entrées, ease.inOut pour le rideau, power3.out (--e-soft) pour les survols ; jetons CSS --e-out et --e-soft (tokens.css).
Pilote : src/motion/farde.ts. Variable : la position de lecture dans la farde, calculée sur le flux. Au bureau, chaque feuille recouverte se range (--range 0 à 1 : réduction de 4 % et voile vert de 22 %) ; l'onglet de chaque feuille se déplie à son entrée (clip-path, bureau et téléphone) ; la matière courante porte un filet rouge sous son onglet.
Repos : l'onglet de la matière courante respire (soulèvement de 1 à 4 px, gsap.ticker, farde à l'écran seulement), le pointeur l'incline (idle.x) et au toucher la vitesse de défilement ; la feuille survolée ou focalisée se lève de 4 px de plus. Le papier s'étire sous l'onglet soulevé. Le hero reste immobile, décision : une personne pressée y cherche le numéro, la vie est portée par la farde et les survols.
Rôles de survol (3) : boutons, une feuille d'encre glisse depuis le bas (::before scale 1 0 → 1 1), :active à 0,97 ; navigation, un onglet rouge tiré sous le lien (aussi page courante) ; liens texte soulignés au repos, le soulignement remonte et s'épaissit. Tous sous (hover: hover) et répétés sur :focus-visible.
Transition : un intercalaire vert monte (0,35 s), son onglet porte le nom de la page demandée, décalé selon son rang ; il passe au-dessus et découvre la page (0,4 s). src/motion/transition.ts.
Menu mobile (sous 1024 px) : bouton « Menu », panneau vert plein écran, liens en onglets décalés qui se déplient. Sans JS : bande défilante.
Intro : titres data-split lines (data-intro), chapeau en data-reveal up ; révélations au défilement sur titres de section, photo du porte-manteau (clip), valeurs, parcours, listes, bandeau. Aucun bloc à lien révélé. Pas de loader ni de GL (Concept Card).

## Sur-utilisation de la skill
- [x] 1 Trois concepts notés, ancre, échange : § Trois concepts.
- [x] 2 Aucun exemple travaillé : § Trois concepts.
- [x] 3 Concept Card avec verbe : § Concept Card.
- [x] 4 Concept au pied, matières, rendez-vous, 404 : components/Appel.astro, pages/matieres.astro, rendez-vous.astro (.farde), 404.astro (« intercalaire est vide »).
- [x] 5 Signature et recette : components/Farde.astro, styles/site.css (.intercalaire sticky).
- [x] 6 Palette par rôle, références réelles : styles/tokens.css.
- [x] 7 Aucun défaut à éviter (ni crème et terracotta, ni marine et or, ni eyebrow, ni 01/02) : tokens.css, pages.
- [x] 8 Généricité : § Plan de composition.
- [x] 9 Sélection et focus (engine.css), favicon (public/favicon.svg), OG (public/og.png), pied composé (Appel.astro), 404.
- [x] 10 Polices : public/fonts (3 fichiers, 2 préchargés).
- [x] 11 Échelle unique : tokens.css --t-*.
- [x] 12 Display réglé : site.css .display, .h1.
- [x] 13 Corps et interface : --t-body, --t-s.
- [x] 14 Typographie française : insécables dans data/site.ts (téléphone, montants).
- [x] 15 Grille et lignes fortes : site.css .grid.
- [x] 16 Une famille de section par page : pages/index.astro.
- [x] 17 Hero en 3 s : mesure 1440x900, 1280x720, 1024x768, 390x844, boutons visibles (.logs/yp-aw-mesure.log).
- [x] 18 Mobile recomposé : media queries de site.css, scrollWidth 390 sur les 7 pages.
- [x] 19 Menu mobile accessible : src/motion/menu.ts (aria-expanded, overlay plein écran, Tab piégé, Échap, focus rendu) ; vérifié à 390 (.logs/yp-aw2-verif.log : tab Matières > … > Fermer > Matières, Échap rend le focus à tete__menu).
- [x] 20 Engine verbatim, src/engine/astro.ts ; transition:persist sur #curtain (seul élément persistant : ni #gl ni #cursor) ; transition:animate="none" sur <html> (layouts/Base.astro).
- [x] 21 Une horloge : grep addEventListener('scroll') et requestAnimationFrame dans src/motion = 0 ; idle et repos sur gsap.ticker.
- [x] 22 Code de page dans onPage() avec nettoyage : farde.ts, menu.ts.
- [x] 23 Aucune CSS transform sur élément GSAP : curtain__panel, titres split et blocs révélés sans transform CSS ; onglets et feuilles bougent par translate/scale CSS pilotés par variables, jamais par GSAP.
- [x] 24 Module pilote avec startIdle et pointeur : motion/farde.ts (idle.t, idle.x), motion/idle.ts.
- [x] 25 Loader décidé : non (Concept Card, Théâtre), aucun composant ni role="status".
- [x] 26 Transition du concept 0,35 s / 0,4 s : motion/transition.ts.
- [x] 27 Intro data-intro sur les h1 et chapeaux ; photo du hero peinte au premier rendu.
- [x] 28 Épinglages : aucun pin ScrollTrigger ; pile en CSS sticky, positions calculées sur le flux.
- [x] 29 Repli statique dessiné : sans .motion, onglets visibles, feuilles à plat (--range 0), menu en bande sans JS.
- [x] 30 Copies décoratives : aucune ; l'onglet de la farde est aria-hidden (le h3 porte le nom).
- [x] 31 Une famille d'easing, Timing (survols 0,3 à 0,45 s, lignes 1,2 s, rideau 0,35 à 0,4 s), stagger 0,06 (menu) et 0,08 (lignes).
- [x] 32 Trois traitements : bouton (feuille d'encre), nav (onglet tiré), lien texte (soulignement) ; styles/site.css.
- [x] 33 Hover sous (hover: hover), répété sur :focus-visible ; en réduit l'état reste visible (transitions à 0,01 ms).
- [x] 34 Liens texte soulignés au repos (.lien).
- [ ] 35 hover.noHoverChange : phase 3 (report.json).
- [ ] 36 idleMotion : immobilité du hero écrite ci-dessus ; repos mesuré dans la farde (--leve 4,48 | 4,88 | 4,58 | 3,73 en 1,2 s, .logs/yp-aw2-verif.log) ; report.json en phase 3.
- [x] 37 Curseur natif, pas de follower ; rien ne dépend du survol au toucher (menu au clic).
- [x] 38 Ni blur animé, ni box-shadow au défilement (filet de la matière courante posé par classe, sans transition), aucun will-change.
- [x] 39 Réduit : motion=false, lenis=false, 0 élément caché sur / et /cabinet/ (.logs/yp-aw2-verif.log) ; reduced.* en phase 3.
- [x] 40 GL : sans objet, décision écrite (Concept Card).
- [x] 41 Sans objet (pas de GL).
- [x] 44 Lien d'évitement en premier, caché au-delà de la gouttière ; anneau de focus rouge, blanc sur le vert (farde, menu, appel).
- [x] 45 Contraste AA : axe 0 violation sur les 7 pages (390, mouvement réduit) ; 3 contrastNeedsReview de l'accueil lus à l'œil.
- [x] 46 Texte réel partout, aucun canvas.
- [x] 47 Cibles : boutons 52 px, Menu et téléphone 44 px (mesure 390 : h44).

## QA phase 3 (preuves)
- [x] 35, 36, 39 : report.json accueil : idleMotion true, scrollFps 60/60, mouvement réduit moving false.
- [x] 42, 43 : un h1 par page, canonical, OG, twitter:card, favicon, sitemap, JSON-LD LegalService.
- [x] 48 à 52 : LCP mobile 884 ms (img), CLS 0, loader null, JS 61 Ko gz, page la plus lourde 317 Ko, settled 2325 ms, 60 FPS.
- [x] 53 à 57 : aucun tiret cadratin dans dist ; données du dossier ; crédit photos du cabinet.
- [x] 58 à 60 : grep déontologie (seul « expert » : débours d'expertise), robots partout, pied KYW, 0 requête échouée.
- [ ] 61 à 63 : pas d'outil Agent, aucun critique neuf ; auto-notation (RAPPORT.md).
- Audit : 0 FAIL, 1 WARN (sitemap non vu depuis la racine sous base).
- Accessoire retiré : aucun retrait en phase 3 (pas de loader, GL ni follower à couper).



## Révision 1

Rideau raccourci à 0,75 s au total ; réduction d'échelle (4 %) des feuilles rangées supprimée pour garder les onglets au pas fixe (feuilles de même hauteur, texte sous la bande d'onglet) ; l'accueil ne recopie plus les valeurs ni le parcours (détail sur Le cabinet) ; libellés sans métaphore.
