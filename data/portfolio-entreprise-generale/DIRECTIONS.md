# Directions de la collection · Entreprises générales (résidentiel)

15 directions, 22/12/2026. Source machine : `directions.json` (cahier de conception complet de chaque direction). Entrées : `familles.json` (23 familles, 123 sites), `eval-*.json`, `captures/`, `fiche-metier.json`, dossier client (Entreprise Depasse, Malonne), `taxonomie.md`. Seuil de référence 7,5 : 17 sites l'atteignent.

## Les 15 directions

- **Coupe de mur** (`d01-coupe-de-mur`) : La maison racontée en coupe : au défilement, les couches d'un mur se posent une à une, de la semelle à l'enduit, et chaque couche dit le travail qu'on ne verra plus une fois la maison finie.
- **Questions franches** (`d02-questions-franches`) : Le site répond, une phrase à la fois, aux questions qu'on se pose avant de rénover ou d'agrandir, et la lumière de la page suit une journée de chantier, de l'aube à 19 h.
- **Nom du patron** (`d03-nom-du-patron`) : Le nom de l'entrepreneur, monumental sur fond d'ardoise, avec ses coordonnées en cartouche et son numéro en très grand au bas de chaque page : l'entreprise, c'est quelqu'un qu'on peut appeler.
- **Registre des chantiers** (`d04-registre-des-chantiers`) : L'accueil est le registre : toutes les réalisations en lignes (commune, type, année, surface), filtrables et triables, et chaque ligne s'ouvre en fiche par une transition continue.
- **De la parcelle aux clés** (`d05-parcelle-aux-cles`) : Un fil continu relie, étape par étape, la parcelle nue à la remise des clés ; chaque étape change la couleur de la page, dit qui intervient et combien de temps elle prend.
- **Projet en quatre questions** (`d06-projet-en-quatre-questions`) : Le premier écran est l'outil : type de travaux, commune, surface, échéance ; le site compose sous les yeux une fiche de projet (étapes, TVA applicable, aides, pièces à joindre) prête à envoyer pour devis.
- **Pierre du pays** (`d07-pierre-du-pays`) : Plein écran sombre pour villas, fermettes et maisons de pierre : la matière d'abord, très grande et très proche, puis le projet, puis la personne à rencontrer.
- **Pièce par pièce** (`d08-piece-par-piece`) : Un travelling horizontal traverse une maison rénovée de l'entrée au jardin ; chaque pièce dit ce qui a été fait et quels métiers l'entreprise y a coordonnés.
- **Agrandir à la main** (`d09-agrandir-a-la-main`) : Le visiteur pose lui-même une annexe, une véranda, une lucarne ou une surélévation sur la silhouette d'une maison, et le site montre les réalisations et les conditions qui correspondent.
- **Deux états** (`d10-deux-etats`) : Chaque projet est un diptyque : l'état trouvé à gauche, l'état rendu à droite ; la ligne de partage avance avec le défilement et chaque différence est légendée.
- **Carnet de chantier** (`d11-carnet-de-chantier`) : Le site est le journal de chantier de l'entreprise : entrées datées, photos réelles annotées à la main au crayon de charpentier, fiche technique en mono.
- **Maison thermique** (`d12-maison-thermique`) : Une façade dont les pertes de chaleur brillent ; chaque poste traité (toiture, murs, châssis, sol, chauffage) les éteint et fait glisser l'étiquette PEB, avec le financement expliqué à côté.
- **Appareil de briques** (`d13-appareil-de-briques`) : La grille est un appareil de maçonnerie : réalisations et détails posés bord à bord en briques décalées d'une demi-longueur, qui sortent du mur au survol.
- **Règles de chantier** (`d14-regles-de-chantier`) : Un manifeste typographique brut : les règles de la maison, numérotées en capitales condensées, chacune prouvée par une photo de chantier et signée du numéro du patron.
- **Maison par maison** (`d15-maison-par-maison`) : Un magazine calme, une maison par numéro : grand récit, photos cadrées, fiche et intervenants crédités, et des transitions de page d'un numéro à l'autre.

## Tableau de diversité

« Famille » : codes P·T·S·M·I de la famille de départ et nombre de codes que la direction garde (— : direction sans famille).

| id | Direction | P | T | S | M | I | Verbe | Segments | G | V principal | V secondaires | Famille |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| d01 | Coupe de mur | P4 | T2 | S1 | M2 | I4 | stratifier | neuf-sur-plan, extension, reno-globale | G2 | V2 | V5, V1 | P4·T2·S1·M2·I5 (4/5) |
| d02 | Questions franches | P4 | T1 | S2 | M6 | I8 | s'allumer | extension, cle-sur-porte, renov-energetique, reno-globale | G3 | V2 | V1, V3 | P4·T2·S1·M2·I5 (1/5) |
| d03 | Nom du patron | P3 | T3 | S2 | M4 | I9 | affleurer | artisan-tous-travaux, reno-globale, extension | G3 | V3 | V2, V5 | P3·T3·S2·M2·I1 (3/5) |
| d04 | Registre des chantiers | P1 | T4 | S4 | M3 | I2 | trier | neuf-sur-plan, patrimoine-haut-de-gamme, reno-globale, extension | G1 | V5 | V2, V1 | P1·T4·S4·M1·I2 (4/5) |
| d05 | De la parcelle aux clés | P6 | T9 | S6 | M2 | I4 | cheminer | cle-sur-porte, neuf-sur-plan, extension | G3 | V1 | V2, V6 | P6·T2·S6·M2·I4 (4/5) |
| d06 | Projet en quatre questions | P1 | T3 | S12 | M1 | I2 | composer | extension, renov-energetique, cle-sur-porte, reno-globale | G2 | V2 | V3, V5 | P2·T4·S12·M1·I2 (3/5) |
| d07 | Pierre du pays | P3 | T1 | S10 | M3 | I1 | s'approcher | patrimoine-haut-de-gamme, reno-globale | G1 | V1 | V5 | P3·T4·S10·M1·I1 (3/5) |
| d08 | Pièce par pièce | P5 | T5 | S3 | M2 | I2 | traverser | reno-globale, extension, renov-energetique | G2 | V2 | V5 | P6·T4·S3·M2·I1 (2/5) |
| d09 | Agrandir à la main | P2 | T8 | S9 | M4 | I3 | emboîter | extension, artisan-tous-travaux, cle-sur-porte | G2 | V2 | V5, V3 | P2·T2·S9·M2·I3 (3/5) |
| d10 | Deux états | P8 | T4 | S5 | M2 | I2 | basculer | reno-globale, extension, patrimoine-haut-de-gamme | G2 | V5 | V2 | — |
| d11 | Carnet de chantier | P2 | T6 | S7 | M1 | I9 | annoter | artisan-tous-travaux, reno-globale, extension | G3 | V5 | V3, V2 | P2·T1·S7·M1·I2 (3/5) |
| d12 | Maison thermique | P7 | T4 | S2 | M5 | I4 | refroidir | renov-energetique, reno-globale | G2 | V2 | V1, V3 | P5·T6·S2·M5·I5 (2/5) |
| d13 | Appareil de briques | P8 | T2 | S8 | M4 | I1 | maçonner | neuf-sur-plan, patrimoine-haut-de-gamme, reno-globale | G2 | V5 | V2, V6 | P1·T4·S8·M1·I1 (2/5) |
| d14 | Règles de chantier | P1 | T5 | S11 | M0 | I7 | poser | artisan-tous-travaux, reno-globale, neuf-sur-plan | G3 | V3 | V2 | — |
| d15 | Maison par maison | P2 | T2 | S2 | M3 | I2 | feuilleter | patrimoine-haut-de-gamme, neuf-sur-plan, reno-globale | G1 | V5 | V1, V2 | P2·T4·S2·M1·I2 (3/5) |

## Contrôle des 5 règles de `taxonomie.md`

1. **Au plus un code commun parmi P, T, S, M et le verbe** : vérifié par script sur les 105 paires ; 68 paires ne partagent aucun code, 37 en partagent un seul, aucune n'en partage deux. Les verbes sont tous différents. Les deux directions issues de la famille `P4·T2·S1·M2·I5` (d01, d02) diffèrent en S et en M.
2. **Structures et palettes** : 12 valeurs de S sur 15 directions (S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12 ; S2 porte 4 directions). 6 directions claires (P1, P2) et 4 sombres ou évolutives (P3, P4) ; les autres sont P5, P6, P7 et P8 (×2).
3. **Parcours essentiels** (`fiche-metier.json` : V2, V5) : V2 est le parcours principal de 6 directions, V5 de 5 ; V3 (2) et V1 (2) en principal pour l'artisan et le haut de gamme ; V6 et V7 restent secondaires (pas de maison témoin ni de portes ouvertes chez le client de référence).
4. **Segments et gammes** : chaque segment a au moins 4 directions plausibles (tableau ci-dessous) ; gammes G1 ×3, G2 ×7, G3 ×5.
5. **Test de la capture (320 px)** : les heros décrits dans `concept.screenshot` diffèrent par la couleur dominante, l'objet central et la typographie. Paires les plus proches et ce qui les sépare : d01 Coupe de mur / d12 Maison thermique (deux dessins de maison sur fond sombre : coupe verticale brun-terre au trait chaux contre façade entière en lueur rouge monochrome) ; d04 Registre / d06 Projet en quatre questions (deux fonds blancs : tableau de lignes sans image contre quatre gros boutons et une fiche grise) ; d03 Nom du patron / d14 Règles de chantier (deux typographies géantes : nom grotesque craie sur ardoise contre capitales condensées noires sur blanc avec numéro) ; d09, d11, d15 (trois fonds clairs chauds : maquette isométrique colorée, carnet quadrillé à photo scotchée, couverture de revue à photo verticale). Aucune paire ne se confond.

Canvas ou WebGL : 1 direction (d12-maison-thermique, canvas 2D de lueur), limite 3. Aucune vidéo tournée ni modèle 3D : coupes, façades, maquette isométrique et annotations sont en SVG.

## Couverture segments × directions

| Segment | Gamme | d01 | d02 | d03 | d04 | d05 | d06 | d07 | d08 | d09 | d10 | d11 | d12 | d13 | d14 | d15 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| reno-globale | G2 | ● | ● | ● | ● |  | ● | ● | ● |  | ● | ● | ● | ● | ● | ● | 13 |
| extension | G2 | ● | ● | ● | ● | ● | ● |  | ● | ● | ● | ● |  |  |  |  | 10 |
| neuf-sur-plan | G2 | ● |  |  | ● | ● |  |  |  |  |  |  |  | ● | ● | ● | 6 |
| cle-sur-porte | G3 |  | ● |  |  | ● | ● |  |  | ● |  |  |  |  |  |  | 4 |
| patrimoine-haut-de-gamme | G1 |  |  |  | ● |  |  | ● |  |  | ● |  |  | ● |  | ● | 5 |
| renov-energetique | G2 |  | ● |  |  |  | ● |  | ● |  |  |  | ● |  |  |  | 4 |
| artisan-tous-travaux | G3 |  |  | ● |  |  |  |  |  | ● |  | ● |  |  | ● |  | 4 |

## Couverture parcours × directions

● parcours principal, ○ secondaire.

| Parcours | d01 | d02 | d03 | d04 | d05 | d06 | d07 | d08 | d09 | d10 | d11 | d12 | d13 | d14 | d15 | Principal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | ○ | ○ |  | ○ | ● |  | ● |  |  |  |  | ○ |  |  | ○ | 2 |
| V2 (essentiel) | ● | ● | ○ | ○ | ○ | ● |  | ● | ● | ○ | ○ | ● | ○ | ○ | ○ | 6 |
| V3 |  | ○ | ● |  |  | ○ |  |  | ○ |  | ○ | ○ |  | ● |  | 2 |
| V5 (essentiel) | ○ |  | ○ | ● |  | ○ | ○ | ○ | ○ | ● | ● |  | ● |  | ● | 5 |
| V6 |  |  |  |  | ○ |  |  |  |  |  |  |  | ○ |  |  | 0 |
| V7 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |

V4 (acheter) est sans objet pour le métier.

## Références par direction

Rôle : **signature** = site au seuil (≥ 7,5) dont on retient une mécanique ; **métier** = site sous le seuil retenu seulement pour un apport de contenu ou de parcours. On ne copie jamais palette, polices, textes, images ni composition.

### Coupe de mur (`d01-coupe-de-mur`)

Famille de départ : P4·T2·S1·M2·I5 (dwell, residences-loamhouse, belgradearbor, derckx) ; I5 remplacé par I4 (coupe dessinée en SVG, aucun rendu 3D).

- 7.80 · signature · https://dwell.au/ : Mécanique « carte maison à légendes tournantes » : un visuel fixe au centre, titre à gauche et texte à droite qui changent par étape, repère de progression. Ici le visuel fixe est la coupe du mur. (`dwell/molette-4.png`)
- 7.60 · signature · https://residences.loamhouse.com.au/ : Principe des chapitres numérotés à chiffres clés : un numéro, une phrase en deux temps, une donnée en grands chiffres par chapitre (ici épaisseur, résistance, durée). (`residences-loamhouse/desktop-frame-1.png`)
- 7.55 · signature · https://belgradearbor.rs/en : Composant « jauge numérotée de scène » en bas à gauche qui suit la progression d'un récit épinglé (fenêtres organiques à progression). (`belgradearbor/desktop-frame-1.png`)
- **Étalon** : https://dwell.au/ (7.80), `dwell/molette-4.png`. À égaler : Un seul objet central qui tient l'écran pendant tout le chapitre, typographie serif ample de part et d'autre, aucune interface parasite ; la coupe doit avoir la même présence que la photo de dwell.

### Questions franches (`d02-questions-franches`)

Famille de départ : P4·T2·S1·M2·I5 (dwell, residences-loamhouse, derckx) ; deuxième direction de la famille, différente en S (S2) et en M (M6).

- 7.80 · signature · https://dwell.au/ : Mécanique « questions au scroll » : fond uni, une phrase à la fois qui se colore mot à mot puis laisse la suivante. (`dwell/molette-2.png`)
- 7.60 · signature · https://residences.loamhouse.com.au/ : Composant « How can I help? » : carte posée dans le hero avec trois questions cliquables et trois actions (ici devis, rappel, visite). (`residences-loamhouse/desktop-haut.png`)
- 7.50 · signature · https://derckx.nl/ : Principe du refrain de chapitre : chaque section ouvre sur la même tournure, la fin de phrase change (« Combien… », « Combien de temps… »). (`derckx/desktop-frame-4.png`)
- 7.21 · metier · https://www.sommarnojen.se : Apport métier : FAQ classée par thèmes (construire, financer, entretenir) en accordéon, intertitres à gauche. (`sommarnojen/desktop-frame-6.png`)
- **Étalon** : https://dwell.au/ (7.80), `dwell/molette-2.png`. À égaler : Une phrase seule sur un aplat, corps énorme, couleur qui monte mot à mot, rien d'autre à l'écran ; la tension typographique doit être la même.

### Nom du patron (`d03-nom-du-patron`)

Famille de départ : P3·T3·S2·M2·I1 (constructiondesourdy, unionconstruction, montarville, zzdp, havenconstructions).

- 7.80 · signature · https://www.constructiondesourdy.com/en/ : Composition « nom géant sur photo » : le nom occupe toute la largeur au-dessus d'une photo de chantier et revient en pied de page. (`constructiondesourdy/desktop-haut.png`)
- 7.50 · signature · https://unionconstruction.ca/ : Cartouche de hero (coordonnées, BCE, métiers en petites colonnes) et numéro de téléphone géant en fin de page ; mot du fondateur signé. (`unionconstruction/mobile-pleine-page.png`)
- 7.50 · signature · https://montarville.ca/ : Pied au nom qui affleure : panneaux de menu et de coordonnées posés sur le nom géant coupé par le bas. (`montarville/desktop-frame-5.png`)
- **Étalon** : https://www.constructiondesourdy.com/en/ (7.80), `constructiondesourdy/desktop-haut.png`. À égaler : Un nom bord à bord parfaitement crénagé, une photo qui lui répond sans le gêner, une en-tête minuscule ; même autorité avec un nom de famille belge.

### Registre des chantiers (`d04-registre-des-chantiers`)

Famille de départ : P1·T4·S4·M1·I2 (bellevarde, inigo) ; famille sans site au seuil, complétée par des composants de zzdp (P3·T3·S2), builtenvirons (P1·T5·S2) et bcgbuildingdesign (P2·T4·S2).

- 7.70 · signature · https://www.zzdp.nl/ : Composant « étiquettes de projet » : sous chaque photo, titre, phrase d'intention, puces d'usage, type d'intervention et ville. (`zzdp/desktop-frame-1.png`)
- 7.63 · signature · https://builtenvirons.com.au/ : Mécanique « secteurs sur photo » : liste alignée en grands caractères, l'entrée active change l'image qu'elle chevauche. (`builtenvirons/desktop-frame-4.png`)
- 7.60 · signature · https://bcgbuildingdesign.com.au/ : Composant « index numéroté à aperçu » : lignes 01 à 06, une seule active, grande photo superposée au centre. (`bcgbuildingdesign/desktop-frame-6.png`)
- 7.40 · metier · https://www.bellevarde.com : Apport métier : registre signé (nom, lieu, architecte, année sous chaque photo) et barre de filtre fine sous l'en-tête. (`bellevarde/desktop-frame-1.png`)
- 7.10 · metier · https://tier-ii.com/ : Apport métier : réalisations titrées par rue et quartier. (`tier-ii/desktop-frame-2.png`)
- **Étalon** : https://www.zzdp.nl/ (7.70), `zzdp/desktop-frame-1.png`. À égaler : Des fiches légendées avec la rigueur d'une archive d'architecte : hiérarchie nette titre/intention/données, photos au format constant, blanc tenu.

### De la parcelle aux clés (`d05-parcelle-aux-cles`)

Famille de départ : P6·T2·S6·M2·I4 (schaerholzbau) ; famille d'un seul site, complétée par derckx (P4·T2·S1) et par les apports métier de sels et wood-base.

- 7.65 · signature · https://schaerholzbau.ch : Mécanique du fil de la chaîne de fabrication (trait qui descend et serpente d'une pastille illustrée à l'autre) et aplat qui change par étape. (`schaerholzbau/desktop-frame-2.png`)
- 7.50 · signature · https://derckx.nl/ : Composant « étapes de démarrage à onglets » : quatre onglets numérotés à côté d'un grand signe, pour l'avant-chantier. (`derckx/desktop-frame-1.png`)
- 6.85 · metier · https://sels.be : Apport métier : frise du processus en neuf étapes numérotées, parcourue horizontalement. (`sels/desktop-frame-2.png`)
- 7.30 · metier · https://wood-base.nl/ : Apport métier : numéro d'étape géant épinglé à gauche, texte court à droite (Consult, Levering). (`wood-base/desktop-frame-3.png`)
- **Étalon** : https://schaerholzbau.ch (7.65), `schaerholzbau/desktop-frame-2.png`. À égaler : Un trait unique qui guide l'œil, des illustrations au trait fines et cohérentes, des aplats doux qui changent sans heurt, du texte court à côté de chaque étape.

### Projet en quatre questions (`d06-projet-en-quatre-questions`)

Famille de départ : P2·T4·S12·M1·I2 (abodu, durabrik) ; famille sans site au seuil, complétée par cover (P1·T1·S2), residences-loamhouse (P4·T2·S1) et koto (P2·T4·S2).

- 7.80 · signature · https://www.cover.build : Mécanique « champ adresse qui se tape » : une donnée s'écrit lettre à lettre dans une carte pour montrer ce que l'outil va faire de l'information. (`cover/desktop-frame-4.png`)
- 7.60 · signature · https://residences.loamhouse.com.au/ : Composant « inscription en étapes » : formulaire court à points de progression, interlocuteurs nommés dessous. (`residences-loamhouse/desktop-frame-6.png`)
- 7.56 · signature · https://www.koto.design : Principe des « deux voies pour commander » : deux cartes sobres côte à côte, ici « Je sais ce que je veux » / « J'ai besoin d'un avis ». (`koto/desktop-frame-3.png`)
- 7.00 · metier · https://www.abodu.com : Apport métier : barre persistante qui garde la saisie du visiteur pendant le défilement ; quatre temps du chantier. (`abodu/desktop-frame-1.png`)
- 7.40 · metier · https://structureengineering.com.au/ : Apport métier : formulaire à cases « je suis » (propriétaire, architecte) qui qualifie la demande. (`structureengineering/desktop-frame-6.png`)
- **Étalon** : https://www.cover.build (7.80), `cover/desktop-frame-4.png`. À égaler : Une interface de produit calme : cartes larges, une seule action par carte, typographie qui respire, aucun champ superflu.

### Pierre du pays (`d07-pierre-du-pays`)

Famille de départ : P3·T4·S10·M1·I1 (dinesen, pda, dsgninterior) ; complétée par belgradearbor (P4·T2·S1) et elicyon (P1·T2·S2).

- 7.55 · signature · https://belgradearbor.rs/en : Composant « liste d'onglets en grand corps » : types listés en serif sur la photo, l'entrée active change photo et texte. (`belgradearbor/desktop-frame-5.png`)
- 7.50 · signature · https://dinesen.com : Triptyque matière (trois tuiles verticales, un mot au centre) et pied aux couleurs du matériau. (`dinesen/desktop-frame-2.png`)
- 7.50 · signature · https://www.elicyon.com : Principe du mot géant aux lettres écartées posé sur la photo plein écran. (`elicyon/desktop-frame-3.png`)
- 7.24 · metier · https://www.parostec.gr/ : Apport métier : fiche de chantier sous le titre (type, lieu, surface, statut, année, architecte). (`parostec/desktop-frame-1.png`)
- **Étalon** : https://belgradearbor.rs/en (7.55), `belgradearbor/desktop-frame-5.png`. À égaler : La photo tient l'écran, le texte n'est qu'une liste serif posée dessus ; changement d'image par fondu lent, aucune interface criarde.

### Pièce par pièce (`d08-piece-par-piece`)

Famille de départ : P6·T4·S3·M2·I1 (lpas, visioneer) ; famille sans site au seuil, complétée par zzdp et havenconstructions (P3·T3·S2).

- 7.70 · signature · https://www.zzdp.nl/ : Mécanique « valeurs en bande horizontale » : sur un aplat, colonnes image et titre qui glissent latéralement pendant le défilement vertical. (`zzdp/desktop-frame-3.png`)
- 7.50 · signature · https://www.havenconstructions.com.au/ : Composant « liste des collaborateurs » : colonne fixe de noms de métiers et diaporama numéroté du travail de chacun. (`havenconstructions/desktop-frame-5.png`)
- 7.22 · metier · https://lpas.com/ : Apport métier : piste horizontale des métiers, panneaux photo en haut et aplat en bas. (`lpas/desktop-frame-1.png`)
- 7.20 · metier · https://icandtprojects.com/ : Apport métier : engagements posés sur une photo de chantier noir et blanc. (`icandtprojects/desktop-frame-4.png`)
- **Étalon** : https://www.zzdp.nl/ (7.70), `zzdp/desktop-frame-3.png`. À égaler : Un aplat franc qui porte des colonnes nettes, typographie de couleur sur couleur, glissement horizontal sans à-coup.

### Agrandir à la main (`d09-agrandir-a-la-main`)

Famille de départ : P2·T2·S9·M2·I3 (elite-designstudio, sous le seuil) ; complétée par schaerholzbau (P6·T2·S6), palaraiffeisen (P5·T6·S2) et belgradearbor (P4·T2·S1).

- 7.65 · signature · https://schaerholzbau.ch : Vignettes isométriques au trait animées à l'arrivée : le niveau de dessin à égaler pour la maison et ses volumes. (`schaerholzbau/desktop-frame-4.png`)
- 7.55 · signature · https://www.palaraiffeisen.ch/ : Mécanique de l'axonométrie qu'on fait glisser à la souris, avec cartes posées dessus. (`palaraiffeisen/desktop-frame-1.png`)
- 7.55 · signature · https://belgradearbor.rs/en : Principe du dessin au trait qui laisse place à la photo du même bâtiment : ici le volume posé devient la photo d'une extension réelle. (`belgradearbor/desktop-haut.png`)
- 7.00 · metier · https://www.abodu.com : Apport métier : usages de l'agrandissement (pièce en plus, bureau, parent âgé) en liste face à une photo. (`abodu/desktop-frame-4.png`)
- **Étalon** : https://schaerholzbau.ch (7.65), `schaerholzbau/desktop-frame-4.png`. À égaler : Un dessin isométrique fin, homogène et vivant, sur aplat doux, où chaque objet est lisible sans légende.

### Deux états (`d10-deux-etats`)

Famille de départ : Aucune famille en S5 : direction construite sur les composants de zzdp et havenconstructions (P3·T3·S2·M2·I1), avec ukhouse et schaus-donati en apport métier ; ajoutée pour couvrir l'avant/après expliqué.

- 7.70 · signature · https://www.zzdp.nl/ : Mécanique « histoire en cadres emboîtés » : des photos d'archives puis actuelles s'ouvrent les unes dans les autres en rectangles qui grandissent autour d'un titre fixe. (`zzdp/desktop-frame-5.png`)
- 7.50 · signature · https://www.havenconstructions.com.au/ : Mécanique « deux mots et une image qui s'ouvre » : deux mots aux bords, image centrale qui grandit au défilement. (`havenconstructions/desktop-frame-1.png`)
- 6.70 · metier · https://www.ukhouse.co.uk : Apport métier : accordéon Portée, Concept, Architecte qui dit ce qui a été transformé et pourquoi. (`ukhouse/desktop-frame-4.png`)
- 6.30 · metier · https://www.schaus-donati.be/ : Apport métier et contre-exemple : trois curseurs avant/après sans légende ; ici chaque différence est nommée. (`schaus-donati/desktop-frame-5.png`)
- **Étalon** : https://www.zzdp.nl/ (7.70), `zzdp/desktop-frame-5.png`. À égaler : Deux temps d'un même lieu mis en relation par la composition seule, cadres nets, titre fixe qui tient la page.

### Carnet de chantier (`d11-carnet-de-chantier`)

Famille de départ : P2·T1·S7·M1·I2 (ukhouse, sous le seuil) et P1·T5·S2·M2·I9 (builtenvirons) ; complétée par unionconstruction et havenconstructions.

- 7.63 · signature · https://builtenvirons.com.au/ : Cadres de sélection à poignées posés sur les photos et plan annoté avec index 01/02/03 : la photo devient document qu'on commente. (`builtenvirons/desktop-frame-3.png`)
- 7.50 · signature · https://unionconstruction.ca/ : Mot du fondateur signé à la main et cartouche de coordonnées en petites colonnes. (`unionconstruction/mobile-pleine-page.png`)
- 7.50 · signature · https://www.havenconstructions.com.au/ : Composant « récemment terminé » : vignette du dernier chantier dans le pied. (`havenconstructions/desktop-bas.png`)
- 6.70 · metier · https://www.ukhouse.co.uk : Apport métier : photos numérotées « Pic 01 » avec une phrase factuelle sous chacune. (`ukhouse/desktop-frame-2.png`)
- 7.24 · metier · https://www.parostec.gr/ : Apport métier : fiche de chantier en mono (type, lieu, surface, statut, année, architecte). (`parostec/desktop-frame-1.png`)
- 7.00 · metier · https://www.fraher.co/ : Apport métier : bloc « chantiers en cours » distinct des réalisations terminées. (`fraher/desktop-frame-5.png`)
- **Étalon** : https://builtenvirons.com.au/ (7.63), `builtenvirons/desktop-frame-3.png`. À égaler : L'annotation graphique posée sur une photo réelle avec la netteté d'un logiciel de dessin ; ici le trait est à la main mais tout aussi net et rare.

### Maison thermique (`d12-maison-thermique`)

Famille de départ : P5·T6·S2·M5·I5 (palaraiffeisen) ; famille d'un seul site, complétée par montarville (P3·T3·S2) et par restorexltd en apport métier.

- 7.55 · signature · https://www.palaraiffeisen.ch/ : Lignes lumineuses qui se tracent au défilement à côté d'un titre, et tableau de chiffres à filets dont les nombres comptent. (`palaraiffeisen/desktop-frame-4.png`)
- 7.50 · signature · https://montarville.ca/ : Cartes numérotées décalées qui viennent se poser l'une sur l'autre au défilement : ici un poste de travaux par carte. (`montarville/desktop-frame-2.png`)
- 5.60 · metier · https://www.restorexltd.co.uk/ : Apport métier : étude de cas chiffrée (trois chiffres clés, site occupé). (`restorexltd/desktop-frame-3.png`)
- **Étalon** : https://www.palaraiffeisen.ch/ (7.55), `palaraiffeisen/desktop-frame-4.png`. À égaler : Un tracé lumineux franc, net, sur fond uni, avec une typographie technique sobre à côté : effet de lumière maîtrisé, jamais flou ni kitsch.

### Appareil de briques (`d13-appareil-de-briques`)

Famille de départ : P1·T4·S8·M1·I1 (petersen-tegl, lichtenbergvillabouw) ; famille sous le seuil, complétée par constructiondesourdy (P1·T3·S2) et palaraiffeisen (P5·T6·S2).

- 7.80 · signature · https://www.constructiondesourdy.com/en/ : Principe du collage de détails (matières, ouvertures) qui gravitent autour d'un signe central entre deux moitiés de titre. (`constructiondesourdy/desktop-frame-3.png`)
- 7.55 · signature · https://www.palaraiffeisen.ch/ : Mosaïque bord à bord mêlant photos de chantier, vues larges et cartes de texte. (`palaraiffeisen/desktop-frame-6.png`)
- 6.15 · metier · https://www.petersen-tegl.dk : Apport métier : rangée d'échantillons de parement en gros plan, chacun étiqueté de sa gamme. (`petersen-tegl/desktop-frame-1.png`)
- **Étalon** : https://www.constructiondesourdy.com/en/ (7.80), `constructiondesourdy/desktop-frame-3.png`. À égaler : Des vignettes de détails nettes et variées organisées autour d'un centre fort, sur fond grège, sans désordre.

### Règles de chantier (`d14-regles-de-chantier`)

Famille de départ : Aucune famille en S11 : direction construite sur derckx (P4·T2·S1), elicyon (P1·T2·S2) et unionconstruction (P3·T3·S2), avec icandtprojects et sommarnojen en apport métier.

- 7.50 · signature · https://derckx.nl/ : Lois de chantier numérotées #1 à #5, une règle par carte, et refrain de chapitre qui tient la page. (`derckx/desktop-frame-4.png`)
- 7.50 · signature · https://www.elicyon.com : Principe du manifeste dont les mots se composent en escalier, capitales et minuscules mêlées. (`elicyon/desktop-frame-1.png`)
- 7.50 · signature · https://unionconstruction.ca/ : Numéro de téléphone géant sur trois lignes en fin de page. (`unionconstruction/mobile-pleine-page.png`)
- 7.20 · metier · https://icandtprojects.com/ : Apport métier : engagements en liste de mots sur photo de chantier. (`icandtprojects/desktop-frame-4.png`)
- 7.21 · metier · https://www.sommarnojen.se : Apport métier : trois garanties en bandeaux à côté d'une grande photo. (`sommarnojen/desktop-frame-5.png`)
- **Étalon** : https://derckx.nl/ (7.50), `derckx/desktop-frame-4.png`. À égaler : Une règle par bloc, numéro énorme, phrase courte et franche, rythme sans faiblesse d'une règle à l'autre.

### Maison par maison (`d15-maison-par-maison`)

Famille de départ : P2·T4·S2·M1·I2 (bcgbuildingdesign, koto) et P2·T1·S2·M1·I2 (sommarnojen, icandtprojects, oakwrights) ; complétée par dinesen (P4·T1·S10).

- 7.60 · signature · https://bcgbuildingdesign.com.au/ : Mécanique « image qui traverse le texte » : bloc épinglé, la photo verticale glisse d'un côté à l'autre d'une phrase pendant qu'un second paragraphe apparaît. (`bcgbuildingdesign/desktop-frame-3.png`)
- 7.56 · signature · https://www.koto.design : Composant « projet en triptyque » : colonne texte face à une grande photo verticale et deux vignettes empilées. (`koto/desktop-frame-1.png`)
- 7.50 · signature · https://dinesen.com : Principe du projet cadré dans son propre ton : la page prend la teinte dominante de la maison présentée. (`dinesen/desktop-frame-1.png`)
- 7.20 · metier · https://icandtprojects.com/ : Apport métier : projets crédités (architecte, bureau d'études) sous chaque photo. (`icandtprojects/desktop-frame-3.png`)
- 6.89 · metier · https://www.oakwrights.co.uk : Apport métier : réalisations avec année de construction et type en étiquette. (`oakwrights/desktop-frame-2.png`)
- **Étalon** : https://bcgbuildingdesign.com.au/ (7.60), `bcgbuildingdesign/desktop-frame-3.png`. À égaler : Une page de magazine où la photo et le texte se répondent dans un bloc épinglé, grands vides, couleur douce et unie.

## Méthode

1. **Regard d'abord** : planches-contact (haut de page et deux frames) des 40 premiers sites, qui contiennent les 17 sites au seuil, lues avant les notes. Constats : les meilleurs sites du métier tiennent par un seul objet fort (un nom bord à bord, une coupe, une liste, un fil) et par des photos de vrais chantiers ; les portails de constructeurs (photo plein cadre, grotesque discrète, cartes de services) se ressemblent tous.
2. **Familles** : 12 des 23 familles calculées donnent 13 directions (la famille `P4·T2·S1·M2·I5`, riche de 4 sites au seuil, en donne deux, d01 et d02, qui diffèrent en S et en M) et deux autres y sont fondues (`P1·T5·S2·M2·I9` de builtenvirons dans d11, `P2·T1·S2·M1·I2` dans d15) ; deux directions n'ont pas de famille (S5 écran partagé pour d10, S11 brutaliste pour d14) et sont construites sur des composants de sites au seuil, dit dans leur `famille_source`. Les codes d'une direction s'écartent souvent de ceux de sa famille pour respecter la règle 1 (colonne « Famille » du tableau de diversité) ; la famille fournit alors les références et la mécanique, pas tous les codes.
3. **Références** : 2 ou 3 sites au seuil par direction pour la mécanique de signature, plus 1 à 3 apports métier sous le seuil. Comme 17 sites seulement atteignent 7,5, un même site sert à plusieurs directions, chaque fois pour un composant différent (zzdp : étiquettes, bande horizontale, cadres emboîtés ; belgradearbor : jauge de scène, liste en grand corps, plan qui devient bâtiment ; palaraiffeisen : axonométrie glissable, lignes lumineuses, mosaïque).
4. **Étalon** : la référence de signature la mieux notée de chaque direction, avec la capture où se voit la mécanique ; à égalité (7,5), celle dont la mécanique est la plus proche de la signature (derckx pour d14). Aucune idée ne dépend d'une vidéo ou d'un modèle 3D : dwell (étalon de d01 et d02) est jugé sur la composition et la typographie, pas sur sa vidéo ; palaraiffeisen (three.js) est transposé en SVG et Draggable.
5. **Données** : chaque cahier liste les données d'exemple nécessaires ; tout ce qui n'est pas prouvé par le dossier client (communes, années, durées, gains PEB, prix au m², paires avant/après) est marqué illustratif ou passe à null.

## Familles écartées et pourquoi

- `P1·T1·S2·M1·I1` (cover et 5 sites de 4,8 à 5,8) : seul cover passe le seuil ; ses composants servent d06 (champ qui se tape) au lieu d'une direction de plus.
- `P1·T4·S2·M1·I1` (18 sites, meilleur 7,33) et `P1·T4·S2·M1·I2` (10 sites, meilleur 7,4) : c'est l'allure des portails de constructeurs et des sites actuels du lot (photo plein cadre, grotesque discrète, cartes) ; aucune mécanique propre. parostec, structureengineering et m3-pg y sont repris en apport métier.
- `P1·T2·S2·M1·I2` (elicyon et 8 sites de 5,2 à 6,6, intérieur, paysage et remodelers) : aucune mécanique commune ; elicyon est repris pour le mot écarté (d07) et le manifeste (d14).
- `P2·T2·S2·M1·I2` (bamo, sels) et `P2·T1·S2·M1·I2` (18 sites, meilleur 7,21) : même registre éditorial crème que `P2·T4·S2·M1·I2` ; fondus dans d15, sels et sommarnojen en apport métier.
- `P8·T2·S2·M2·I1` (wood-base, 7,3) : un seul site sous le seuil, fournisseur de parquet ; ses étapes numérotées servent d05.
- `P2·T9·S2·M4·I9` (schaus-donati, 6,3) : jaune et curseur avant/après, deux clichés de la fiche ; gardé comme contre-exemple dans d10.
- `P5·T4·S2·M0·I9` (restorexltd, 5,6) et `P8·T5·S2·M0·I2` (h3houtskeletbouw, 5,05) : notes trop basses ; restorexltd apporte seulement l'étude chiffrée de d12.

## Limites

- **Peu de sites au seuil** (17 sur 123) : 8 directions s'appuient sur des sites d'autres familles ; leur cohérence repose sur la mécanique retenue plus que sur la famille.
- **Écarts aux familles** : la règle 1 sur 15 directions oblige à déplacer des codes ; d02 ne garde que P4 de sa famille (même références, autre structure, autre mouvement, autre typographie), d08, d12 et d13 n'en gardent que 2. Si la critique juge ces écarts trop forts, la parade est de rattacher d02 à une famille S2 et d13 à une famille S8 plus riche, qui n'existe pas dans la collecte.
- **Photos du client** : 64 photos de chantier, dont 52 de plus de 1 200 px et 12 en basse définition, avec filigrane « D E ». Les directions en plein cadre (d07, d13) réservent le plein cadre aux images nettes ; les directions documentaires (d03, d11, d14) en tirent le meilleur parti.
- **Données manquantes** (communes, années, surfaces, durées, budgets, architectes) : le registre (d04), la fiche (d07, d15) et la carte de zone dépendent de champs que le client n'a pas publiés ; les gabarits masquent les colonnes vides.
- **Captures de référence** : certaines frames portent encore une modale de cookies (zzdp, dumobil, bauwerk, sommarnojen) ou sont noires (unionconstruction, d'où la capture mobile retenue) ; les mécaniques citées ont été vérifiées sur les frames lisibles et dans les descriptions des évaluateurs.
- **Canvas** : une seule direction (d12) ; la limite de 3 laisse de la marge si une révision demande d'enrichir d01 ou d09.

