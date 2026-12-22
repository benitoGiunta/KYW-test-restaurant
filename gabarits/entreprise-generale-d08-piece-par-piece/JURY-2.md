# Jury 2 : entreprise-generale-d08-piece-par-piece (passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (self)** : pas d'outil Agent dans cette session, critique fait
par le jury lui-même, sur les seules preuves (captures et mesures), sans lire le code ni les jurys précédents.
Six pages notées le 22/12/2026 : accueil, services (shoot.mjs de l'agent captures, après le build de 22:09) ;
réalisations, entreprise, devis, 404 réelle (captures du jury, Playwright 1440 / 390, molette avant capture,
`.shots-entreprise-generale-d08-piece-par-piece-jury2/extra/`, serveur port 4515 arrêté).

**L'idée, telle que le critique la lit :** une enfilade horizontale de parties de maisons (salle de bain, pièce sous
toiture, façade, terrasse, abords) prises sur des chantiers réels ; une colonne fixe allume, pour chaque partie, les
services de l'entreprise qu'elle a demandés, puis le visiteur coche « ses » parties pour préremplir son devis.
La lecture correspond au pitch de la direction.

**Note pondérée du critique : 7,25** (0,4 × 7,0 + 0,3 × 7,5 + 0,2 × 7,5 + 0,1 × 7,0)
**Estimation jury : environ 8,4** (critique + 1,1, calibration de la skill)
**Bande, d'après l'estimation :** Site of the Day (7,2 et plus) ; la note stricte reste sous le seuil 8.

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-02-scroll` : aplat vert franc, colonne nette, photo + titre condensé crème, compte « 2 / 5 » : cadre fort. Système typo clair (capitales condensées + sans humaniste), palette vert/crème tenue sur 6 pages, 404 dessinée (`extra/404-m-full`, « Cette pièce n'existe pas »). Freins : photos inégales (terrasse floue `home/d-03` à droite ; cadres blancs et logo vert « DE » sur `extra/realisations-d-full`, fiches 04, 07, 08) ; fin d'enfilade `home/d-04` où la dernière photo tombe à 240 px à côté d'un panneau qui sort du cadre à droite ; pages Entreprise (`extra/entreprise-d-hero` : moitié droite vide, équipe en une seule ligne) et Devis (`extra/devis-d-full` : formulaire nu) sans composition propre. |
| Usabilité (30 %) | 7,5 | « Devis » dans l'en-tête et téléphone cliquable sur les 6 pages (`extra/dom.json` : `devisInHeader` true partout) ; lien d'évitement premier arrêt (`keyboard.stops[0]`), 0 axe serious sur accueil et services, LCP mobile ralenti 1 088 / 1 120 ms, CLS 0, 59 à 61 fps, aucun débordement ni petite cible ; enfilade pilotable par boutons Précédente/Suivante + compteur. Boutons : survol en aplat plein (`home/h-03`). Liens texte : seul l'épaississement du soulignement répond (`gabarits-item/h-02`), le lien « Chantier : salle de bain sous toiture » de l'enfilade ne change pas (`home` hover `changed: []`). |
| Créativité (20 %) | 7,5 | L'idée propre au métier pilote l'accueil (colonne allumée, `home/d-01` à `d-03`), les services (« Une partie de l'enfilade », `gabarits-item/d-01`), les réalisations (liste des services allumés par chantier), la 404 et le devis prérempli par parties (`home/d-04`). Le gabarit galerie horizontale + colonne collante reste un motif connu ; Entreprise et Devis ne portent pas la signature. |
| Contenu (10 %) | 7,0 | Textes précis et sourcés (équipe de 4, bachelier, 25 ans, BCE 0886.342.250, accès à la profession, zone Namur/Hainaut/Brabant wallon, TVA 6 % « à vérifier » + source officielle) ; exemples marqués (« Exemple : services associés d'après les photos », « Titre et descriptif d'exemple », étapes « exemple »). Fiches sans commune, année, surface (données absentes, bien laissées vides) ; phrases répétées (audit : 9 WARN, « Un devis pour une rénovation » sous Terrasse et Abords). |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | audit 0 FAIL ; un h1 et un titre distinct par page (`extra/dom.json`) ; vraie 404 dessinée ; robots/sitemap présents dans `dist/` (WARN dus à `base`, faux positif connu) ; noindex conforme. |
| Animations/Transitions | 7 | rideau sombre entre pages (`gabarits-item/d-90-transition-a..c`), enfilade fluide à 60 fps ; liens texte à simple soulignement, lien de chantier sans réponse. |
| Accessibilité | 8 | lien d'évitement premier, focus visibles (0 invisible), 0 axe serious (les 2 contrastes de la « 404 » viennent de la réponse brute de serve.mjs), `reduced.hiddenText` 0, rien ne bouge en mouvement réduit. |
| WPO | 8 | LCP mobile ≤ 1,12 s, CLS 0, aucun préchargeur, JS ~6 Ko gz par page selon l'audit, page la plus lourde 2,35 Mo (réalisations, images 2,28 Mo). |
| Responsive | 8 | `overflowX` false, 0 petite cible, mobile recomposé (pastilles de services sous chaque partie, `home` m-02/m-03 ; fiches empilées `extra/realisations-m-full`). |
| Markup/Méta | 8 | audit 0 FAIL (OG, favicon, viewport, alt). |

## Lecture étalon (zzdp.nl, `captures/zzdp/desktop-frame-3.png`)

Planche : `home/d-02-scroll.png` (frame la plus forte) face à l'étalon. Ce qui est à égaler : « la bande, un aplat franc
qui porte des colonnes nettes image et titre, typographie couleur sur couleur, glissement horizontal sans à-coup ».
- Composition : tenue. Aplat vert plein, colonne fixe à gauche séparée par un filet, photos alignées sur une même ligne
  de tête, titre condensé sous l'image : même structure de bande que zzdp.
- Typographie : couleur sur couleur réussie (crème et vert-gris éteint sur vert), mais le grotesque condensé en
  capitales est plus lourd et moins fin que la grotesque étendue de zzdp ; les libellés éteints de la colonne
  manquent un peu de tenue.
- Soin du détail : en dessous sur l'image (photos de téléphone, une floue, cadres et logos sur la page
  Réalisations ; zzdp a des photos d'architecture) et sur la fin de bande (`home/d-04`, panneau qui déborde).
**Réponse : `proche`.**

## Lecture métier (fiche-metier.json)

- Parcours principal V2 (demande de devis) : trouvable en moins de 3 s (bouton « Devis » contrasté en haut à droite et
  « Demander un devis » dans le hero) et à 1 clic depuis chaque page, 404 comprise ; téléphone cliquable partout.
  V5 (réalisations) : lien d'en-tête sur chaque page, filtres par type avec compteurs.
- Contenus obligatoires : Services (6, avec ce qui est inclus) présent ; Réalisations (9 fiches, 2 à 7 photos, filtre
  type ; commune, année, surface absentes faute de données, à juste titre) présent ; Méthode (5 étapes, marquées
  « exemple », sans durées) présente ; Demande de devis (type, parties, commune, surface, budget, échéance, message,
  téléphone ; photos jointes au courriel, pas de délai de réponse annoncé faute de preuve) présente ; Zone (communes et
  provinces, sans rayon en km) présente ; Garanties (BCE, TVA, accès à la profession, sources KBO ; pas de décennale,
  non prouvée) présentes.
- Données d'exemple marquées là où elles s'affichent : oui (accueil, services, réalisations, étapes, TVA 6 %
  « à vérifier ») ; mention « Maquette KYW, certaines données sont illustratives » et pied KYW sur les 6 pages ;
  `noindex, nofollow` partout. Faits vérifiés dans `client/donnees.json` (équipe, bachelier, 25 ans, adresse, horaires,
  zone, devis gratuit, carport, gabion, piscine, Eternit). Aucun F0.

## Corrections, les plus rentables d'abord

1. **F2 design** — `extra/realisations-d-full` (fiches 04 « Transformation d'un bâtiment en pierre », 07 « Garage et
   piscine », 08 « Pièce sous toiture ») : cadres blancs autour des photos et logo vert « DE » en bas à droite.
   Recadrer à l'import (sharp `.trim()` puis découpe au-dessus du logo, détection des pixels verts du coin bas droit)
   et régénérer les dimensions ; la page Entreprise montre déjà la même photo propre.
2. **F2 design** — `home/d-03` et `d-04` : fin d'enfilade. La dernière partie (abords) tombe à 240 px de large à côté
   du panneau « Et chez vous, quelles parties ? » dont le bord droit sort de la fenêtre (x > 1440). Donner au panneau
   une largeur de diapositive qui s'arrête sur la gouttière et laisser la dernière photo entière avant lui.
3. **F2 creativite** — `extra/entreprise-d-hero` et `extra/devis-d-full` : la signature disparaît. Entreprise : moitié
   droite du hero vide, équipe en une ligne ; Devis : formulaire nu. Reprendre la colonne des services ou une bande des
   cinq parties (vignettes cochables reliées aux cases « Parties concernées » du devis, avec les services qui
   s'allument) pour que ces deux pages appartiennent au même site.
4. **F2 design** — `home/d-03` à droite : la terrasse est floue (photo agrandie au-delà de sa définition). Choisir pour
   l'enfilade la photo la plus nette de chaque partie ou plafonner la taille d'affichage à la définition native.
5. **F2 usabilite** — `home` hover « Chantier : salle de bain sous toiture » `changed: []`, `gabarits-item/h-02` (lien
   de service : soulignement à peine épaissi). Donner aux liens texte la réponse de mouvement du site (soulignement qui
   se trace ou glisse) au lieu d'un épaississement imperceptible.
6. **F3 contenu** — fiches Terrasse (09) et Abords (05) : « Un devis pour une rénovation » alors que la partie relève
   des aménagements extérieurs ; viser le bon service. Réduire les 9 phrases répétées signalées par l'audit
   (« Rénovation et transformations (sur ce chantier) » ×4).
7. **F3 design** — colonne fixe de l'accueil : libellés éteints vert-gris un peu mous à côté des allumés ; augmenter
   l'écart (graisse ou contraste) pour que l'allumage se lise au premier coup d'œil sur une capture fixe.

## Mesures

LCP mobile ralenti 1 088 ms (accueil) / 1 120 ms (services), CLS 0, aucun préchargeur, fps 59 à 61, 0 axe serious sur
les pages du site, 0 débordement, `noHoverChange` : services « Photo précédente » (bouton désactivé en 1/N, faux
positif) et « Services » (lien de la page courante) ; `colorOnly` vide ; animation au repos sur l'accueil ; audit
0 FAIL, 10 WARN (9 phrases répétées, robots/sitemap sous `base`). Non noté : la sensation du glissement horizontal.

## Verdict

**A_REVISER** — note pondérée stricte 7,25 < seuil 8 (étalon `proche`, 0 F0, 0 F1). Les corrections 1 à 5 visent
Design et Créativité, qui pèsent 60 %.
