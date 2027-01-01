# Revue raw-skills · Le Ponti 2 · passe 1

Verdict : A_CORRIGER (0 F0, 4 F1, 9 F2, 5 F3)

Idée du site (avant lecture de DESIGN.md, non lu) : le pont à trois arches du logo devient le système graphique (photos en arches, séparateurs en tablier, carte en trois « travées »).

Scores /10
- design 7 : identité bordeaux, or et arches cohérente, mais héros entaillé par le bloc du titre et trait du tablier coupé.
- usabilité 7 : réservation visible partout, filtre de carte efficace ; index latéral trop haut et en-tête mobile de 116 px.
- créativité 7 : le motif du pont est propre au lieu, moins convaincant quand les arches restent vides.
- contenu 6 : carte complète issue de donnees.json, mais « lignes », « travées » et des « signatures » non sourcées.
- technique 7 : build OK, 0 erreur console, 0 lien interne mort, 0 débordement, CLS 0, LCP mobile 1,2 s (QA) ; 1 violation axe sérieuse à 390 px.

Périmètre vérifié : planches du QA (accueil, carte), puis captures ciblées maison, infos, 404.html et script (5 pages x 1440/768/390, axe à 1440 et 390, liens et ancres, filtre, héros à 1024/1280/1366/1920). Mention, logo KYW et noindex présents sur les 5 pages. La violation de contraste « 404 » du QA vient de la réponse brute de serve.mjs : le vrai 404.html est à 0. robots.txt et sitemap existent dans dist (les 2 WARN de l'audit sont faux).

## Findings

### F1
- **F1-1 · Héros entaillé par le titre** (`src/styles/site.css:83`). `.scene__h1` a un fond crème, `margin-top:-2.2rem` et `padding:0 1.5rem` : un rectangle à angles droits découpe la photo, l'arche bordeaux et l'arche filaire. Preuve : `.shots-le-ponti-2-raw-skills-revue1/home/d-01-hero.png` (bloc x 446-994, y 744), idem à 1024 et 1366. Attendu : aucun rectangle visible ; arrêter les trois arches au-dessus du titre, ou retirer fond et marge négative.
- **F1-2 · Trait or du tablier coupé** (`src/components/Tablier.astro`, `site.css:351-354`). Le trait s'arrête à x=1320 : 120 px manquants à 1440, 600 px à 1920 (capture ciblée 1920 de /maison/ ; `home/d-03-scroll.png`). Cause probable : `pathLength="1"` + `stroke-dasharray` combinés à `vector-effect: non-scaling-stroke`. Attendu : trait sur toute la largeur après révélation (`stroke-dasharray:none` une fois `.est-vu`, ou retirer `vector-effect`), à vérifier aussi sur les cintres.
- **F1-3 · « lignes » à la place de « plats »** (`src/pages/carte.astro:78` et `:17`). Chaque rubrique affiche « 3 lignes », « 20 lignes », « Digestifs 10 lignes » ; la meta description dit « (99 lignes) ». Vocabulaire de base de données. Preuve : `le-ponti-2-item/d-04-scroll.png`. Attendu : « 20 pizzas », « 4 salades », « 10 choix », ou rien.
- **F1-4 · Plan inventé, non signalé** (`src/pages/infos.astro:58` et suivantes). Route courbe et position du pin dessinées à la main, présentées comme un plan d'accès ; « Plan stylisé » n'existe que dans l'aria-label. Le libellé de rue touche le pin à 390 px. Preuve : capture ciblée /infos/. Attendu : carte réelle (OpenStreetMap statique avec attribution, depuis `geo`), ou suppression du dessin et maintien du lien itinéraire.

### F2
- **F2-1 · Arches des travées mal dessinées** (`site.css:103-104`). Le filet traverse les chiffres « I » et « II » ; les arches I et III n'ont pas de jambage (trait qui meurt en l'air) et III n'en a qu'un. Preuve : `home/d-03-scroll.png`, `m-02-scroll.png`. Attendu : trois arches identiques, chiffre sous le cintre.
- **F2-2 · Jargon « travées »** (`index.astro:48`, `carte.astro:21`). « Trois travées, une même table », « toute la carte, prix compris, en trois travées » : un client ne comprend pas. Attendu : « Pâtes, pizzas, escalopes » ; « en trois parties ». Même passe : « Et pour commencer petit : la Margherita » (`index.astro:59`) → « La Margherita est à 14,00 €. »
- **F2-3 · « Signatures » non sourcées** (`carte.astro:38`, `index.astro:79`). Le dossier ne désigne ni l'escalope Le Ponti ni les tagliatelles aux crevettes comme signatures. Attendu : « Trois plats de la carte », « deux plats de la maison ».
- **F2-4 · axe sérieux à 390 px** : `scrollable-region-focusable` sur `.signatures__liste` (`carte.astro:39`, `site.css:158`). Attendu : `tabindex="0"` et `aria-label`, ou pile verticale.
- **F2-5 · Index de la carte plus haut que l'écran** (`site.css:162`). Collant, 856 px + 96 px de décalage pour 900 px de haut : « Cocktails » et « Digestifs » restent hors champ pendant la lecture (`le-ponti-2-item/d-04-scroll.png`, liste coupée à « Coupes & glaces »), pire à 768 px de haut. Attendu : `max-height: calc(100svh - var(--entete) - 2rem); overflow-y:auto`.
- **F2-6 · En-tête mobile collant de 116 px** (`site.css:53-57`), soit 14 % d'un écran de 844 px, cumulé sur la carte avec la barre de rubriques. Preuve : mesure à 390 px, `m-04-scroll.png`. Attendu : une seule rangée (menu repliable) ou rangée de navigation qui se masque au défilement.
- **F2-7 · Arches latérales du héros quasi vides** (`site.css:77-81`) : environ 300 px de bordeaux plein et d'arche filaire sans contenu ; à 1024 px « Réserver une / table » et « Ristorante / italiano » passent à la ligne. Preuve : `d-01-hero.png`, capture 1024x768. Attendu : arches plus basses ou dotées d'une photo, `white-space:nowrap` sur le bouton.
- **F2-8 · Menu 3 services en pavé sur la carte** (`carte.astro:31`) : « Entrée : … Plat : … Dessert : … » d'un seul tenant, alors que l'accueil le découpe en trois. Preuve : `le-ponti-2-item/m-02-scroll.png`, `d-02-scroll.png`. Attendu : même découpage.
- **F2-9 · Phrases bancales sur La maison** (`maison.astro:17` et `:56`). « de la Margherita à la Maison, aux scampis et à la roquette » se lit comme si toutes les pizzas en avaient ; « la demande ne vaut pas réservation confirmée » est une mention de formulaire. Attendu : « de la Margherita (14 €) à la Maison, garnie de scampis et de roquette » ; pour la seconde, « Appelez-nous au 081 30 40 75 pour organiser votre repas. »

### F3
- **F3-1** Horaires du pied coupés « 18 / h – 21 h 30 » à 390 px (`data.ts:17`) : espaces insécables dans « 18 h ».
- **F3-2** Champ de recherche étroit à 390 px, texte d'exemple tronqué « scampis, gorgonzola, » (`site.css:233`, `m-03-scroll.png` de la carte) : champ en pleine largeur.
- **F3-3** Apostrophes droites « d'entreprise » reprises de donnees.json sur /maison/, typographiques ailleurs.
- **F3-4** `og.png` : le logo est posé sur un rectangle d'un crème différent du fond.
- **F3-5** Variante `pates` de 311 Ko dans dist (seuil 300 Ko) : baisser la qualité ou la largeur maximale.

## Ce qui est bien (à ne pas casser)
1. Le pont du logo décliné en arches, séparateurs et 404 (« Ce pont ne mène nulle part ») : identité propre au restaurant.
2. Carte complète générée depuis donnees.json, rubriques repliables et filtre qui marche (« boeuf » trouve « bœuf », message clair sans résultat).
3. Infos pratiques nettes (tableau d'horaires, téléphone en grand, réservation Barestho) et vraies photos du lieu et des plats ; aucun débordement de 390 à 1440 px.

## Hypothèses
Catégories F1/F2 : le plan dessiné est classé F1 et non F0 (aucune métrique, récompense ni témoignage inventé). DESIGN.md non lu. LCP et CLS repris du QA, non remesurés sous bridage.
