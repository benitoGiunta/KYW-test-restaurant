---
version: alpha
name: Yayami Comptoir Noir
description: Système visuel du site vitrine Yayami Sushi (Namur). Encre noire absolue où les photos sur fond noir se fondent, rouge du logo réservé à l'action et aux numéros de la carte, une seule famille large (Archivo) jouée en largeur.
colors:
  primary: "#F1222A"
  on-primary: "#000000"
  primary-hover: "#FF4A50"
  surface: "#000000"
  surface-raised: "#111111"
  surface-line: "#2A2A2A"
  on-surface: "#EDEDED"
  on-surface-muted: "#A3A3A3"
  on-surface-faint: "#7A7A7A"
  focus: "#FFFFFF"
typography:
  display:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  headline-lg:
    fontFamily: Archivo
    fontSize: 48px
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: -0.015em
    fontVariation: "'wdth' 125"
  headline-md:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  body-lg:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
    fontVariation: "'wdth' 112"
  price:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
  number:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 75"
rounded:
  none: 0px
  sm: 2px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 16px
  measure: 62ch
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page-transition:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 52px
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: 12px
  menu-number:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.number}"
  chip-nav:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 12px
  menu-composition:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
  note-unconfirmed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-faint}"
    typography: "{typography.label-md}"
  divider:
    backgroundColor: "{colors.surface-line}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.focus}"
    size: 2px
---

# Yayami Comptoir Noir

## Overview

Un comptoir de sushi de quartier, rue de Bruxelles à Namur, qui vit surtout de l'emporter et de la livraison. Le site doit se lire comme une carte de comptoir sérieuse : rapide, nette, appétissante, sans folklore. Le thème sombre n'est pas un réflexe : il prolonge l'identité existante (logo blanc et rouge conçu pour fond sombre) et surtout les meilleures photos de la maison, shootées sur noir pur. La toile est donc `#000000` exact : les plats flottent sans cadre, la photo et la page ne font qu'un. C'est le geste mémorable du site.

## Colors

- **Rouge Yayami (#F1222A, primary)** : relevé dans le logo. Réservé à deux rôles : le fond des actions principales (Commander, Appeler) avec texte noir (contraste 5,0:1), et les numéros de plats de la carte. Jamais en aplat décoratif, jamais pour du texte courant.
- **Noir encre (#000000, surface)** : toile unique, identique au fond des photos.
- **Noir relevé (#111111)** : seulement pour les éléments interactifs groupés (chips de navigation de la carte).
- **Filet (#2A2A2A)** : séparateurs de lignes de la carte et des horaires.
- **Blanc papier (#EDEDED, on-surface)** : texte courant (18,6:1 sur noir). **Gris (#A3A3A3)** : compositions et métadonnées (8,6:1). **Gris faible (#7A7A7A)** : uniquement les mentions « à confirmer » de taille ≥ 14px (4,9:1).

## Typography

Une seule famille variable, **Archivo** (Google Fonts, axes `wdth` 62–125 et `wght` 100–900), jouée en largeur plutôt qu'en appariement : l'étendu (`wdth 125`) fait écho aux capitales larges du logo YAYAMI pour les titres ; la largeur normale porte le texte ; le condensé (`wdth 75`) donne aux numéros un air de ticket. Chiffres tabulaires (`tnum`) pour tous les prix, alignés à droite. Corps 17px minimum, mesure ≤ 62ch, interlignage 1,6. Échelle fluide par `clamp()` : display 48→88px, headline-lg 32→48px. Des libellés japonais de catégorie (握り, 巻き…) en **Zen Kaku Gothic New** chargée via le paramètre `text=` (quelques glyphes, quelques Ko) : ponctuation graphique, jamais porteuse de sens seule.

## Layout

Grille 12 colonnes, contenu max 1280px, gouttière latérale 16px mobile / 32px desktop. Rythme de sections `xl`/`xxl`. Les photos sur noir débordent leur colonne (pleine hauteur, pas de cadre) ; les photos sur fond clair (plateaux) ne sont utilisées qu'en petit format dans la carte. La carte est une liste à colonnes : numéro, nom + composition, prix ; navigation de catégories collante.

## Elevation & Depth

Aucune ombre. La profondeur vient de la photo (reflet du nigiri sur le noir) et des filets. Un seul calque flottant : la barre de navigation, noire à 85 % avec flou d'arrière-plan.

## Shapes

Angles quasi vifs (2px) pour les boutons, comme un ticket ; pilules uniquement pour les chips de catégorie. Pas de cartes arrondies.

## Motion & Micro-interaction

Peu et rapide. Pression des boutons `scale(0.97)` en 140ms ease-out fort. Transitions de page natives (View Transitions cross-document) en fondu court, le logo restant en place. Apparition des photos héro : fondu + léger glissement 420ms, une seule fois. Aucun mouvement au survol des lignes de la carte (surface à haute fréquence). Tout est coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy

- **Ton** : direct, concret, chaleureux sans superlatifs. Pas de « meilleurs sushis de Namur », pas d'histoire inventée.
- **Casse** : phrase (« Voir la carte »), jamais tout en capitales dans le texte ; les libellés en capitales passent par CSS.
- **Actions** : verbe + résultat (« Commander sur yayami.be », « Appeler le 081 34 37 89 »).
- **Chiffres** : prix « 4,50 € » (virgule, espace insécable avant €), heures « 12 h – 14 h ».
- **Inconnu** : écrire « à confirmer », jamais combler.

## Components

- **button-primary** : rouge, texte noir, 52px de haut, libellé en capitales espacées.
- **button-ghost** : noir, filet blanc 1px, mêmes dimensions.
- **menu-row** : numéro rouge condensé | nom (+ composition grise) | prix tabulaire aligné à droite, filet bas.
- **chip-nav** : pilule noir relevé, état actif souligné en rouge.

## Do's and Don'ts

- Do garder `#000000` exact derrière chaque photo sur fond noir.
- Do réserver le rouge aux actions et aux numéros.
- Don't poser du texte blanc sur le rouge (contraste insuffisant en petit corps).
- Don't utiliser les photos sur fond blanc en grand format.
- Don't ajouter d'ombres, de dégradés ni de cartes arrondies.
- Do maintenir AA partout et une cible tactile de 44px minimum.
