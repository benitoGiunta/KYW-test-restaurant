# ETAT d03 (entreprise générale v3)

## Phase 1 faite (25/12/2026)
- Paquet copié du socle v3, `DESIGN.md`, police Hanken Grotesk, tokens et `styles/gabarit.css`.
- 20 pages écrites : accueil (`components/TableServices.astro`), services, 6 fiches service, registre, 9 réalisations, contact (pré-rempli par `?travaux=<id>`), 404.
- Données du gabarit : `data/photos.ts` (bandes, têtes, photo par ligne d'inclus, couvertures), `data/fiches.ts` (textes), `data/categories.ts`.

## Phase 2 faite (25/12/2026) : signature, art direction, mouvement
- `TableServices.astro` réécrit (logique et contrat inchangés : bouton natif, `aria-expanded`, une seule ligne ouverte, sans JS tout visible) :
  - écarter : fermeture et ouverture simultanées sur une même courbe (400 ms) ; filet olive qui passe de l'ancienne ligne à la nouvelle ; inclus posé ligne après ligne ; la page suit la ligne cliquée sur la même courbe (rAF), plus de `scrollIntoView` après coup ;
  - bande sur la même grille 2/6/3/1 que la tête (inclus aligné sous le résumé, première ligne au niveau du haut des photos) ; bandes à 2 photos partagées en deux (plus de case vide) ;
  - survol (`hover: hover`) et focus : amorce du filet olive, nom décalé, flèche allongée ; arrivée : filets tracés une fois.
- Accueil : cartes de réalisations avec filet de table et filet olive au survol ; engagement en rangée de table sur fond sombre.
- `gabarit.css` : pointe de flèche qui ne déborde plus du bord droit.
- Preuves (`qa/signature/`, script `signature.mjs` rejouable, port en argument dans l'URL : 6364) : repos, 50 %, 100 % à 1440 ; 100 % à 1366×768 et 1280×720 ; 50 % et 100 % à 390 ; survol, focus. Mesures : nom et photos de la ligne ouverte entiers sous l'en-tête à 1440, 1366, 1280, 390 et en mouvement réduit ; une seule ligne ouverte ; 0 inversion de trajectoire de la ligne cliquée ; 0 erreur de page.
- Build OK, dist élagué ; `controle-gabarit` complet : 0 FAIL, 28 WARN (inchangés : page-pauvre 16, cliche-metier 7, phrases-copiees-accueil 5).

## Phase 2b faite (26/12/2026) : pages intérieures
- Écho de la signature sur toutes les lignes ouvrables (`gabarit.css`) : `::details-content` 0 → auto en 400 ms sur `--ease-ecart` (`interpolate-size`), fermeture et ouverture simultanées (`name=`), filet olive tracé sous la ligne ouverte, amorcé à 14 % au survol et au focus ; mouvement réduit sans transition. Vérifié (`qa/pages/ecart.mjs`, premiers blocs : `qa/pages/mesure.mjs`) : 396/57 → 266/188 à 180 ms → 57/396.
- `data/fiches.ts` : `INCLUS` (travaux de chaque service redits, mêmes index que `inclus`), `GALERIE` (vue d'en-tête + rangées nommées d'après les sujets, la plus aboutie d'abord), matière d'`exemples.json` lue au build (préparation, fin de chantier, préparer sa demande, TVA, vivre pendant les travaux). `data/photos.ts` : `EXCLUES` (neuf-05, sanitaire-06, annexe-01, annexe-08, terrasse-01) et `vues()` ; `couverture` les écarte.
- Service : en-tête sans le résumé de l'accueil (bilan calculé « N travaux · M chantiers en photos ») ; « Pour quels projets » en lignes nom | phrase, la ligne à photo s'écarte ; déroulé + « Avant d'ouvrir le chantier / À la fin » ; chantiers du même type puis par photo ; deux questions (« Qui suit le chantier ? » + une d'exemples.json) ; fin sombre.
- Fiche : nom + service en grand (lien) + `texte` ; Le projet | Les travaux réalisés sur la grille 3/9 (intertitre à gauche, une seule colonne de texte) ; galerie en table, toutes les photos visibles (première rangée au filet olive) ; le service en lignes + bon à savoir + « Qui suit » ; trois du même `type` ; appel avec la matière « préparer sa demande » et la zone.
- Registre : `texte` sous chaque nom (petit), photos sans les floues. /services/ : première phrase de chaque service et travaux redits (plus de `resume`). Contact : plus de `photosEnReponse` (note copiée de l'accueil), bloc « Plans et photos » (matière d'exemples + e-mail). 404 : table d'une ligne sur la grille 2/6/3/1 (flèche vers /services/), devis, téléphone, services par catégorie en petit.
- Premier bloc (1440 / 390) : accueil 900 / 1510 ; /services/ 1939 / 3464 ; service 579 / 718-779 ; registre 1752 / 2274 ; fiche 682 / 585-646 ; contact 1064 / 1679 ; 404 567 / 679. Débord 0, 0 erreur de page.
- Mots visibles : /services/ 224 ; services 315 à 375 (construction-neuve 375, exterieur 358, interieur 354, renovation 325, toiture-facade 324, extensions 315) ; registre 228 ; fiches 266 à 306 (bois-terrasse 266, abords 267, bâtiment 270, terrasses 276, garage 287, brique 293, combles 306 ; maison et salle de bain > 267, mesurées 267/269 avant l'ajout de ~45 mots) ; contact 187 ; 404 44.
- `controle-gabarit` complet (avant le dernier ajout aux fiches) : 0 FAIL, 13 WARN (cliche-metier 7, page-pauvre 6) ; puis contrôle des 7 fiches : 0 FAIL, 0 page-pauvre. Phrases copiées de l'accueil : 0 (il en restait 5).
- R6 par type : service = ce que c'est, pour quels projets, déroulé, réalisations liées, FAQ (2), appel : tout présent (toiture et extérieur : chantiers liés par photo, aucun chantier de ce type). Fiche = en-tête nom + service, contexte, travaux, galerie, liées, appel : présent ; galerie fondue pour annexe-bois-terrasse (une seule vue nette, en en-tête). `Sequence.astro` non utilisé : aucune réalisation n'a trois photos de phases nettes et sûres ; la galerie en table tient l'ordre.

## Phase 3 (essai 1, build) faite (26/12/2026)
- Build + élagage, `capture-gabarit` (20 pages, 0 erreur), `controle-gabarit` (`qa/controle-build.json`) : 0 FAIL, 7 WARN (cliche-metier).
- Intertitre des chantiers liés des pages service conditionné au type réel.
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Notes restantes
- WARN `cliche-metier` 7 (« devis gratuit », fait des données) inchangés.
- Registre : 5 filtres (services qui ont des chantiers), pas 6 ; à 390 les filtres s'empilent sur 6 lignes.
- Combles : toutes les photos du dossier sont floues (montrées en petit, aucune autre).

## Pièges
- Les fichiers d'actifs sont souvent sous `photos/recadrages/` : passer par `f('nom')` de `data/photos.ts`.
- À 390, une bande ouverte (photo + 6 inclus) peut dépasser l'écran : la ligne se cale alors sous l'en-tête (nom et photo visibles).
- L'URL de la police est écrite en dur avec la base `/gabarits/entreprise-generale-v3-d03/` dans `gabarit.css`.
- Dans un test Playwright, `click()` fait défiler jusqu'au bouton avant le clic, et un rAF de mesure enregistré avant le clic lit la position avant la compensation de l'image : démarrer la mesure après le clic.
- Arbitrages face au cahier : voir la fin de `DESIGN.md`.
- `::details-content` : la ligne fermée garde son contenu hors lecture ; seul ce qui est dans `summary` compte au contrôle (tout le texte des lignes de travaux y est).
- Le pied de page (zone « Malonne et environs, … ») compte pour une phrase copiée sur chaque page : au plus une autre.
- Rien n'est commité.

## Révision 1 faite (26/12/2026) — voir `REVISION-1.md`
- Registre illustré (photo par ligne, colonnes Réalisation / Service, filtres en pastilles) ; envoi : « Ouvrir l'e-mail » en bouton principal sur sa ligne ; lignes de l'accueil fermées au chargement sous 900 px de large ou 861 px de haut ; section « Qui conduit vos travaux » (équipe) ; pages service sans compteur, travaux avec photo visible ; fiches : bloc service réduit, galeries pleine colonne, trois chantiers liés.
- controle-gabarit : 0 FAIL, 15 WARN (page-pauvre 8 sur les fiches, 207–240 mots / 250 ; cliche-metier 7).
- Reste : compenser page-pauvre des fiches par une donnée réelle ; menu 390 sans les six services (F3) ; `apercu.png` à recapturer.

## Révision 2 faite (26/12/2026) — voir `REVISION-2.md`
- Accueil : lignes fermées au chargement partout, une vignette de chantier par famille (`FAMILLE` dans `data/photos.ts`), plus/moins sur le nom ; équipe en liste large (8/12 dès 1200 px, sinon pleine largeur) ; devis sur fond teinté, formulaire sur un plan clair.
- Pages service : famille + filet olive en tête, travaux en lignes compactes puis galerie régulière, sommaire des six services ; « Avant/À la fin » déplacés sur /services/ ; « Qui suit » retiré (services et fiches).
- Fiches : tête bornée (largeur_max, 400 px si floue), galerie à vues de même largeur, « Nous travaillons à ».
- controle-gabarit : 0 FAIL, 19 WARN (page-pauvre 12, cliche-metier 7).
- Reste : registre (n° 20), menu 390 (n° 22), messages d'erreur du socle (n° 23), envoi réel (donnée client), page-pauvre (données client) ; à 390, 3 services entiers sur 6 au premier écran.

## Révision finale (revue de collection) faite (26/12/2026) — voir `REVISION-collection.md`
- « + » collé au dernier mot du nom (`.table__fin` en nowrap) ; ouverture sur la teinte, table sur un plan blanc (filet olive, ombre courte), familles en olive ; réalisations et devis sur fond clair (formulaire sur plan teinté) ; `photo_ouverture: null` dans `directions.json` (matrice 0 FAIL).
- controle-gabarit : 0 FAIL, 19 WARN (page-pauvre 12, cliche-metier 7). `apercu.png` recapturé.
- Reste : envoi réel du formulaire (décision de la session mère, socle commun) ; page-pauvre (données client).

## Révision final2 faite (26/12/2026)
- Têtes de fiche et de service jusqu'au bord droit de la grille (colonne = largeur de la photo) ; « Le service » et surtitre retirés des fiches ; équipe sans colonnes vides ; « Pour quels projets » en grandes images sans doublon ; table : « Détail » / « Voir le service », vignettes 2:1 fixes, écarts unifiés à 390 ; registre resserré (filtres sur une ligne, 4 chantiers au premier écran) ; 404 sur une ligne ; menu mobile avec les six services et « Appeler ».
- Non faits (arbitrages dans REVISION-final2.md) : envoi réel du formulaire (socle, véracité), première ligne ouverte (R10/R2), déroulé propre à chaque service et récit des fiches (données null).
- `controle-gabarit` : 0 FAIL, 19 WARN.

## Révision final3 faite (26/12/2026) — voir `REVISION-final3.md`
- Accueil : colonne de famille 3/10, photos 337×122 à 1440×900 (hauteur fixe par `--rangs` × `--rang-h`, ne s'étire plus) ; nom = lien vers le service, « + » rond à droite qui écarte ; plus de « Détail » ni « Voir le service » ; second bouton du héros masqué sous 600 px ; équipe en une composition (plan clair à droite).
- Registre : intitulés au-dessus du filet, six filtres aux noms complets dans l'ordre de l'accueil (`data-services` lu des photos : bâtiment en pierre sous Toiture).
- Fiches et services : tête jusqu'au bord à 768 (plan teinté si la photo est plus étroite), galerie 390 à la largeur de colonne ; légendes R11 corrigées ; « devient habitable » retiré ; deux questions par service.
- Non faits (arbitrages) : ligne ouverte au chargement, envoi réel, déroulé par service, récit des fiches.
- `controle-gabarit` : 0 FAIL, 16 WARN (page-pauvre 9, cliche-metier 7). Rien n'est commité.
