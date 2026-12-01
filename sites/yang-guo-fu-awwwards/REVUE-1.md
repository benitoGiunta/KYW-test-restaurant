# Revue awwwards · Yang Guo Fu · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un bol de malatang composé en quatre gestes (Prendre, Piocher, Choisir, Composer), mis en scène par de grands aplats noir ardoise et orange, un titre géant, un compteur collant qui suit le geste en cours et une transition « le bouillon monte ».

Comptes : F0 = 0, F1 = 1, F2 = 5, F3 = 4.

Preuves réutilisées : `QA-revue1.md` et ses captures (`.shots-yang-guo-fu-awwwards-revue1/`, postérieures au dist de 21:11 ; aucun fichier de `src/` ni de `public/` plus récent que le dist). Mesures complémentaires faites par moi sur un serveur propre (port 4761, PID 25346, arrêté) : axe-core complet (node_modules) à 2 positions de défilement, 5 pages (dont le vrai `404.html`) x 1440 et 390 px ; console, requêtes, débordement, cibles, h1, noindex, mention, logo ; 5 liens externes et tous les liens internes ; menu mobile ; texte extrait du dist confronté à `donnees.json` et `dossier.md`.

## Scores /10
- Design 8 : identité forte et propre à la maison (titre géant en condensé, aplats orange/ardoise, sinogrammes en second niveau), photos de marque bien cadrées (`d-01-hero`, `d-06-scroll`). Retenue à cause de l'en-tête transparent qui se superpose au contenu (F1).
- Usabilité 7 : CTA « Appeler » partout, menu mobile propre (`ygf-r1-menu390.png`, Fermer, aria-expanded true), clavier sans piège (QA), 0 cible < 24 px. Perdu : nav illisible pendant le défilement (F1), carrousel des bouillons au clavier (F2).
- Créativité 8 : compteur de geste collant et poids « 0 g » sur la 404, mais la mécanique reste légère (pas de GL, motivé dans le DESIGN) ; l'idée est cohérente avec le produit (bol au poids).
- Contenu 8 : texte court, vouvoiement, sans tiret cadratin, sans filler lourd, honnête sur les trous (dimanche, histoire, e-mail) ; tous les plats, sauces, prix, adresse, téléphone, horaires confrontés au dossier : 0 écart. Retenue : une glose du nom non sourcée (F2) et des finitions.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort (liens internes testés par requête réelle), scrollWidth = fenêtre à 390 et 1440 sur les 5 pages, LCP mobile 1428 ms, CLS 0, page d'accueil ~829 Ko, JSON-LD Restaurant avec adresse et horaires. Retenue : 3 règles axe (F2) et photos agrandies (F2).

## Findings

### F1 (majeur)
- **F1-1 · En-tête fixe à fond dégradé transparent qui se superpose au contenu, illisible pendant le défilement.** `src/styles/site.css:34` (`.entete { position: fixed; background: linear-gradient(var(--c-bg), rgb(20 22 26 / 0)) }`, hauteur 70 px mesurée à 390). Preuves : `home/m-05-scroll.png` (logo « YANG GUO FU » écrase le titre « QUATRE BOUILLONS »), `home/m-02-scroll.png` (logo sur « UNE PINCE. »), `yang-guo-fu-item/m-03-scroll.png` (logo et bouton Appeler recouvrent le titre « Bouillon de tomates aigre-doux » et son badge VEGAN), `home/d-07-scroll.png` et `ygf-r1-prix-1440.png` (sur la bande crème du prix à 1440 px, la navigation en texte clair se superpose à la phrase « Paiement par visa, mastercard, sans conta… » : texte clair sur fond crème, illisible, et le texte du contenu est recouvert). Correction attendue : fond plein (`var(--c-bg)`) ou fond flouté opaque à 90 % avec filet bas dès que `scrollY` dépasse le hero, ou en-tête qui se masque au défilement vers le bas ; contrôler sur les bandes crème (prix) et orange (gestes) à 390 et 1440.

### F2 (mineur)
- **F2-1 · `aria-prohibited-attr` (serious) sur `/carte/` à 1440 et 390 : 4 `span[aria-label]`** (« Prendre, piocher », « Choisir », etc., libellés des lettres/lignes découpées par le split des titres). axe complet, 2 positions de défilement ; absent de `report.json` de QA (axe de shoot ne le voit pas). Correction : retirer `aria-label` des `span` générés (option `aria` du SplitText, ou `role="text"` retiré) et garder le nom sur le titre.
- **F2-2 · `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages, 2 largeurs** : `footer.pied` du site + `kyw-footer` sont deux `<footer>` de premier niveau. Correction : le pied du site en `<div>` (ou `<section aria-label>`) et garder un seul `contentinfo` ; ne pas toucher au composant `packages/kyw-footer`.
- **F2-3 · `scrollable-region-focusable` (serious) à 390 px sur l'accueil : `.mur__grille`** (carrousel des quatre bouillons, `site.css:159`, `overflow-x: auto`), aucun contenu focusable : un utilisateur clavier ne peut pas le faire défiler. Correction : `tabindex="0"` + `role="region"` + `aria-label="Les quatre bouillons"` sur la liste, ou cartes focalisables.
- **F2-4 · Photos des quatre gestes agrandies : fichiers générés à 489 px de large affichés à 714 px à 1440** (`02-bol-crevettes-mais`, `03-bol-fond-clair`, `05-bouillon-creme-crevettes`, `07-nouilles-sauce-arachide` ; ratio 1,46, plus sur écran Retina), alors que les sources font 1000, 1920, 645 et 645 px. Correction : régénérer ces rendus à 960 px de large au moins (les sources 645 px sont à leur limite : privilégier un cadre plus petit pour 05 et 07).
- **F2-5 · T-invente : glose « 麻辣烫 : « engourdissant, piquant, brûlant ». »** (`src/pages/a-propos.astro:11`) absente de `dossier.md`, de `donnees.json` et de `site-actuel/` (grep : 0 occurrence). Elle est exacte en général, mais le prompt exige que tout ce qui n'est pas dans le dossier soit marqué ou retiré. Correction : remplacer par un fait du dossier (« plat de rue chinois originaire du Sichuan ») ou la marquer illustrative.

### F3 (finition)
- **F3-1** Texte rendu « Paiement par visa, mastercard, sans contact, espèces » : `index.astro:93` passe `restaurant.paiement.toLowerCase()` ; les noms de marques perdent leur majuscule (donnée source `site.ts:20` correcte). Écrire la phrase à la main ou ne pas mettre en minuscules.
- **F3-2** Les photos 05 et 07 apparaissent deux fois sur l'accueil (étapes 3 et 4, puis cartes des bouillons : voir `home/d-03-scroll.png` et `d-06-scroll.png`). Varier (04 ou 06 pour une étape) ou assumer.
- **F3-3** `og.png` est une capture de l'accueil à 1200 x 630 (lisible, titre coupé en bas) ; acceptable pour une maquette, à recomposer si le temps le permet. JSON-LD : `priceRange: '3,49 € les 100 g'` (`layouts/…astro:31`) n'est pas une fourchette de prix (préférer « € »), et `name` « Yangguofu Malatang Namur » diffère du « Yang Guo Fu » du site (dossier : nom public Yangguofu Malatang Namur ; choisir une graphie).
- **F3-4** « à votre rythme » (`site.ts:37`) est du remplissage ; le prix 13,96 € (400 g x 3,49 €) est un calcul exact mais n'est pas dans le dossier : déjà signalé dans ETAT.md, acceptable.

## Contrôles passés (sans finding)
- Faits : adresse, téléphone (`tel:+3281600889` = 081 60 08 89), horaires lundi-samedi 12 h à 15 h et 18 h à 22 h, dimanche « à confirmer », 4 bouillons dont 2 vegan, 6 sauces avec noms chinois et compositions, 3,49 €/100 g, minimum 400 g, paiement et wifi : conformes à `donnees.json`. Aucun avis, note, distinction ni e-mail inventé.
- Alts : les 10 alts correspondent aux champs `sujet` de `photos/index.json`.
- Méta : `lang="fr"`, un seul `h1` par page, `noindex, nofollow` (conforme au prompt § 3.3), titres et descriptions uniques, canonical, favicons, OG, JSON-LD sur 5 pages, mention « Maquette KYW, certaines données sont illustratives » et un seul logo `.kyw-footer__logo` sur chacune.
- Liens externes : `yangguofubelgium.be/online_order/` et `yangguofubelgium.be` (dossier), `kyngroup.be`, OpenStreetMap (recherche d'adresse) ; liens internes 0 mort.
- 404 réelle `/404.html` : designée (« Votre bol est vide », 0 g), lang, title, h1 présents. Le `color-contrast` de `.kyw-footer__note` (4,36:1) vu par QA sur la « 404 » vient de la réponse brute de serve.mjs : non reproduit sur `404.html` ni sur les 4 autres pages (axe complet).
- Reduced-motion : 0 texte masqué, pas d'animation active (QA). Clavier : 0 focus invisible, pas de blocage (QA). `hid` (texte à opacité < 0,1 après défilement) = 0 sur 10 cas.
- « 0 erreur » du QA confirmé. Faux positifs du QA ignorés : `skipLinkFirst: false`, WARN robots.txt/sitemap (les fichiers existent dans `dist/`, `sitemap-index.xml` présent), « 404 sans h1 ».

## Ce qui est bien (à ne pas casser à la révision)
1. Le titre géant « YANG GUO FU » et la composition du hero (photo à droite, accroche et CTA à gauche), identiques et propres à 1440 et 390 px (`d-01-hero.png`, `m-01-hero.png`).
2. Le dispositif des quatre gestes avec compteur collant et le vocabulaire Prendre, Piocher, Choisir, Composer, répété dans le pied et la 404 : il donne au site une signature reconnaissable.
3. L'honnêteté du contenu : « à confirmer » pour le dimanche, page « Le malatang » qui avoue que l'histoire locale n'est pas documentée, absence d'e-mail et d'avis plutôt qu'invention.

## Hypothèses
- Les captures de QA sont valides : elles sont postérieures au dist (21:16 contre 21:11) et `src/` n'a pas changé depuis.
- Le crawl de QA n'a couvert que l'accueil, la carte et une 404 brute ; `a-propos` et `reservation` ont été couvertes par mes mesures axe, débordement et texte, mais non par des captures visuelles de défilement (pas de planche pour ces deux pages).
- Le F1-1 est jugé majeur et non bloquant : le contenu reste accessible et lisible au repos, c'est le défilement qui produit les collisions.
