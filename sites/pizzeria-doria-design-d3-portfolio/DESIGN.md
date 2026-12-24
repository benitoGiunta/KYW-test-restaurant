---
version: alpha
name: Doria — Le mur des coffres
description: Système visuel de la Pizzeria Doria (Malonne), tiré du mur de casiers de la salle des coffres de l'ancienne banque.
colors:
  primary: "#232120"
  on-primary: "#ECEBE7"
  secondary: "#36312C"
  on-secondary: "#ECEBE7"
  tertiary: "#97462A"
  on-tertiary: "#FFFFFF"
  tertiary-strong: "#7A3A22"
  neutral: "#DCDCD7"
  surface: "#DCDCD7"
  surface-raised: "#ECEBE7"
  surface-drawer: "#C3C2BB"
  on-surface: "#232120"
  on-surface-muted: "#55524D"
  wood: "#6E5032"
  wood-light: "#D9B98E"
  joint: "#A9A79F"
typography:
  headline-display:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.02em
    fontVariation: "'wdth' 122"
  headline-lg:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 780
    lineHeight: 1.02
    letterSpacing: -0.015em
    fontVariation: "'wdth' 118"
  headline-md:
    fontFamily: Archivo
    fontSize: 30px
    fontWeight: 740
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  body-lg:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  body-md:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  body-sm:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 96"
  label-plate:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: 0.04em
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 112"
  price:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 100"
rounded:
  none: 0px
spacing:
  joint: 2px
  xs: 8px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  xxl: 96px
  gutter: 20px
  measure: 64ch
  max: 1320px
motion:
  state-change:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 420ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  drawer-press:
    duration: 120ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.none}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.tertiary-strong}"
    textColor: "{colors.on-tertiary}"
  button-quiet:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 14px
  drawer:
    backgroundColor: "{colors.surface-drawer}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    typography: "{typography.label-plate}"
  drawer-open:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.wood-light}"
  band-dark:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  plate:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.wood}"
    typography: "{typography.label-plate}"
---

# Doria — Le mur des coffres

## Overview

### Implementation principles (issus de `da/directions.md`, direction A retenue)

- **Objet directeur** : le mur de casiers de la salle des coffres (`photos/01-salle-des-coffres.jpg`). Toute décision visuelle en découle ; ce qui n'en découle pas est refusé (pas de tricolore, pas de script hors logo, pas d'ornement numéroté sans fonction).
- **Typographie** : une famille, Archivo variable. Titres élargis (largeur 112 à 122, graisse 740 à 800), comme le lettrage gravé d'une banque. Texte en largeur 100. Numéros de casier et prix en chiffres tabulaires. Aucun italique, aucun serif.
- **Couleur** : fond acier clair, encre anthracite, bandes sombres couleur de la paroi du fond (seul support du logo blanc), bois du plafond pour les plaques, terre cuite du mur orangé pour l'unique action principale.
- **Espacement** : grille orthogonale ; les éléments sont séparés par des joints de 2 px et des filets de 1 px, jamais par des boîtes flottantes ou des ombres.
- **Imagerie** : 4 vraies photos, deux ratios, un héros par page ; là où il n'y a pas de photo, la grille de casiers dessinée en CSS (substitut graphique).
- **Hiérarchie** : la plaque (numéro + nom) titre chaque rubrique de la carte ; « Appeler pour réserver » occupe toujours la même place (en-tête et fin de page).

### Personnalité

Une pizzeria familiale dans une banque. Le système joue la précision (alignements, chiffres tabulaires, angles droits) et la chaleur arrive par le bois, la terre cuite et les photos. Clair par défaut : le gris des casiers est clair ; le sombre est réservé aux bandes qui portent le logo et les suggestions.

### Direction photo (skill design-imagery-photography)

Inventaire (script hors dépôt, largeur max d'affichage = largeur native / 1,2) :

| Fichier | Natif | Max affiché | Sujet | Point focal | Usage |
|---|---|---|---|---|---|
| 01-salle-des-coffres | 640 × 800 | 533 px | Salle des coffres, casiers, deux tables | Table du premier plan et mur du fond (centre, 50 % / 55 %) | Héros accueil (4:5) ; appui « L'adresse » (4:5) |
| 02-plat-friture-poisson | 1440 × 945 | 1200 px | Friture calamars et gambas, salade | Gambas, centre (55 % / 45 %) | Appui « L'adresse », section cuisine (3:2) |
| 03-plat-carpaccio-roquette | 921 × 691 | 767 px | Roquette, tomates, copeaux, balsamique | Copeaux et tomates, centre (50 % / 45 %) | Appui carte, antipasti (3:2) ; appui accueil (3:2) |
| 04-decor-bouchons | 1800 × 2400 | 1500 px | Cadre de bouchons en losange, mur orangé | Centre du losange (50 % / 52 %) | Héros vins (4:5) |
| 05-logo-doria | 600 × 567 | 500 px | Logo blanc | — | En-tête (sur bande sombre), 150 px |
| 07 à 10 (stock) | — | — | Banque d'images | — | **Non utilisées** |

- **DA photo** : sujet = le lieu et les assiettes réelles, sans personne ; température chaude (lumière tungstène de la salle, mur orangé) ; contraste moyen ; profondeur moyenne ; composition centrée, frontale.
- **Ratios** : 4:5 (portrait : lieu, décor, héros) et 3:2 (paysage : assiettes). Rien d'autre.
- **Un héros par page** : accueil = 01 ; carte = grille de casiers-index (substitut graphique) ; vins = 04 ; l'adresse = plaque gravée « Fond de Malonne 66 » (substitut graphique) ; infos = tableau des horaires typographique (pas de photo).
- **Traitement commun** : `filter: saturate(.9) contrast(1.04)` pour rapprocher la lumière de cuisine (02, 03, inox froid) de la salle chaude ; angles droits ; filet intérieur 1 px anthracite à 14 % (bord de casier). Pas de duotone, pas de grain. Aucun texte posé sur photo (donc pas de voile nécessaire) ; légendes à côté ou dessous.
- **Affectation** : une photo au plus une fois par page ; 01 n'est héros que sur l'accueil.
- **Substitut graphique** : grille de casiers en CSS (faces acier, deux poignées, plaque numérotée, quelques casiers ouverts en anthracite, comme sur la photo).
- **Résolution** : aucune image affichée au-delà de sa largeur max (01 bornée à 520 px, 03 à 720 px).

## Colors

- **Acier clair (`neutral` / `surface`, #DCDCD7)** : fond de page, le gris des casiers.
- **Acier moyen (`surface-drawer`, #C3C2BB)** : face des casiers dessinés et de l'index de la carte.
- **Acier poli (`surface-raised`, #ECEBE7)** : plaques et zones de lecture longues (carte).
- **Anthracite (`primary`, #232120)** : encre ; 11,6:1 sur l'acier clair.
- **Paroi (`secondary`, #36312C)** : bandes sombres, en-tête, pied ; porte le logo blanc.
- **Bois (`wood`, #6E5032)** : numéros de plaque et filets chauds (5,3:1 sur acier clair) ; `wood-light` (#D9B98E) sur la paroi (6,9:1).
- **Terre cuite (`tertiary`, #97462A)** : l'action principale seulement ; blanc dessus 6,5:1.
- **Joint (`joint`, #A9A79F)** : filets et joints décoratifs uniquement, jamais pour du texte.

## Typography

Archivo variable auto-hébergée (`public/fonts/archivo-latin.woff2`, 90 Ko, axes largeur 62–125 et graisse 100–900), `font-display: swap`, préchargée. Tailles fluides par `clamp()` entre 390 et 1440 px ; les tokens donnent la valeur maximale.

- Display : 52 px (390) → 88 px (1440), largeur 122, graisse 800.
- Titre de section : 34 → 52 px, largeur 118.
- Titre de rubrique (plaque) : 24 → 30 px, largeur 112.
- Texte : 17 px, interligne 1,6, mesure 64 ch au plus ; chapô 18 → 20 px.
- Plaque et numéros : 14 px, graisse 650, chiffres tabulaires, interlettrage 0,04 em, casse normale (pas de capitales de surtitre).
- Prix : chiffres tabulaires alignés à droite, format « 9,50 € ».

## Layout

- Conteneur max 1320 px, gouttière 20 px (16 à 390 px). Grille à 12 colonnes à partir de 900 px.
- Rythme vertical par paliers `xl` (56) et `xxl` (96) entre sections ; les sections sont des bandes pleine largeur séparées par des filets, pas des cartes.
- Carte : index en grille de casiers (2 colonnes à 390, 4 à 900, 6 à 1200), puis rubriques en ledger (nom à gauche, prix à droite, ingrédients dessous), sur 2 colonnes à partir de 1100 px pour les rubriques longues.

## Elevation & Depth

Aucune ombre portée. La profondeur vient du contraste de surfaces (acier clair, acier moyen, paroi sombre) et des joints de 2 px, comme le mur de casiers. Un casier « ouvert » est un aplat anthracite.

## Shapes

Angles droits partout (`rounded.none`). Les poignées des casiers sont deux petits cercles de 6 px : seule forme ronde, réservée au dessin des casiers.

## Motion & Micro-interaction

- Casier de l'index : à la pression, `scale(0.97)` en 120 ms ; au survol (pointeur fin seulement), la face s'éclaircit en 160 ms.
- Boutons : `scale(0.97)` à la pression.
- Entrée des sections : aucune ; le contenu est visible sans JS. Seul le héros de l'accueil fait apparaître les casiers dessinés en cascade courte (420 ms au total), désactivée sous `prefers-reduced-motion`.

## Voice & Content Strategy

Phrases courtes, factuelles, au présent ; « vous ». Aucun fait qui n'est pas dans `donnees.json`. Ce qui manque est omis. Pas de note de méthode visible. Prix au format belge (« 9,50 € »).

## Components

- **Bouton principal** (`button-primary`) : terre cuite, texte blanc, angles droits ; « Appeler le 081 44 44 08 ».
- **Bouton discret** (`button-quiet`) : acier poli, filet anthracite.
- **Casier** (`drawer`) : face acier moyen, deux poignées, plaque numérotée ; lien vers une rubrique.
- **Casier ouvert** (`drawer-open`) : anthracite, texte bois clair ; état courant ou mise en avant.
- **Bande sombre** (`band-dark`) : paroi, texte acier poli ; en-tête, suggestions, pied.
- **Plaque** (`plate`) : numéro de casier + nom de rubrique.

## Do's and Don'ts

- Faire : aligner les prix en chiffres tabulaires ; une seule action terre cuite par écran ; légender les photos.
- Faire : utiliser la grille de casiers quand il n'y a pas de photo.
- Ne pas faire : tricolore décoratif, script en dehors du logo fourni, italique, surtitres en capitales, cartes arrondies avec ombre, photos de banque d'images, texte sur photo.
- Ne pas faire : agrandir 01 au-delà de 520 px de large, répéter une photo dans une page, mettre 01 en héros ailleurs que sur l'accueil.
