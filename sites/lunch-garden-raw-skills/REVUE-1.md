# Revue raw-skills · Lunch Garden (Jambes) · passe 1

Verdict : **A_CORRIGER** (0 F0, 5 F1, 10 F2, 6 F3)

Lecture en une ligne : la brasserie familiale racontée par « l'assiette cerclée de vert » et la table ronde (photos cerclées, bords courbes, arc de la journée sur la carte).

## Scores /10
- Design : 7. Palette et typographie tenues, photos bien employées ; trois collisions visibles sur desktop (F1-3, F1-4, F2-1).
- Usabilité : 6,5. Appel et itinéraire directs, carte indexée ; 4e lien de navigation coupé sur mobile (F1-1).
- Créativité : 7. L'assiette cerclée est un vrai parti pris ; le plan des Infos et le cadran restent des décors.
- Contenu : 6. Aucun fait inventé grave, mais noms néerlandais, conditions d'offres tronquées, contenus datés.
- Technique : 8. Build OK, 0 débordement, CLS 0, LCP mobile 1,06 s, ~646 Ko, 0 violation axe sérieuse sur les 5 pages à 1440/1024/390/360.

## Méthode et limites
QA-revue1.md et planches (accueil, carte) ; mesures et captures ciblées pour maison, infos, 404.html réel, et 7 largeurs (hero, section valeurs). Libellés français vérifiés sur lunchgarden.be/fr/{kids,deals} (02/01/2027).
Faux positifs du QA à ne pas corriger : la « 404 » capturée (contraste 4,36:1, cible 128x20) n'est pas `404.html` du site (axe : 0 contraste, 0 cible < 24 px) ; sitemap présent dans `dist/` ; les « tirets » comptés sont des plages horaires ; `skipLinkFirst:false` (le premier arrêt est bien « Aller au contenu »).

## Findings

### F1 (majeur)
- **F1-1 · Navigation mobile coupée, toutes les pages.** « Infos et accès » s'affiche « Infos et a… » sous un fondu (nav 429 px pour 350 px à 390, pour 320 px à 360 ; planches m-01 à m-06). `src/styles/global.css:70-72`, `src/components/Entete.astro`. Attendu : les 4 liens entiers sans défilement de 320 à 430 px (libellé « Infos », corps/paddings réduits ou grille), cibles ≥ 44 px.
- **F1-2 · Noms d'offres en néerlandais sur un site français.** « Kids Avonden » (accueil, carte) et « Voordeelmenu » (carte). Le site client /fr écrit « Soirées Enfant » et « Menu Malin » (et « Menu Kids »). `src/data.js:22,24`. Attendu : libellés /fr.
- **F1-3 · Titre « Six couverts autour de la même table » recouvert par la pastille « Respect »** (8 px à 1024, 1280, 1366, 1440 et 1920 ; capture pleine page maison 1440). `src/pages/maison.astro:46-52`, `global.css:208-210`. Attendu : marge au-dessus de la table ≥ demi-pastille + 16 px.
- **F1-4 · Hero : le h1 mord sur l'anneau de l'assiette** (« brasserie » à 1440 : 15 px ; à 1366 : 24 px ; « Jambes » à 1024 : 13 px), et à 1024 « La » reste seul sur sa ligne. `global.css:93` (`margin-right:-14%`, corps 6,6vw). Attendu : aucun contact de 1024 à 1920, « La brasserie » sur une ligne.
- **F1-5 · Contenu daté servi comme permanent.** « Vol-au-vent de gibier, suggestion jusqu'au 3 janvier » expire demain ; le filtre `src/data.js:87` agit à la date du build seulement, donc la ligne restera en ligne. Les horaires des 24, 25, 31/12 et 1/01 (Infos) sont tous passés au 02/01/2027 et sans année. Attendu : retirer la suggestion ; retirer le bloc de fêtes ou le remplacer par « horaires adaptés les jours de fête, appelez le restaurant ».

### F2 (mineur)
- **F2-1 · Pastille rouge de l'arc de la carte détachée de l'arc** (~180 px à l'intérieur du tracé à 1440, lue comme un point parasite ; carte d-01-hero). Après défilement puis retour en haut, elle reste sur « Menus et deals ». `global.css:308`, `src/scripts/mouvement.js` (le handler `scroll` remet `aria-current`, pas `courant`). Attendu : la poser sur le tracé (mêmes rayons 44/80) ou la supprimer.
- **F2-2 · Tutoiement** : « Ta journée commence toujours par un « Bonjour ». » `data.js:29`. Attendu : vouvoiement ou tournure neutre.
- **F2-3 · Conditions d'offres tronquées.** Soirées Enfant : le client précise « par tranche d'achats de 15 €, **hors valeur du Menu Kids** » ; Student Deal : « **non cumulable** avec d'autres réductions ». `data.js:22` et entrée student.
- **F2-4 · Phrases de remplissage ou non prouvées** : surtitre « Dans l'assiette cerclée de vert » (parle du design), « Trois assiettes qu'on vient chercher » (popularité non prouvée), « à deux pas » (de quoi ?). `src/pages/index.astro:32-33` et bandeau final. Attendu : « Les classiques de la maison », adresse seule.
- **F2-5 · Rubrique « Salad bar » incohérente** : chapeau « à composer soi-même » (absent du dossier) au-dessus de pêches au thon, saumon fumé, salade chèvre ; première ligne « Salad bar » qui répète le titre. `data.js:53`.
- **F2-6 · Scampi diabolique à 9,99 € répété trois fois sur la carte** (vedette, Lunch & Dîner, Menus et deals). Attendu : garder la vedette et la ligne de carte, retirer ou réduire la carte deal.
- **F2-7 · Alt faux** : la photo du vol-au-vent (croquettes, salade de tomates, pas de purée) est décrite « Une assiette de la carte, avec croquettes et purée. » `src/pages/carte.astro` (const `photos`).
- **F2-8 · Carte mobile : en-tête (118 px) + index collant (~68 px)** prennent près d'un quart de l'écran pendant toute la lecture (m-02 à m-05). Attendu : en-tête compact au défilement (logo et « Appeler » sur une ligne, nav masquée ou réduite).
- **F2-9 · `public/og/accueil.jpg`** : « La brasserie familiale » touche le cercle photo ; titres des 4 OG dans une serif de repli, pas Zodiak. Attendu : recomposer.
- **F2-10 · Plan des Infos** : deux traits et une rue transversale sans nom, géométrie non sourcée, suivi de coordonnées GPS en texte brut. Attendu : vrai extrait de carte statique ou suppression au profit de l'adresse et du bouton Itinéraire.

### F3 (finition)
- **F3-1** Cadran horaire (Infos) sans repères : un arc sur 24 h lu comme une montre de 12 h. Ajouter 0/6/12/18 ou retirer.
- **F3-2** Maison : « Resto GB » + guillemet fermant renvoyé à la ligne ; U+00A0 dans les guillemets (`maison.astro:33`).
- **F3-3** axe `landmark-no-duplicate-contentinfo` (modéré) sur les 5 pages : `.pied` + pied KYW ; changer `.pied` en `div` ou l'englober.
- **F3-4** Carte : erreur console `ViewTransition ... invalid state` pendant la navigation du QA (non reproduite en chargement direct) ; à vérifier.
- **F3-5** JSON-LD `acceptsReservations: false` alors que les groupes de 15+ réservent (`Base.astro`).
- **F3-6** Hero : la pastille « On s'y retrouve tous » couvre un enfant en bas de photo, surtout à 390 px.

## Ce qui est bien (à ne pas casser)
1. La photo de table ronde en ouverture, cerclée : elle dit « famille, on s'y retrouve » sans texte ; mobile recomposé (photo d'abord).
2. La carte du matin au soir : index collant avec rubrique courante, prix réels seulement, mention claire « Prix affichés sur place ».
3. Socle propre : 0 débordement sur 5 pages x 4 largeurs, CLS 0, un seul h1, noindex, mention et logo KYW, JSON-LD avec adresse et horaires.
