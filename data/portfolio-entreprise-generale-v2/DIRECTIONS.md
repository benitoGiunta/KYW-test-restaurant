# Directions de la collection : entreprise générale (v2)

Rôle 04, 2026-12-24, révisé après `CRITIQUE-DIRECTIONS.md` (tours 1 et 2). Client de référence : Entreprise Depasse (Malonne). 15 directions, généré depuis `directions.json` par script (aucune ligne de tableau écrite à la main). Contrôle : `agents/portfolio-creation/outils/matrice-diversite.py` → **0 FAIL, 1 WARN** (`matrice-diversite.json`).

## Les directions

- **d01 · Numéro direct** : Pour l'artisan qu'on appelle directement : le numéro en grand, les travaux d'intérieur ligne à ligne.
- **d02 · Cadres emboîtés** : Un chantier montré photo après photo, des fouilles à la plage de la piscine.
- **d03 · Index des réalisations** : Toutes les réalisations sur une seule page : on ouvre une ligne, ses photos se déroulent.
- **d04 · Le nom en façade** : Le nom de l'entreprise posé comme une enseigne sur la photo de ses annexes.
- **d05 · Ton sur ton** : La brique, la pierre bleue et le bois des chantiers donnent leur couleur à chaque page.
- **d06 · Cinq engagements** : Cinq engagements de l'entreprise, chacun illustré par ce qui se fait sur chantier.
- **d07 · Maison en coupe** : On touche une partie de la maison et on voit ce que l'entreprise y fait.
- **d08 · Calque annoté** : Des photos de chantier repérées comme un plan : on voit exactement ce qui a été construit.
- **d09 · Triptyque** : Chaque service s'ouvre comme un triptyque : trois photos de ce service, côte à côte.
- **d10 · L'enveloppe** : Toiture, isolation et façade : on voit le dessin devenir la photo du chantier.
- **d11 · Fiche à filets** : Numéros, capacités enregistrées, équipe et horaires : les faits de l'entreprise, rangés en tableau.
- **d12 · La façade s'ouvre** : Une façade en brique qui s'agrandit jusqu'à remplir l'écran, sur un grand bleu.
- **d13 · Une question à la fois** : Décrire son projet en quelques réponses simples, dès la première page.
- **d14 · Vous avez** : On dit ce qu'on a à faire, le site montre aussitôt comment l'entreprise s'y prend.
- **d15 · Ce qui ne se voit plus** : Arche armée, blocs, dalle, fouilles : ce qu'on ne voit plus une fois la maison finie.

## Tableau de diversité

| id | nom | P | T | S | M | verbe | fond perçu | accent | type de héros | sujet | chantier d'ouverture | vignette (structure[0]) | segments | gamme | V | code_M |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| d01 | Numéro direct | P3 | T5 | S2 | M4 | suivre | sombre | 8° | typo_seule | services | salle-de-bain-sous-toiture | titre en capitales condensées, bouton d'appel, liste des six services à filets avec aperçu photo et colonne du numéro à droite | artisan-tous-travaux, reno-globale | G3 | V3 (+V2, V5) | M1 |
| d02 | Cadres emboîtés | P6 | T8 | S6 | M2 | s'emboîter | sature | 189° | photo_cadree | chantier | garage-et-piscine | titre, bouton des réalisations, vignette de la dernière étape et cadre des fouilles | neuf-sur-plan, extension | G2 | V5 (+V2) | M2 |
| d03 | Index des réalisations | P1 | T4 | S4 | M1 | écarter | clair_neutre | 69° | mosaique | realisation | annexe-brique-foncee | titre, bouton et index des 9 réalisations, la ligne 02 ouverte sur la bande de ses photos | reno-globale, extension, neuf-sur-plan, artisan-tous-travaux | G2 | V5 (+V2) | M1 |
| d04 | Le nom en façade | P2 | T3 | S2 | M2 | graviter | clair_chaud | 26° | nom_geant | realisation | annexe-bois-terrasse | photo pleine largeur de l'annexe bardée, bandeau bois avec le nom, l'accroche métier et ville et le bouton | extension, renov-energetique | G2 | V2 (+V5) | M2 |
| d05 | Ton sur ton | P4 | T1 | S10 | M3 | teinter | evolutif | achromatique | photo_cadree | realisation | abords-pierre-bleue | titre et trois tuiles de matière | extension, reno-globale | G2 | V5 (+V2) | M1 |
| d06 | Cinq engagements | P6 | T1 | S7 | M1 | empiler | sature | 158° | photo_cadree | manifeste | longere-brique | premier aplat (sapin) avec titre, bouton, engagement 01 et photo de la longère | artisan-tous-travaux, reno-globale | G2 | V2 (+V3) | M1 |
| d07 | Maison en coupe | P6 | T2 | S9 | M4 | déplier | evolutif | 164° | schema | outil | ouverture-mur-porteur | titre, maison au trait, panneau du service actif | reno-globale, artisan-tous-travaux, renov-energetique | G2 | V2 (+V5) | M1 |
| d08 | Calque annoté | P1 | T6 | S7 | M4 | repérer | clair_neutre | 228° | photo_pleine | chantier | annexe-brique-foncee | titre, bouton des réalisations et photo repérée du gros œuvre de l'annexe | extension, neuf-sur-plan | G2 | V5 (+V2) | M1 |
| d09 | Triptyque | P5 | T9 | S8 | M2 | ouvrir | sature | 306° | objet | services | terrasse-gabions | titre au-dessus, bouton, triptyque des aménagements extérieurs entrouvert | artisan-tous-travaux, extension | G2 | V5 (+V2) | M2 |
| d10 | L'enveloppe | P8 | T2 | S5 | M2 | tracer | sombre | 96° | schema | services | batiment-en-pierre | écran partagé, titre et bouton à gauche, façade retracée à la craie à droite | renov-energetique, reno-globale | G2 | V2 (+V5) | M2 |
| d11 | Fiche à filets | P2 | T6 | S11 | M1 | tamponner | clair_chaud | 258° | typo_seule | manifeste | maison-brique-claire | en-tête de bordereau, titre, bouton, rubriques 01 (services) et 02 (sur chantier), photo agrafée | neuf-sur-plan, reno-globale | G2 | V2 (+V3) | M1 |
| d12 | La façade s'ouvre | P7 | T4 | S10 | M2 | agrandir | sature | 228° | photo_pleine | manifeste | maison-brique-baie-cintree | h1 aux deux bords et image qui s'ouvre (épinglé 150 vh) | neuf-sur-plan | G2 | V5 (+V2) | M2 |
| d13 | Une question à la fois | P3 | T2 | S12 | M3 | avancer | sombre | 43° | outil | outil | None | progression en six segments, titre et question centrés, sept réponses en mosaïque de blocs pleins (4 + 3) sur aplat nuit | reno-globale, extension, neuf-sur-plan | G2 | V2 (+V3) | M1 |
| d14 | Vous avez | P7 | T3 | S12 | M6 | compléter | sature | 334° | outil | outil | salle-de-bain-sous-toiture | phrase géante à trou « J'ai … » et bouton de demande | artisan-tous-travaux, extension | G3 | V2 (+V3, V5) | M1 |
| d15 | Ce qui ne se voit plus | P3 | T1 | S1 | M2 | descendre | sombre | 205° | photo_pleine | chantier | maison-brique-baie-cintree | titre et bouton, photo de l'arche coffrée et armée en pleine largeur dessous | neuf-sur-plan, extension | G2 | V2 (+V5) | M2 |

Comptes : fond perçu (clair_chaud 2, clair_neutre 2, evolutif 2, sature 5, sombre 4) ; type de héros (mosaique 1, nom_geant 1, objet 1, outil 2, photo_cadree 3, photo_pleine 3, schema 2, typo_seule 2) ; sujet (chantier 3, manifeste 3, outil 3, realisation 3, services 3).
Codes : 11 valeurs de S ; 4 palettes claires (P1, P2) et 4 sombres ou évolutives (P3, P4) ; deux directions ne partagent jamais plus d'un code parmi P, T, S, M et le verbe ; canvas (M5) : 0.

Premiers écrans (h1, tous différents, métier et ville dans chacun) :

- d01 : « Rénovation et aménagements intérieurs à Malonne » · photo `photos/recadrages/sanitaire-05.webp`
- d02 : « Maçonnerie et construction neuve, entreprise de Malonne » · photo `photos/recadrages/garage-piscine-05.webp`
- d03 : « Neuf réalisations d'une entreprise générale de Malonne » · photo `photos/recadrages/annexe-02.webp`
- d04 : « Depasse, extensions et annexes à Malonne » · photo `photos/recadrages/annexe-05.webp`
- d05 : « Brique, pierre bleue et bois : construction et rénovation à Malonne » · photo `photos/exterieur-04.webp`
- d06 : « Construction et rénovation à Malonne, avec passion et exigence » · photo `photos/recadrages/transformation-08.webp`
- d07 : « Entreprise générale à Malonne, partie par partie » · photo `photos/recadrages/transformation-04.webp`
- d08 : « Extensions et gros œuvre à Malonne » · photo `photos/annexe-06.webp`
- d09 : « Aménagements intérieurs, extérieurs et annexes à Malonne » · photo `photos/terrasse-02.webp`
- d10 : « Toiture, isolation et façade à Malonne » · photo `photos/recadrages/transformation-02.webp`
- d11 : « Entreprise générale à Malonne, Eric Depasse sur le chantier chaque jour » · photo `photos/recadrages/exterieur-07.webp`
- d12 : « Construction neuve à Malonne » · photo `photos/neuf-01.webp`
- d13 : « Entreprise Depasse, entreprise générale : votre projet à Malonne, une question à la fois » · photo `None`
- d14 : « Entreprise générale à Malonne : j'ai une salle de bain à refaire. » · photo `photos/recadrages/sanitaire-04.webp`
- d15 : « Fondations, dalles et maçonnerie à Malonne » · photo `photos/neuf-04.webp`

## Couverture segments × directions

| segment | démontrable | principal | présent dans |
| --- | --- | --- | --- |
| reno-globale | oui | d03, d07, d13 | d01, d03, d05, d06, d07, d10, d11, d13 |
| extension | oui | d04, d05, d08 | d02, d03, d04, d05, d08, d09, d13, d14, d15 |
| neuf-sur-plan | oui | d02, d11, d12, d15 | d02, d03, d08, d11, d12, d13, d15 |
| cle-sur-porte | non | — | — |
| patrimoine-haut-de-gamme | non | — | — |
| renov-energetique | oui | d10 | d04, d07, d10 |
| artisan-tous-travaux | oui | d01, d06, d09, d14 | d01, d03, d06, d07, d09, d14 |

## Couverture parcours × directions

| parcours | essentiel | principal | secondaire |
| --- | --- | --- | --- |
| V2 | oui | d04, d06, d07, d10, d11, d13, d14, d15 | d01, d02, d03, d05, d08, d09, d12 |
| V5 | oui | d02, d03, d05, d08, d09, d12 | d01, d04, d07, d10, d14, d15 |
| V1 | non | — | — |
| V6 | non | — | — |
| V3 | non | d01 | d06, d11, d13, d14 |
| V7 | non | — | — |
| V4 | non | — | — |

## Références par direction

Étalons : 15 sites distincts parmi les 17 notés 7,5 et plus ; `derckx` et `elicyon`, non retenus comme étalons, servent de signature secondaire. Chaque direction a deux références de signature au seuil et une référence métier (sous le seuil, apport métier seulement).

- **d01 Numéro direct** · étalon https://unionconstruction.ca/
  - signature 7.5 · https://unionconstruction.ca/ : Principe repris : une liste de services à filets dont la ligne active montre le travail, et un numéro de téléphone qui se lit de loin. Ni la composition « petites colonnes de coordonnées en haut, texte géant en bas », ni le nom de l'entreprise en géant, ni la signature manuscrite du fondateur, ni le gris clair sur noir.
  - signature 7.5 · https://montarville.ca/ : Principe repris : un très grand texte en pied de page, coordonnées posées à côté. Ni le point rouge, ni le verre dépoli, ni le nom de l'entreprise comme matière (ici le numéro, en quatre groupes).
  - metier 7.1 · https://www.bauwerk.de/en : Apport métier : les horaires d'appel écrits à côté du numéro. Ni les capitales géantes sur photo de ville, ni les cartes de projet à statut.
- **d02 Cadres emboîtés** · étalon https://www.zzdp.nl/
  - signature 7.7 · https://www.zzdp.nl/ : Principe repris : des photos qui s'ouvrent les unes dans les autres en rectangles emboîtés pendant le défilement, autour d'un titre fixe. Ni le rouge vif du nom, ni la languette de menu, ni les archives d'agence.
  - signature 7.5 · https://www.havenconstructions.com.au/ : Principe repris : une petite image au centre qui grandit jusqu'au plein cadre. Ni les deux mots aux bords, ni le bleu de marque, ni les vidéos de clients.
  - metier 7.4 · https://www.bellevarde.com : Apport métier : montrer la série réelle des photos d'un chantier vaut mieux qu'un discours sur le savoir-faire. Ni la frise datée (aucune date dans le dossier), ni le registre signé, ni le recrutement en pied.
- **d03 Index des réalisations** · étalon https://bcgbuildingdesign.com.au/
  - signature 7.6 · https://bcgbuildingdesign.com.au/ : Principe repris : un index numéroté très calme où une seule ligne est active. Ni la photo posée au centre par-dessus la liste, ni le crème et brun, ni les chapitres plein écran, ni le mot-symbole géant de pied.
  - signature 7.8 · https://www.constructiondesourdy.com/en/ : Principe repris : chaque photo porte une étiquette avec numéro, titre et type. Ni l'année (absente du dossier), ni le nom géant, ni la vidéo de drone.
  - metier 6.85 · https://sels.be : Apport métier : étiqueter chaque réalisation par son type (neuf, rénovation, extension, intérieur). Ni les villas, ni la frise de processus en neuf étapes.
- **d04 Le nom en façade** · étalon https://www.constructiondesourdy.com/en/
  - signature 7.8 · https://www.constructiondesourdy.com/en/ : Principe repris : le nom de l'entreprise porté en très grand comme une signature, puis des vignettes de détails qui gravitent autour d'un titre coupé en deux. Ni le fond blanc, ni le nom en haut au-dessus d'une photo, ni les coins arrondis, ni l'en-tête minuscule, ni la vue de drone et la pastille Play, ni le monogramme.
  - signature 7.5 · https://derckx.nl/ : Principe repris : des photos de tailles différentes qui glissent devant un titre au défilement. Ni le refrain de question, ni le noir et vert, ni le dièse en volume.
  - metier 7.3 · https://www.pbn-renov.be/ : Apport métier : concurrent wallon direct, qui annonce les types de travaux dès le premier écran. Ni le drone doré, ni les chiffres d'ancienneté en tête, ni la vidéo du gérant.
- **d05 Ton sur ton** · étalon https://dinesen.com
  - signature 7.5 · https://dinesen.com : Principe repris : trois tuiles verticales de matière avec un mot en serif au centre, et chaque projet cadré sur un fond de sa propre teinte. Ni le bois de luxe, ni la forêt en vidéo, ni le pied couleur chêne repris tel quel.
  - signature 7.5 · https://www.elicyon.com : Principe repris : la photo posée dans un cadre de couleur franche. Ni le pervenche, ni le logo posé sur l'image, ni le manifeste en escalier.
  - metier 7.3 · https://wood-base.nl/ : Apport métier : relier l'idée graphique à la matière travaillée. Ni la forêt, ni les cernes, ni le loader.
- **d06 Cinq engagements** · étalon https://dwell.au/
  - signature 7.8 · https://dwell.au/ : Principe repris : une phrase à la fois, lue lentement sur un aplat uni. Ni le fond olive, ni la coloration mot à mot au défilement, ni la phrase serif centrée seule à l'écran, ni la vidéo de prairie.
  - signature 7.5 · https://derckx.nl/ : Principe repris : des engagements numérotés 01 à 05, un par bloc, dont les numéros restent visibles. Ni le refrain de question, ni le noir et vert, ni les cartes alternées blanches et vertes.
  - metier 6.9 · https://santalarch.com/ : Apport métier : trois à cinq engagements d'entreprise, un par écran. Ni le bouton d'inversion des couleurs, ni le dessin filaire.
- **d07 Maison en coupe** · étalon https://schaerholzbau.ch
  - signature 7.65 · https://schaerholzbau.ch : Principe repris : des vignettes dessinées au trait, en isométrie, et un aplat de couleur qui change avec l'étape montrée. Ni la scierie ni les petits personnages, ni le fil qui serpente, ni le vert d'eau repris tel quel.
  - signature 7.55 · https://www.palaraiffeisen.ch/ : Principe repris : un dessin au trait qu'on manipule, des cartes d'information posées dessus. Ni le quartier, ni le glisser à la souris (on touche une partie), ni le néon.
  - metier 7.0 · https://stillform.homes/ : Apport métier : expliquer la maison partie par partie comme pédagogie de chantier. Ni la maquette 3D démontable, ni les couches d'épaisseur.
- **d08 Calque annoté** · étalon https://builtenvirons.com.au/
  - signature 7.63 · https://builtenvirons.com.au/ : Principe repris : une vraie photo de chantier devient un document dès qu'on nomme ce qu'elle contient. Ni les rectangles de sélection à poignées, ni le vert de logiciel, ni les trois mots géants qui traversent la photo, ni l'axonométrie, ni la liste de secteurs posée sur l'image.
  - signature 7.7 · https://www.zzdp.nl/ : Principe repris : une étiquette normée sous chaque photo (titre, type, matériaux). Ni la ville ni l'année (absentes du dossier), ni les aplats francs, ni le menu languette.
  - metier 7.24 · https://www.parostec.gr/ : Apport métier : la fiche de chantier dit le statut de chaque photo (en cours ou fini). Ni le monochrome, ni l'architecte (absent du dossier).
- **d09 Triptyque** · étalon https://www.koto.design
  - signature 7.56 · https://www.koto.design : Principe repris : présenter un projet par trois images qui se répondent, avec beaucoup d'air et un texte court. Ni le module colonne de texte, grande photo verticale et deux vignettes empilées, ni l'ivoire, ni les compteurs roulants, ni les cabanes noires dans les arbres.
  - signature 7.6 · https://bcgbuildingdesign.com.au/ : Principe repris : une photo qui change d'état au défilement. Ni le crème et brun, ni la grotesque grasse serrée, ni l'index de projets.
  - metier 7.22 · https://lpas.com/ : Apport métier : un panneau par type de travaux, avec ses sous-prestations. Ni les bandes teintées, ni la piste horizontale.
- **d10 L'enveloppe** · étalon https://belgradearbor.rs/en
  - signature 7.55 · https://belgradearbor.rs/en : Principe repris : un dessin au trait qui laisse place à la photo du même bâtiment, et une liste d'onglets en grand corps dont l'entrée active passe en italique. Ni le papier crème, ni le dessin plein écran, ni le balayage de gauche à droite, ni le rendu d'immeuble, ni le nom en capitales espacées.
  - signature 7.65 · https://schaerholzbau.ch : Principe repris : le dessin au trait comme langage de la page. Ni les personnages, ni la scierie, ni l'isométrie.
  - metier 7.01 · https://pda.archi/en : Apport métier : une phrase par type de travaux structure une offre de rénovation. Ni les slogans sur vidéo, ni la surélévation (absente du dossier).
- **d11 Fiche à filets** · étalon https://www.palaraiffeisen.ch/
  - signature 7.55 · https://www.palaraiffeisen.ch/ : Principe repris : des faits rangés en cases à filets, lisibles de loin. Ni la police à points, ni les lignes rouges qui se tracent, ni le gris clair, ni le néon et le stade, ni les chiffres qui comptent, ni l'axonométrie à glisser.
  - signature 7.63 · https://builtenvirons.com.au/ : Principe repris : texte en mono et rubriques numérotées 01, 02, 03. Ni l'axonométrie, ni le vert, ni les mots géants sur photo.
  - metier 7.33 · https://m3-pg.de/ : Apport métier : des colonnes de faits courts remplacent le long texte « qui sommes-nous ». Ni le sigle en code-barres, ni l'accordéon de projets.
- **d12 La façade s'ouvre** · étalon https://www.havenconstructions.com.au/
  - signature 7.5 · https://www.havenconstructions.com.au/ : Principe repris : deux mots aux bords de l'écran et une petite image au centre qui grandit au défilement jusqu'au plein cadre. Ni le mot-marque bleu sur blanc (ici le fond est bleu), ni la liste des collaborateurs, ni les vidéos de clients.
  - signature 7.5 · https://www.elicyon.com : Principe repris : le titre reste posé sur la photo quand elle devient plein écran. Ni les capitales très espacées, ni le pervenche, ni le manifeste en escalier.
  - metier 7.1 · https://www.bauwerk.de/en : Apport métier : dire l'état de chaque chantier (gros œuvre, clos et couvert) plutôt que « maison terminée ». Ni les capitales géantes sur ville, ni la phrase géante au défilement.
- **d13 Une question à la fois** · étalon https://residences.loamhouse.com.au/
  - signature 7.6 · https://residences.loamhouse.com.au/ : Principe repris : un formulaire court comme accueil, une question à la fois, et le numéro d'un interlocuteur nommé dessous. Ni la photo assombrie en fond, ni la carte vitrée, ni la colonne titre à gauche et carte à droite, ni le serif romain-italique des chapitres.
  - signature 7.8 · https://www.cover.build : Principe repris : un champ qui s'écrit seul, lettre par lettre, pour montrer ce qu'on demande. Ni l'étude de faisabilité, ni l'adresse complète (la commune suffit), ni le processus produit.
  - metier 7.4 · https://structureengineering.com.au/ : Apport métier : qualifier la demande dès la première question. Ni les étiquettes de navigation en mono, ni les profils architecte et chef de projet.
- **d14 Vous avez** · étalon https://montarville.ca/
  - signature 7.5 · https://montarville.ca/ : Principe repris : un aiguillage qui part de la situation du visiteur (« Vous êtes… ») et adapte la suite de la page. Ni le bloc de profils dans un écran partagé, ni les cartes numérotées empilées, ni le nom géant à point rouge, ni le noir pur.
  - signature 7.5 · https://unionconstruction.ca/ : Principe repris : un choix qui change le contenu sans quitter la page. Ni la liste de services à filets, ni le noir, ni le nom géant, ni l'image qui suit le curseur.
  - metier 6.89 · https://www.oakwrights.co.uk : Apport métier : des portes d'entrée par type de projet dès le premier écran. Ni le chêne éditorial, ni le parcours d'autoconstruction, ni les portes ouvertes.
- **d15 Ce qui ne se voit plus** · étalon https://www.cover.build
  - signature 7.8 · https://www.cover.build : Principe repris : une suite technique rendue lisible en un regard, un seul ouvrage mis en avant à la fois. Ni le panneau sombre arrondi d'étapes à ligne active, ni la photo à coins arrondis à droite, ni l'encart en vignette, ni le bouton + dedans-dehors, ni la maison préfabriquée.
  - signature 7.5 · https://derckx.nl/ : Principe repris : des étapes qui se succèdent avec une grande image chacune. Ni les étapes actives posées à côté de l'image (ici l'image s'intercale entre deux strates), ni le dièse en volume, ni le refrain de question, ni le noir et vert.
  - metier 7.0 · https://carpenteroak.com : Apport métier : montrer le chantier et la matière vaut mieux qu'un argumentaire. Ni la charpente primée, ni la brochure contre e-mail.

## Blocs pauvres du dossier

- `methode` (3 étapes sans durée) : mis en avant par d06, d13, d15 ; jamais en sujet de premier écran.
- `faq` (5 questions générales, aucune par segment) : mis en avant par d10, d13 ; jamais en sujet de premier écran.
- `equipe` (3 lignes sans photo) : mis en avant par d01, d11 ; jamais en sujet de premier écran.
- `zone` (4 entrées vagues, sans rayon) : mis en avant par d09, d14 ; jamais en sujet de premier écran.

## Segments non démontrables

- `cle-sur-porte` : aucun modèle de maison, aucun prix fixe ni offre clé sur porte publiés par le client. Segment principal d'aucune direction, absent des pitchs, des galeries et des navigations ; aucune structure prête n'est demandée.
- `patrimoine-haut-de-gamme` : pas de positionnement haut de gamme ni de villa d'architecte publié ; seule la « rénovation de grange ou bâtiments anciens » est citée (réalisation batiment-en-pierre, illustrative). Segment principal d'aucune direction, absent des pitchs, des galeries et des navigations ; aucune structure prête n'est demandée.

## Méthode

- Regard d'abord : planches des `desktop-haut` des 17 sites au seuil et planche des 18 photos candidates à l'ouverture (`IMAGERIE.md`).
- Familles de `familles.json` : les 15 étalons viennent de 8 familles ; les familles riches (P3·T3·S2·M2·I1, mot géant ; P4·T2·S1·M2·I5, récit) donnent chacune plusieurs directions, qui diffèrent toujours sur S et M, et chaque direction complète sa famille par une signature secondaire prise ailleurs ; les codes de chaque direction ont été choisis par un solveur (options plausibles par concept, contrainte « au plus un code commun parmi P, T, S, M », au moins 8 S, 4 claires, 4 sombres), solution de coût minimal retenue.
- Allocation des ressources (défaut principal de la v1 : 10 fonds clairs neutres, accent rouge-terre sur 6, mêmes trois photos partout, même sous-ligne) : 11 chantiers d'ouverture différents (2 au plus), accents répartis sur tout le cercle chromatique (3 directions au plus dans une plage de ±20°), 2 fonds clairs neutres, 15 h1 et 15 sous-titres distincts, consigne commune qui limite annexe-05 et neuf-01 à une vignette sur les autres accueils.
- Véracité : chaque cahier liste ses `donnees_consommees` (toutes résolues non nulles) ; consignes communes sur les 25 ans d'expérience du fondateur, le devis gratuit hors bouton, l'absence de délai, de lieu, d'année et de surface des réalisations, les légendes d'état des photos en cours et le voisinage des photos (aucune mise en page ni légende ne présente des photos de réalisations différentes comme un même chantier, une même maison ou un avant-après ; chacune porte alors le titre de sa réalisation), le statut des photos lu dans `actifs.json` (`phase`, jamais `avant`) et les longueurs cibles sans seuil de fiche.

## Limites

- Matière client mince : 9 réalisations sans commune, année, surface ni budget, aucun avis, aucun portrait, méthode en 3 étapes ; les directions s'appuient donc sur les photos, les inclus des services, les capacités enregistrées à la BCE et les engagements.
- `renov-energetique` n'a que 4 photos et aucune donnée énergétique : une seule direction en fait son segment principal (d10), sans rien promettre au-delà des trois inclus du service.
- Photos de téléphone : 29 seulement en grand format ; neuf-01 (d12) plafonne à 1200 px ; les photos d'intérieur restent en vignettes. Plusieurs ouvertures montrent un chantier en cours, légendé comme tel.
- Chantiers d'ouverture partagés (2 au plus) : salle-de-bain-sous-toiture (d01, d14) ; annexe-brique-foncee (d03, d08) ; maison-brique-baie-cintree (d12, d15) ; d13 n'a pas de photo d'ouverture (outil sur aplat, photo en encart après le premier choix).
- Avertissement restant de la matrice : [d03] photos/recadrages/annexe-02.webp est un chantier en cours présenté comme réalisation. Pour d03, la critique impose la ligne « Annexe en brique foncée » ouverte au chargement ; ses photos sont légendées « gros œuvre », jamais « terminée ».
- `fiche-metier.json` (copie de la v1) n'a ni `arborescence` ni `mots_min` : les types de pages intérieures (index, fiche, service, devis, entreprise, zone, 404) et leurs longueurs cibles (60 à 380 mots visibles) sont fixés par ce rôle ; à reprendre si le cadrage v2 les ajoute.

## Révision du tour 1

Correctifs assertionnés (`lot1.py` à `lot3.py`, aucun générateur relancé) ; les consignes de la critique sont recopiées dans `consignes_construction` et remplacent les anciennes qu'elles contredisent. Défaut dominant traité : neuf premiers écrans reprenaient le dispositif de leur étalon ; chaque `retenu` et `a_egaler` nomme désormais ce dispositif dans un « Ni … ».

- **d15** : coupe verticale en strates de terre (jauge de profondeur sans cote) au lieu du panneau d'étapes de cover.build ; ouverture sur neuf-04 (maison à baie cintrée) au lieu du chantier garage et piscine, aucune photo partagée avec d02. neuf-05, proposée par la critique, est floue dans actifs.json : neuf-04, du même chantier, la remplace.
- **d14** : phrase géante à trou « J'ai [une salle de bain à refaire]. », page recomposée dessous, sans écran partagé, panneau ni épinglage (doublon de d07 levé) ; codes P7·T3·S12·M6, verbe « compléter » ; framboise remplacé par lie-de-vin et rose pâle ; ouverture sur sanitaire-04.
- **d13** : aplat nuit, question en très grand, réponses en boutons pleine largeur, encart photo par type de travaux (photos nettes) ; plus de photo assombrie ni de carte vitrée ; h1 composé avec « Votre projet à Malonne, une question à la fois » ; pas de photo d'ouverture.
- **d08** : repères numérotés cerclés, traits de rappel et cartouche, en bleu de tirage, au lieu des cadres verts à poignées ; verbe « repérer » ; gris décoratif hors texte.
- **d04** : photo de l'annexe pleine largeur en haut, sans coins arrondis, nom DEPASSE sur un bandeau couleur de bardage (enseigne) avec accroche et bouton ; fond grège chaud (P2).
- **d01** : h1 en haut, liste des six services avec aperçu et colonne du numéro en quatre groupes dès le premier écran, liées à l'interaction ; numéro de fin en quatre lignes dans 100 vh.
- **d10** : dessin retracé à la main (sans détection de bords), fond ardoise, écran partagé titre et dessin, révélation de bas en haut rang par rang, sans canvas (S5, M2).
- **d06** : cinq aplats de teintes distinctes qui s'empilent en intercalaires (M1, verbe « empiler ») ; plus d'olive ni de coloration mot à mot ; « preuve » retiré partout, photos qui illustrent sans démontrer.
- **d09** : vrai triptyque à volets qui pivotent autour de leur charnière, titre au-dessus, fond aubergine (P5·T9·M2, verbe « ouvrir »).
- **d03** : la ligne active s'ouvre sur place et déroule une bande de ses photos ; fond gris pierre (P1), encre sans brun, lichen réservé au trait ; ligne « Annexe en brique foncée » ouverte au chargement (M1, verbe « écarter »).
- **d11** : bordereau imprimé sur papier de copie carbone, cases cochées et tampons violets portant des données KBO réelles ; h1 sur la présence d'Eric Depasse ; capacités enregistrées à part, après les services, sans lien de devis ; ni Doto ni cordeaux ni canvas.
- **d02** : ordre des photos = realisations[].photos, sans affirmation sur la publication ; légende « Piscine avec plage en dalles claires » ; garage-piscine-04 plafonnée à 600 px ; vignette de 320 px de la dernière étape au premier écran ; nouveau pitch de galerie.
- **d05, d07, d12** : verdict OK : consignes de la critique ajoutées à `consignes_construction` (et h1 de d05 accordé aux trois matières), concept inchangé.
- Toutes les directions reprises portent la consigne « bouton d'action visible sans défiler à 1440×900 et à 390×844 ».

## Révision du tour 2

Correctifs assertionnés (`lot-communs.py`, `lot-d15.py`, `lot-d08.py`, `lot-d09.py`, `lot-d13.py`, `lot-d13b.py`, `lot-d05.py` ; aucun générateur relancé). Ids inchangés. Matrice relancée : 0 FAIL.

- **d15** : la coupe suit enfin la profondeur réelle : au-dessus du trait de sol l'arche (neuf-04) puis les blocs (annexe-07, « sous le parement ») ; dessous la dalle et ses évacuations (garage-piscine-06), les fondations (garage-piscine-04, 600 px au plus) et les fouilles (garage-piscine-05). La consigne du tour 1 qui excluait le chantier garage et piscine est retirée (d02 garde sa séquence et son premier écran ; partager des photos en milieu de page est admis) ; la vignette « même réalisation » disparaît au profit d'une légende sujet + réalisation + statut sous chaque photo. h1 sans « près de Namur » ; pitch de galerie accordé aux photos ; jauge à cinq repères en mots.
- **d08** : statut lu dans `actifs.json` (`phase`) : « en cours » ou « fini », plus jamais « réalisé » d'après `photos[].avant` (les cinq photos de l'annexe en brique foncée sont en cours) ; `realisations[].photos[].avant` retiré des `donnees_consommees` ; repères d'annexe-06 précisés (portique rouge, mur en blocs, étai vert incliné, rangée courbe de blocs au sol).
- **d13** : les réponses deviennent une mosaïque de blocs pleins (4 + 3, deux colonnes à 390) sous le h1 et la question centrés, sans filet : la vignette ne se confond plus avec la liste de d01 ; progression en six segments ; accroche « Entreprise Depasse, entreprise générale » ; plus de bouton « Commencer ma demande » (les réponses sont l'action) ; pages index et zone accordées.
- **d09** : volets larges de la moitié du panneau central, articulés à la jonction (transform-origin right / left), entrouverts à 60° au chargement ; fond safran clair #E2B04A, texte et boutons aubergine (7,3:1) : `fond_percu` sature, P5 et accent (306°) inchangés, plus de doublon prune avec d14 ; pitch de galerie « trois photos de ce service » ; rattachement au service lu dans `actifs.json`.
- **d05** : segments `extension` puis `reno-globale` (`renov-energetique` reste couvert par d10, d04 et d07) ; sous-titre « Une annexe en brique, des marches en pierre bleue, un bardage en bois : choisissez une matière. » ; signature et capture réécrites avec le h1 exact et les trois tuiles annexe-03, exterieur-04, annexe-08. annexe-08, imposée par la critique, est marquée floue dans `actifs.json` : 480 px de large au plus, et la transition vers la fiche fond annexe-08 dans annexe-05 (consigne ajoutée).
- **toutes** : trois consignes communes de la critique (voisinage des photos, statut lu dans `actifs.json`, longueurs cibles sans seuil) remplacent ou complètent les consignes communes 4 à 6 des quinze cahiers ; les consignes propres des directions OK (d01, d03, d04, d06, d07, d10, d11, d12) sont recopiées dans leurs `consignes_construction`, concept inchangé ; la légende de fiche de d01 ne lit plus `avant`.
