---
version: alpha
name: Le D'Arville — Domaine
description: Catalogue de domaine image-first pour une table gastronomique dans une ferme du 19e siècle à Wierde (Namur).
colors:
  primary: "#1C1B19"
  on-primary: "#FFFFFF"
  accent: "#B8361A"
  on-accent: "#FFFFFF"
  accent-hover: "#9C2D15"
  accent-on-dark: "#F0592E"
  on-accent-on-dark: "#15211C"
  surface: "#FFFFFF"
  surface-alt: "#F1F1EE"
  on-surface: "#1C1B19"
  muted: "#5E5A54"
  rule: "#D9D6D0"
  pond: "#15211C"
  on-pond: "#E8E3DC"
  pond-muted: "#9AA59E"
typography:
  display:
    fontFamily: Archivo
    fontSize: 12.5rem
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  headline-lg:
    fontFamily: Archivo
    fontSize: 3.5rem
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.015em
    fontVariation: "'wdth' 118"
  headline-md:
    fontFamily: Archivo
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.005em
    fontVariation: "'wdth' 110"
  title:
    fontFamily: Source Serif 4
    fontSize: 1.3125rem
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: Source Serif 4
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Serif 4
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Archivo
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.09em
    fontVariation: "'wdth' 82"
  price:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
  sm:
    display:
      fontFamily: Archivo
      fontSize: 5rem
      fontWeight: 800
      lineHeight: 0.92
      letterSpacing: -0.02em
    headline-lg:
      fontFamily: Archivo
      fontSize: 2.25rem
      fontWeight: 800
      lineHeight: 1.02
rounded:
  none: 0px
  sm: 2px
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin-sm: 16px
  margin-lg: 48px
  measure: 64ch
  columns: 12
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  reveal:
    duration: 560ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-on-dark:
    backgroundColor: "{colors.accent-on-dark}"
    textColor: "{colors.on-accent-on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 16px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 16px
  header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  menu-row-meta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.body-md}"
  divider:
    backgroundColor: "{colors.rule}"
    height: 1px
  week-band:
    backgroundColor: "{colors.pond}"
    textColor: "{colors.on-pond}"
    typography: "{typography.label}"
  week-band-meta:
    backgroundColor: "{colors.pond}"
    textColor: "{colors.pond-muted}"
  inverse:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
---

# Le D'Arville — Domaine

## Overview

Un **catalogue de domaine** plutôt qu'un menu de restaurant compassé. Le D'Arville est une ferme du 19e siècle en briques,
une terrasse sous voile rouge, un étang, une prairie et une villa d'hôtes à 200 m. Le site se lit comme la fiche d'un lieu :
la photographie occupe le premier écran de chaque page et porte toute la couleur ; l'interface reste blanche, noire et
franche ; une grande grotesque élargie, très grasse, donne la voix d'une enseigne peinte. Les informations utiles
(prix, jours de service, distances) sont traitées comme du contenu de premier rang, pas reléguées en petits caractères.

Public : convives de la région namuroise et de Bruxelles, repas d'occasion, séminaires, nuitée à Barabas.
Émotion visée : généreux, campagnard, précis. Ni luxe feutré ni bistrot.

## Colors

Les photographies (2018, très saturées : brique, herbe, ciel, voile rouge) portent la couleur. L'interface est neutre.

- **Encre (#1C1B19)** : texte, titres, filets forts. Jamais de noir pur.
- **Blanc (#FFFFFF)** : canevas de toutes les pages. Pas de crème.
- **Pierre (#F1F1EE)** : fond alterné d'une section sur deux au plus.
- **Voile (#B8361A)** : le rouge de la voile de terrasse. **Réservé à l'action « Réserver » et à l'indicateur de page courante.** 5,9:1 sur blanc.
- **Étang (#15211C)** : surface sombre d'un seul bloc d'information par page (la semaine de service, le pied du site). Texte #E8E3DC (13:1).
- **Voile vive (#F0592E)** : variante de l'accent sur fond Étang uniquement (4,9:1), même rôle.
- **Gris taupe (#5E5A54)** : métadonnées et descriptions secondaires (6,9:1).

## Typography

Deux familles, rôles stricts (skill web-typography : « type for a moment » / « type to live with »).

- **Archivo** (variable, axes `wdth` 62–125 et `wght`) : titres en largeur 118–125 et graisse 800, comme une enseigne ;
  étiquettes en capitales **condensées** (`wdth` 82) avec interlettrage 0,09em ; prix en chiffres tabulaires.
- **Source Serif 4** (variable, axe `opsz`) : texte courant et descriptions de plats, 17 px minimum, interligne 1,6,
  mesure plafonnée à 64ch.
- Échelle fluide en `clamp()` avec maximum ≤ 2,5 × minimum (zoom 200 %). Six tailles au plus.
- `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. `font-size-adjust: from-font` sur le texte courant.
- Aucun mot isolé en italique ou en couleur dans un titre.

## Layout

Grille de 12 colonnes à 1440 px (marges 48 px, gouttière 24 px), une colonne à 390 px (marges 16 px).
Échelle d'espacement de base 8 px. Les sections respirent par grands intervalles (64 à 128 px) ; le contenu est groupé par
alignement et filets de 1 px, jamais par boîtes. Une asymétrie volontaire : texte sur 5 colonnes, photo sur 7, alternée.
La carte est une liste à deux colonnes de texte (nom + description, prix aligné à droite en chiffres tabulaires).

## Elevation & Depth

Plat. Aucune ombre portée. La profondeur vient de la photographie plein cadre et du contraste de surface
(blanc / Pierre / Étang). Le bandeau d'en-tête se détache par un filet inférieur quand la page défile.

## Shapes

Angles vifs. Boutons et champs : rayon 2 px (presque droit, comme une étiquette imprimée). Photos : rayon 0.
Le seul cercle est la pastille d'un service ouvert dans la grille de la semaine.

## Motion & Micro-interaction

Mouvement bref et utile. Retour d'état (survol, pression) en 150 ms ; pression d'un bouton : `scale(0.97)`.
Le menu mobile entre en 240 ms avec un léger glissement depuis son origine (le bouton), et sort plus vite (160 ms).
Les photos de section se dévoilent une seule fois à l'entrée dans l'écran (opacité + translation de 16 px, 560 ms,
courbe ease-out forte), seulement sous `prefers-reduced-motion: no-preference`. Rien ne boucle. On n'anime que
`opacity`, `transform` et `clip-path`.

## Voice & Content Strategy

- **Ton** : direct, concret, chaleureux. Pas d'exclamation, pas de superlatifs (« exceptionnel », « unique »).
- **Casse** : phrase normale pour titres et boutons ; capitales seulement pour les étiquettes courtes (interlettrées).
- **Terminologie** : « le D'Arville » (restaurant), « la villa Barabas » (chambres d'hôtes), « le domaine » (l'ensemble).
- **Actions** : verbe + objet (« Réserver une table », « Appeler le 081 46 23 65 », « Voir la carte »).
- **Données manquantes** : écrire « à confirmer » plutôt qu'inventer (heures d'ouverture, prix des desserts, menu Bon Plan).
- **Nombres** : prix « 30 € » (espace insécable), téléphone au format belge « 081 46 23 65 », dates « 26 avril ».

## Components

- **button-primary** : fond Voile, texte blanc, étiquette condensée, rayon 2 px, hauteur minimale 48 px. Un seul par écran.
- **button-secondary** : contour encre 1 px sur blanc.
- **header** : nom en Archivo élargie à gauche, navigation en étiquettes à droite, « Réserver » en bouton primaire.
  Page courante soulignée en Voile (2 px, contraste ≥ 3:1).
- **menu-row** : nom du plat (title), description (body-md, gris taupe), prix (price) aligné à droite, filet entre les lignes.
- **week-band** : grille 7 jours × 2 services (midi, soir) sur fond Étang ; pastille pleine = ouvert, tiret = fermé.

## Do's and Don'ts

- Do : laisser chaque premier écran à une photo réelle, recadrée avec un ratio fixe.
- Do : garder l'accent Voile pour l'action de réservation et la page courante uniquement.
- Do : marquer « à confirmer » toute donnée incertaine.
- Don't : cartes arrondies avec ombre, crème, terracotta, mot en italique de couleur.
- Don't : avis, citations ou chiffres inventés.
- Don't : animations en boucle, compteurs, parallaxe.
