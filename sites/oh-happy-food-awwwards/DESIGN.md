# DESIGN.md : Oh Happy Food, variante awwwards « le cercle »

## Brief
- **Sujet** : Oh Happy Food, c'est Gwen (Gwenaëlle Evrard), animatrice culinaire à Wépion (Namur) : ateliers, teambuilding, stages enfants, traiteur. **Ce n'est pas un restaurant** (dossier.md) : ni salle, ni carte, ni horaires. Décision : la maquette réinterprète les pages (`/carte/` devient `/ateliers/`, `/histoire/` devient `/a-propos/`, `/reservation/` devient une demande de date) ; elle n'invente ni carte, ni prix, ni horaires.
- **Publics** : entreprises qui cherchent un teambuilding (dès 8 personnes, dès 75 € HTVA), parents (ateliers et stages 6-12 ans), particuliers (traiteur, ateliers privés), habitants de Namur.
- **Métier du site** : faire appeler ou écrire Gwen. Appel `tel:` en premier, e-mail ensuite.
- **Ressources** : 22 photos du client (plats, collations, mains d'enfants), logo écarté (112 px), aucune photo de lieu ni de personne confirmée (portrait 20 et enfant 21 écartés).
- **Contraintes** : statique Astro, servi sous `base` `/oh-happy-food/awwwards/`, français, vouvoiement, sans tiret cadratin.
- **Hypothèses** : horaires inconnus (« sur réservation ») ; e-mail de donnees.json (le site actuel affiche aussi gwen@ohhappyfood.be) ; partenaires lus sur des logos, marqués « à confirmer ».

## Concepts (trois territoires, notés sur 5 : originalité / adéquation / faisabilité / portabilité, bas = mieux)
1. **Le cercle** (matière : l'assiette ; photo 30, assiette en cercle sur fond terre). Phrase : « tout est rond comme une assiette, et tout se partage ». Règle : image et bouton sont des cercles ou des pilules, le reste est à angle vif. Verbe : *tourner*. Palette : fond de l'assiette, vert pomme du logo, betterave. Signature : le cercle de l'assiette qui se dévoile (`clip-path` circulaire, `motion.md`). Ancre : la photo 30 et la devise « Parce que manger, c'est la santé ! ». Notes 4 / 5 / 5 / 2.
2. **Huit couverts** (nombre : groupe privé dès 8 personnes). Phrase : « la page se remplit comme une table de huit ». Règle : sections en modules de huit. Verbe : *rassembler*. Palette : nappe vichy rouge et blanc des photos 22 et 23. Signature : huit pastilles qui prennent place au défilement. Ancre : « dès 8 personnes ». Notes 3 / 4 / 3 / 3. Écarté : règle de mise en page arbitraire hors du hero.
3. **La fiche dessinée** (transmission : la fiche recette dessinée de la photo 12). Phrase : « chaque offre est une fiche que l'on emporte ». Règle : cartes de recette. Verbe : *transmettre*. Palette : papier et crayon de couleur. Signature : fiche qui se dessine au trait. Ancre : photo 12. Notes 3 / 3 / 3 / 3. Écarté : proche du pavage de cartes interdit ; ne fournit que le détail « fiche recette » (réservé à la phase 2 pour la page à propos).

**Choix : le cercle.** Seul concept dont la phrase ne tient pas avec un autre restaurant (l'assiette de légumes en cercle, le logo pomme, les formes organiques du site actuel). Il tient jusqu'au pied (disques), à l'index (vignettes rondes), aux dates (cercles-dates), aux thèmes (rail de cercles) et à la 404 (assiette vide).

### Concept Card
- **Idée** : une cuisine qui se partage, dessinée comme une assiette : tout est cercle.
- **Métaphore** : la page est la table, chaque section est une assiette posée dessus.
- **Signature (et recette)** : l'assiette du hero se dévoile par un `clip-path: circle()` qui s'ouvre (motion.md, reveal `clip`), puis tourne lentement au repos (rotation de 1 tour par minute, une seule horloge GSAP). Phase 2.
- **Émotion (3 premières secondes)** : appétit et bonne humeur, une assiette pleine de couleurs face à un nom énorme et rond.
- **Verbe** : tourner (l'assiette tourne, la page tourne vers l'autre).
- **Capture** : le hero 1440 : « Oh Happy Food » en blocs, l'assiette cerclée d'un filet à droite.
- **Ancre** : photo 30 du client, devise « Parce que manger, c'est la santé ! », « dès 8 personnes », « dès 75 € HTVA ».
- **Théâtre** : loader non (site de service, l'assiette est le premier cadre, le LCP doit être immédiat) ; GL non (une photo réelle en cercle suffit, OGL serait du réflexe).

## Système
- **Palette** (rôles) : ground `#f3f0e2` lait d'avoine ; ink `#2a1b12` brun du fond de l'assiette (15:1) ; muted `#5f5146` (6,7:1) ; line `#d4cdb0` ; accent `#4d6a0c` vert pomme cuit (5,6:1, texte et focus) ; remplissage `#a8c534` vert pomme du logo ; curtain `#2a1b12` ; betterave `#8e2457` (trait rare) ; sections nuit `#2a1b12` / `#f3f0e2` (14:1) / accent `#b9d44a` (9,6:1). Références nommées : la photo 30 (fond terre, légumes), le logo pomme verte, le vert pomme du site actuel. Pas de crème + terracotta : le sol est un blanc vert, l'accent est vert, la terre n'apparaît qu'en photo.
- **Typo** : Bricolage Grotesque 400, 600, 800 (display et titres, interlettrage négatif -0,045em, interligne 0,92) et Hanken Grotesk variable (corps, UI). Quatre fichiers, deux préchargés. Échelle fluide `--t-mega` (3,6 à 11,5 rem) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs`. Corps 16 à 18 px, interligne 1,55, mesure 52 car. maximum ; prix `tabular-nums` ; insécables et apostrophes typographiques dans les données.
- **Grille** : 12 colonnes (4 au téléphone), gutter fluide ; lignes fortes : colonne 1 (texte) et colonne 7 (images, légendes) ; filets de 1,5 px ; espacements `serre`, `normal`, `aere`, `entracte`. Règle de rayon : cercle ou pilule pour image et bouton, angle vif ailleurs.
- **Mouvement (planifié, phase 2)** : easing `ease.out` pour les entrées, `ease.inOut` pour le rideau ; durées 0,6 à 1,1 s ; verbe tourner = rotation et ouverture circulaire. Hovers : CTA (pilule qui se remplit en vert pomme), lignes d'index (fond vert pomme, décalage), images (légère rotation du disque). Repos : l'assiette du hero tourne très lentement ; le reste est immobile par décision.
- **Plan de composition** (accueil) : affiche (poster) / affirmation (statement, une phrase) / cinq offres (index avec vignettes rondes) / mur de six cercles / agenda (deux cercles-dates, section verte) / paire asymétrique (assiette + engagements) / pied (cercles décalés). Ateliers : tête + cinq fiches alternées + rail de thèmes (filmstrip, scroll-snap). Mobile 390 : une colonne de quatre, h1 à 21vw, rail horizontal, vignettes d'index à 4 rem.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Hero centré sur dégradé : non (texte à gauche, assiette cerclée). Trois cartes égales pour les offres : changé en index à vignettes. Eyebrow sur chaque titre : non, un repère seulement sur les fiches (information réelle). Numérotation décorative : aucune.

## Mouvement (phase 2, codé)
- **Pilote** `src/motion/cercle.ts` : une variable, la rotation de la table. `rotation = k × (progression × 180 + pointeur × 10) + repos × 6 °/s × t`, distribuée par `data-tourne="k"` à l'assiette du hero (k 0,5, repos), aux six cercles du mur (k alterné ±0,25 à ±0,5), aux photos des fiches, d'à propos et des engagements, à la pastille de la marque (k 2 : un tour par page), aux ronds du pied (le disque vert tourne au repos) et du menu, à l'assiette vide de la 404 (repos, état figé `data-etat="0"`). Seuls les éléments visibles sont écrits (IntersectionObserver), `gsap.quickSetter`, `gsap.ticker` unique.
- **Signature** : l'assiette du hero s'ouvre en `clip-path: circle()` de 9 % à 71 % en tournant de -100° à 0 (1,5 s, `ease.out`) dans l'intro, sous le filet qui reste posé. Toute autre photo ronde (`data-ouvre`) s'ouvre en cercle à son entrée (1,3 s).
- **Transition** « on débarrasse, on ressert » (`src/motion/setup.ts`) : une assiette brune s'ouvre en cercle depuis le point de clic (0,8 s, `ease.inOut`), la pastille de la marque y fait un demi-tour, puis le cercle se referme vers le centre (0,85 s). Clavier : depuis le centre.
- **Loader** : aucun (décision phase 1, `#loader` absent). **GL** : aucun. **Curseur suiveur** : aucun (curseur natif seul).
- **Hovers, trois traitements** : (1) CTA et « Réserver » : un disque vert pomme naît sous le pointeur et remplit la pilule (`@property --disque`, `src/motion/boutons.ts` pour `--x/--y`) ; sur la section verte, le disque est crème. (2) Nav et liens : le trait se dessine (nav) ; liens de texte soulignés au repos en vert cuit, une bande vert pomme monte au survol ; liens utilitaires : soulignement qui apparaît. (3) Lignes d'index : la ligne se remplit de vert pomme et la vignette tourne d'un quart de tour. Tous sous `@media (hover: hover)`, recopiés sur `:focus-visible`, `:active` présent.
- **Repos** : l'assiette du hero tourne à 1 tour par minute (6 °/s, ~0,1° par frame à 600 px de diamètre), le disque du pied aussi ; au toucher, la vitesse de défilement remplace le pointeur.
- **Mouvement réduit** : pas de Lenis, pas de ticker de rotation, pas de clip ; `html:not(.motion)` laisse tout peint (cercles ouverts, assiette à 0°) ; transitions CSS coupées, états de couleur et de remplissage conservés.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires (assiette, nombre, fiche), notés, ancre, test de l'échange : § Concepts ci-dessus. [coché]
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni mise en place, ni cadre, ni solde, ni phrase unique) : relu, [coché]
3. Concept Card au format exact, verbe « tourner » compris : § Concept Card. [coché]
4. Concept au pied (`Footer.astro` : `.pied__rond`), carte/ateliers (`.index__vignette`, `.fiche__photo`), réservation (`.resa__tel` souligné vert), 404 (`.vide__assiette`) : grep `rond|assiette` dans `src/`. [coché]
5. Moment signature et recette : ouverture circulaire du hero en tournant d'un quart de tour (`src/motion/cercle.ts` § 2, `data-signature` dans `index.astro`), puis rotation au repos (1 tour par minute) ; capture `.shots/aw2/a-intro.png`, `b-hero.png`. [coché]
6. Palette 6 rôles, références réelles : § Système. [coché]
7. Défauts à éviter : pas de crème + terracotta (justifié), pas d'acide sur noir (le vert pomme n'est jamais sur noir en grand ; `#b9d44a` en accent texte sur nuit seulement), pas de dégradé, pas de verre, pas d'eyebrow répété, pas de 01/02/03, pas d'Inter/Fraunces/Playfair. [coché]
8. Test de généricité : § Système. [coché]
9. Détails 7 à 8 : sélection `::selection` vert pomme (`site.css`), focus dans l'accent (`engine.css` `:focus-visible` + `.champ`), favicon `public/favicon.svg` (assiette partagée), OG `public/og.png` composée (assiette + nom), pied en composition de cercles, 404 dans le concept. [coché]
10. Polices : `public/fonts/` (4 fichiers) ; préchargements `Base.astro` (800 et Hanken). [coché]
11. Échelle fluide unique `tokens.css` : `--t-mega` à `--t-xs`, grands sauts. [coché]
12. Display réglé : `.display` (interlettrage -0,045em, interligne 0,92, `text-wrap: balance`). [coché]
13. Corps 16 à 18 px, UI 13 à 14 px, AA calculé dans tokens.css. [coché]
14. Typographie française : « » et apostrophes dans `site.ts`, insécables « 75 € HTVA ». [coché]
15. Grille 12/4, lignes fortes colonnes 1 et 7, cadre : l'assiette du hero est cerclée d'un filet (équivalent justifié du cadre). [coché]
16. Chaque famille une fois par page : accueil 7 familles distinctes. [coché]
17. Hero en 3 s : nom, métier, appel, assiette visibles à 1440×900 (mesure : cta bas 783 px). [coché]
18. Mobile 390 recomposé : h1 `clamp(...21vw...)`, rail `overflow-x` + `scroll-snap`, mesure sans débordement (scrollWidth 390 sur 5 pages). [coché]
19. Menu mobile : `Header.astro` (`.menu-bouton` `aria-expanded`, `#menu` plein écran), `motion/menu.ts` (focus piégé, Échap, retour du focus) ; mesure 390 : `aria-expanded` true puis false, focus dans `#menu` après 7 Tab, focus rendu à `.menu-bouton` (`.logs/aw2-verif.log`). [coché]
20. Engine verbatim (`src/engine/`), `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro:69`) ; pas de `#gl` ni de `#cursor` (sans objet) ; `transition:animate="none"` (`Base.astro:32`). [coché]
21. Une horloge : grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion src/components src/pages` = 0 ; `gsap.ticker.add` (`cercle.ts:35`, `idle.ts:15`). [coché]
22. Code de page dans `onPage()` avec nettoyage (`cercle.ts:37-70`, `menu.ts`, `boutons.ts:6-16`). [coché]
23. Aucune CSS `transform` sur élément GSAP : grep `transform` dans `site.css` = 0 (seul `scale`/`rotate` individuels). [coché]
24. Module pilote `cercle.ts` avec `startIdle()` (`cercle.ts:29`) et pointeur (`idle.ts:14`). [coché]
25. Loader : aucun, décidé (Concept Card « Théâtre ») ; `#loader` absent du HTML. [coché]
26. Transition du concept : 0,8 s aller, 0,85 s retour (`setup.ts`), mesure clic vers page prête < 1 s hors attentes (`.logs/aw2-verif.log`). [coché]
27. Intro : h1 `data-split="words" data-intro`, accroche `data-reveal="up" data-intro`, signature dans `intro` ; premier frame `a-intro.png`. [coché]
28. Épinglages : aucun (sans objet). [coché]
29. Repli statique dessiné : `.motion [data-ouvre]` seul cache, réduit = `cache: []` (`.logs/aw2-verif2.log`). [coché]
30. Copies décoratives : aucune ; ronds décoratifs `aria-hidden`. [coché]
31. Une famille d'easing (`ease.out`, `ease.inOut` de l'engine ; CSS `cubic-bezier(.165,.84,.44,1)` = power3.out), durées 0,4 à 1,5 s, stagger engine 35 à 80 ms, engagements 60 ms. [coché]
32. Trois traitements (disque, trait, quart de tour), § Mouvement. [coché]
33. Hover sous `(hover: hover)`, recopié sur `:focus-visible`, état de couleur gardé en réduit (`site.css`, bloc « Phase 2 »). [coché]
34. Liens de texte soulignés au repos (`.lien` : filet 2 px vert cuit). [coché]
35. `hover.noHoverChange` : phase 3 (report.json). [à prouver]
36. `idleMotion` : rotation de l'assiette 6 °/s mesurée (16,7° puis 22,7° une seconde après, `.logs/aw2-verif.log`) ; `idleAt` en phase 3. [coché code]
37. Curseur natif seul ; rien ne dépend du hover au toucher (`boutons.ts` coupé si `isTouch`). [coché]
38. Pas de blur, pas de `box-shadow` animé, pas de `will-change`. [coché]
39. Réduit : `startCercle` rend avant ticker ; classes `js is-booted` sans `lenis` ni `motion`, assiette immobile (`.logs/aw2-verif.log`). [coché]
40. GL : sans objet, décision écrite (Concept Card), lignes `// GL` retirées de l'engine. [coché]
41. Sans objet. [coché]
44. Skip link « Aller au contenu » premier dans `body`, focus `:focus-visible` dans l'accent (`engine.css:33`) et disque plein au clavier. [coché code]
45. Contraste : texte #20300a sur vert pomme, #2a1b12 sur bande vert pomme, crème sur nuit ; mesure phase 3. [à prouver]
46. Texte réel, aucun canvas. [coché]
47. Cibles : boutons 48 px, « Menu » 44 px, nav 44 px ; mesure phase 3. [coché code]
