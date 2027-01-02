# Revue raw-skills · Sanga · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le bol vu de dessus, cerclé d'un damier cobalt, sert de motif à un comptoir de ramen dont le choix propre est le bouillon (miso, shio, shoyu).

Périmètre : QA-revue1.md et ses planches (accueil, carte), plus captures ciblées d'Esprit, Infos et 404.html (axe complet, 1440 et 390 px), mesures à 360, 768, 860, 1024 et 1280 px, reduced motion. Carte : aucun écart de nom ou de prix avec donnees.json. 0 erreur console, 0 lien interne mort, 0 débordement, 0 violation axe grave ou critique. La « 404 » de la QA (contraste 4,36:1) n'est pas celle du site : ce défaut n'est pas retenu.

## Scores /10
- design : 6 (motif damier et typographie tenus ; héros dominé par une nappe blanche, bols coupés, trous de composition).
- usabilité : 5 (carte claire ; horaires absents de la page Infos sur téléphone).
- créativité : 6,5 (le damier tiré de la vaisselle est propre au lieu ; l'interaction des bouillons ne change qu'une phrase).
- contenu : 6 (prix exacts ; une mention inventée, livraison et paiement absents).
- technique : 7 (LCP mobile 0,85 à 1,2 s, CLS 0, dist 2,4 Mo ; une cascade CSS masque un contenu clé).

## Findings

### F0 bloquant
- **F0-1 · Horaires disparus de /infos/ jusqu'à 800 px** · `src/styles/global.css:249-253`. À 360, 390 et 768 px, `.horaires` et `.horaires-jours` sont tous deux en `display: none` : le titre « Midi et soir, six jours sur sept » est suivi directement du plan (capture mobile d'Infos). La règle `.horaires-jours { display: none }` (l. 253) vient après la media query et l'écrase. Correction : placer cette règle avant le `@media`, puis vérifier à 390 px que les 7 jours s'affichent.

### F1 majeur
- **F1-1 · Mention inventée « Le ramen de la maison »** · `src/pages/carte.astro:38`. Ni donnees.json ni dossier.md ne désignent de plat signature. Correction : un libellé factuel (« Ramen ») ou aucun.
- **F1-2 · Héros mobile : le plat est amputé** · `src/styles/global.css:118` (`margin: -34vw`). Au premier écran à 360 et 390 px, le bol de ramen du haut est coupé par l'en-tête ; on voit surtout la nappe. Correction : réduire la marge négative et recadrer pour qu'au moins un bol entier soit visible, CTA compris dans les 844 px.
- **F1-3 · Héros bureau : vide au centre, bols rejetés aux bords, section plus haute que l'écran** · `global.css:107-115`, `src/pages/index.astro` (`pos="30% 45%"`). La scène finit à 1003 px pour 900 (1440×900) et à 901 px pour 720 (1280×720, la note Google est coupée). Environ la moitié du disque est une nappe blanche et le bol de droite est tronqué. La photo 05 est notée « aspect banque d'images, origine à confirmer » au dossier. Correction : borner le bol à la hauteur utile et recadrer serré, ou ouvrir sur la photo 02 (chashu, cuisine du lieu).
- **F1-4 · Infos pratiques incomplètes** · `src/pages/infos.astro`. La livraison est annoncée sans zone ni minimum, et aucun moyen de paiement n'est donné, alors que dossier.md § Pratique les fournit (5000 à 5004 dès 25 € ; 5100 et 5020 dès 35 € ; livraison gratuite ; Bancontact, Maestro, MasterCard, Visa, espèces à la livraison). Correction : ajouter un bloc Livraison et paiement (le dossier mentionne aussi un rayon de 6 km dès 35 € : formuler sans contradiction).

### F2 mineur
- **F2-1 · Nom illisible dans l'en-tête** · `src/layouts/Base.astro`, logo 155×109 affiché en 92×65. Le lettrage vertical gris pâle se lit « songo » (capture bouillon) et « Sanga » n'apparaît nulle part ailleurs en haut de page. Correction : écrire le nom en texte à côté du bol.
- **F2-2 · Images OG : cartouche fantôme** · `public/og/{accueil,carte,esprit,infos}.jpg`. Le logo clair sur rectangle crème est presque invisible et aucun nom n'est lisible. Correction : régénérer avec « Sanga, ramen à Namur » en texte.
- **F2-3 · Interaction des bouillons creuse** · `src/pages/index.astro:51-52`, `src/scripts/mouvement.js:34`. Le clic change la forme d'une case et une phrase ; « à demander avec chacun des trois ramen » suppose une procédure non prouvée et limite le choix à 3 ramen sur 5 ; aucun lien vers les ramen de la carte ; les cases font 440×440 px à 1440. Correction : « Bouillon shio : au choix pour les cinq ramen », lien `carte/#ramen`, cases moins hautes.
- **F2-4 · Numéros décoratifs 01 à 04** · `Colonne n="…"` (index, carte, esprit, infos). La suite n'a pas de sens page par page (« 03 quatre familles », « 04 horaires »), et sur /carte/ à 390 px « 02 la carte » comprime le chapeau. Correction : retirer les numéros, masquer la colonne de la carte en mobile.
- **F2-5 · Texte et redite sur /esprit/** · `src/pages/esprit.astro:32,38,76`. Chaque marche écrit le compte deux fois (« 4 » puis « 4 choix ») ; « Quatre familles, du petit bol au grand » ne veut rien dire (classement par nombre, entrées sans bol) ; « Reste à choisir votre nouille. » est bancal. Correction : un seul chiffre, « Quatre familles de plats », « Reste à choisir votre bol. ».
- **F2-6 · Vignettes de la carte floues** · `src/pages/carte.astro:60` (`widths=[112,224]`). Source paysage recadrée en carré : gyoza et teriyaki servis en 112×63 pour 112×112 (agrandissement 1,8×). Correction : générer en carré (`height` + `fit="cover"`).
- **F2-7 · Finition rédactionnelle de la carte** · `carte.astro:68` et `src/data/site.ts` (`propre`). « En vedette, en haut de la carte » occupe la place d'une description du Chashu ; « Composé de unagi » (d'unagi) ; points finaux présents sur certains plats et absents des donburi et de l'udon au canard.
- **F2-8 · Trou dans la composition udon et donburi** · `global.css:150-154`. À 1440 px, le quart supérieur droit de la section est vide et le bloc cobalt flotte (capture pleine page de l'accueil). Correction : caler la photo donburi plus haut ou élargir le texte udon.
- **F2-9 · En-tête mobile haut** · `global.css:87-91,179`. 105 px sur deux rangs, plus 50 px de rubriques sur la carte : 155 px collés, soit 24 % d'un écran de 640 px. Correction : tout tenir en 56 à 64 px, ou ne garder collée que la barre des rubriques.

### F3 finition
- **F3-1** 404 : `canonical` et `og:url` pointent vers `/sanga/raw-skills/404/`, qui n'existe pas (`Base.astro:13`).
- **F3-2** JSON-LD `aggregateRating` reprend la note Google (`Base.astro:32`) : balisage non admis pour des avis tiers, et note non revérifiée au dossier. Le retirer.
- **F3-3** axe : deux `contentinfo` (`.pied` et pied KYW) sur toutes les pages (modéré) ; en-tête de colonne vide dans le tableau des horaires (mineur).
- **F3-4** La note 4,6 est répétée deux fois sur l'accueil ; l'avis du blog sur /esprit/ date de 2018 sans le dire, et il manque l'espace avant « ! ».
- **F3-5** Le plan SVG d'Infos dessine un tracé de rue imaginaire : le dire « plan stylisé » à l'écran.

## Ce qui est bien
1. Le damier bleu tiré de la vaisselle des photos (anneaux, bandes) : identité propre, à garder.
2. La carte complète et exacte (33 références), à rubriques collantes qui suivent la lecture, avec ancres bien décalées sous l'en-tête.
3. Socle propre : LCP bas, CLS nul, aucun débordement, reduced motion et sans JS lisibles, mention, pied KYW et noindex sur chaque page.

## Hypothèses
- La QA annonce 0 FAIL à l'audit ; l'audit et le shoot complet n'ont pas été relancés, le build non plus (dist/ postérieur à aucune modification de src/).
- Le WARN robots.txt/sitemap est un faux positif connu sous `base`.
