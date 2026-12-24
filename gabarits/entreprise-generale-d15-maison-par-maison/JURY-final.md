# Entreprise générale d15 « Maison par maison » : jury, passe finale

Ceci est une estimation, sans lien avec Awwwards. **Auto-notation (self)** : cette session n'a pas d'outil Agent, donc pas de critique neuf. La note vient des seules preuves (captures et mesures), sans lire le code source ni les jurys précédents. Elle porte sur 13 pages, le 22/12/2026.

Seuil : 8. Les captures de l'agent sont dans `.shots-entreprise-generale-d15-maison-par-maison-final/` (accueil, `/numeros/` et la 404 racine). Elles datent d'après le build de 23:27, et `src/` n'a pas changé depuis. J'ai ajouté mes propres captures dans `/tmp/claude-0/s/467410499116/scratchpad/j15f/out/`, prises sur le serveur du port 4529 (PID 8159, arrêté en fin de passe) :
- pleines pages en 1440 et en 390 de l'accueil, de `/numeros/`, de deux articles, de `services`, `entreprise`, `contact` et `404.html` ;
- la tournée de page d'un article au suivant, à 80, 200, 350, 500 et 900 ms ;
- `scrollWidth` et la détection d'images cassées sur les 13 pages, en 1440, 1024, 390 et 360.

Journaux : `.logs/j15f-shots.log` et `.logs/j15f-skip.log`. Planches : `pl-d-full-1.jpg`, `pl-d-full-2.jpg`, `pl-m-full-1.jpg`, `pl-m-full-2.jpg`, `pl-turn.jpg` et `pl-etalon.jpg`, dans le même dossier.

**L'idée, telle que la lit le critique :** une revue calme où chaque réalisation de l'entreprise est un numéro. On y trouve une couverture, un sommaire, un article court construit sur les photos, puis on tourne la page vers le numéro suivant.

**Note du critique : 7,65.** Elle se calcule ainsi : 0,4 × Design + 0,3 × Usabilité + 0,2 × Créativité + 0,1 × Contenu, sur l'échelle stricte du critique.
**Estimation jury : environ 8,8**, soit la note du critique + 1,1.
**Bande, d'après l'estimation :** zone Site of the Day (7,2 et plus).

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | **Accueil en 1440 (`1440-home-top.png`), une vraie couverture de revue :**<br>• le titre de tête « Maison par maison » en Boska occupe toute la largeur, sous un double filet ;<br>• à gauche, le sommaire en colonne étroite, avec le numéro courant en italique ;<br>• au centre, une photo 4:5 de 698 px sur 1344 ;<br>• à droite, un grand « 01 », le titre, le chapeau et l'appel.<br>**Rangée « Tous les numéros » (`crop-rangee.png`) :** 8 couvertures sur 2 lignes, un en-tête « Maison par maison » avec son N° en display, des photos de même hauteur et une case vide 08, « Votre maison ».<br>**Ce qui retient la note sous 8 :**<br>• la couverture est coupée par le pli à 900 px : la photo descend sous l'écran et le sommaire s'arrête au n° 06 ;<br>• l'en-tête de `/numeros/` est un titre court à gauche, suivi d'une demi-largeur vide ;<br>• sur `services`, les photos changent de taille sans logique lisible (la 04 est une grande photo verticale, les 03 et 05 sont petites) ;<br>• les sections « La méthode », « Vérifiable » et « Où nous travaillons » d'`entreprise` sont des listes à filets du socle : la signature de la revue n'y descend pas ;<br>• le pied de page est générique. |
| Usabilité (30 %) | 8 | **Orientation et parcours :**<br>• nav à 4 entrées sur toutes les pages, avec un état actif souligné ;<br>• les 7 numéros sont à 1 clic depuis l'accueil (sommaire) ;<br>• chaque page se clôt sur une bande « Parler de votre maison » qui mène au rendez-vous, au devis et au téléphone.<br>**Mesures :**<br>• 60 fps en bureau et en mobile ;<br>• LCP mobile de 1,6 s, CLS 0 ;<br>• 0 erreur console ;<br>• aucun débordement sur les 13 pages × 4 largeurs (`j15f-shots.log`) ;<br>• aucune petite cible ;<br>• `noHoverChange` 0 et `colorOnly` 0 ;<br>• lien d'évitement en premier arrêt (`keyboard.stops[0]`) ;<br>• immobile en mouvement réduit.<br>**Mobile :** l'ordre une → appel → sommaire est composé pour la main (`pl-m-full-1.jpg`). |
| Créativité (20 %) | 7,5 | **Le concept tient sur tout le site :**<br>• couvertures numérotées et sommaire ;<br>• 404 « Numéro épuisé » ;<br>• contact présenté comme un « N° 08 · à écrire, Votre maison » ;<br>• tournée de page d'un numéro au suivant (`pl-turn.jpg` : à 350 ms, l'ancienne page est assombrie et la nouvelle entre par la droite avec une ombre ; à 500 ms, elle est arrivée).<br>**Pourquoi pas 8 :** le registre magazine éditorial est un motif connu, et la tournée n'apparaît qu'entre les articles. |
| Contenu (10 %) | 7,5 | Le texte est précis et honnête :<br>• le titre « Le patron est sur le chantier » ;<br>• des engagements fidèles au site du client (« Transparence : des échanges clairs, du devis à la fin du chantier ») ;<br>• le BCE et les capacités avec leur source KBO ;<br>• des articles marqués « Texte d'exemple rédigé d'après les photos, à confirmer par l'entreprise ».<br>**Limites :**<br>• les articles ne racontent ni le problème ni le résultat (données inconnues) ;<br>• la fiche « Ce que montrent les photos » met bout à bout les légendes, séparées par des points-virgules. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique / SEO | 8 | Audit : 0 FAIL. Le titre et la description sont uniques par page, et il y a un vrai `404.html` sous la base. Les WARN robots et sitemap sont sans objet (maquette en noindex). Le h1 de l'accueil est le titre du numéro à la une. |
| Animations / transitions | 8 | La tournée de page est continue (`pl-turn.jpg`), avec un fondu ailleurs. Toutes les cibles de survol réagissent. Défilement à 60 fps, rien ne bouge au repos. |
| Accessibilité | 8,5 | Axe : 0 violation sur l'accueil et sur `/numeros/`. Le lien d'évitement est en premier, et le focus est visible à chacun des 12 arrêts. `hiddenText` 0, rien ne bouge en mouvement réduit. La violation de la « 404 » de QA vient de la 404 racine, pas du gabarit. |
| WPO | 8 | LCP mobile : 1616 ms à l'accueil, 1224 ms sur `/numeros/`. CLS 0, pas de loader. La page la plus lourde fait ~1294 Ko, avec 5 Ko de JS gzippé. |
| Responsive | 8,5 | `scrollWidth` vaut 0 sur 13 pages en 1440, 1024, 390 et 360, sans image cassée. Pas de petite cible. La mise en page mobile est recomposée, pas écrasée. |
| Markup / métadonnées | 8 | Audit : 0 FAIL, il y a un favicon et toutes les images ont un alt. |

## Lecture étalon (koto.design, `captures/koto/desktop-frame-1.png`)

Planche : `pl-etalon.jpg` (l'accueil d15 en 1440 à côté de koto, frame 1). Sur l'article (`pl-d-full-1.jpg`, « Dans ce numéro »), d15 reprend le dispositif à égaler : une colonne de texte court face à une grande photo et deux vignettes, sur une couleur douce et unie.

**Ce que d15 fait mieux :** la typographie. Le titre de tête en display pleine largeur et les N° en Boska sont plus affirmés que le sans-serif neutre de koto.

**Ce que koto fait mieux :**
- des vides plus généreux ;
- des photos d'une seule qualité (lumière, chromie).

Les photos du client sont des clichés de chantier pris au téléphone, avec un ciel blanc et de la terre au premier plan. Le soin du détail est comparable : filets, légendes, cartouches de numéro.

**Réponse : `proche`.**

## Lecture métier

- **Parcours principal V5 (réalisations)** :
  - « Réalisations » est la première entrée de la nav, sur toutes les pages ;
  - le sommaire de l'accueil mène à chaque numéro en 1 clic ;
  - chaque article se termine par « Numéro suivant » et par « Parler d'un projet comparable », qui préremplit le contact (`?demande=`).
  - Le parcours se trouve en moins de 3 s.
- **V2 (devis)** :
  - la bande de fin de chaque page propose « Demander un rendez-vous », « Demander un devis » et un téléphone cliquable ;
  - le formulaire demande le type de travaux, la commune, la surface, le budget, l'échéance, le projet, le nom et le téléphone ;
  - il est marqué « Formulaire de démonstration sans serveur » et dit de joindre photos et plans par e-mail.
- **Contenus obligatoires** :
  - **Présents :**
    - services : 6 métiers, chacun relié aux numéros où on le voit ;
    - réalisations : 7 numéros avec type et services mobilisés ;
    - méthode : 5 étapes, dont 3 marquées « exemple » ;
    - demande de devis ;
    - zone : Malonne, province de Namur, Hainaut, Brabant wallon ;
    - conformité : BCE, TVA et capacités, avec leur source KBO.
  - **Absents :**
    - les filtres par type et par commune sur `/numeros/` ;
    - la commune, l'année et la surface par fiche (données inconnues, à juste titre non affichées) ;
    - le délai de réponse au devis ;
    - l'assurance décennale (non prouvée, à juste titre non affichée).
- **Données d'exemple** : elles sont marquées là où elles s'affichent. On trouve « Titre et chapeau : exemples rédigés d'après les photos, à confirmer par l'entreprise » sous la une, la même mention sous chaque article et sur `/numeros/`, et une étiquette « exemple » sur les étapes de méthode et sur la TVA à 6 %. J'ai cherché chaque fait affiché dans `client/donnees.json` :
  - fondée en 2010 ;
  - 25 ans d'expérience ;
  - bachelier ;
  - 2 ouvriers et 1 apprenti ;
  - les horaires de bureau 08:00-19:00 ;
  - la zone ;
  - « le patron est présent chaque jour sur le chantier » ;
  - EPDM, Eternit, gabion, carport.

  Tous sont prouvés. Aucune invention non marquée.

## Corrections demandées par REVUE-COLLECTION.md (§ 7, d15), vérifiées une par une

| # | Demande | État | Preuve |
|---|---|---|---|
| 1a | F1 : changer la maison « à la une » (plus `neuf-01`) et renuméroter | **fait** | La première image de `dist/…-d15…/index.html` est `photos/neuf-07-une.webp`. Aucun autre des 15 gabarits n'ouvre sur `neuf-07` (première image de chaque `index.html` relevée). N° 01 s'affiche sur la une, dans le sommaire, dans la rangée et sur `/numeros/` (`1440-home-top.png`, `crop-rangee.png`). |
| 1b | F1 : couverture de revue (titre de tête pleine largeur, photo 4:5 centrée ≥ 50 %, sommaire à gauche, numéro, date et appel à droite) | **fait** | `1440-home-top.png` : titre de tête sur 1344 px, photo de x 371 à 1069 (698 px, soit 52 %), sommaire étroit à gauche, « 01 », N°, titre, chapeau, « Lire le numéro » et « Parler de votre maison » à droite. La date est absente, faute de donnée (`annee: null`) : c'est correct. L'ouverture ne se confond plus avec d10 (texte et photo face à face). |
| 2 | F2 : rangée « Tous les numéros » en 4 × 2, ratio commun, étiquette sur une ligne | **fait** | `crop-rangee.png` : 4 couvertures par rangée sur 2 lignes, photos de même hauteur, case vide 08, titre sur une seule ligne sous la ligne N° · type. En 390 : 2 colonnes régulières. |
| 3 | F2 : téléphone du contact lu comme une 3e ligne de titre | **fait** | `1440-contact-top.png` : filet sous le titre, étiquettes « Téléphone » et « E-mail », numéro en sans-serif bien plus petit que le titre. Le numéro reste un lien `tel:`. |
| § 9.2 | Contresens « Transparence du devis à la fin de chantier » | **sans objet** | `entreprise` affiche « Transparence : des échanges clairs, du devis à la fin du chantier » (`pl-d-full-2.jpg`). |
| § 9.5 | Débordement sur toutes les pages | **vérifié** | 13 pages × 1440, 1024, 390 et 360 : 0 px (`.logs/j15f-shots.log`). |

## Corrections, les plus rentables d'abord

1. **F2 · design.** En 1440 × 900, la couverture de l'accueil est coupée par le pli : la photo 4:5 finit vers y = 1214 et le sommaire s'arrête au n° 06. Pour qu'elle tienne en un écran comme une vraie une :
   - réduire la hauteur du titre de tête (≈ 180 px de capitale) ;
   - ou borner la photo à `min(4:5, 100svh − en-tête − titre)`.
2. **F2 · design.** La signature ne descend pas dans les pages intérieures (défaut commun n° 3) :
   - l'en-tête de `/numeros/` est un titre court suivi d'une demi-largeur vide ;
   - les sections méthode, vérifiable et zone d'`entreprise` sont des listes à filets génériques.

   Donner à chaque page une tête de rubrique de revue : cartouche « Maison par maison · Rubrique … » avec un N° de rubrique en display, et sommaire de la page dans la colonne vide.
3. **F2 · usabilité.** `/numeros/` n'a pas de filtre par type de travaux, alors que la fiche métier V5 le demande. Ajouter 4 onglets (Construction neuve, Extension, Rénovation, Aménagement) au-dessus des couvertures.
4. **F3 · design.** Sur `services`, la taille des photos alterne sans règle visible (04 très grande et verticale, 03 et 05 petites). Fixer deux formats et les alterner.
5. **F3 · contenu.**
   - La fiche « Ce que montrent les photos » met les légendes bout à bout, séparées par des points-virgules. Passer à une liste courte.
   - La description de `services` dit « les services de Entreprise Depasse ». Écrire « d'Entreprise Depasse ».
6. **F3 · design.** Sur `contact`, le téléphone (un lien `tel:`) n'a ni soulignement ni autre indice de lien, alors que l'e-mail voisin en a un. Donner la même affordance aux deux.

## Mesures

| Mesure | Accueil | `/numeros/` |
|---|---|---|
| LCP mobile | 1616 ms | 1224 ms |
| CLS | 0 | 0 |
| Loader | aucun | aucun |
| FPS | 60 / 60 | 60 / 60 |
| Axe (violations sérieuses) | 0 | 0 |

- Débordement : 0 sur les 13 pages, aux 4 largeurs.
- `noHoverChange` 0 et `colorOnly` 0.
- Rien ne bouge au repos.
- Audit : 0 FAIL, 2 WARN (robots et sitemap).
- 0 erreur console sur les 13 pages.

Faux positif écarté : le « Aller au contenu » visible au milieu des pleines pages `services` et des pages mobiles est un artefact de `fullPage`. Le lien est en `position: fixed` avec top = −70 px, et reste invisible à 0, 50, 70 et 85 % de défilement (`.logs/j15f-skip.log`).

Non noté : ce que des images fixes ne montrent pas (le ressenti de la tournée de 0,9 s).

## Verdict : **A_REVISER**

| Condition | Attendu | Obtenu | Résultat |
|---|---|---|---|
| Note pondérée | ≥ 8 | 7,65 | **non atteint** |
| Étalon | `egal` ou `proche` | `proche` | rempli |
| Corrections F0 | 0 | 0 | rempli |
| Corrections F1 | 0 | 0 | rempli |

Les corrections de la revue de collection sont toutes faites. Le gabarit reste le plus abouti de la collection, mais il est en dessous du seuil. Les points 1 et 2 sont ceux qui pèsent sur le Design.
