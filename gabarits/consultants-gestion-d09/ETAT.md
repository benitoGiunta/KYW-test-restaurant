# ETAT · consultants-gestion-d09 (2026-12-24)

## Fait · phase 1 (structure et contenu)
- DESIGN.md ; `components/PageMarge.astro` (mot en marge / bandeau mobile, couleur par chapitre), `styles/marge.css`,
  toutes les pages (15), polices auto-hébergées, action d'en-tête = entretien (V1), « Appeler » forcé.
- Build OK (`dist/gabarits/consultants-gestion-d09/`) ; controle-gabarit : 0 FAIL, 9 WARN (`controle.json`) ;
  0 débordement à 1440 et 390, 0 erreur JS. Rien n'est commité.

## WARN restants (à justifier dans RAPPORT.md)
- page-pauvre (8) : fiches d'expertise peu documentées et deux index, rien à inventer (le cahier l'admet).
- canonical-404 (1) : socle.

## Fait · phase 2 (signature, mouvement)
- Pivot : `.entretien` est la dernière section de la marge (`PageMarge pivot`, rangée `sections + 2` en ligne) ; sous
  `html.motion` le h1 couvre aussi cette rangée (`--rangees-pivot`), la section fait 200svh − en-tête et sa
  `.entretien__scene` colle 100 vh. `motion/gsap.ts` genre `pivot` : classe `.est-pivot` (mot horizontal absolu,
  origine 0 100 %), puis timeline au scrub : rotation −90° → 0 (0-75 %, linéaire), y `sine.in` (92 % à 75 %), x sur
  toute la course, agrandissement au dernier quart ; le mot se pose au pixel sur `.entretien__nom` (cible invisible,
  taille ajustée par mesure à la largeur de la scène, bornée par la hauteur libre). Mobile : sans rotation, le mot quitte
  le bandeau, descend puis grandit au-dessus du titre.
- Mesuré (script de capture maison, 0/25/37/50/62/75/87/100 %) à 1440×900 et 390×844 : 0 point du mot sur h2, texte ou
  boutons, haut du mot toujours sous l'en-tête, scrollWidth = largeur, 0 erreur JS.
- Mouvement réduit / sans JS : pas de pivot, le mot s'arrête avant l'entretien, copie horizontale statique visible,
  aucun `[data-motion]` masqué. Transition de couleur du bandeau coupée.
- Entrées : h2 des chapitres en `rideau`, listes et portraits en `monte`. États : boutons (transition, appui 2 px),
  titres d'expertise (accent sur ivoire, violet clair sur prune et nuit). Mouvement au repos : aucun (décision, DESIGN.md).
- controle-gabarit `--pages /` : 0 FAIL, 0 WARN. Build OK. Rien n'est commité.

## Fait · phase 2b (pages intérieures, 24/12)
- Mot en marge propre à chaque page (EXPERTISES, nom de l'expertise, CAS, ÉQUIPE, CONTACT, PROPOSITION, 404), chapitres
  de couleur propres ; aucun héros d'accueil repris. Premier bloc (1440 / 390) : accueil 254 / 386 ; /expertises 402 / 627 ;
  cession 1074 / 1253 ; évaluation 849 / 1119 ; transmission 987 / 1207 ; /cabinet 663 / 1090 ; cas 2123 / 2767 ;
  /contact 1399 / 1707 ; /proposition 1814 / 1865 ; 404 824 / 572. 0 débordement, 0 erreur JS (sonde maison).
- `src/data/reperes.ts` (nouveau) : par expertise, explication de chaque temps du déroulé (Préparation, Action),
  lecture rédigée pour les quatre expertises sans déroulé, trois points « Ce que nous regardons avec vous » ; matière
  d'exemples.json reformulée, sans fait, chiffre, durée ni honoraire ; chaînes passées par `fr()` dans le fichier.
- /expertises/[id] : temps en liste `ol.lignes.temps` (texte + étiquettes des postes du déroulé), question en encadré
  à filet accent, nouveau chapitre lilas des trois repères (grille 3 colonnes ≥ 1100 px), chapeau de famille réécrit
  (le texte de famille de l'accueil n'est plus recopié).
- /expertises : une phrase par groupe propre à la page, ligne « À regarder ensemble : … » sous chaque expertise.
- 404 : titre « Aucune page à cette adresse ».
- Mots visibles (controle-gabarit ciblé, 0 FAIL, 0 WARN sur les pages expertises) : /expertises 395 ; cession 651 ;
  acquisition 403 ; levée de fonds 383 ; transmission familiale 316 ; conseil financier stratégique 321 ; évaluation 309 ;
  montage 302 ; reporting 303. Inchangés (phase 1) : /cabinet 1362, /etudes-de-cas 1105, /contact 230,
  /proposition 217, 404 45, accueil 260. Les huit WARN page-pauvre de la phase 1 sont levés.
- Build OK. Rien n'est commité. `controle.json` du gabarit est encore celui de la phase 1 (contrôles 2b dans le scratchpad).

## Phase 3 (QA, essai 1, 24/12)
- controle-gabarit : 0 FAIL, 1 WARN (canonical-404) dans qa/controle-build.json ; captures complètes dans qa/captures (105 Mo).
- Corrigé : mot posé qui couvrait l'entretien sous 900 px après la course. apercu.png, FICHE.md, RAPPORT.md écrits. Rien n'est commité.

## Reste (avant phase 3)
- Phase 2b : /cabinet, /etudes-de-cas, /contact, /proposition non retouchés (longueurs et composition déjà conformes au cahier).
- Phase 3 : capture-gabarit complet (regarder les positions d'épinglage de `.entretien`), controle complet, apercu.png,
  FICHE.md, RAPPORT.md ; test d'un nom de 25 caractères (cible : la mesure JS la borne, vérifier le mot vertical).
- Non fait faute de budget : planche à deux avec l'étalon raggededge.

## Pièges
- Les captures pleine page de l'accueil montrent les listes des chapitres vides (entrées `monte`/`rideau` non déclenchées sans défilement) : à vérifier en phase 3 avec capture-gabarit.
- Le h1 couvre toutes les rangées de la grille (subgrid) : chaque `section` reçoit sa rangée par `:nth-of-type`
  (5 au plus sur les pages, 5 sur l'accueil) ; `rangees` doit égaler le nombre de sections.
- Le mot visible est `aria-hidden`, son double `sr-only` porte le texte du h1 (le bandeau mobile opaque déclenchait
  sinon `chevauchement-texte`).
- Actif `actifs.json` de ce gabarit : « de Olivier / de Oscar » corrigés en « d’ » ; `Personne.astro` laisse l'alt au sujet.
- Pivot : la colle (`.marge__colle`, collante à l'en-tête) et `.entretien__scene` ont le même haut collant ; les
  positions de la cible se calculent dans la scène (`offsetTop`), valables pendant toute la course.

## Révision heros (planche tour 1, 24/12)
- Paire d09 / d04 : accueil ouvert sur violet plein (ouverture + « Deux métiers », nom et h1 papier), papier au
  défilement (Transactions), puis prune et nuit. Fond moyen 1440 #d5d0ca → #8561ac. Matrice 0 FAIL ; controle-gabarit
  0 FAIL, 1 WARN (qa/controle-revision.json) ; apercu.png recopié. Détail : REVISION-heros.md. Rien n'est commité.

## Phase 3 (QA, étape heros, essai 1, 24/12)
- Build, capture-gabarit (625 captures, 0 erreur), controle-gabarit : 0 FAIL, 1 WARN canonical-404 (qa/controle-heros.json). Aucun code modifié. apercu.png, FICHE.md, RAPPORT.md à jour. Serveur 5496 arrêté. Rien n'est commité.

## Révision 1 (jury p1, 25/12)
- JURY-1.md recopié ; REVISION-1.md : 7 F0/F1 faits, F2 faits (cas : sans « difficulté », absente du dossier), F3 bon marché faits sauf logo.
- Changements de fond : marge verticale étroite (2,75 rem) sous 900 px au lieu du bandeau (tokens `--col-nom`) ; mot de marge en `text-orientation: sideways` et prop `court` ; fondu du mot avant relâchement (PageMarge) ; pivot posé sur la colonne de contenu, texte de la scène à 80 %, fondu du mot après la course (gsap.ts).
- controle-gabarit : 0 FAIL, 3 WARN page-pauvre (qa/controle-revision.json) ; apercu.png recopié ; serveur 5496 arrêté. Rien n’est commité.

## Révision 2 (jury p2, 25/12)
- JURY-2.md recopié ; REVISION-2.md : 2 F1, 12 F2 et 6 F3 sur 7 faits (non fait : vide à droite des associés).
- Changements de fond : pivot calculé image par image sous deux bornes (`motion/gsap.ts`, texte visible dès le début, course 170/135 svh) ; colle transparente + onglet de dossier (numéro d'étape, jauge) dans `PageMarge` ; enseigne horizontale sous 900 px (accueil) ; `src/data/cas.ts` (cas réécrits) ; lignes empilées ; publications retirées.
- controle-gabarit : 0 FAIL, 0 WARN (qa/controle-revision.json) ; apercu.png recopié ; serveur 5496 arrêté. Rien n'est commité.

## Révision finale (revue de collection, 25/12)
- REVISION-collection.md : 2 F0 et 2 F1 faits. Accueil sans « chiffre déclaré par le cabinet » ; en-tête 1024-1279 compact (marge.css : sans « Accueil », « Appeler », liens nowrap) ; mot de marge, compteur et jauge peints en tranches à chaque frontière de section (PageMarge, `est-tranche`) ; pivot sans fondu final, arrivée tenue (course 190/150 svh, posé à 78/70 %) puis passation à `.entretien__nom`.
- controle-gabarit : 0 FAIL, 0 WARN (qa/controle-revision.json) ; serveur 5496 arrêté. Rien n'est commité.

## Révision final2 (jury final, 25/12)
- JURY-final2.md recopié ; REVISION-final2.md : 4 F1 faits, F2 faits sauf objet propre par expertise (n° 17) et regroupement des champs facultatifs (socle) ; difficulté par cas absente du dossier.
- Changements de fond : sous 900 px plus de colonne de marge (`--col-nom: 0`), enseigne horizontale en tête de chaque page puis bandeau collant de 48 px (`est-range`) ; colle au fond du chapitre du milieu d'écran (plus de tranches) ; compteur de chapitres retiré ; pivot sans fondu du texte, course 165/135 svh, départ mobile dans le bandeau ; cas groupés par type en deux colonnes, rôle du cabinet tiré de `transactions[].role`, années retirées de l'affichage.
- controle-gabarit : 0 FAIL, 0 WARN (qa/controle-revision.json) ; apercu.png recopié ; serveur 5496 arrêté. Rien n'est commité.

## Révision final3 (jury final2 → verdict final3, 25/12)
- JURY-final3.md recopié ; REVISION-final3.md : F1 mobile fait (pivot vertical puis couché), F2 faits sauf preuves des 4 expertises (données absentes, demandées au client) ; 12 et 13 en partie.
- Changements de fond : colle bureau qui se resserre en fin de page (`--echelle`, plus d'effacement) ; scène finale de l'accueil = 100svh − en-tête − pied (`--pied-h`) ; preuve à droite du premier écran (≥ 1100) ; associés 3 colonnes dès 600 ; filet plein + jauge dans la tranche et le bandeau.
- controle-gabarit : 0 FAIL, 0 WARN (qa/controle-revision.json) ; apercu.png recopié ; serveur 5496 arrêté. Rien n'est commité.
