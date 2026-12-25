# Revue de la collection entreprise-generale-v2 (étape 8, 24/12/2026)

**Verdict : A_REVISER.** Les 15 gabarits sont en `escalade` après 3 passes. Notes strictes de 5,9 à 6,75, médiane 6,6,
seuil 7,2 : aucun gabarit n'est accepté. Le niveau est homogène (écart de 0,85 point, aucun gabarit à plus d'un point
sous la médiane) mais uniformément trop bas. La cause est donc d'abord commune (socle du métier, données, outil de
contrôle) avant d'être propre à chaque gabarit. Les 15 sont des cibles, parce que tous ont au moins un F0 ou F1 ouvert.

Pièces (toutes dans `data/portfolio-entreprise-generale-v2/revue-collection/`) :
- `planche-heros-bureau.png` et `planche-heros-mobile.png`, avec `heros.json` (`scripts/planche-heros.mjs`, port 6356) ;
- `planche-signatures.png` : frames signature du jury passe 3, pour d02, d04, d06, d07, d08, d09, d10, d12 et d13.

Scripts de contrôle (dans le scratchpad, sous `entreprise-generale-v2-revue/`) :
- `phrases.py` et `origine.py` : phrases communes et méta-discours ;
- `debord.mjs` : 301 pages mesurées à 390 et 360 px ;
- `lire.py` : lecture humaine.

## 1. Classement (notes strictes de la passe 3, lecture de l'étalon)

| Rang | Gabarit | Note | F0/F1 (prompt) | Étalon | Rang | Gabarit | Note | F0/F1 | Étalon |
|---|---|---|---|---|---|---|---|---|---|
| 1 | d14 Vous avez | 6,75 | 8 | proche | 9 | d11 Fiche à filets | 6,6 | 8 | en dessous |
| 2 | d07 Maison en coupe | 6,7 | 6 | en dessous | 10 | d15 Ce qui ne se voit plus | 6,55 | 9 | en dessous |
| 3 | d05 Ton sur ton | 6,65 | 6 | en dessous | 11 | d09 Triptyque | 6,45 | 9 | en dessous |
| 4 | d08 Calque annoté | 6,62 | 8 | proche | 12 | d12 La façade s'ouvre | 6,45 | 4 | en dessous |
| 5 | d02 Cadres emboîtés | 6,6 | 5 | en dessous | 13 | d03 Index des réalisations | 6,4 | 7 | en dessous |
| 6 | d04 Le nom en façade | 6,6 | 11 | en dessous | 14 | d10 L'enveloppe | 6,1 | 9 | en dessous |
| 7 | d06 Cinq engagements | 6,6 | 10 | proche | 15 | d13 Une question à la fois | 6,05 | 9 | en dessous |
| 8 | (médiane) | 6,6 | | | 16 | d01 Numéro direct | 5,9 | 12 | proche |

Aucun FAIL dans les `controle.json` de la passe 3. Tous datent d'après la dernière modification de `src/` de leur
gabarit (mtimes comparés), donc rien n'a été relancé. Les WARN récurrents sont `page-pauvre` (10 à 17 par gabarit) et
`cliche-metier`. Ce dernier signale « devis gratuit » et « 25 ans d'expérience », deux faits des données ; seule la
répétition pose problème, avec 20 occurrences sur d11.

## 2. Diversité vue (planches regardées avant toute lecture)

Les 15 premiers écrans se distinguent en vignette par la palette et la structure : noir et rouge, sable, blanc
catalogue, brun enseigne, ardoise, vert, axonométrie, blanc mono, ocre et prune, nuit au trait, crème bordereau,
grand bleu, questionnaire, prune typographique, chantier sombre. Il y a 3 fonds clairs neutres sur 15 (d03, d07, d08),
sous le tiers autorisé. Les signatures sont toutes différentes (planche des signatures). Restent quatre recouvrements :

| Paire | Ce qui se confond | Qui bouge | Ce qui change |
|---|---|---|---|
| d04 / d08 | même photo d'ouverture `annexe-05` en bandeau pleine largeur (heros.json) | **d08** : il s'écarte de son cahier, qui prévoit `photos/annexe-06.webp` et le chantier annexe-brique-foncee | hero sur `annexe-06` ; repères réannotés avec les faits de ce chantier (« Gros œuvre en blocs et structure métallique, parement en brique foncée ») |
| d03 / d09 | même photo `terrasse-03` (centre du triptyque d09, tête de l'index d03) | **d09** : il s'écarte de son cahier, qui prévoit `photos/terrasse-02.webp` | `terrasse-02` (dalles grises, gabions, claustra) au centre ; les palettes, déjà différentes, restent |
| d10 / d15 (mobile seulement) | fond sombre, titre serif à gauche, bouton coloré, photo dessous | **d15** (F2) | garder en mobile la photo plein cadre derrière le titre, comme en bureau |
| d12 / d15 | même chantier (maison à baie cintrée, `neuf-01` / `neuf-04`) | personne (2 directions par chantier, règle 5 respectée) | rien ; d12 doit agrandir son image de départ (F1 du jury) |

Autres écarts au cahier, sans collision : d01 ouvre en bureau sur `neuf-07` au lieu de `sanitaire-05`, avec un héros
prévu « typo seule » ; d14 ouvre sur `sanitaire-05` au lieu de `sanitaire-04`.

## 3. Défauts communs et leur cause

1. **Méta-discours photo (F0 selon la charte de véracité), dans 9 gabarits** (`phrases.py`, motifs sur `dist/`) :
   - d01 : « 1 photos sur 3 prises pendant le chantier » (11 occurrences) ;
   - d03 : « 1 vue finie sur 4 », « Travaux finis, d'après les photos » ;
   - d04 : « 3 photos publiées · 1 avant travaux · 2 en cours de chantier » ;
   - d08 : « Ces 3 photos de nos chantiers montrent ce type de travaux » ;
   - d13 : « Photos : 4, chacune légendée » ;
   - d14 : « 3 photos : 1 avant travaux, 2 pendant le chantier » ;
   - d15 : « 1 pendant les travaux, 2 une fois fini » ;
   - d02 : « (la photo du chantier montre un bâtiment du même type) » ;
   - d07 : « Aucune fiche n'a cette partie pour sujet principal (rangé sous murs) » ;
   - d10 et d14 en plus : « (chantier en cours) » dans 22 et 4 légendes.

   Le jury l'a souvent noté F1 ; ce défaut est relevé ici en F0.
   **Cause : le socle du métier**, qui expose un état par photo et des comptes (`charger.ts`, `metier.ts`) que chaque
   gabarit reformule. S'y ajoute **l'outil** : `controle-gabarit.mjs` n'a aucune règle de méta-discours. Correction :
   retirer de l'API d'affichage du socle les comptes et l'état par photo, en ne gardant l'état que pour trier, et
   ajouter à `controle-gabarit.mjs` une règle FAIL sur ces motifs.
2. **État « en cours » faux ou contradictoire, couverture inachevée ou « avant travaux »** :
   - d03 : 9 chantiers « En cours » sous « Neuf réalisations » ;
   - d06 : « Grange rénovée : parement en pierre, en cours » sur l'accueil, et photo AVANT en couverture ;
   - d05, d09, d13 et d14 : vitrines ouvertes sur la grange avant travaux ou sur l'arche sous échafaudage ;
   - d11 : l'état « Fini » est montré en premier.

   **Cause : les données** (état des photos) et **le socle du métier**. Le suffixe « , en cours » est ajouté quand la
   légende est coupée au « ; », si bien que « abords en terre » rend « en cours » un ouvrage fini. Correction au
   socle : une photo finie par défaut en couverture, aucun suffixe d'état sur une légende qui dit « rénovée » ou
   « posé ».
3. **Fiches de réalisation sans récit.** Le jury l'a noté F1 sur d01, d05, d06, d07, d09, d11, d12, d13 et d15, et
   `page-pauvre` le signale partout. Les données n'ont ni commune, ni année, ni durée (`fiche-metier.json`, champ
   `manque`), et la charte interdit de les inventer. **Cause : une règle de rôle.** Le jury compte en F1 un manque
   de donnée prouvé. Côté **socle du métier** : un récit de 3 phrases tiré des seuls faits connus (postes inclus du
   service, sujets des photos, matériaux), et la demande ajoutée à `client/a-demander-au-client.md`. Le rôle jury doit
   classer ce manque en F3 « données » quand le champ est absent des données.
4. **Services, vignettes et renvois qui ne montrent pas ce qu'ils nomment** :
   - d01 : « Abords de piscine » illustré par un muret, et « Les travaux dans ces photos » qui déroule tout le
     catalogue ;
   - d04 : « Toiture plate » renvoie à la salle de bain ;
   - d06 : couvertures d'annexes sans le sujet ;
   - d14 : « Autres chantiers : rénovation » affiché sur des chantiers d'extérieurs.

   **Cause : le socle du métier.** Il associe service et photo par famille, pas par poste. Le correctif « Services liés
   à ce chantier » de DEFAUTS-COMMUNS n'a pas été repris par d01 ni par d04.
5. **Photos trop petites sur les fiches en 1440, lignes à moitié vides** (d01, d03, d05, d06, d11, d14, d15). Le
   défaut était déjà listé en 7b et n'a pas été corrigé en 3 passes. **Cause : une règle de rôle (gabarit et
   révision).** Une fiche s'ouvre sur sa photo principale entière et en grand ; le contrôle doit mesurer la part de
   l'image au premier écran de chaque fiche.
6. **Légendes identiques dans 8 à 13 gabarits, écrites comme des textes alternatifs.** Exemples : « Annexe en brique
   foncée vue du jardin, menuiseries non posées, terre nue » et « … sol brut ». Elles exposent l'inachevé et
   uniformisent la collection (`origine.py` : 120 phrases communes à au moins 3 gabarits ne viennent pas du site du
   client ; ce sont surtout des légendes et la navigation). **Cause : les données** (`sujet` des photos) reprises
   telles quelles par le socle. Correction : une légende courte par photo, distincte du texte alternatif.
7. **/entreprise/ sans visage** (d08, et d01 à d03 en 7b) : les données n'ont aucune photo de personne. Ne pas mettre
   une photo d'annexe à la place des personnes (d08) ; ajouter la demande au client.
8. **Outil.** Une capture en erreur dans `controle-gabarit.mjs` reste un WARN (`erreur-controle`) : le débordement
   de 548 px de d01 sur /realisations/ est passé ainsi. Il faut la passer en FAIL. Les débordements de 11 à 12 px de
   d13 (36 mesures) n'ont été vus ni par le contrôle ni par le jury.

## 4. Couverture

Couverture prévue par `directions.json` :
- segments démontrables : reno-globale 8, extension 9, neuf-sur-plan 7, renov-energetique 3 (d04, d07, d10),
  artisan-tous-travaux 6 ;
- gammes : G2 13, G3 2 (d01, d14) ; G1 n'est pas démontrable ;
- parcours essentiels principaux : V2 8, V5 6.

**Couverture par gabarits acceptés : 0 partout**, puisque les 15 sont en escalade. Les plus exposés sont G3 (d01 à
5,9 et d14) et renov-energetique (d10 à 6,1). Aucun gabarit n'annonce clé sur porte ni haut de gamme (contrôle sur
« clé sur porte », « haut de gamme », « luxe », « architecte », « PEB », « Rénopack » ; seule mention, celle de d10 :
« Si un architecte a dessiné les plans, joignez-les »). Les libellés de galerie, eux, annoncent des segments non
démontrés (section 6).

## 5. Honnêteté (charte de véracité)

- `controle.json` de la passe 3 : 0 FAIL sur les 15 (lexique interdit, interdits, valeurs absentes, substituts).
- Contrôle de collection : 149 phrases de plus de 40 caractères dans au moins 3 gabarits. 29 viennent des données du
  client (valeurs, adresse, services). Les autres sont des légendes de photos, des titres de page, des options de
  formulaire et quelques phrases du socle : « Pour en parler tout de suite : Appeler le … » (15),
  « Entreprise en personne physique (Eric Depasse) » (10), « Eric Depasse, fondateur, compte 25 ans d'expérience. »
  (6). Aucune invention trouvée ; l'uniformité est traitée en section 3, point 6.
- Méta-discours : 9 gabarits en F0 (section 3, point 1).
- Lecture humaine :
  - d06 : « Grange rénovée … en cours » et « Longère en brique rénovée … en cours », contradictoires ;
  - d11 : « Eric Depasse , Fondateur », avec une espace avant la virgule, et 3 photos présentées comme un même
    chantier « photographié à 3 moments », alors que ce sont des vues différentes (F0 du jury) ;
  - d14 : « Meuble vasque en chêne suspendu, miroir (chantier en cours) ».

## 6. Galerie (à corriger avant la clôture)

- `pitch_galerie` : lisible pour les 15, aucun ne promet un segment non démontrable.
- **Libellés de segments faux ou trop longs.** `scripts/portfolio.mjs` les dérive du `nom` de `fiche-metier.json`,
  qui n'a pas de `libelle_court`. On lirait « Extensions, agrandissements et surélévations », alors que les données
  disent « aucune surélévation », et « Construction neuve sur plan d'architecte », alors qu'aucun architecte n'est
  cité. Ajouter `libelle_court` dans `fiche-metier.json` :
  - reno-globale : « Rénovation lourde et transformations » ;
  - extension : « Extensions et annexes » ;
  - neuf-sur-plan : « Construction neuve » ;
  - renov-energetique : « Toiture, isolation et façade » ;
  - artisan-tous-travaux : « Rénovation intérieure, tous travaux ».

  Ajouter aussi `libelle_court` aux parcours : V2 « Demande de devis », V5 « Réalisations puis contact »,
  V3 « Appel direct ».
- **Profils.** `directions.json` a 15 profils uniques et longs ; la galerie regroupe par profil, ce qui donnerait 15
  intertitres d'une carte chacun. Il faut soit `null`, comme les collections avocats et électricien, soit 4 profils
  courts partagés :
  - « Gros œuvre et neuf » : d02, d08, d12, d15 ;
  - « Extensions et enveloppe » : d04, d05, d10 ;
  - « Entreprise générale, toute la maison » : d03, d07, d11, d13 ;
  - « Petite entreprise, tous travaux » : d01, d06, d09, d14.
- `scripts/galerie.mjs` ne lit que `data/portfolio/directions.json`. `portfolio.mjs` déclare déjà
  `entreprise-generale-v2` dans `CATEGORIES`.

## 7. Corrections par gabarit (F0 d'abord ; preuve entre parenthèses)

**d01** (5,9)
- F0 technique : /realisations/ déborde à 390 et 360 px, `scrollWidth` 548 causé par le LABEL de la barre de
  filtres ; contenir la barre (`min-width:0`, `overflow-x:auto` ou retour à la ligne) (`debord.mjs`, jury #1).
- F0 contenu : supprimer « 1 photos sur 3 prises pendant le chantier » (11 occurrences).
- F0 contenu : « Les travaux dans ces photos » → postes visibles seulement, ou « Services liés à ce chantier » sans
  détail.
- F1 contenu : retirer les vignettes de services qui ne montrent pas le poste (Abords de piscine, Terrasse).
- F1 design : grille de photos en bureau sur /realisations/ ; photo principale entière au premier écran des fiches.
- F1 contenu : compte « 3 photos » contre 2 affichées sur batiment-en-pierre.

**d02** (6,6)
- F0 contenu : supprimer « (la photo du chantier montre un bâtiment du même type) ».
- F1 design : étape 2/5 épinglée, et galeries des fiches en timbres-poste.
- F1 créativité : le code sable, béton, eau des phases doit garder son sens hors de l'accueil.

**d03** (6,4)
- F0 contenu : supprimer « Encore visible sur le chantier », « 1 vue finie sur N », « d'après les photos » et « au
  moment des photos ».
- F0 contenu : état « En cours » faux sur les 9 chantiers ; le vérifier photo par photo.
- F1 design : fiches en 1440, photo de tête à pleine largeur et ligne ouverte remplie de photos.

**d04** (6,6)
- F0 contenu : la ligne « Au départ » décrit l'état fini ; la corriger ou la retirer.
- F0 contenu : renvois faux (« Toiture plate » vers la salle de bain, gabion, piscine).
- F0 contenu : supprimer « N photos publiées · N avant travaux · N en cours de chantier ».
- F1 contenu : hero en pierre bleue sous le titre « en pierre bleue ».
- F1 créativité : la signature ne doit plus démarrer sur un tas de vignettes.

**d05** (6,65)
- F1 design : les trois matières en entier au premier écran (planche des heros : cartes coupées), et « Pierre »
  lisible.
- F1 design : bandes « Carrelage » et « Blocs et béton » vides aux deux tiers.
- F1 créativité : comparateur avant/après de la grange en grand.
- F1 contenu : couvertures finies et bien exposées.
- F2 technique : contraste de 2,43:1 sur l'accueil (`controle.json`).

**d06** (6,6)
- F0 contenu : photo AVANT en couverture de la transformation, et « rénovée … en cours » sur l'accueil.
- F0 technique : le champ « Photos ou plans » ne transmet rien ; le retirer.
- F1 design : onglets 01 et 02 coupés par l'en-tête ; volets 02 à 05 en vignette.
- F1 contenu : casse « epdm » et « eternit » ; couvertures d'annexes sans le sujet.

**d07** (6,7)
- F0 contenu : supprimer « Aucune fiche n'a cette partie pour sujet principal (rangé sous murs) ».
- F1 design : fiches avec un moment fort (grange avant/après en grand) ; étapes à une photo chacune.
- F2 contenu : « devis gratuit » 8 fois ; texte de 13 px.

**d08** (6,62)
- F0 contenu : supprimer « Ces 3 photos … ce type de travaux » et « Photos : 1 avant travaux, 2 en cours ».
- F1 design (diversité) : hero sur `annexe-06`, comme le prévoit le cahier, à la place d'`annexe-05` partagée avec
  d04 ; repères à réannoter.
- F1 design : barre collante perdue, portraits flottants, carte de zone fausse.
- F1 contenu : identité du fondateur répétée 3 fois ; pas de photo d'annexe à la place des personnes.

**d09** (6,45)
- F1 design (diversité) : `terrasse-02` au centre, comme le prévoit le cahier (`terrasse-03` est déjà la photo de
  d03).
- F1 design : volets qui couvrent les photos au repos ; montants entre les panneaux.
- F1 créativité : volets au téléphone ; triptyque ouvert avec le titre en vue.
- F1 contenu : « Chantier en cours » sous des ouvrages finis.
- F1 usabilité : la ligne « Données officielles » n'a pas de signe d'ouverture.

**d10** (6,1)
- F0 design : le tracé du faîte raye « d'isolation ».
- F1 contenu : retirer « (chantier en cours) » de 22 légendes, et la section « Ce qui a été fait » qui recopie les
  légendes.
- F1 usabilité : à 360 px, les libellés du devis débordent des tuiles (une colonne).
- F1 design : pignon coupé ; une part de photo dès 0 %.

**d11** (6,6)
- F0 contenu : faux « même chantier à 3 moments » ; ne montrer que de vraies paires, sinon retirer le titre.
- F1 usabilité : mettre l'état « Fini » à sa place annoncée.
- F1 design : hero à contre-jour sur un volume inachevé, avec le tampon BCE posé sur l'image.
- F1 contenu : « devis gratuit » 20 fois ; fiches et services pauvres.
- F2 contenu : « Eric Depasse , Fondateur » (espace avant la virgule).

**d12** (6,45)
- F1 design : image de départ trop petite, « à Malonne » un écran plus bas (planche des heros).
- F1 créativité : étaler l'arche sur la course de défilement.
- F1 contenu : fiches sans récit (3 faits vérifiés).

**d13** (6,05)
- F0 design : la légende de la vignette s'imprime sur la tuile « Toiture, isolation et façade ».
- F0 contenu : supprimer « Photos : N, chacune légendée ».
- F1 technique : le formulaire intégré fait déborder de 11 à 12 px les 18 pages services et réalisations, à 390 et
  360 px (`debord.mjs`, champs `astro-2oetuemr`).
- F1 design : premier écran sans photo.
- F1 usabilité : envoi réel au lieu du mailto ; tuiles de budget et d'échéance (celles du socle).
- F1 créativité : photo immobile de q2 à q6.

**d14** (6,75)
- F0 contenu : « Autres chantiers : rénovation » sur des chantiers d'extérieurs.
- F0 contenu : supprimer « 3 photos : 1 avant travaux, 2 pendant… » et « (chantier en cours) » ; non relevé par le
  jury.
- F1 contenu : vitrine sur les ouvrages finis.
- F1 design : tuiles inégales ; série de photos sans cohérence d'exposition.
- F1 usabilité : la liste ouverte en surimpression.

**d15** (6,55)
- F0 design : « Numéro d'entrepri/se (BCE) » coupé en deux.
- F0 contenu : supprimer « N pendant les travaux, N une fois fini ».
- F1 créativité : rail de coupe sur les fiches.
- F1 design : vignettes collées à un bord ; fonds de formulaire en escalier.
- F1 usabilité : repères du rail décalés.
- F2 design : en mobile, photo plein cadre derrière le titre, pour se distinguer de d10.

Ordre conseillé :
1. Socle du métier : défauts communs 1, 2, 4 et 6, puis rebâtir les 15.
2. Outil : règle de méta-discours, `erreur-controle` en FAIL, mesure de débordement.
3. `fiche-metier.json` (libellés courts) et `directions.json` (profils).
4. Corrections propres à chaque gabarit ci-dessus.
5. Nouveau jury.

## Contrôle final (25/12/2026)

Planches relancées par `scripts/planche-heros.mjs` (port 6356), dans `data/portfolio-entreprise-generale-v2/heros/final/` :
`planche-heros-bureau.png`, `planche-heros-mobile.png`, `heros.json`. Les deux planches ont été regardées. Les `dist/`
des 15 gabarits sont postérieurs à leur `src/`.

**Verdict inchangé : A_REVISER.** Aucun des 15 derniers jurys (`JURY-final3.md`) n'atteint 7,2 : notes strictes de 6,2
(d09) à 6,9 (d05, d07), médiane 6,61. Des corrections ont été faites dans `src/` après ces jurys ; elles n'ont pas été
rejugées.

### Paires signalées en section 2

| Paire | État | Preuve |
|---|---|---|
| d04 / d08 | **vérifié** | d04 ouvre sur `annexe-05`, d08 sur `annexe-06` (`heros.json`, `photo_ouverture`) ; visible sur les deux planches |
| d03 / d09 | **vérifié** | d03 `terrasse-03`, d09 `terrasse-02` (`heros.json`) ; visible sur les deux planches |
| d10 / d15 (mobile) | **restant** | `planche-heros-mobile.png` : fond sombre, titre serif à gauche, bouton coloré, image dessous dans les deux. `REVISION-collection.md` de d15 (point 6) l'annonce « fait » (photo plein cadre), mais une correction ultérieure a remis le titre au-dessus de la photo sous 1024 px (`ETAT.md` de d15, « Premier écran sans voile ni cartouche ») |
| d12 / d15 | image de départ de d12 agrandie : **vérifié** ; nouvelle collision : **restant** | `planche-heros-bureau.png` : d12 et d15 ouvrent sur la même arche coffrée, cadrée presque à l'identique, en grand. L'outil ne la signale pas (il lit `neuf-01` pour d12, `neuf-04` pour d15). Les palettes (outremer, brun) et la place du titre diffèrent |

### Paire nouvelle relevée par l'outil

- **d02 / d12, restant** : `heros.json`, `paires_proches` : « même photo d'ouverture neuf-01 ». À l'œil, le
  recouvrement se voit surtout sur `planche-heros-mobile.png` (baie cintrée vitrée dans les deux) ; en bureau, d12
  montre l'arche coffrée.
- Piste (non appliquée) : donner à d12 ou à d15 une autre photo d’ouverture réglerait d12 / d15 ; d02 / d12 serait à revérifier
  ensuite en mobile.

### Autres points vérifiés au passage

- **Vérifié** : 0 FAIL au dernier contrôle des 15 gabarits, daté après la dernière modification de `src/`
  (`qa/controle-revision.json`, `"fail": []`, ligne 4 ; d11 : `controle.json` ; d14 : `qa/controle-revision-final3.json`).
- **Vérifié** (recherche partielle, quelques motifs de la section 3, point 1, sur `dist/`) : aucun compte de photos
  relevé. Les occurrences de d11 sont le tampon « État 1 Avant travaux », pas du méta-discours.
- **Restant** : d02 affiche encore « (chantier en cours) » en légende de l'image d'ouverture (les deux planches).
- **Restant** (outil, section 3) : `scripts/controle-gabarit.mjs` n'a pas de règle de méta-discours, et
  `erreur-controle` reste un WARN (lignes 686, 708 et 717).
- **Restant** (galerie, section 6) : `fiche-metier.json` n'a aucun `libelle_court` ; `directions.json` garde
  15 profils différents ; `scripts/galerie.mjs` ne lit que `data/portfolio/directions.json`.

Non revérifiés ici : les autres F0 et F1 de la section 7, gabarit par gabarit (leurs preuves sont dans les
`REVISION-collection.md`).
