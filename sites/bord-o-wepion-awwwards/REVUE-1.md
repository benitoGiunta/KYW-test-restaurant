# Revue awwwards · Bord’O · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une brasserie de bord de Meuse racontée par l'assiette ronde (photos et boutons en cercles à liseré bordeaux, pointillés de marli), sur fond crème et vert-noir, en grand serif Boska ; sobre, aéré, éditorial.

Périmètre : build OK (QA : exit 0, 5 pages), dist (16:09) postérieur à `src/`, captures du QA (16:11 à 16:15) réutilisées pour accueil, carte et 404 ; histoire, réservation et vraie `404.html` jamais capturées par le QA : mesurées et regardées ici (5 pages x 1440 / 390 / 320 / 1024, défilement à 300 px, axe-core complet, débordement par `getBoundingClientRect`, requêtes, console, balises, texte du dist, 60 plats confrontés à `donnees.json`).

## Scores /10
- Design 7,5 : hiérarchie typographique nette et cohérente sur 5 pages, cercles bien tenus ; mais grands vides non travaillés (hero bureau, histoire, réservation) et un pied de page géant qui pèse plus lourd que le contenu.
- Usabilité 7,5 : saut d'évitement en premier arrêt Tab, nav sans burger qui tient à 320 px, 0 cible < 24 px, formulaire honnête (mailto) ; mais deux promesses « nouvel onglet » fausses.
- Créativité 6,5 : le motif du cercle à liseré est une vraie signature, mais le reste est une mise en page éditoriale classique (pas de GL, pas de scène), et le pied de page est le seul « geste » ; mot coloré en italique rose dans le titre du pied.
- Contenu 6,5 : faits conformes au client, aucune invention de texte ; mais photos associées à des plats qu'elles ne montrent pas, ponctuation française sans espaces insécables, quelques tournures d'habillage (« La table est dressée, la Meuse passe devant », « À table, au bord de la Meuse », « tombée à l'eau »).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement à 320/390/1024/1440 (20 cas), axe 0 violation hors `landmark-no-duplicate-contentinfo`, LCP mobile 1040 ms, CLS 0 à 0,001.

## Findings

### F1 (majeurs)
**F1-1 · Photos appariées à des plats ou rubriques qu'elles ne montrent pas** (T-invente, association non prouvée).
- `src/data/site.ts:40-44` + `src/pages/index.astro:43` : chaque plat signature affiche une vignette ronde à côté de son nom. « La Bouillabaisse » reçoit `riz` (`14-riz-crevettes.jpg`, sujet client : « riz jaune avec crevettes, plat non identifié par le site ») ; « Os à moelle » reçoit `apero` (plateau d'œufs garnis, tartine, toasts de thon) ; « Ris de veau » et « Côte à l'os » reçoivent deux photos d'un « même type de plat (viande sombre sur crème) » dont rien ne prouve qu'ils soient ces plats. Preuve : `home_1440_04/05` (vignettes en regard des noms), `photos/index.json` (sujets), alt vide donc aucune neutralisation. Le RAPPORT admet « non appariées » mais l'œil lit un appariement.
- `src/pages/carte.astro:10` (`photoApres`) : la bande photo sous « Mer » est `salade` (`20-salade-avocat.jpg` : salade, avocat, poulet pané) ; sous « Pâtes fraîches » c'est le riz jaune aux crevettes. Preuve : `carte_1440_03` et `_04`.
- Correction attendue : retirer les vignettes de l'index d'accueil (ou ne garder que « Tartare Signature » avec `15-tartine-assiette`, dont le sujet est de la viande crue sur tartine) et mettre sur les bandes de la carte des photos d'ambiance (salle, terrasse, service) non rattachées à une rubrique de plats.

**F1-2 · « S'ouvre dans un nouvel onglet » est faux.**
- `src/pages/reservation.astro:12,14,28` : le bouton « Réserver en ligne » (`aurorarestaurant.pro`) et le lien « Ouvrir le plan dans un nouvel onglet » ont `rel="noopener"` mais aucun `target="_blank"` (grep du dist de `reservation/index.html` : aucune occurrence de `target` sur ces deux `<a>` ; aucun `_blank` dans `src/`). Le visiteur quitte le site en cours de réservation alors que le texte lui promet l'inverse.
- Correction attendue : ajouter `target="_blank"` aux deux liens (avec `rel="noopener noreferrer"`), ou retirer la mention. Idem pour le lien « Carte des boissons sur le site actuel » (`carte.astro:69`) s'il doit rester sur le site.

### F2 (mineurs)
**F2-1 · Typographie française : espaces simples avant « : », « ; » et « » ».** Comptage sur le dist (texte visible) : ~20 occurrences sans U+00A0 (« les bateaux ; à terre », « Ponton privé : on », « Le plus simple : appeler », « Raviole de « Fameuse Pasta » », « de l'apéro au dessert : classiques », « Choix : vanille », « Photos : Bord'O. Polices : »…). À 390 px le « : » peut se retrouver seul en début de ligne. Corriger dans `site.ts` (`ponton`, `histoire`), `reservation.astro`, `carte.astro:15`, `Footer.astro:31`, `carte.ts` (« Choix : », « pâtes : », « » »). Les heures « 12 h 30 » et les prix sont déjà insécables : bon.

**F2-2 · Contraste du titre « Venir par l'eau » (accueil, `eau-venir`).** Axe le classe « à vérifier » (`pseudoContent`). Mesure : texte masqué (`visibility: hidden`) puis échantillonnage du fond sur la capture, texte #f1f1ec : à 1440 px, titre (grand, seuil 3:1) : minimum 1,32:1, 10e centile 2,6:1, 14 % des pixels sous 3:1 (le « V » et « Ve » passent sur le nuage clair) ; paragraphe (petit, seuil 4,5:1) : minimum 2,7:1. À 390 px : titre ≥ 3,1:1, paragraphe ≥ 4,4:1 (limite). Capture `Z_venir` : lisible à l'œil mais marginal. Correction : voile dégradé sombre plus dense à gauche (`.eau-venir__media::after`) ou texte replacé sur la zone d'eau sombre.

**F2-3 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages** : le pied du site (`Footer.astro`) et `kyw-footer` sont deux `<footer>` de premier niveau (mesure : `footers=2` sur 20 cas). Correction connue : le pied du site en `<div role="presentation">` ou `<section aria-label>`, en conservant le `<footer>` du paquet KYW (attention au `region` qui peut apparaître).

**F2-4 · Textes de la carte qui promettent plus que le dossier.**
- `carte.astro:54` : « Huîtres, coquillages et crustacés sont aussi proposés à la carte : détail sur place. » Le dossier donne ce détail (huîtres à la pièce 12 € / 22 € / 15 € les 6, bigorneaux 6 €, bulots 8 €, crevettes 8 €, tourteau 17 €, homard 42 €…) ; « détail sur place » est une formule vague qui fait l'impasse sur des données disponibles. Les reprendre en liste, ou dire simplement « à la carte du Comptoir ».
- `carte.astro:68` : « Les boissons (apéritifs, cocktails, bières, vins) se lisent sur la carte de la maison » : le dossier dit « vins, eaux, softs non extraits » ; la présence de vins sur la carte du client n'est pas prouvée par le dossier. Retirer « vins » ou le vérifier sur `site-actuel/menu.txt`.

### F3 (finitions)
- **F3-1 · Pied de page** : le titre « À table, *au bord* de la Meuse. » (mot coloré en rose italique, `Footer.astro`) répète la même veine que la clôture d'histoire (« la Meuse passe devant ») et que le titre de l'accueil ; il occupe plus d'un écran à 1440 px : sur la 404 le pied fait la moitié de la page (`404html_1440_01/02`, H = 2184). Réduire de moitié et supprimer le mot coloré (motif « un mot coloré dans un titre »).
- **F3-2 · Vides** : hero bureau, bande vide ~150 px entre « Bord'O » et l'accroche (`home_1440_00`, déjà connue du RAPPORT) ; histoire, ~250 px entre le titre et la façade (`histoire_1440_00`) ; réservation, formulaire « Écrire à la brasserie » isolé à droite d'une colonne gauche vide de ~450 px (`reservation_1440_03`).
- **F3-3 · Poids** : `og.png` 479 Ko (RAPPORT dit « aucune image > 500 Ko »), hero WebP 357 Ko ; sans effet sur le LCP (le LCP est un texte, 1040 ms mobile).
- **F3-4 · Robots/sitemap** : `sitemap-index.xml` référencé dans le `<head>` de pages `noindex` et pas de `robots.txt` : inoffensif (noindex conforme au prompt) ; cohérence à décider.
- **F3-5 · Italique du pied** : `.split-line-mask` du titre du pied déborde de 2 à 4 px (1379 > 1375 à 1440 ; 360 > 358 à 320) sur 3 cas : invisible, mais à surveiller si `overflow: clip` est ajouté.
- **À confirmer côté client (non écarts du site)** : adresse n° 29 (restaurants.json : 27), téléphone 081 / 812 229 (restaurants.json : +32 483 16 36 71), lien de réservation (le site client porte aussi `seat-flex.lovable.app`), « Semih » sans nom ; le choix du site client est documenté dans `site.ts` et `RAPPORT.md`, pas d'écart à noter.

## Vérifié, sans écart
Build OK ; `noindex, nofollow` sur 5/5 pages (conforme au prompt, § 3.3) ; mention « Maquette KYW, certaines données sont illustratives » et logo KYW (un seul) sur 5/5 ; `lang="fr"`, un seul `h1`, ordre des titres, saut d'évitement en premier arrêt ; JSON-LD `Restaurant` avec adresse, téléphone et horaires, conformes à `donnees.json` ; 60 plats : 0 écart de nom ou de prix (3 noms normalisés par la carte : « Côte à l'Os limousine », « Onglet », « Pithiviers » avec `note` « pour 2 personnes »), prix des plateaux 35 / 62 / 85 et menu enfants 12 à 14 € conformes ; 0 erreur console, 0 requête en échec, 0 débordement, 0 cible < 24 px, 0 police < 12 px sur 20 cas ; axe 0 violation de contraste (au repos 2,5 s), les « à vérifier » restants : `404` dans le rond (bgOverlap) et `Réserver une table` du rond du pied (imgNode), à vérifier par pixels : texte clair sur fond vert-noir, lisible sur capture ; reduced-motion sans texte caché (QA) ; LCP mobile 1040 ms, CLS ≤ 0,001 (QA) ; liens internes et ancres (`#acces`, `#ecailler`, 7 rubriques) présents.
Non vérifié : liens externes (`aurorarestaurant.pro`, `bord-o.be/menu`, OpenStreetMap) non testés par `curl` (proxy) ; critique jury indépendante non faite (RAPPORT) ; LCP/CLS non remesurés (chiffres du QA repris).

## Ce qui est bien (à ne pas casser à la révision)
1. Le motif du cercle à liseré (hero, vignettes, boutons ronds, pointillés qui coulent) : une vraie signature, cohérente d'une page à l'autre et à 320 px.
2. La carte : 60 plats exacts, lisibles, avec filet pointillé et notes de portion, navigation par rubriques, rythme tenu sur toute la page.
3. Les horaires et coordonnées : insécables (« 12 h à 14 h 30 »), identiques partout, JSON-LD à jour, formulaire honnête (« Ouvrir mon e-mail », pas de faux « merci »).
