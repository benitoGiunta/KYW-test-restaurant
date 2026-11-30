# Revue portfolio · Ko Lanta · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une carte thaïlandaise lue comme un « rouleau » horizontal (parchemin crème, titres de section verticaux, vignettes en formes découpées, plan d'accès au trait), sobre et éditorial, avec bleu nuit et bordeaux comme seuls accents.

Scores /10
- Design 7,5 : identité cohérente et reconnaissable (titres verticaux, rouleau, plan au trait), photos du client bien cadrées, rien de générique ; plombé par un en-tête délavé sur la photo claire de /emporter/ et des vides longs entre sections sur mobile (390-home-3/4).
- Usabilité 7,5 : réserver (tel:), carte filtrable et ancrée, tabulation propre (14 arrêts, contour 2 px, ordre logique), 0 débordement de 390 à 1440 ; filtre « Plats pimentés » faux (F1-1).
- Créativité 8 : le rouleau est une vraie idée liée au lieu, le plan est dessiné (pas une carte Google), pas de signature d'IA.
- Contenu 7 : 56 noms et prix confrontés à donnees.json : 0 écart de prix ; rien d'inventé hors alts ; mais répétition du même texte et photo hors sujet sur /histoire/.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 lien mort, JSON-LD Restaurant complet, CLS 0, reduced-motion sans texte masqué ; LCP mobile en limite sur /histoire/.

Méthode : `QA-revue1.md` et `.shots/` du site absents (agent captures non passé) ; mesures faites ici sur `dist/` (port 4871, PID 22645 arrêté) : script maison 6 pages x 390/768/1440 (console, requêtes, axe complet, débordement, cibles, images), contraste canvas nœud par nœud après stabilisation (0 sous le seuil sur 12 cas), LCP/CLS sous CPU x4 + 4G lente en 2 passes, clavier, reduced-motion, 3 planches (`.shots/kolanta-r1/p-*.png`, toutes lues), vérifications de texte contre `donnees.json`, `dossier.md` et `photos/index.json`.

## Findings

### F0 (bloquant)
Aucun. Build OK (dist du 30/11 21:25 lu), 0 erreur console, 0 lien mort (22 liens distincts, internes 200), 0 débordement, 0 violation axe critique ou sérieuse, mention + logo KYW + noindex présents sur les 6 pages.

### F1 (majeur)
- **F1-1 · Filtre « Plats pimentés » : compteur et liste faux (fait).** `donnees.json` donne `piment` 1 et 2 aux plats 52a (Légumes curry rouge) et 53a (Légumes curry vert) ; `src/data/carte.json` les a à `piments: 0` (vérifié par script), donc le bouton affiche « 9 » au lieu de 11, ils n'ont pas la mention « un piment / deux piments » et disparaissent du filtre (`carte.astro:12`, `:54`). Preuve : 390-carte-4.png (« 53a Légumes curry vert 16,90 € » sans piment) et `grep` des 9 numéros pimentés (19, 20, 26, 27, 31, 34, 35, 42, 43). Correction : `piments: 1` sur 52a, `piments: 2` sur 53a dans `carte.json` ; le compteur passe à 11.

### F2 (mineur)
- **F2-1 · En-tête illisible sur la photo claire de /emporter/.** « Ko Lanta », « La carte », « À emporter », « La maison », « Réserver » et l'horloge sont gris clair sur l'assiette blanche (voile trop léger) : crop `.shots/kolanta-r1/crop-emporter-nav.png`, très net à 390 px (ratio estimé ~2:1, non mesurable par axe sur image). Correction : voile plus dense sous l'en-tête de ce hero (dégradé haut `rgba(22,26,53,.55)` sur 160 px) ou `object-position` sur une zone plus sombre de `plat-pad-thai`.
- **F2-2 · Même texte recopié entre l'accueil et /histoire/.** Les deux paragraphes « Ko Lanta est un restaurant thaïlandais Asian fusion installé chaussée de Dinant… » et « En cuisine, les plats sont préparés avec des ingrédients frais et authentiques. Les chefs combinent… » sont identiques sur la section « La maison » de l'accueil et sur « La cuisine » de /histoire/ ; la phrase « ingrédients frais et authentiques / touche contemporaine » revient 3 fois sur l'accueil (section 01, section 03) et encore deux fois sur /histoire/ (corps + liste « Ce qu'on retrouve à chaque service »). Correction : sur l'accueil, garder un chapeau d'une phrase pour « La maison » ; sur /histoire/, dire ce que le dossier permet d'autre (homard 24 h, riz, piment, salle) sans reprendre la formule.
- **F2-3 · Photo de l'enseigne du centre paramédical en pleine section « La cuisine ».** /histoire/ (1440-histoire-1.png, 390-histoire-0/1) : un panneau voisin géant (croix verte « Centre Paramédical de Wépion ») est mis à côté de l'entrée sous un titre « La cuisine » dont le texte parle de plats ; ni image de plat ni rapport avec le titre. Le producteur l'a signalé (RAPPORT.md, points ouverts). Correction : mettre `plat-*` (rouleaux, curry) sous « La cuisine » et garder le panneau, recadré sur « KO LANTA », sous « Le lieu » comme repère.
- **F2-4 · Légende du plan en minuscules.** `Plan.astro:21` applique `toLowerCase()` aux repères : « derrière le centre paramédical de wépion ; en face du club nautique, côté meuse. » (accueil 1440-home-7, mobile 390-home-5, /reservation/). Noms propres sans majuscule. Correction : ne pas passer en minuscules (ou ne mettre en minuscule que le premier mot).
- **F2-5 · LCP mobile > 2,5 s sur /histoire/.** Sous CPU x4 + 4G lente : 2 720 et 2 760 ms (deux passes) ; /carte/ 2 320-2 328 ms, accueil 1 236-1 316 ms ; CLS 0 partout. Hero plein cadre `salle-*`/`facade` ; correction : préchargement (`preloads` de `Base.astro`) de la variante mobile du hero d'/histoire/ et `srcset` plus léger (< 100 Ko).

### F3 (finition)
- **F3-1 · Axe `landmark-no-duplicate-contentinfo` (modéré) sur les 6 pages et 3 largeurs** : le pied du site et `kyw-footer` sont deux `<footer>` de premier niveau. Récurrent (leçons revue.md) ; passer le pied du site en `<div>`/`<section aria-label>` ou donner un `role` distinct.
- **F3-2 · Photos étirées au-delà de leur taille native en 1440** : `plat-pad-thai.webp` 1000 px sur /emporter/, `salle-baie.webp` 1080 px sur /histoire/, `salle-table-ronde.webp` 1080 px sur /reservation/ affichées sur 1440 px de large (x1,3 à x1,44 ; mesure `naturalWidth` vs `clientWidth`). Hero sombre sous voile : peu visible ; à garder en tête, sources de 1440 px indisponibles (photos du client).
- **F3-3 · 10 apostrophes droites sur /carte/** (« l'ail », « l'orange », « l'avance »…) alors que le reste du site utilise `’`. Normaliser dans `carte.json`.
- **F3-4 · « Canard flambé sauce champignon sur plaque » (43a)** : la source écrit « tipan » (sic, `donnees.json`) ; « plaque » est une interprétation non prouvée. Garder « sur plaque chauffante » seulement si le dossier le confirme, sinon recopier « tipan ».
- **F3-5 · Alts avec détails absents de `photos/index.json`** : « herbes fraîches » (pad thaï), « dans un bol doré » (soupe rouge), « sauce dans un petit pot » (canard : l'index dit « dans un pot »). Rester sur le champ `sujet`.
- **F3-6 · Vides sur mobile** : 390-home-3 et 390-home-4 montrent ~300 à 400 px de crème entre « Découvrir la maison », « La salle » et « À table » ; resserrer les marges verticales de ces sections en < 600 px.

## Vérifié et conforme
- Faits : adresse Chaussée de Dinant 717, 5100 Wépion ; tél. +32 81 13 88 53 (`tel:+3281138853`) ; horaires 12h00-14h30 / 18h30-22h30, mardi fermé (JSON-LD aussi) ; Menu A 38,90 €, Menu B 49,90 € ; homard sur réservation 24 h, 2 personnes ; riz blanc ; 56 plats / 56 lignes, 0 prix ou nom en écart (hors 43a, 47, 48 : reformulations d'unités) ; réseaux = URL du dossier ; aucun avis, e-mail, GPS, équipe ni année affichés. Pas de tiret cadratin, pas de tutoiement, ponctuation française et guillemets à espace insécable corrects.
- Pied de page : un seul logo KYW (`.kyw-footer__logo` = 1 par page), mention « Maquette KYW, certaines données sont illustratives. » sur les 6 pages, `noindex, nofollow` sur les 6 (conforme au prompt § 3.3), `lang="fr"`, 1 h1 par page, title et description uniques, OG complet, canonical, favicon, 404 designée (`/404.html`).
- Mouvement : loader plafonné à 2,6 s (`loader.ts:15`), reduced-motion : 0 élément à opacité < 0,1, 0 erreur ; tabulation : 14 arrêts visibles, contour 2 px ; pas de burger (nav 4 liens visible en 358 x 31 px à 390) : choix assumé, fonctionnel.

## Ce qui est bien (à ne pas casser à la révision)
1. Le rouleau de l'accueil et les titres verticaux : une signature propre à la carte, tenue sur les 6 pages et à 390 px.
2. Le plan d'accès au trait avec la mention « Schéma indicatif, sans échelle » : honnête (pas de GPS dans le dossier) et plus beau qu'une carte embarquée.
3. La carte : 56 plats exacts, ancres par rubrique, filtre sticky, prix alignés, lisible à 390 px.

Hypothèses : le contraste sur photos (hero) n'est pas mesurable par axe ; jugé à l'œil sur crops. Loader non remesuré hors limitation réseau (`MAX = 2.6` dans le code).
