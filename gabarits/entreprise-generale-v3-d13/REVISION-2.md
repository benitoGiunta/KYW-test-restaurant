# Révision 2 · entreprise-generale-v3-d13 (26/12/2026)

Verdict calculé : A_REVISER, note stricte 6,25 (JURY-2.md). Preuves : sondes Playwright du scratchpad
(`entreprise-generale-v3-d13-rev2/mesure.mjs`, 1440×900, 1366×768, 1024×768, 390×844), greps dans `dist/`,
`qa/controle-revision.json`.

## Arbitrages
- **h1 du cahier contre F1 usabilité (n° 14)** : le cahier fixait un h1 exact (« Votre projet en quelques réponses : … ») ;
  le F1 l'emporte : h1 « Entreprise générale à Malonne » (insécables : jamais « entreprise / générale »), la question
  « Quels travaux ? » passe en sous-titre net (Manrope 600, 20,8 px contre 53 px pour le h1).
- **« Aucun appel primaire » (n° 14) contre « aucun “Demander un devis” au premier écran » (cahier)** : la correction écrite
  du critique demande titre, sous-titre, « Autre chose » neutre et un seul téléphone, pas de bouton ; les réponses en
  blocs pleins restent l'action principale, « Autre chose » perd son cadre ambre (filet neutre). Consigne du cahier gardée.
- **Envoi depuis le site (n° 15, F1 technique) : non fait.** La maquette est servie statiquement (Vercel sert `dist/` sans
  fonction) et le Formulaire du socle prépare un e-mail ; un envoi réel exigerait un service externe et une adresse de
  réception non fournie : ce serait une fonction inventée et une version maison d'un composant du socle (interdites par
  le rôle 06). Gardé : « La demande se termine par un e-mail prêt à envoyer », « Copier le message » et l'adresse
  (révision 1). Le formulaire de Contact est déjà la demande pas à pas complète. Un envoi réel (service de formulaire,
  adresse de réception) est à décider au niveau du socle, pour toute la collection.
- **« Déroulé propre à chaque service » (n° 16)** : le dossier n'a qu'une méthode commune (Échange, Devis, Chantier) ; pas
  de déroulé par service inventé. Ce qui est compris et les matériaux, eux, sont écrits par service (inclus + sujets des
  photos des chantiers liés).
- **R6 (déroulé sur la page service) contre n° 6 (trois pavés identiques répétés)** : le déroulé reste sur chaque page
  service, en une phrase dans la section d'appel (appel posé sur l'échange) ; les trois pavés ne restent qu'à l'accueil.

## Corrections
| n° | Niveau | Fait | Preuve |
| --- | --- | --- | --- |
| 1, 13 | F1 design | Fait. Héros : `terrasse-03` (terrasse dallée sous pergola, finie, nette, l_max 1500) au lieu d'`exterieur-08` ; vues par réponse : neuf-08 (menuiseries posées), terrasse-02 (fini) ; l'annexe en terre nue (annexe-03) retirée (Extensions retombe sur la vue par défaut : annexe-05, seule vue finie, est déjà la couverture de la rangée). Cadre carré fixe, `sizes` 50vw (largeur peinte). | 1440 : cadre 459×459, fichier 800w pour 734 px peints (avant 800 pour 1,87×) ; 1366 : 800w / 736 ; 390 : 480w / 357 (×2 DPR). |
| 2 | F1 contenu | Fait. Section « Un seul interlocuteur » et ses dix pavés retirés ; une phrase prouvée (BCE, capacités enregistrées depuis le 4 août 2010, du gros œuvre à la finition) dans l'appel de /services/. | `grep` dist : 0 « Un seul interlocuteur », 0 « Capacités entrepreneuriales ». |
| 3, 12 | F0 / F2 contenu | Fait. « Après un premier échange, chaque poste est chiffré à part. » (plus de « de + nom »). | `grep "poste de [voyelle]"` dist : 0. |
| 4 | F2 design | Fait. Netteté lue dans `actifs.json` brut (le chargeur ne garde pas le champ : le filtre « floue » ne filtrait rien) ; galeries d'une, deux ou quatre vues en 1 / 2 colonnes pleines, plafonnées à leur largeur_max. Annexe bois : tête = annexe-05 (finie) au lieu d'annexe-01 (floue), plus de vignette floue. Combles : aucune vue nette, plus de galerie. | 1440 : pierre 500/557 px (au lieu de deux vignettes à gauche), maison 4 × 557 (2 colonnes), sw = largeur. |
| 5, 18 | F2 design | Fait. Étapes en blocs serrés (min-height 55svh du composant écrasé : la règle de la révision 1 perdait en spécificité), texte en `--t-m`, cadre photo 1,35fr et 72svh ; « Élévation en blocs » et « Douche terminée » ont leur phrase (sujets des photos). Étapes floues retirées (maison : neuf-05). | garage 1440 : étapes 124/154/154 px (avant 495), cadre 640 px (avant 583) ; capture `sequence-1440.png`. |
| 6 | F2 design | Fait. Pavés « Échange, Devis, Chantier » retirés de /services/ et des six pages service (une phrase de déroulé dans l'appel) ; pavés BCE retirés. | `grep deroule` : pavés seulement sur l'accueil. |
| 7 | F2 contenu | Fait en partie. Les quatre photos des combles sont floues (actifs.json) : la tête est montrée petite (≤ 400 px) et le récit commence par ce qu'elle montre (palier, salle de bain) ; « parquet posé » est dit des autres pièces. Une vue nette des combles est à demander. | fiche combles : tête 400 px. |
| 8 | F3 contenu | Fait. Plus d'état après une étape « Avant travaux ». | `grep` : « Avant travaux</figcaption> ». |
| 9 | F3 design | Fait (n° 14). | 1440, 1366 : h1 sur 2 lignes « Entreprise générale / à Malonne ». |
| 10 | F3 design | Fait pour « Autre chose » en fin de fiche (texte crème, filet) ; grille « Avant d'envoyer » et horaires du pied non touchés (F3 hors budget). | — |
| 11 | F3 technique | Constat : 14 WARN page-pauvre (justifiés), le WARN contraste a disparu. | `qa/controle-revision.json`. |
| 14 | F1 usabilité | Fait (voir Arbitrages) ; un seul téléphone visible (celui de l'en-tête : la ligne « Ou par téléphone » de la demande est masquée). | téléphones dans `main` au premier écran : 0 ; plus grand texte non-h1 au premier écran : 20,8 px. |
| 15 | F1 technique | Non fait (voir Arbitrages). | — |
| 16 | F1 contenu | Fait. Chaque page service ouvre « Ce que comprend le service » : ce qui est compris (inclus) et les matériaux vus sur les chantiers liés (`PRESENTATIONS`, d13.ts), deux paragraphes propres au service. | 6 pages service avec `.presentation`. |
| 17 | F2 contenu | Fait. « Voir aussi : Extensions et annexes ». | grep : 0 « c’est aussi ». |
| 19 | F2 design | Fait. Cadre de la photo fixe (carré, `align-self: start`) ; scène, rappel, récapitulatif et copie alignés à gauche dès 1024. | hauteur du cadre en survolant les 7 réponses : 459 (1440), 385 (1024), une seule valeur. |
| 20 | F2 usabilité | Fait. Tête des pages service : bouton « Demander un devis » (pré-rempli) + lien « Voir les réalisations » (ancre de « Déjà réalisé »). | capture `service-1440.png`. |
| 21 | F2 design | Fait. Catégories en sous-grille (rangées alignées), nom de catégorie à 20-24 px sous un filet ambre (toujours sous le nom de service, R1). | /services/ : tops des cartes 497/911 dans les trois colonnes à 1440, 439/803 à 1024. |
| 22 | F2 contenu | Fait (n° 2) ; « Métiers enregistrés officiellement » retiré des pages service. | grep : 0. |
| 23 | F2 usabilité | Fait. 390 : réponses sur deux colonnes, photo sous le h1 (2:1) dans le premier écran ; filtres des réalisations en bande défilante (`min-width: 0` sur le fieldset). | 390 : réponses jusqu'à 679, « Voir les services » à 752 sur 844, 2 colonnes ; /realisations/ sw 390, filtres 95 px de haut. |
| 24 | F3 | « Ou de vive voix » passe en #474a55 sur crème ; nom d'en-tête et horaires non touchés. | — |
| 25 | F1 design (R8) | Fait par la structure : photos finies et nettes, plus de vignettes floues ni de grands blocs vides, relief léger (ombre portée sous la photo du héros et sous les réponses), pavés répétés retirés. Pas d'effet ajouté. | captures accueil 1440 / 390. |
| 26 | F2 design (R2) | Fait : un h1 + un sous-titre au premier écran, un téléphone, une image ; pages service sans pavés ni ligne administrative. | mesures ci-dessus. |

## Mots (page-pauvre)
Pages service : + deux paragraphes de présentation, − ligne BCE et trois pavés : aucune ne passe sous le seuil FAIL.
/services/ : la phrase de déroulé et la phrase BCE compensent le retrait des pavés (aucun FAIL page-pauvre).

## Contrôle
`controle-gabarit` (20 pages) : 0 FAIL, 16 WARN (page-pauvre 14, cliché « devis gratuit » des données, phrases copiées de
/services/ demandées par le cahier). `apercu.png` recopié (haut de l'accueil changé).
