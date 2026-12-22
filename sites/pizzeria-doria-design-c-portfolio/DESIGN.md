---
version: alpha
name: Doria, la salle des coffres
description: Système visuel de la Pizzeria Doria (Malonne, Namur), pizzeria-trattoria installée depuis mai 2023 dans une ancienne banque restaurée. Acier des casiers, crème du liège, terracotta du mur, noir d'encre ; Bodoni italien pour la voix, grotesque Archivo pour le travail.
colors:
  primary: "#A23F1C"
  on-primary: "#FBF7F0"
  secondary: "#2E6447"
  tertiary: "#B8BDC1"
  neutral: "#5A6167"
  surface: "#F3EEE5"
  surface-raised: "#FBF7F0"
  on-surface: "#17181A"
  ink: "#17181A"
  on-ink: "#ECE6DA"
  ink-accent: "#E9875C"
  steel-deep: "#2A2D30"
  line: "#CFC7B8"
typography:
  display:
    fontFamily: Bodoni Moda
    fontSize: 8.5rem
    fontWeight: 500
    lineHeight: 0.88
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 3.25rem
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 2rem
    fontWeight: 500
    lineHeight: 1.15
  title:
    fontFamily: Bodoni Moda
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.2
  body-lg:
    fontFamily: Archivo
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Archivo
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
  label-plate:
    fontFamily: Archivo
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.14em
    fontVariation: "'wdth' 82"
  price:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1, 'lnum' 1"
  sm:
    display:
      fontFamily: Bodoni Moda
      fontSize: 3.5rem
      fontWeight: 500
      lineHeight: 0.95
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Bodoni Moda
      fontSize: 2.25rem
      fontWeight: 500
      lineHeight: 1.08
rounded:
  none: 0px
  sm: 2px
  md: 4px
  full: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  2xl: 4rem
  3xl: 6.5rem
  gutter: 1rem
  gutter-wide: 2.5rem
  measure: 62ch
  max: 88rem
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-transition:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-muted-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral}"
  card-coffre:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 1.5rem
  plate-label:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.ink}"
    typography: "{typography.label-plate}"
    rounded: "{rounded.sm}"
    padding: 0.25rem
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-plate}"
    rounded: "{rounded.sm}"
    padding: 1rem
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  link-inline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  tag-vert:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-plate}"
  band-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  band-ink-accent:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-accent}"
  band-steel:
    backgroundColor: "{colors.steel-deep}"
    textColor: "{colors.on-ink}"
  rule:
    backgroundColor: "{colors.line}"
    size: 1px
  price-cell:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
---

# Doria — la salle des coffres

## Overview

Le parti pris : **la banque devenue trattoria**. Depuis mai 2023, la Pizzeria Doria occupe une ancienne banque restaurée à Malonne, et l'on y dîne dans la « salle des coffres », entourée de casiers métalliques numérotés. Le site emprunte ce vocabulaire plutôt que celui, générique, de la pizzeria rustique : la carte devient un registre de coffres numérotés (« Coffre 05 — Pizzas »), les étiquettes ressemblent aux plaques gravées des casiers, les prix s'alignent comme dans un livre de comptes. La chaleur vient de la photo du lieu, du mur terracotta et du liège des bouchons (photo du client), jamais d'un décor pastiche italien.

Le ton est celui d'une maison de quartier tenue par Rocco et Luigi : précis, chaleureux, sans superlatif. Aucune donnée n'est inventée ; ce qui n'est pas vérifié est marqué « à confirmer ».

## Colors

Palette tirée des photos du client, pas d'un nuancier « Italie » :

- **Terracotta du mur (`primary`, #A23F1C)** : le mur orangé du cadre de bouchons, assombri pour tenir 4,5:1 sur la crème. Une seule action forte par écran (appeler, réserver).
- **Crème de liège (`surface`, #F3EEE5)** et **papier (`surface-raised`)** : fonds de lecture, chauds, jamais blanc pur.
- **Noir d'encre (`ink`, #17181A)** : texte et bandeaux de nuit ; les chaises noires de la salle.
- **Acier des casiers (`tertiary`, #B8BDC1)** et **acier profond (`steel-deep`)** : plaques, filets, bandeaux de la salle des coffres.
- **Vert basilic (`secondary`, #2E6447)** : rappel du filet vert-blanc-rouge du logo, réservé aux mentions végétales et « sans lactose sur demande ».
- **Terracotta clair (`ink-accent`)** : la seule couleur vive sur fond d'encre.
- **Gris d'archive (`neutral`)** : textes secondaires, 5:1 minimum sur crème.

## Typography

Deux familles, contraste d'époque et de structure (règle « une à deux familles ») :

- **Bodoni Moda** (variable, axe de taille optique) pour les moments : nom, titres, noms de plats phares. Bodoni a travaillé à Parme ; son didone à fort contraste évoque à la fois la gravure des billets de banque et l'imprimerie italienne. L'italique sert au nom « Doria », en écho au script du logo sans recourir à une cursive illisible.
- **Archivo** (variable, axes graisse et largeur) pour vivre avec le texte : corps 17 px minimum (18-19 px en introduction), interlignage 1,6, mesure plafonnée à 62ch. Sa largeur réduite (`wdth 82`) en capitales espacées fait les **plaques gravées** ; ses chiffres tabulaires alignent les prix.
- Échelle fluide par `clamp()` avec un maximum ≤ 2,5 fois le minimum ; tailles en `rem` ; `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- Polices auto-hébergées en WOFF2 (sous-ensemble latin, 190 Ko au total), `font-display: swap`, préchargement des deux fichiers visibles au-dessus de la ligne de flottaison, `font-size-adjust: from-font` pour stabiliser le repli.

## Layout

Grille éditoriale de 12 colonnes jusqu'à 88rem, gouttière 1rem en mobile, 2,5rem en large. Les sections alternent pleine largeur (photo de la salle, bandeau d'encre) et colonnes de lecture. La carte suit une grille de « coffres » : un index collant des 12 coffres (catégories) à gauche en large, en tête défilante en mobile. Échelle d'espacement en rem, rythme vertical généreux (6,5rem entre sections en large).

## Elevation & Depth

Pas d'ombres portées : la profondeur vient des aplats (crème, papier, acier, encre) et des filets d'un pixel, comme les jointures des casiers.

## Shapes

Angles quasi vifs (2px) : du métal, pas du plastique. Les seules formes rondes sont les « serrures », points de repère de 6px devant les numéros de coffre.

## Motion & Micro-interaction

Sobre. Retour d'état en 120ms (couleur, soulignement), transitions entre pages par fondu enchaîné natif (View Transitions inter-documents) seulement si l'utilisateur n'a pas demandé de réduire les animations. Aucun défilement automatique, aucune boucle, rien qui clignote.

## Voice & Content Strategy

- **Ton** : chaleureux, précis, familial. Pas de « meilleure pizza de Namur », pas de points d'exclamation.
- **Casse** : phrase normale partout ; capitales réservées aux plaques gravées (labels courts).
- **Terminologie** : « la salle des coffres », « la carte », « coffre » pour une catégorie de la carte ; « réserver » renvoie au téléphone.
- **Actions** : verbe + résultat (« Appeler le 081 44 44 08 », « Commander à emporter »).
- **Chiffres** : prix en euros à la française (« 9,50 € »), horaires « 18 h – 21 h 30 ». Toute donnée non vérifiée porte « à confirmer ».

## Components

- `page`, `page-muted-text` : fond crème, texte d'encre ou gris d'archive.
- `card-coffre` : bloc papier à filet fin, utilisé pour les catégories et les horaires.
- `plate-label` : plaque d'acier gravée (numéro de coffre, étiquette).
- `button-primary` : terracotta, texte crème, une seule fois par écran ; au survol, passe à l'encre.
- `link-inline` : terracotta souligné.
- `tag-vert` : mention végétale ou « sans lactose sur demande ».
- `band-ink`, `band-ink-accent`, `band-steel` : bandeaux pleine largeur.
- `rule` : filet de 1px, couleur `line`.
- `price-cell` : prix en chiffres tabulaires alignés à droite.

## Do's and Don'ts

- Do utiliser les vraies photos (salle des coffres, bouchons, plats) en premier ; signaler toute photo d'illustration.
- Do garder le contraste AA (4,5:1 pour le texte, 3:1 pour les indicateurs de focus).
- Do numéroter les catégories de la carte comme des coffres, dans l'ordre de la carte réelle.
- Don't inventer avis, notes, nombre de couverts ou services (parking, terrasse) : ils sont inconnus.
- Don't utiliser de drapeau italien en aplat, de nappe à carreaux ou de typographie cursive en texte courant.
- Don't plus d'une action terracotta par écran.
