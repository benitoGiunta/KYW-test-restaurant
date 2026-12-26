# Directions de la collection : entreprise générale (v3)

Rôle 04, 2026-12-25, contrat v3 (`"version": "v3"`, règles R1 à R12 de `agents/portfolio-creation/REGLES-V3.md`). Client de référence : Entreprise Depasse (Malonne). 15 directions. Tableaux générés depuis `directions.json` par script (aucune ligne écrite à la main). Contrôle : `agents/portfolio-creation/outils/matrice-diversite.py` → **0 FAIL, 0 WARN** (`matrice-diversite.json`).

## Les directions

- **d01 · Numéro direct** : Le numéro en grand et tous les travaux listés, de la salle de bain au gros œuvre.
- **d02 · Cadres emboîtés** : Trois chantiers emboîtés qui s'ouvrent sur la liste des travaux de l'entreprise, du neuf aux abords.
- **d03 · Table des services** : Tous les services sur une page : on ouvre une ligne, ses photos de chantier apparaissent.
- **d04 · Le nom en façade** : Le nom de l'entreprise en enseigne sur une façade, et dessous tous ses métiers.
- **d05 · Ton sur ton** : Tous les services d'un coup d'œil, puis chaque réalisation dans la couleur de sa matière.
- **d06 · Aplats de métier** : Chaque famille de travaux sur sa grande couleur, dès l'ouverture, avec ses services écrits en grand.
- **d07 · Maison en coupe** : On touche une partie de la maison et on voit ce que l'entreprise y fait.
- **d08 · Du cliché au trait** : Tous les services à côté d'une vraie réalisation, dont chaque partie mène au service correspondant.
- **d09 · Triptyque** : Trois grandes photos côte à côte : construire, rénover, aménager, et les services de chacune.
- **d10 · Dedans, dehors** : Une porte d'entrée, avec de chaque côté les travaux de l'entreprise : dehors à gauche, dedans à droite.
- **d11 · Panneau de chantier** : Un panneau de chantier clair : les travaux de l'entreprise, puis chaque réalisation sur son propre panneau.
- **d12 · Bandes pleine largeur** : De grandes photos de chantiers, une par service, avec le nom du service en très grand.
- **d13 · Une question à la fois** : Décrire son projet en quelques réponses simples, dès la première page.
- **d14 · Vous avez** : On choisit sa situation, le site montre aussitôt le service qui y répond.
- **d15 · Ce qui ne se voit plus** : Fondations, dalle, maçonnerie : ce qu'on ne voit plus une fois la maison finie, et tous les services.

## Tableau de diversité

| id | nom | P | T | S | M | verbe | fond perçu | accent | type de héros | sujet | chantier d'ouverture | vignette (structure[0]) | segments | gamme | V | code_M | services (écran) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| d01 | Numéro direct | P3 | T5 | S2 | M4 | suivre | sombre | 8° | typo_seule | services | salle-de-bain-sous-toiture | ouverture : h1, sous-titre, liste des six services en trois groupes (libellés en marge), cadre photo collant, colonne du numéro (lien tel:) avec « Demander un devis » dessous (services à l'écran 1) | artisan-tous-travaux, reno-globale | G3 | V3 (+V2, V5) | M1 | 1 |
| d02 | Cadres emboîtés | P6 | T8 | S6 | M2 | s'emboîter | sature | 189° | photo_cadree | chantier | garage-et-piscine | ouverture : h1, sous-titre, deux boutons, trois cadres emboîtés (3 photos) | neuf-sur-plan, extension, reno-globale | G2 | V5 (+V2) | M2 | 2 |
| d03 | Table des services | P1 | T4 | S4 | M1 | écarter | clair_neutre | 69° | typo_seule | services | maison-brique-claire | ouverture : h1, sous-titre, deux boutons, table des six services en trois groupes, première ligne ouverte sur trois photos (services à l'écran 1) | reno-globale, neuf-sur-plan, extension, artisan-tous-travaux, renov-energetique | G2 | V5 (+V2) | M1 | 1 |
| d04 | Le nom en façade | P2 | T3 | S2 | M0 | poser | clair_chaud | 26° | nom_geant | manifeste | maison-brique-baie-cintree | ouverture : photo de la façade à baie cintrée et « Depasse » en enseigne (premier mot du h1) dans un bloc de 1200 px au plus, marges grège ; bandeau avec la suite du h1, sous-titre et deux boutons (1 image) | extension, neuf-sur-plan, renov-energetique | G2 | V2 (+V5) | M0 | 2 |
| d05 | Ton sur ton | P4 | T1 | S10 | M3 | teinter | clair_chaud | achromatique | photo_pleine | realisation | abords-pierre-bleue | ouverture : exterieur-04 bord à bord à gauche sur 66 % de la largeur et toute la hauteur sous l'en-tête ; à droite, colonne crème #F1EBE2 sur 34 % avec le h1, le sous-titre et les deux boutons (1 image) | extension, reno-globale, artisan-tous-travaux | G2 | V5 (+V2) | M1 | 2 |
| d06 | Aplats de métier | P6 | T1 | S7 | M1 | empiler | sombre | 158° | photo_cadree | chantier | longere-brique | ouverture = premier aplat, Rénover sur sapin : h1, sous-titre, deux noms de service liés, photo de la longère, bouton devis (1 image, services à l'écran 1) | reno-globale, artisan-tous-travaux, extension | G2 | V2 (+V3) | M1 | 1 |
| d07 | Maison en coupe | P6 | T2 | S9 | M4 | déplier | evolutif | 164° | schema | outil | batiment-en-pierre | ouverture : h1, sous-titre, coupe de la maison, panneau du service actif avec photo (1 image, services à l'écran 1) | reno-globale, artisan-tous-travaux, renov-energetique | G2 | V2 (+V5) | M1 | 1 |
| d08 | Du cliché au trait | P1 | T6 | S7 | M4 | décalquer | clair_neutre | achromatique | schema | realisation | annexe-bois-terrasse | ouverture épinglée (120 vh) : h1, sous-titre, deux boutons ; liste des six services en trois catégories à gauche, photo de l'annexe à droite qui devient trait, trois zones actives (1 image, services à l'écran 1) | neuf-sur-plan, extension, renov-energetique | G2 | V5 (+V2) | M2 | 1 |
| d09 | Triptyque | P5 | T9 | S8 | M2 | ouvrir | sature | 306° | objet | services | terrasse-gabions | ouverture : bande safran avec h1, sous-titre, deux boutons ; triptyque de trois volets avec les six services (3 images, services à l'écran 1) | artisan-tous-travaux, extension, reno-globale | G2 | V5 (+V2) | M2 | 1 |
| d10 | Dedans, dehors | P8 | T2 | S5 | M2 | basculer | sombre | 96° | outil | lieu | maison-brique-baie-cintree | ouverture « le seuil » : h1 sur une ligne, sous-titre, bouton devis ; Dehors et ses services à gauche, photo verticale de la porte au centre avec la bascule Dehors / Dedans dessous, Dedans et ses services à droite (1 image visible, services à l'écran 1) | extension, artisan-tous-travaux, reno-globale | G2 | V2 (+V5) | M1 | 1 |
| d11 | Panneau de chantier | P2 | T6 | S11 | M1 | ranger | clair_chaud | 258° | objet | manifeste | annexe-brique-foncee | ouverture : panneau posé sur sable (h1 en case d'en-tête, case Travaux avec les six services en trois groupes, photo, case bleu nuit du pied avec téléphone, e-mail, BCE) (1 image, services à l'écran 1) | renov-energetique, neuf-sur-plan, extension | G2 | V2 (+V3) | M1 | 1 |
| d12 | Bandes pleine largeur | P7 | T4 | S10 | M2 | agrandir | sature | 228° | photo_pleine | realisation | terrasse-gabions | ouverture : photo pleine de la terrasse, bloc bleu avec h1, sous-titre, deux boutons (1 image) | reno-globale, extension, neuf-sur-plan | G2 | V5 (+V2) | M1 | 2 |
| d13 | Une question à la fois | P3 | T2 | S12 | M3 | avancer | sombre | 43° | outil | outil | — | ouverture : progression, h1, question « Quels travaux ? », sept blocs de réponse (0 image) | renov-energetique, reno-globale, extension, neuf-sur-plan | G2 | V2 (+V3) | M1 | 2 |
| d14 | Vous avez | P7 | T3 | S12 | M6 | compléter | sature | 334° | outil | outil | salle-de-bain-sous-toiture | ouverture : un seul h1 (« Entreprise générale à Malonne : » sur sa ligne en 20 à 24 px, puis la phrase « j'ai une salle de bain à refaire » dont la fin change), six choix et Pause, photo et service correspondants, deux boutons (1 image) | artisan-tous-travaux, extension | G3 | V2 (+V3, V5) | M1 | 2 |
| d15 | Ce qui ne se voit plus | P3 | T1 | S1 | M2 | descendre | sombre | 205° | photo_pleine | chantier | garage-et-piscine | ouverture : photo pleine du mur en blocs en élévation, bandeau brun opaque dessous avec h1, sous-titre, deux boutons (1 image, aucun texte sur la photo) | neuf-sur-plan, extension | G2 | V2 (+V5) | M2 | 2 |

## Catégories de services (R1)

- **Construire** : services construction-neuve, extensions ; segments neuf-sur-plan, extension.
- **Rénover** : services renovation, toiture-facade ; segments reno-globale, renov-energetique.
- **Aménager** : services interieur, exterieur ; segments artisan-tous-travaux.
- Exception assumée : d10 range les mêmes six services en deux catégories du métier, Dehors (gros œuvre, extensions, toiture et façade, abords) et Dedans (transformations, intérieurs).

## Couverture segments × directions

| segment | démontrable | principal de | présent dans | montré (v3.segments_montres) |
| --- | --- | --- | --- | --- |
| reno-globale | oui | d03, d06, d07, d12 (4) | d01, d02, d03, d05, d06, d07, d09, d10, d12, d13 (10) | 15 |
| extension | oui | d04, d05, d10 (3) | d02, d03, d04, d05, d06, d08, d09, d10, d11, d12, d13, d14, d15 (13) | 15 |
| neuf-sur-plan | oui | d02, d08, d15 (3) | d02, d03, d04, d08, d11, d12, d13, d15 (8) | 15 |
| cle-sur-porte | non | — (0) | — (0) | 0 |
| patrimoine-haut-de-gamme | non | — (0) | — (0) | 0 |
| renov-energetique | oui | d11, d13 (2) | d03, d04, d07, d08, d11, d13 (6) | 4 |
| artisan-tous-travaux | oui | d01, d09, d14 (3) | d01, d03, d05, d06, d07, d09, d10, d14 (8) | 14 |

## Parcours × directions

| parcours | essentiel | principal de | secondaire de |
| --- | --- | --- | --- |
| V2 | oui | d04, d06, d07, d10, d11, d13, d14, d15 | d01, d02, d03, d05, d08, d09, d12 |
| V5 | oui | d02, d03, d05, d08, d09, d12 | d01, d04, d07, d10, d14, d15 |
| V1 | non | — | — |
| V6 | non | — | — |
| V3 | non | d01 | d06, d11, d13, d14 |
| V7 | non | — | — |
| V4 | non | — | — |

## Contrat v3 par direction

| id | services à l'écran | signature majeure (une fois) | procédés interactifs | segments montrés |
| --- | --- | --- | --- | --- |
| d01 | 1 | La colonne du numéro au premier écran, une seule fois. | survol ou focus d'une ligne de service | artisan-tous-travaux, reno-globale, neuf-sur-plan, extension |
| d02 | 2 | L'écartement des trois cadres entre le premier et le deuxième écran. | écartement des cadres au défilement ; séquence de chantier | neuf-sur-plan, reno-globale, extension, artisan-tous-travaux |
| d03 | 1 | La ligne ouverte de la table au premier écran. | ouverture d'une ligne de service | neuf-sur-plan, extension, reno-globale, artisan-tous-travaux |
| d04 | 2 | L'enseigne « Depasse » sur la façade (écran 1), une seule fois. |  | neuf-sur-plan, extension, reno-globale, artisan-tous-travaux |
| d05 | 2 | Les réalisations une à une, chacune dans la teinte de sa matière. | Précédent / Suivant des réalisations | extension, reno-globale, artisan-tous-travaux, neuf-sur-plan |
| d06 | 1 | Le recouvrement des trois aplats de catégorie, du premier écran au troisième aplat. | recouvrement des aplats au défilement | reno-globale, artisan-tous-travaux, neuf-sur-plan, extension |
| d07 | 1 | La coupe collante synchronisée avec la liste, au premier et au deuxième écran. | zone de la coupe ; défilement de la liste | reno-globale, artisan-tous-travaux, renov-energetique, neuf-sur-plan, extension |
| d08 | 1 | Le passage de la photo au trait au premier écran épinglé. | zone sur le trait ; passage photo vers trait au défilement | extension, renov-energetique, neuf-sur-plan, reno-globale |
| d09 | 1 | Le triptyque du premier écran. | élargissement d'un volet ; séquence de chantier | neuf-sur-plan, reno-globale, artisan-tous-travaux, extension |
| d10 | 1 | La bascule du seuil au premier écran. | bascule Dehors / Dedans | extension, artisan-tous-travaux, reno-globale, neuf-sur-plan |
| d11 | 1 | La section des réalisations : six panneaux de la grille de l'accueil, rangés en 3 × 2 (une seule fois). |  | neuf-sur-plan, extension, reno-globale, artisan-tous-travaux |
| d12 | 2 | La bande de service qui s'agrandit au centre de l'écran, dans la section des services. | agrandissement de la bande centrale | neuf-sur-plan, extension, reno-globale, artisan-tous-travaux, renov-energetique |
| d13 | 2 | Le questionnaire du premier écran. | réponse à une question | reno-globale, extension, neuf-sur-plan, artisan-tous-travaux |
| d14 | 2 | La phrase qui se complète seule au premier écran. | sélecteur de besoin à avance automatique | artisan-tous-travaux, extension, reno-globale, renov-energetique, neuf-sur-plan |
| d15 | 2 | Le panneau collant de la section des services. | panneau collant qui suit la lecture | neuf-sur-plan, extension, reno-globale, artisan-tous-travaux |

## Références par direction

- **d01** : https://unionconstruction.ca/ (7.5, signature, étalon) ; https://montarville.ca/ (7.5, signature) ; https://www.bauwerk.de/en (7.1, metier).
- **d02** : https://www.zzdp.nl/ (7.7, signature, étalon) ; https://www.havenconstructions.com.au/ (7.5, signature) ; https://www.bellevarde.com (7.4, metier).
- **d03** : https://bcgbuildingdesign.com.au/ (7.6, signature, étalon) ; https://www.cover.build (7.8, signature) ; https://www.bellevarde.com (7.4, metier).
- **d04** : https://www.constructiondesourdy.com/en/ (7.8, signature, étalon) ; https://www.havenconstructions.com.au/ (7.5, signature) ; https://www.pbn-renov.be/ (7.3, metier).
- **d05** : https://dinesen.com (7.5, signature, étalon) ; https://www.elicyon.com (7.5, signature) ; https://wood-base.nl/ (7.3, metier).
- **d06** : https://dwell.au/ (7.8, signature, étalon) ; https://www.zzdp.nl/ (7.7, signature) ; https://lpas.com/ (7.22, metier).
- **d07** : https://schaerholzbau.ch (7.65, signature, étalon) ; https://www.palaraiffeisen.ch/ (7.55, signature) ; https://stillform.homes/ (7.0, metier).
- **d08** : https://belgradearbor.rs/en (7.55, signature, étalon) ; https://builtenvirons.com.au/ (7.63, signature) ; https://www.parostec.gr/ (7.24, metier).
- **d09** : https://www.koto.design (7.56, signature, étalon) ; https://bcgbuildingdesign.com.au/ (7.6, signature) ; https://lpas.com/ (7.22, metier).
- **d10** : https://builtenvirons.com.au/ (7.63, signature, étalon) ; https://www.koto.design (7.56, signature) ; https://pda.archi/en (7.01, metier).
- **d11** : https://www.palaraiffeisen.ch/ (7.55, signature, étalon) ; https://unionconstruction.ca/ (7.5, signature) ; https://m3-pg.de/ (7.33, metier).
- **d12** : https://www.havenconstructions.com.au/ (7.5, signature, étalon) ; https://www.constructiondesourdy.com/en/ (7.8, signature) ; https://www.bauwerk.de/en (7.1, metier).
- **d13** : https://residences.loamhouse.com.au/ (7.6, signature, étalon) ; https://www.cover.build (7.8, signature) ; https://structureengineering.com.au/ (7.4, metier).
- **d14** : https://montarville.ca/ (7.5, signature, étalon) ; https://unionconstruction.ca/ (7.5, signature) ; https://www.oakwrights.co.uk (6.89, metier).
- **d15** : https://www.cover.build (7.8, signature, étalon) ; https://derckx.nl/ (7.5, signature) ; https://carpenteroak.com (7.0, metier).

Étalons distincts : 15 sur 15 (17 sites notés ≥ 7.5 dans la collecte).

## Origine v2 et reprises

- **d01 Numéro direct** : d01 v2 « Numéro direct » (jugé correct). Corrigé : cadre photo à côté de la liste et plus dessous (R4), services en trois groupes dès l'écran 1 (R1), texte réduit (R2), numéro jamais coupé (R9).
- **d02 Cadres emboîtés** : d02 v2 « Cadres emboîtés » (entrée jugée bonne, tout le site sur un seul cas). Corrigé : trois chantiers de trois catégories dans les cadres (R10), retombée sur la liste des services à l'écran 2 (R1), le cas unique réduit à une séquence (R5).
- **d03 Table des services** : Remplace d03 v2 « Index des réalisations » (jugé catastrophique : 6 images, 3 titres, cas illisibles). Garde S4 et la mécanique d'ouverture, mais sur les services (R1) et avec 3 images au plus (R2).
- **d04 Le nom en façade** : d04 v2 « Le nom en façade » (correct, tout sur l'annexe et le garage). Corrigé : ouverture sur une maison neuve, réalisations de quatre services (R10), suppression du titre de matières, liste des services à l'écran 2 (R1).
- **d05 Ton sur ton** : d05 v2 « Ton sur ton » (correct, credo trop énoncé). Corrigé : plus aucun titre de matière (R3), liste classique des services en catégories à l'écran 2 (R1), consigne de contraste de la critique v2 gardée.
- **d06 Aplats de métier** : Remplace d06 v2 « Cinq engagements » (moyen : sections indistinctes, noms de métiers pas assez imposants). Les engagements passent en une section ; les aplats portent les services (R1, R8).
- **d07 Maison en coupe** : d07 v2 « Maison en coupe » (le meilleur, référence positive). Gardé ; ajout de la liste des services synchronisée à côté de la coupe (R1, R4) et de la consigne de fond de la critique v2.
- **d08 Du cliché au trait** : Remplace d08 v2 « Calque annoté » (idée bonne, UX mauvaise). Suit la suggestion de Benito : la photo devient un schéma au défilement et les zones sont posées sur le schéma lui-même (R4), puis la légende des six services (R1).
- **d09 Triptyque** : d09 v2 « Triptyque » (moyen : grille 2×2, liste qui surligne, pages confuses). Corrigé : le triptyque porte les services (R1), séquence collante annotée (R5), aucun surlignage (R4).
- **d10 Dedans, dehors** : Remplace d10 v2 « L'enveloppe » (mauvais : libellés mécaniques, croquis, avant-après, site cru). Garde P8, S5 et la sérénité minérale ; nouvelle idée, services d'abord (R1), aucun croquis (R8, R11).
- **d11 Panneau de chantier** : Remplace d11 v2 « Fiche à filets » (catastrophique : texte répété, galerie et registre illisibles). Chaque information une fois (R2), services au centre (R1), ligne défilante et registre lisible (R7).
- **d12 Bandes pleine largeur** : Remplace d12 v2 « La façade s'ouvre » (catastrophique : dépliant sans intérêt, site cru). Garde P7 et S10 ; l'agrandissement sert désormais à révéler le contenu d'un service (R4), sections à plans distincts (R8).
- **d13 Une question à la fois** : d13 v2 « Une question à la fois » (non commenté). Gardé ; ajout de la liste des services à l'écran 2 (R1).
- **d14 Vous avez** : d14 v2 « Vous avez » (bon). Corrigé : la phrase avance seule toutes les 5 s (R4), liste des services à l'écran 2 (R1).
- **d15 Ce qui ne se voit plus** : d15 v2 « Ce qui ne se voit plus » (idée bonne, schémas naïfs). Gardé : le panneau de services collant (bonne mécanique) ; schémas remplacés par des photos réelles (R8), pages service allégées, déroulé en flux (R5).

## Blocs pauvres

- `methode` (3 étapes sans durée) : mis en avant par d02, d13, d15 (3), jamais en premier écran.
- `faq` (5 questions générales, aucune par segment) : mis en avant par d07, d13 (2), jamais en premier écran.
- `equipe` (3 lignes sans photo) : mis en avant par d01, d11 (2), jamais en premier écran.
- `zone` (4 entrées vagues, sans rayon) : mis en avant par d09, d14 (2), jamais en premier écran.

## Segments non démontrables

- `cle-sur-porte` : aucun modèle de maison, aucun prix fixe ni offre clé sur porte publiés par le client. Principal d'aucune direction, jamais mis en scène (ni pitch, ni galerie, ni navigation) ; aucune structure prête n'est demandée.
- `patrimoine-haut-de-gamme` : pas de positionnement haut de gamme ni de villa d'architecte publié ; seule la « rénovation de grange ou bâtiments anciens » est citée (réalisation batiment-en-pierre, illustrative). Principal d'aucune direction, jamais mis en scène (ni pitch, ni galerie, ni navigation) ; aucune structure prête n'est demandée.

## Révision tour 1 (critique du 25/12/2026)

Reprises appliquées par script de correctifs avec assertions (`R(id, chemin, ancien, nouveau)`), sans régénération ; consignes de la critique recopiées dans `consignes_construction` (préfixe « Critique tour 1 · ») des 15 directions, OK comprises.

| id | verdict | changement principal |
| --- | --- | --- |
| d10 | A_REPRENDRE | premier écran « le seuil » : une photo verticale (porte neuf-03), Dehors à gauche, Dedans à droite, bascule Dehors / Dedans qui change la photo et montre les lignes inclus ; plus d'élargissement au survol ni de mots sur la photo ; type de héros outil |
| d08 | A_REPRENDRE | services en liste à l'écran 1 à côté de la photo qui devient trait ; h1 et sous-titre neutres ; accent noir (achromatique) ; zones qui révèlent la partie en photo, le service et ses lignes inclus ; type de héros schéma |
| d06 | A_REPRENDRE | le premier écran est le premier aplat (Rénover, sapin, transformation-08) ; h1 sans credo ; 75 vh par aplat, 150 vh au total ; fond perçu sombre, sujet chantier |
| d15 | A_REPRENDRE | photo d'ouverture garage-piscine-07 (2000 px) ; bandeau brun opaque ; photos floues ou trop petites exclues ; une ligne dépliée à la fois |
| d05 | A_REPRENDRE | services sur une seule teinte ; la teinte passe aux réalisations, une à une avec Précédent / Suivant, texte sur étiquette crème |
| d11 | A_REPRENDRE | étalon frame-6 ; téléphone une fois ; réalisations en panneaux de la même grille, une à une ; panneau posé avec ombre sur sable ; verbe feuilleter, type de héros objet |
| d04 | A_REPRENDRE | un seul « Depasse », premier mot du h1 ; parallaxe supprimée (M0) ; bande bois des métiers avec leurs lignes inclus ; verbe poser |
| d09 | A_REPRENDRE | h1 « Entreprise générale à Malonne et dans le Brabant wallon », sous-titre sans mode d'emploi, catégories en libellés |
| d01 | A_REPRENDRE | numéro une seule fois (colonne = lien tel: et action principale), h1 56 px, lignes de 60 px, libellés en marge |
| d07 | OK | photo d'ouverture transformation-02 et image fixe à 0 % sur Rénovation et transformations ; consignes recopiées |

Tour 1. Codes changés : d04 M2 vers M0 (aucun mouvement) ; verbes d04 « poser », d10 « basculer », d11 « feuilleter ». Matrice vue changée : d06 (sombre, chantier), d08 (schema, achromatique), d10 (outil, maison-brique-baie-cintree, photo neuf-03), d11 (objet), d15 et d07 (photo d'ouverture). 
- Proximité relevée au tour 1 (levée au tour 2) : d05 et d11 montraient toutes deux les réalisations une à une avec Précédent / Suivant.

## Révision tour 2 (critique du 25/12/2026)

Même méthode : script de correctifs avec assertions sur `directions.json` (119 opérations). Chaque consigne qui remplace un choix modifie le champ concerné et supprime l'ancienne consigne (règle commune de la critique) ; les nouvelles consignes portent le préfixe « Critique tour 2 · ». Réserves des huit directions OK recopiées de la même façon (champs et consignes).

| id | verdict | changement principal |
| --- | --- | --- |
| d14 | A_REPRENDRE | un seul h1 : « Entreprise générale à Malonne : » en span de 20 à 24 px puis la phrase « j'ai une salle de bain à refaire » à 6 vw au plus, fin qui change dans le h1 sans aria-live ; sous-titre « Devis gratuit, clair et détaillé. » ; consigne « h1 court » supprimée ; nouveau pitch de galerie ; tout tient à 1366×768 |
| d01 | A_REPRENDRE | curseur pendant / après supprimé partout (sanitaire-05 et sanitaire-04 ne montrent pas le même ouvrage), sans remplacement ; plan crème à la section équipe ; survol du cadre seule interaction ; la consigne du numéro prime sur R2 (écrit dans les deux consignes) |
| d05 | A_REPRENDRE | premier écran neuf : exterieur-04 bord à bord sur 66 % et toute la hauteur, colonne crème #F1EBE2 sur 34 % avec h1 (56 px au plus) et boutons ; type de héros photo_pleine, fond clair_chaud ; réalisations teintées une à une gardées |
| d11 | A_REPRENDRE | réalisations en grille régulière de 3 × 2 panneaux à double filet (Photo 4:3, nom du chantier, service lié), sans texte de travaux ni Précédent / Suivant ; aucune interaction à l'accueil ; verbe « ranger » |
| d04 | A_REPRENDRE | signature majeure = l'enseigne « Depasse » (écran 1), la bande bois en écho : nom du service et resume sur une ligne, inclus sur les pages service ; bloc photo de 1200 px au plus ; photo de 55 vh au plus à 1366×768 ; relief (ombre, filets) |
| d12 | A_REPRENDRE | photos des bandes neuf-07, annexe-05, transformation-02, transformation-08, sanitaire-05 recadrée, terrasse-02 ; la bande agrandie ne révèle que le resume et le lien |
| d02 | A_REPRENDRE | cadre « Rénover » = transformation-02 partout (la grange en cours de transformation), ancienne consigne transformation-01 supprimée |
| d03, d06, d07, d08, d09, d10, d13, d15 | OK | sous-titres de d03 et d07 reportés dans premier_ecran ; d06 tailles du premier aplat ; d08 h1 pleine largeur de 36 px au plus ; d09 et d15 rôles de palette hérités de la v2 renommés ; d10 photo de 52 vh au plus ; d13 exception R2 écrite ; consignes 1366×768 |

Matrice vue après le tour 2 : d05 passe de photo_cadree / evolutif à photo_pleine / clair_chaud (accent achromatique gardé : boutons encre) ; d11 change de verbe (« ranger »). Valeurs à 3 (le plafond) : type de héros photo_pleine 3, outil 3 ; sujet de premier écran services 3, chantier 3, realisation 3, outil 3 ; fonds clair_neutre : 2 ; chaque chantier d'ouverture à 2 au plus.

## Méthode et limites

- Données : copie de `entreprise-generale-v2` (même client, mêmes évaluations et familles). Les directions v2 servent de base : palettes, typos et références des directions jugées correctes ou bonnes par Benito sont gardées ; concept, premier écran, structure, pages intérieures, composants, consignes et bloc `v3` sont réécrits pour R1 à R12. d03, d06, d08, d10, d11 et d12 sont de nouvelles idées (verdicts catastrophique, moyen ou mauvais en v2) ; leurs codes P, T, S, M sont conservés pour tenir la règle « un code commun au plus » déjà vérifiée en v2, avec un verbe de mouvement neuf.
- Pas de nouvelle lecture des planches-contact dans ce run : les références viennent des évaluations et des captures déjà vues pour v2 ; les principes repris des nouvelles directions (bcgbuildingdesign, belgradearbor, builtenvirons, palaraiffeisen, havenconstructions) sont tirés de leurs `composants_remarquables`.
- `fiche-metier.json` n'a ni `arborescence` ni `mots_min` (fiche copiée de v1) : les types de pages suivent le socle (`/services/`, `/services/[id]/`, `/realisations/`, `/realisations/[slug]/`, `/contact/`, `/404`) et les longueurs sont fixées par ce rôle (service 250 à 380 mots, fiche 220 à 350, index et contact 120 à 200, 404 30 à 60).
- Proximité relevée au premier tour : d07 (coupe générique en aplats) et d08 (photo réelle qui devient trait) ont toutes deux des zones qui mènent aux services ; d01 et d03 sont deux listes de services au premier écran (colonne du numéro et cadre collant contre table qui s'écarte).
- Photos : `services[].photo` est floue pour construction-neuve (neuf-05) et interieur (sanitaire-06) ; chaque cahier impose une photo nette du même service. Les réalisations n'ont ni commune ni année : rien n'est affiché à leur place.
