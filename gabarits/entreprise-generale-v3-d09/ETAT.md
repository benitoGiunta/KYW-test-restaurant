# État de `entreprise-generale-v3-d09` (« Triptyque »)

## Fait (phase 1 : structure, contenu, voix)
- Copie du socle v3, `code_M` M2, polices auto-hébergées, palette, DESIGN.md.
- Toutes les pages (20) : accueil (triptyque, séquence annexe, grille de 6, devis), services, fiches service,
  index filtré, fiches réalisation, contact (service prérempli par `?service=<id>`), 404.
- Réglages du gabarit dans `src/data/gabarit.ts` : catégories, couvertures, photos de service, sujets nettoyés.
- Build et élagage faits ; contrôle complet : 0 FAIL, 35 WARN (`controle.json`, avec « Appeler » forcé en en-tête).

## Fait (phase 2 : signature, art direction, mouvement) — détail dans DESIGN.md
- Volet qui s'ouvre (grille à sous-grille, colonnes 1fr → 1,7fr, résumés échelonnés) prouvé au repos / 50 % / 100 %
  à 1440×900, 1366×768, 1280×720 et au focus clavier ; ouverture tactile à 390 ; mouvement réduit vérifié.
- Séquence (cadre 7/12, vues qui s'ouvrent) regardée à 0/50/100 % à 1440 et 1366 ; réalisations en panneaux à
  charnières avec entrée « cascade » ; bande d'ouverture alignée sur les volets ; planche face à koto faite.
- Contrôle ciblé (/, /realisations/, /services/) : 0 FAIL, 4 WARN (cliché « devis gratuit », page-pauvre) ; le WARN
  `contraste` de l'accueil a disparu. Aucune erreur de page.

## Fait (phase 2b : pages intérieures, 26/12)
- **Fiche réalisation** (R6) : diptyque photo | volet (catégorie, h1, service en grand lié) ; « Le projet » (texte +
  une seule ligne commune : suivi par Eric Depasse) ; « Les travaux réalisés » (table `TRAVAUX` de `data/gabarit.ts`,
  vérifiée photo par photo sur texte + sujets) ; séquence (≥ 3 vues en cours) ou galerie à légendes courtes
  (`etatPhoto()` = seule fonction d'état, + `LEGENDES` ≤ 35 car.), colonnes 2 ou 3 selon le nombre (aucune photo
  seule) ; « Des travaux proches » ; appel de fin décliné (« Un projet d'… ? », inclus du service, devis prérempli,
  lien vers le service). Le `Deroule` générique a été retiré des fiches (bloc commun interdit, rôle 06 §8).
- **Service** (R6) : en-tête diptyque ; « Pour quels projets » (inclus) + capacités BCE du service (`CAPACITES`,
  « Vérifiable sur KBO Public Search ») ; déroulé avec appel sur Échange ; réalisations liées ; « Bon à savoir »
  (deux repères visibles par service tirés d'exemples.json, `REPERES`) ; appel décliné « Un projet de/d'… ? ».
- **Index** : fin de grille titrée « Votre chantier n'y est pas ? » + appel. **Contact** : note photos du formulaire
  remplacée par une ligne propre (conseil d'exemples.json) pour sortir des phrases copiées. **404** : liste des
  services par catégorie en petit sous les trois volets vides.
- Grille de réalisations : charnières tracées par `box-shadow` sur les cartes (plus de case sombre quand une rangée
  est incomplète, ex. 2 réalisations d'extensions).
- Mots visibles (main, sonde maison, 1440) : services 234-260 ; fiches 126 (annexe-bois-terrasse) à ~230 (maison
  brique) ; index 136 ; contact ~130 ; 404 42. Premier bloc : accueil 822 px (1440) / 1803 (390) ; diptyques 684 /
  508-634 ; têtes safran ~300 / ~233.
- Contrôle (26/12) complet après 2b : 0 FAIL après correction `fr()` sur les repères ; WARN : cliche-metier 8→7,
  page-pauvre 16→13 (9 fiches, 4 services à 233-241 mots), phrases-copiees-accueil et contraste disparus. Index
  ≥ 150 mots. `controle.json` du gabarit reste celui de la phase 1 : la QA le régénère.
- Structure R6 : réalisation = en-tête, contexte, travaux, galerie/séquence, liées, appel (tout présent ; contexte en
  1 phrase + 1 ligne : la donnée n'a qu'une phrase). Service = ce que c'est, pour quels projets, déroulé, liées,
  questions (repères d'exemples.json, la FAQ générale ne concerne aucun service en propre), appel.

## Fait (phase 3 : QA, essai 1, 26/12)
- Capture complète et contrôle 20 pages : 0 FAIL, 21 WARN (`controle.json` = `qa/controle-build.json`).
- Légendes de séquence des fiches filtrées, espace dans la date BCE ; `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits.

## Reste
- Fiches sous 250 mots : matière à demander au client (`client/a-demander-au-client.md`).

## WARN restants
- `cliche-metier` (8) : « devis gratuit », fait du dossier et sous-titre imposé par le cahier.
- `page-pauvre` (13) : voir Reste.

## Pièges
- garage-piscine-08 ouvre « Construire » (cahier) mais actifs.json ne le range qu'en « exterieur ».
- Les photos recadrées sont dans `src/photos/recadrages/` : passer par `chemin()` de `data/gabarit.ts`.
- `astro:assets` : élaguer le dist après chaque build (`bash scripts/elaguer-dist.sh dist/gabarits/entreprise-generale-v3-d09`).
- Le triptyque d'ouverture doit tenir dans la fenêtre à 1280×720 (bande ≤ ~205 px, triptyque min 420 px) : une
  ligne de boutons qui passe à la ligne agrandit la bande et fait défiler la page au survol (Playwright `hover`).
- La séquence est restylée depuis `base.css` avec `html.motion main .sequence.sequence--photos[data-sequence] …`
  (les styles scopés du socle valent (0,5,1)) ; ne pas modifier `Sequence.astro`.

## Fait (révision heros, planche tour 1, 26/12)
- Triptyque ouvert sur terrasse-02 (Aménager, Construire, Rénover) ; Construire sur neuf-08 : garage-et-piscine hors
  du premier écran. Contrôle 20 pages : 0 FAIL, 21 WARN ; matrice 0 FAIL. Détail : `REVISION-heros.md`.

## Fait (QA heros, essai 1, 26/12)
- Capture + contrôle 20 pages : 0 FAIL, 21 WARN (`qa/controle-heros.json`) ; apercu.png, FICHE.md, RAPPORT.md à jour.

## Fait (révision p1, 26/12)
- Verdict recopié dans `JURY-1.md` ; corrections et preuves dans `REVISION-1.md`. Contrôle 20 pages : 0 FAIL, 23 WARN
  (page-pauvre 15, cliche-metier 8 ; `qa/controle-revision.json`). `apercu.png` recopié (h1 changé).
- Pièges : le chargeur du socle ne garde pas `nettete` (lue dans actifs.json par `estFloue`) ; les séquences de fiche
  ne naissent qu'avec ≥ 3 vues « Avant travaux » ou « Pendant le chantier » ; étapes écrites dans `ETAPES` (gabarit.ts).

## Fait (révision p2, 26/12)
- Verdict recopié dans `JURY-2.md` ; corrections et preuves dans `REVISION-2.md`. Contrôle 20 pages : 0 FAIL, 23 WARN
  (page-pauvre 15, cliche-metier 8 ; `qa/controle-revision.json`).
- Faits : galeries sans cases sombres, photo de tête sur chaque fiche (vignette ≤ 480 px pour les combles), « Copier ma
  demande » (`CopierDemande.astro`, hors socle), cartes 3:2, diptyque borné par largeur_max et recentré, séquence bornée,
  survol du triptyque sans reflux (résumés en panneau sur la photo), filtres en rangée défilante à 390, volets plus hauts.
- Reste : cartes à deux par rangée au-delà de largeur_max (transformation-03, renovation-03) ; F2 n° 18 et 19 ; F3.
- Piège : `Photo.astro` pose maintenant `data-lmax`, `--lmax`, `--hmax` (sert au diptyque et à la séquence).

## Fait (révision finale, revue de collection, 26/12)
- Photo de tête qui remplit son cadre : ratio réel (`ratioPhoto`, le chargeur perd `hauteur_source`), diptyque côte à
  côte de 600 à 899 px pour les têtes à largeur_max < 900 (`diptyque--etroite`), vignette floue pleine colonne.
- Galerie des fiches à ratio unique (4:3, carré 200 px en petit format), sans escalier ; `apercu.png` régénéré.
- Contrôle 20 pages : 0 FAIL, 23 WARN (`qa/controle-revision.json`). Détail et mesures : `REVISION-collection.md`.

## Fait (révision final2, 26/12)
- Verdict recopié dans `JURY-final2.md` ; corrections, arbitrages (R5, R6, floues/largeur_max, R11) et preuves dans
  `REVISION-final2.md`. Contrôle 20 pages : 0 FAIL, 18 WARN (page-pauvre 10, cliche-metier 8 ; `qa/controle-revision.json`).
- Faits : relief R8 (sections claires successives teintées + filet, ombres portées), vues des combles à côté du texte,
  largeur_max tenue partout (séquence en flux bornée, cadre collant en contain, cartes liées ≤ 62rem), triptyque sans
  bande vide ni noms répétés au survol, logotype (slot `logo` d'EnTete depuis Base) et téléphone 17 px gras, lignes
  « travaux de ce domaine » sous les cartes des services, têtes rénovation/toiture échangées, fil d'Ariane, portique.
- Reste (données `null` ou arbitrage) : envoi réel du formulaire, récit des fiches, déroulé par service, CTA du déroulé
  (R5), variantes de signature, rangées incomplètes.

## Fait (révision final3, 26/12)
- Verdict recopié dans `JURY-final3.md` ; corrections, arbitrages et preuves dans `REVISION-final3.md`. Contrôle 20 pages :
  0 FAIL, 18 WARN (page-pauvre 10, cliche-metier 8 ; `qa/controle-revision.json`) ; `apercu.png` régénéré.
- Faits : cadre de séquence au rapport des photos (`cadreSequence`, enveloppant `.seq-cadre`) et course −1/3, notes de
  travaux dans les cartes (prop `notes` de la copie de RangeeRealisations), deux cartes horizontales pleine largeur,
  résumés toujours sous les noms du triptyque, volets en rangées sous 900 px, filtres en deux colonnes à 390, tête
  toiture finie, galeries légendées par la vue, gage BCE lisible.
- Reste : envoi réel (socle), récit des fiches et déroulé par service (données `null`), rangées incomplètes, variantes.
