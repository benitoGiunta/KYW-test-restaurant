---
version: alpha
name: Wok de Jin · le comptoir de bacs
description: Buffet asiatique à volonté à Jambes. Le site se lit comme le comptoir de bacs inox qu'on longe avec son assiette.
colors:
  primary: "#B00710"
  on-primary: "#FFFFFF"
  jaune-bac: "#F2B705"
  on-jaune: "#141312"
  plafond: "#141312"
  on-plafond: "#F4F2EE"
  inox: "#E9ECEB"
  on-inox: "#141312"
  inox-rail: "#9EA5A4"
  inox-sombre: "#5E6564"
  primary-hover: "#8E050D"
typography:
  display-xl:
    fontFamily: Anton
    fontSize: 184px
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Anton
    fontSize: 72px
    fontWeight: 400
    lineHeight: 0.95
  display-md:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1
  title-md:
    fontFamily: Source Serif 4
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
  body-md:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Anton
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.06em
rounded:
  bac: 6px
  bouton: 4px
spacing:
  gouttiere: 8px
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  survol:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 560ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  transition-page:
    duration: 520ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  bouton-principal:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bouton-principal-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  bandeau-jaune:
    backgroundColor: "{colors.jaune-bac}"
    textColor: "{colors.on-jaune}"
  section-plafond:
    backgroundColor: "{colors.plafond}"
    textColor: "{colors.on-plafond}"
  section-inox:
    backgroundColor: "{colors.inox}"
    textColor: "{colors.on-inox}"
  etiquette-bac:
    backgroundColor: "{colors.plafond}"
    textColor: "{colors.on-plafond}"
    typography: "{typography.label}"
    rounded: "{rounded.bouton}"
    padding: 8px
  rail:
    backgroundColor: "{colors.inox-rail}"
    textColor: "{colors.plafond}"
    height: 10px
  rail-sombre:
    backgroundColor: "{colors.inox-sombre}"
    textColor: "{colors.on-plafond}"
  bac:
    rounded: "{rounded.bac}"
---

## Overview

Concept : *Chez Wok de Jin, tout est posé dans des bacs inox qu'on longe avec son assiette : le site se lit comme ce comptoir.* Objet directeur : les bacs gastronormes du buffet (photos `04-buffet-fruits-de-mer.jpg`, `05-buffet-homards-huitres.jpg`, `22-reveillon-sushis.jpg`, `07-buffet-sushis-tapis.jpg`). Direction choisie et directions rejetées : `DIRECTION.md`.

### Implementation principles
- **Typographie** : une voix d'affiche condensée (Anton) pour les noms, prix et étiquettes, comme la signalétique d'un comptoir et la masse noire du logo ; une voix de lecture à empattements (Source Serif 4) qui répond au script calligraphique du logo.
- **Couleur** : jaune des fonds de bac, rouge des housses (accent unique, réservé à l'action), noir du plafond, inox clair. Jamais de crème.
- **Espacement** : module de 8 px. Les bacs sont jointifs, séparés par une gouttière de 8 px, jamais flottants.
- **Images** : la nourriture dans son bac, vue plongeante, couleurs franches. Les photos du lieu montrent la salle rouge et la cuisine ouverte.
- **Hiérarchie** : prix et formules d'abord, contenu des bacs ensuite, le lieu après.

### Direction photo (design-imagery-photography)
- Sujet : aliments dans leur bac ou travaillés par le cuisinier ; salle vue en perspective. Pas de visages en gros plan (10 et 11 écartées).
- Température chaude (éclairage de comptoir), contraste moyen à fort, profondeur moyenne, composition plongeante centrée sur le bac.
- **Ratios du système = proportions des bacs GN posés dans le comptoir** (profondeur constante) : GN 1/1 paysage `53/32,5` (1,63), GN 1/2 portrait `26,5/32,5` (0,82), GN 1/3 portrait `17,6/32,5` (0,54). Un troisième format, la vue de salle `4/3`, sert aux photos du lieu.
- Traitement commun : aucun flou ni désaturation ; léger contraste (+6 %) et saturation (+4 %) uniformes ; grain inox de 4 % sur les fonds, jamais sur les plats.
- Un seul héros par page, `fetchpriority="high"`. Largeur affichée maximale = largeur native / 1,5 ; `srcset` jusqu'à la largeur native.

| Rang | Photo | Native | Affichage max | Emplacement | Note |
|---|---|---|---|---|---|
| 1 | 06-sashimi-saumon.jpg | 1440 | 960 px | Accueil, héros (bac GN 1/1) | meilleure photo : couleurs, netteté |
| 2 | 07-buffet-sushis-tapis.jpg | 1440 | 960 px | Buffet, héros | bacs de sushis vus en enfilade |
| 3 | 08-makis-crevette.jpg | 960 | 640 px | Accueil, comptoir (GN 1/2) ; buffet, bac « sushis » | |
| 4 | 12-salle-tables-rouges.jpg | 2048 | 1365 px | Maison, héros | lieu signature |
| 5 | 13-salle-large.jpg | 2048 | 1365 px | Accueil, dalle « salle » | |
| 6 | 22-reveillon-sushis.jpg | 1600 | 1066 px | Buffet, plan du comptoir | l'objet entier : bacs à fond jaune |
| 7 | 21-reveillon-roti-dinde.jpg | 1600 | 1066 px | Réveillon, héros | plats de fête du 31 |
| 8 | 02-chef-wok-flamme.jpg | 1170 | 780 px | Accueil, récit du wok | |
| 9 | 03-chef-teppanyaki.jpg | 1170 | 780 px | Maison, cuisine ouverte | |
| 10 | 01-desserts-macarons.jpg | 1170 | 780 px | Buffet, bac « desserts » (GN 1/2) | |
| 11 | 05-buffet-homards-huitres.jpg | 720 | 480 px | Buffet, bac « poissons et fruits de mer » (GN 1/2) | fond jaune du bac |
| — | 04-buffet-fruits-de-mer.jpg | 720 | — | **écartée** | doublon de 05, moins lisible en petit |
| 13 | 09-buffet-wok-ingredients.jpg | 720 | 480 px | Accueil, récit du wok ; buffet, bac « wok » | |
| 14 | 19-reveillon-desserts.jpg | 1600 | 1066 px | Réveillon | |
| 15 | 14-table-dressee.jpg | 2048 | 1365 px | Maison, grandes tablées | |
| 16 | 15-salle-de-jeux.jpg | 1440 | 960 px | Maison, salle de jeux | photo amateur, petit format |
| 17 | 17-salle-buffet.jpg | 1360 | 906 px | Infos, accès | |
| 18 | 20-reveillon-fruits-sapin.jpg | 900 | 600 px | Réveillon | |
| — | 18-cocktail-vert.jpg | 765 | — | **écartée** | floue, et aucun cocktail dans les formules |
| — | 10-tablee-fete-bonnets.jpg, 11-tablee-fete-detail.jpg | 960 | — | **écartées** | visages reconnaissables, qualité 3 |
| — | 16-logo.png | 512 | 44 px | en-tête, favicon, image OG | logo réel |

**Stratégie sans photo (R7)** : sans objet ici, le lieu a des photos de plats et de salle. Aucun picto agrandi en héros. Le plan d'accès est un dessin au trait de l'avenue seule.

## Colors

Palette relevée sur les photos (pipette, médiane des pixels saturés).
- **Jaune bac (#F2B705)** : fond des bacs, `05-buffet-homards-huitres.jpg` (#FAC400) et `22-reveillon-sushis.jpg` (#E4AE02). Fond du bandeau des prix et de la fin de page.
- **Rouge housse (#B00710)** : housses de chaises, `12-salle-tables-rouges.jpg` (#AE0508) et `14-table-dressee.jpg` (#AD0802). Accent unique : bouton principal, prix sur jaune, état actif. Blanc dessus : 7,6:1.
- **Plafond (#141312)** : plafond noir de `12-salle-tables-rouges.jpg` (#131312). Fond de l'ouverture, du pied et des scènes.
- **Inox (#E9ECEB)** : bacs et comptoir. Fond clair des sections de lecture.
- **Inox rail (#9EA5A4) et inox sombre (#5E6564)** : rails et filets du comptoir seulement, jamais en fond de section.

Trois fonds de section (plafond, jaune, inox) et un accent (rouge). Texte sur jaune : plafond (11,6:1). Rouge sur jaune réservé aux chiffres ≥ 48 px (4,2:1, grand texte).

## Typography

- **Anton** (voix d'affiche) : h1, chiffres de prix, étiquettes, en capitales pour les étiquettes (15 px, interlettrage 0,06 em).
- **Source Serif 4** (voix de lecture) 400 et 600 : corps 18 px (17 px à 390), titres de lecture 28 px.
- Échelle à 5 niveaux : 15 · 18 · 28 · 48–72 · affiche (184 px à 1440, une seule fois par page au plus).
- Polices auto-hébergées, sous-ensemble latin, woff2, `font-display: swap`, préchargées : 47 Ko au total.
- Mesure : 60 à 70 caractères. Chiffres tabulaires pour les prix et horaires.

## Layout

- Conteneur de 1 360 px, marges 40 px (20 px à 390).
- **Comptoir** : grille de colonnes en sixièmes de GN 1/1 ; une rangée a une profondeur constante, les bacs y prennent 1/1, 1/2 ou 1/3 de largeur, jointifs, gouttière 8 px.
- Sections de 96 à 160 px de haut et de bas. Changements de section dessinés par le rail inox (pas de filet systématique).

## Elevation & Depth

Le comptoir est enfoncé : ombre interne légère sous le rail, le bac soulevé au survol porte une ombre courte (0 10px 18px rgba(0,0,0,.28)). Aucune autre ombre.

## Shapes

Arrondi de 6 px pour les bacs (coin d'un bac embouti), 4 px pour boutons et étiquettes. Aucune pilule, aucun cercle hors logo.

## Motion & Micro-interaction

- **Entrée** : les bacs du héros se posent dans le comptoir l'un après l'autre (translateY 14 px → 0, opacité, 60 ms de décalage, 560 ms), puis le titre glisse en place.
- **Révélation au défilement (objet)** : le couvercle glisse. Une image de bac se découvre par un `clip-path` qui s'ouvre du haut vers le bas, liée au défilement (`animation-timeline: view()`), visible d'emblée sans prise en charge.
- **Interaction signature** : prendre un bac. Au survol ou au focus, le bac se soulève hors du rail (translateY −8 px + ombre) et son étiquette se redresse (rotation 0 → −2°).
- **Transition de page** : `@view-transition { navigation: auto }`, élément partagé `view-transition-name: titre-page` sur le h1 et `logo` sur le logo, 520 ms.
- **Survols** : tous les liens changent au moins deux propriétés (couleur + épaisseur ou longueur du soulignement, ou fond + translation), 200 ms, sous `@media (hover: hover)`.
- `prefers-reduced-motion: reduce` : aucune entrée, aucune révélation, aucune transition de page ; les survols gardent le changement de couleur seul.

## Voice & Content Strategy

Ton direct, familial, adressé au visiteur. Uniquement les faits de `donnees.json`. Ce qui manque est omis. Formats fr-BE : 16,80 €, 12 h – 14 h, 22 h 30. Aucune mention de source, de vérification ou de méthode. Pas de triade, pas de « pas X, mais Y », pas de slogan creux.

## Components

Composants du système de l'objet (R1), chacun présent sur chaque page :
1. **Bac** (`.bac`) : masque d'image aux proportions GN 1/1, 1/2 ou 1/3, arrondi 6 px, sans filet. Accueil (comptoir du héros), buffet (plan du comptoir), maison (espaces), réveillon (plats de fête), infos (photo d'accès).
2. **Comptoir** (`.comptoir`) : rangée jointive de bacs de profondeur constante. Accueil (héros), buffet (plan + grille des prix), maison (rangée des espaces), réveillon (plateau de fête), infos (grille des horaires en bacs).
3. **Rail** (`.rail`) : barre inox brossé de 10 px qui tient le comptoir et dessine les changements de section. Toutes les pages, au-dessus de chaque comptoir et sous l'en-tête.
4. **Étiquette de bac** (`.etiquette`) : étiquette noire à lettres condensées blanches, nom + prix. Accueil (formules), buffet (rubriques), maison (espaces), réveillon (conditions), infos (jours).
5. **Couvercle** : la révélation par `clip-path` et la transition de titre. Toutes les pages.

Autres : bouton principal (plein rouge, icône téléphone pour un appel), lien externe (flèche ↗ + texte « nouvel onglet » masqué), pied du restaurant (fond plafond).

## Do's and Don'ts

Socle D5 (d5.md), à tenir sur chaque page :
- **R1** Objet directeur en système : les 5 composants ci-dessus sur chaque page ; l'objet (bacs à fond jaune) visible en entier sur `22-reveillon-sushis.jpg` (page buffet).
- **R2** Pas de charpente commune : chaque page a son ouverture et une forme exclusive (plan de sections) ; accueil avec une scène pleine page (le comptoir du héros) ; au plus 2 sections photo/texte par page, jamais 2 de suite.
- **R3** Premier écran plein à 1440×900 : aucune zone vide > 200 px dans une colonne ; titre et bacs en surimpression.
- **R4** h1 de l'accueil = « Wok de Jin », le plus gros texte du premier écran, ≥ 88 px (184 px).
- **R5** Photos classées (tableau ci-dessus), affichage ≤ native / 1,5, srcset jusqu'à la native, aucun filet autour d'une photo, aucun héros répété.
- **R6** Le héros montre le produit : le bac de sashimi de saumon en couleur.
- **R7** Pas d'icône agrandie en héros ; 6 pictos au plus (téléphone, flèche externe, épingle).
- **R8** Deux voix (Anton / Source Serif 4) ; aucun texte de contenu sous 15 px ; contraste AA ; 5 niveaux ; un seul effet > 100 px par page ; un prix jamais plus grand que le nom de sa formule.
- **R9** Palette du lieu (fichiers cités) ; 3 fonds et 1 accent ; fonds qui alternent ; matière = inox brossé ; changements de section dessinés par le rail.
- **R10** Entrée, révélation (couvercle), signature (prendre un bac), transition avec élément partagé, survols à 2 propriétés partout, tout coupé en reduced-motion.
- **R11** Carte de moins de 15 lignes (buffet unique + formules) : une seule composition, sans sous-navigation.
- **R12** Tous les prix de donnees.json sur la ligne de leur formule.
- **R13** L'accueil nomme au moins 3 formules avec leur prix (étiquettes du comptoir).
- **R14** Rien d'affirmé sans valeur : pas de statut ouvert/fermé (jours fériés inconnus) ; réveillon affiché selon la date de build (deux états) ; aucune mention de source.
- **R15** Chaque fait à un seul endroit : horaires complets sur la page infos seulement, résumé d'une ligne dans le pied ; prix complets sur la page buffet ; fr-BE.
- **R16** Une action principale par écran (appeler pour réserver ; réserver en ligne pour le réveillon) ; numéro en très grand une seule fois (page infos) ; fin de page propre à chaque page ; en-tête sticky avec le logo réel ; liens externes signalés ; plan stylisé sur la page infos.
- **R17** Héros mobile composé à part (object-position explicite) : marque, image et bouton dans 390×844.
- **R18** h1 des pages intérieures dans les 500 premiers pixels.
- **R19** og:* + image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (+ Event du réveillon), 404 de marque, polices woff2 ≤ 60 Ko préchargées, AVIF/WebP.
- **R20** Relecture visuelle composant par composant à 1440 et 390 (CONTROLE.md).

Don'ts propres au concept : pas de cartes flottantes ni d'ombre portée hors bac soulevé ; pas d'idéogrammes décoratifs ; pas de rouge en fond de section ; pas de crème ; pas de numéros de section « 01 · ».

## Outils D5

| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **retenu** | « Wok de Jin » est court ; en Anton il tient bord à bord au-dessus du comptoir, comme une enseigne de self. |
| O2 Héros photo à fond perdu | écarté | aucune photo assez large (1 440 px au mieux pour un plat) ; le héros est un comptoir de bacs, pas une photo unique. |
| O3 Photo pleine largeur à mi-accueil | **retenu** | la salle large (13, 2 048 px) montre la grande salle rouge ; affichée ≤ 1 365 px sur fond plafond. |
| O4 Bandeau de chiffres réels | écarté | pas de note, d'année ni de distinction ; les seuls chiffres sont des prix, mieux servis par O6. |
| O5 Note et distinctions | écarté | aucune note dans donnees.json. |
| O6 Grille complète des tarifs | **retenu** | buffet à prix fixes : la grille services × formules devient un comptoir de bacs (page buffet) ; l'accueil n'en montre que les 3 prix du buffet seul (R15). |
| O7 Plats signatures en affiche | écarté | pas de plats chiffrés : le buffet est à prix unique. |
| O8 Horaires en image | **retenu** | deux services et un jour fermé : grille jours × services en bacs, mardi fermé, jour courant marqué ; pas de statut (jours fériés inconnus). |
| O9 Contraste d'échelle des titres | écarté | l'effet d'échelle est réservé au nom (accueil) et au numéro (infos). |
| O10 Pages intérieures côte à côte | **retenu** | page maison : h1 et chapeau à gauche, salle rouge (12) jusqu'au bord droit. |
| O11 Une section par espace | écarté sous sa forme | 4 espaces mais R2 limite les sections photo/texte : ils deviennent une seule rangée de bacs (carrousel). |
| O12 Index de carte enrichi | écarté | carte de moins de 15 lignes (R11). |
