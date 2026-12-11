# DESIGN.md : L'Atelier Terroirs, variante awwwards (phase 1)

## Brief
- Sujet : restaurant-bar de cuisine de terroir belge, café de spécialité, plats à emporter, salles de réunion, vins de quatre vignerons. Rue des Hayettes 3, 5150 Floreffe (BCE ; le site client dit « Namur (Suarlée) » : à confirmer).
- Publics : midi en semaine (lundi à mercredi 10 h à 16 h), soir du jeudi au samedi, habitués, entreprises (salles), clients du comptoir à emporter.
- Métier du site : réserver (téléphone d'abord), lire la carte, venir. Contraintes : statique, `base` /atelier-terroirs/awwwards/, aucun backend.
- Ressources : 15 photos (bar, terrasse, table dressée, planche, cocktail, café, salles, emporter, vins), mascotte moulin à poivre en 3 métiers. Aucune photo de plat, aucune histoire, équipe ni avis : rien d'inventé.
- Hypothèses : horaires et carte du site client au 11/12/2026 ; adresse BCE ; aucun contenu `placeholder: true` pour l'instant.

## Concepts (trois territoires)
| # | Nom | Territoire | Phrase | Ancre | Orig. | Adéq. | Faisab. | Portab. |
|---|---|---|---|---|---|---|---|---|
| A | Sel & Poivre | matière / nom | Le site est un duo : Sel (jour, clair) et Poivre (soir, sombre), comme les deux petits objets de la table | Salles « Sel », « Poivre », « Sel & Poivre » ; mascotte moulin à poivre ; photo de la table avec moulin et sel | 4 | 5 | 5 | 1 |
| B | Confluent | lieu | Une carte géographique : Sambre, Meuse, Bertinchamps, Annevoie, Warnant, Upigny | Sauce Sambre et Meuse, produits nommés par lieu | 3 | 4 | 3 | 3 |
| C | L'étiquette | métier | Tout est étiqueté comme une barquette à emporter | Étiquette ronde « Atelier Terroirs » des barquettes | 3 | 2 | 4 | 3 |

Test de l'échange : A ne tient avec aucun autre restaurant (les salles s'appellent Sel et Poivre). Choix : A, B donne un détail (mur « Les noms du terroir » sur l'accueil), C est écarté.

## Concept Card
- Idée : un restaurant qui se lit comme un duo, Sel le jour et Poivre le soir, chaque section prenant l'un ou l'autre ton.
- Métaphore : la table dressée, le sel et le moulin à poivre, et la mascotte qui se moud en chef, sommelier ou barista.
- Signature (et recette) : « le tour de moulin », phase 2 : le défilement tourne une manivelle qui moud le titre en grains et fait basculer Sel vers Poivre (motion.md : scrub + masque, sans GL).
- Émotion (3 premières secondes) : une affiche calme et nette, grand serif sur béton clair, la table dressée à droite ; on sait où l'on est et comment réserver.
- Verbe : moudre (le mouvement est un tour : lent, répété, qui laisse des grains).
- Capture : le hero Sel à côté d'une bande Poivre, ou le pied « Sel & Poivre » géant.
- Ancre : les trois salles Sel, Poivre, Sel & Poivre et la mascotte moulin à poivre (dossier.md, site client).
- Théâtre : loader non (restaurant, la réservation prime, 3 s pour agir) ; GL non (aucune image ne le demande, les photos sont des documents) ; théâtre dans le type, le ton et le tour de moulin.

## Système
- Palette (références réelles : béton clair et carrelage vert du comptoir, banquette rose brique, poivre moulu) : `sel` #E9ECE8 (ground), `poivre` #17150F (ink et fond du soir), `carrelage` #1D4A43 (ton intermédiaire), `muted` #5C5F58 / #A8A69B (sur poivre), `line` rgb(23 21 15 / .22), `accent` #A9434E sur Sel, #E49D95 sur Poivre, `curtain` = poivre. Pas de crème + terracotta ni d'acide sur noir : l'accent vient de la banquette.
- Typographie : Boska 400 (display, serif à fort contraste, Fontshare), Switzer 400/500 (corps et UI). Échelle fluide `--t-mega` (3,6 à 11 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14 px, `--t-xs` 12 px. Display : interlettrage -0,025 à -0,04 em, interligne 0,88 à 1,02, `text-wrap: balance`. Prix `tabular-nums`, espaces insécables, « » et ’.
- Grille : 12 colonnes (4 au téléphone), gutter fluide ; lignes fortes : bord gauche du gutter et colonne 9 (média du hero) ; filets horizontaux de 1 px. Quatre humeurs d'espacement : `--s-tight`, `--s-med`, `--s-large`, `--s-vast`. Rayon : 0.
- Tons : `data-ton="sel|poivre|carrelage"` redéfinit les variables de couleur par section.
- Mouvement (à faire en phase 2) : easing `ease.out` et `ease.inOut`, révélations en masque de ligne ; hover : CTA remplissage inversé, nav filet qui se tire, lignes d'index (carte, maison) accent sur le nom + aperçu au curseur ; repos : la mascotte ne bouge pas, une graine tourne dans le logo.
- Plan de composition (accueil) : hero affiche (titre à gauche, photo portrait col. 9 à 12) ; statement Poivre (prix 24 et 29 €) ; index « Une maison, cinq tables » ; paire asymétrique verte (comptoir) ; mur « Les noms du terroir » ; frise de la semaine (données) ; appel final ; pied « Sel & Poivre ». Carte : index en lignes avec titre collant, trois interludes photo. Maison : chapitres avec bandes de photos (strip `scroll-snap` au téléphone). Réservation : téléphone géant, blocs horaires et accès, terrasse pleine largeur.
- Mobile 390 : grille 4 colonnes, hero recomposé (titre, photo 4/3, texte), index en deux lignes, strips horizontaux, frise sur deux lignes, nav réduite à trois liens.
- Test de généricité : un modèle atterrirait sur crème + serif + terracotta et un hero photo plein cadre : remplacés par Sel/Poivre/carrelage, une affiche typographique et le pied géant « Sel & Poivre ».

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde, phrase unique).
3. [x] Concept Card au format exact, verbe « moudre ».
4. [x] Concept au pied (`Footer.astro` : « Sel & Poivre »), à la carte (ton Sel/Poivre par catégorie), à la réservation, à la 404 (« Le moulin est vide. », `404.astro`).
5. [x] Moment signature et recette : tour de moulin (motion.md, scrub + masque), phase 2.
6. [x] Palette 6 rôles, références réelles : `tokens.css:5-14`.
7. [x] Aucun des 8 defaults : pas de crème + terracotta, pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique, pas de 01/02/03, pas d'Inter/Fraunces/Playfair.
8. [x] Test de généricité : ci-dessus.
9. [~] Détails 7 à 8 : favicon d'identité (`public/favicon.svg`), OG depuis le hero (`public/og.png`, à recomposer en phase 3), focus en accent (engine.css), pied composition finale, 404 dans le concept ; sélection à régler en phase 3.
10. [x] Polices : Boska 400, Switzer 400 et 500 (3 fichiers, 2 préchargés : `Base.astro`).
11. [x] Échelle fluide unique `tokens.css:21-28`, grands sauts (mega 176 px à 1440).
12. [x] Display réglé : interlettrage par taille et interligne dans `site.css` (`.hero h1`, `.t-xl`).
13. [x] Corps 16 à 18 px, UI 12 à 14 px, mesure 58ch.
14. [x] Typographie française : insécables dans `prix()` et horaires, ’ dans les données (grep sans tiret cadratin).
15. [x] Grille 12 colonnes, lignes fortes, filets ; pas de cadre quatre coins (justifié : le filet horizontal tient lieu de structure).
16. [x] Chaque famille de section une seule fois par page (accueil : affiche, statement, index, paire, mur, données, pied).
17. [x] Hero en 3 s : nom, cuisine, Réserver et téléphone dans la flottaison à 1280×720 (CTA bas à y = 652).
18. [x] Mobile 390 recomposé : sw = 390 sur les 4 pages, hero 16 px de gutter.

## Phase 2 : mouvement (décisions)
- Pilote `src/motion/moulin.ts` : une variable, le tour de manivelle, distribuée aux moulins (`Moulin.astro` : hero de l'accueil, en-tête des pages intérieures), à la chute de grains et à la graine du logo. Repos : un tour en 12 s, les grains tombent en écoulement constant (`gsap.utils.wrap`) ; le défilement (vélocité Lenis via `onScroll`) et le pointeur (`movementX`) donnent de l'élan. Pause hors écran par `IntersectionObserver`.
- Signature « tour de moulin » (accueil) : le défilement du hero (scrub 0,6, `start: 'top top'`) ajoute deux tours et moud « Terroirs » lettre par lettre (SplitText chars : chute, rotation, opacité 0,12) ; on passe ensuite du Sel au Poivre (bande « Le menu du moment »). Le titre n'est jamais caché au premier rendu (LCP).
- Intro : la manivelle fait un tour en 1,6 s, `hero__meta` en `data-reveal="fade" data-intro` ; le premier frame est l'affiche complète.
- Transition « une pincée » : rideau Poivre ouvert en cercle depuis le point de clic (0,7 s), refermé vers le bas où tombent les grains (0,8 s) ; `setup.ts`.
- Détails : barres de la frise remplies de gauche (scaleX, stagger 60 ms) ; « & » du pied fait un tour au scrub.
- Hovers (3 traitements) : CTA « tour de manivelle » (conic + `@property --tour`), liens texte et nav « filet tiré » (souligné au repos, filet accent 2 px tiré de gauche), lignes d'index « un grain tombe » (grain accent, nom qui glisse, flèche en quart de tour).
- Menu mobile (≤ 48 rem) : `<dialog>` Poivre plein écran, `menu.ts` repris de le-servais-awwwards.
- Pas de curseur suiveur (décision : la manivelle est l'objet, pas le pointeur), donc pas de `#cursor` ; pas de `#gl`.

## Sur-utilisation, phase 2
19. [x] Menu mobile accessible : `Header.astro` (bouton `aria-expanded`, `aria-controls`), `motion/menu.ts` (showModal, boucle Tab, Échap, focus rendu) ; mesuré à 390 : ouvert 390 px de large, Tab reste dans le menu, après Échap `aria-expanded=false` et focus sur le bouton.
20. [x] Engine verbatim, `engine/astro.ts` ; `transition:persist="curtain"` et `transition:animate="none"` (`Base.astro:36,67`) ; `#gl` et `#cursor` sans objet (aucun GL ni curseur suiveur).
21. [x] Une horloge : `gsap.ticker.add(tick)` (`moulin.ts`) ; grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion` et `src/components` : 0.
22. [x] Code de page dans `onPage()` avec nettoyage (`moulin.ts`, `setup.ts`, `menu.ts`).
23. [x] Aucune CSS `transform` sur élément GSAP : `.marque__grain` passé en `rotate`/`scale` individuels écrits par le ticker ; grep `transform:` dans site.css : seul `text-transform`.
24. [x] Pilote avec `startIdle` et pointeur : `moulin.ts` (`startIdle`, `pointermove`).
25. [x] Loader : aucun (décision phase 1), pas de composant ni `role="status"`.
26. [x] Transition du concept 0,7 s et 0,8 s (`setup.ts`) ; navigation testée : `/carte/` chargée, rideau `hidden` après.
27. [x] Intro : `data-intro` sur `hero__meta`, tour de manivelle ; rien de caché au premier frame (capture `.shots/phase2/1-accueil-1440.png`).
28. [x] Scrub `start: 'top top'`, `invalidateOnRefresh: true` ; aucun épinglage.
29. [x] Repli statique dessiné : sans `.motion`, grains en tas (`top: var(--y)`), mesuré `top` 223 px ; 0 élément caché en réduit (accueil, carte, maison).
30. [x] Décor `aria-hidden` (`Moulin.astro`, `.pied__mot`) ; aucun titre dupliqué.
31. [x] Une famille : `ease.out`/`ease.inOut` (expo), CSS `--e-out` = expo.out ; stagger 25 à 60 ms (grind 25, frise 60, menu 50).
32. [x] Trois traitements dans le verbe (CTA, liens, index) : `site.css` § Phase 2.
33. [x] `:hover` sous `@media (hover: hover)`, mêmes états en `:focus-visible`, `:active` ; aucune animation requise pour voir l'état.
34. [x] Liens texte soulignés au repos (`.lien`, `.appel__tel` : filet 1 px `currentColor`).
37. [x] Curseur natif, rien ne dépend du hover au toucher.
38. [x] Pas de blur, pas de `box-shadow`, pas de `will-change` permanent.
39. [~] Réduit : pas de Lenis (`html.lenis` absent), pas de ticker, pas de scrub, 0 texte caché mesuré ; `report.json` en phase 3.
40. [x] GL sans objet (décision écrite, Concept Card).
44. [~] Skip link « Aller au contenu » premier, focus accent (engine.css) ; à prouver phase 3.
47. [x] Cibles : « Menu » 62 × 44, « Réserver » 74 × 44 à 390 ; boutons 52 px.
