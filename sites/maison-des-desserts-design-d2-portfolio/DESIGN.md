---
version: alpha
name: Le Piqué — La Maison des Desserts
description: Système D2. Le mur rayé anthracite du salon, le lambris blanc, l'étiquette de papier piquée dans chaque pâtisserie, le vert de l'enseigne lumineuse.
colors:
  primary: "{colors.ref.mur-800}"
  secondary: "{colors.ref.papier-50}"
  tertiary: "{colors.ref.neon-300}"
  ref:
    mur-900: "oklch(21.5% 0.006 270)"
    mur-800: "oklch(25.5% 0.007 270)"
    mur-700: "oklch(29% 0.007 270)"
    ardoise-300: "oklch(87% 0.01 260)"
    papier-50: "oklch(98.5% 0.002 100)"
    lambris-100: "oklch(93% 0.004 100)"
    moulure-300: "oklch(80% 0.006 100)"
    encre-950: "oklch(19% 0.006 270)"
    encre-700: "oklch(40% 0.008 270)"
    enseigne-600: "oklch(40% 0.09 162)"
    neon-300: "oklch(80% 0.13 162)"
    or-300: "oklch(81.5% 0.071 73)"
    cacao-800: "oklch(28% 0.061 39)"
  sem:
    wall: "{colors.ref.mur-800}"
    wall-stripe: "{colors.ref.mur-700}"
    wall-deep: "{colors.ref.mur-900}"
    on-wall: "{colors.ref.papier-50}"
    on-wall-muted: "{colors.ref.ardoise-300}"
    panel: "{colors.ref.lambris-100}"
    sheet: "{colors.ref.papier-50}"
    on-panel: "{colors.ref.encre-950}"
    on-panel-muted: "{colors.ref.encre-700}"
    rule: "{colors.ref.moulure-300}"
    signal: "{colors.ref.neon-300}"
    signal-on-light: "{colors.ref.enseigne-600}"
    signature: "{colors.ref.or-300}"
    mass: "{colors.ref.cacao-800}"
typography:
  display-xl:
    fontFamily: Gloock
    fontSize: 96px
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Gloock
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.015em
  display-md:
    fontFamily: Gloock
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.01em
  title-sm:
    fontFamily: Gloock
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.2
  label:
    fontFamily: Arsenal SC
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.16em
  body:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: Work Sans
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  hairline: 1px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  frame: 20px
motion:
  pique:
    duration: 620ms
    delay: 80ms
    timingFunction: "cubic-bezier(0.2, 0.9, 0.25, 1.15)"
  hover:
    duration: 240ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.25, 1, 0.5, 1)"
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.25, 1, 0.5, 1)"
  page:
    duration: 320ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.65, 0, 0.35, 1)"
components:
  page-wall:
    backgroundColor: "{colors.sem.wall}"
    textColor: "{colors.sem.on-wall}"
  wall-stripe:
    backgroundColor: "{colors.sem.wall-stripe}"
  header:
    backgroundColor: "{colors.sem.wall-deep}"
    textColor: "{colors.sem.on-wall-muted}"
  moulure:
    backgroundColor: "{colors.sem.rule}"
  link-on-light:
    textColor: "{colors.sem.signal-on-light}"
  signature-figure:
    textColor: "{colors.sem.signature}"
    typography: "{typography.display-xl}"
  dome:
    backgroundColor: "{colors.sem.mass}"
  etiquette:
    backgroundColor: "{colors.sem.sheet}"
    textColor: "{colors.sem.on-panel}"
    typography: "{typography.display-md}"
    rounded: "{rounded.none}"
    padding: 24px
  etiquette-label:
    textColor: "{colors.sem.on-panel-muted}"
    typography: "{typography.label}"
  panel-lambris:
    backgroundColor: "{colors.sem.panel}"
    textColor: "{colors.sem.on-panel}"
    padding: 48px
  nav-link:
    textColor: "{colors.sem.on-wall}"
    typography: "{typography.label}"
  link-underline:
    textColor: "{colors.sem.signal}"
  price-tag:
    textColor: "{colors.sem.on-panel}"
    typography: "{typography.price}"
---

# Le Piqué

## Overview

La Maison des Desserts (Namur, rue Haute Marcelle 17) vue comme son propre salon : en haut le **mur tendu de rayures anthracite**, en bas le **lambris blanc à moulures**, et partout la petite **étiquette de papier blanc piquée de biais** dans les pâtisseries de la maison (photos 07, 08, 09, 10). L'étiquette est l'objet directeur : chaque page porte une seule grande étiquette (son titre), piquée à −7°, et la vitrine de l'accueil étiquette ses pièces comme un comptoir. Le vert de l'enseigne lumineuse de la façade n'est qu'un signal (filet, soulignement, focus), jamais une surface.

Philosophie de DA complète : mouvement « Le Piqué » (dossier de travail D2, `philosophie-da.md` et `affiche-concept.png`).

## Colors

Palette extraite des photos (colorgram, 7 teintes par image) : anthracite du mur rayé (04, 07 : L 19 à 31 %, chroma ≈ 0,006), blanc du lambris et du carton (04 : L 88 %), vert de l'enseigne (02, recadrée : verre profond et lueur menthe), or pâle du logo (19 : `#dfbc90`), cacao des entremets (07 : L 28 %, chroma 0,06).

Trois approches comparées : **A. Vitrine du soir** (mur 60, papier 30, signal 10), **B. Lambris** (blanc 60, anthracite 30, caramel 10 : trop proche d'une boulangerie générique), **C. Comptoir caramel** (fond chaud crème et terre : exactement le gabarit « éditorial calme » à éviter). **Choix : A**, parce que les photos de pâtisserie sont prises sur fond anthracite et se fondent dans le mur, et que le salon réel est anthracite et blanc.

Répartition 60-30-10 : 60 % mur (`sem.wall` et rayure), 30 % papier et lambris (étiquettes, feuilles de carte, panneaux), 10 % signal (vert néon sur mur, vert enseigne sur papier) et or (signature, logo seulement).

Graphe de jetons : `ref.*` (valeurs oklch) → `sem.*` (rôles) → composants. Les composants ne consomment que `sem.*`.

Contrastes APCA mesurés (texte / fond) : papier sur mur Lc −102 ; ardoise-300 sur mur Lc −78 (−76 sur la rayure claire) (texte secondaire, ≥ 75) ; encre-950 sur lambris Lc 91 ; encre-700 sur papier Lc 88 ; enseigne-600 sur papier Lc 86, sur lambris Lc 76 ; néon sur mur Lc −68 (réservé aux filets, focus et textes ≥ 24 px) ; or sur mur Lc −67 (logo et grands chiffres seulement).

## Typography

- **Gloock** (display, une seule graisse) : noms, titres d'étiquette, grands chiffres. Choisi pour ses empattements tranchants proches du lettrage du logo, sans l'italique décoratif. Pas de mot isolé en italique ou en couleur.
- **Arsenal SC** (petites capitales, espacées +0,16 em) : tout ce qui est imprimé sur une étiquette (rubriques, horaires, navigation).
- **Work Sans** 400 / 700 (texte et prix, chiffres tabulaires) : lecture longue, x-height généreuse, 18 px, interlignage 1,6, mesure ≤ 64 ch.
- Échelle à contraste extrême (96 / 56 / 34 / 22 / 18 / 15), fluide via `clamp()`. Polices auto-hébergées en woff2 sous-ensemble (≈ 107 Ko au total), `font-display: swap`.

## Layout

Grille pleine largeur de 8 colonnes sans gouttière sur desktop (4 sur mobile) ; chaque colonne est une rayure du mur. Les blocs s'alignent sur les frontières de rayures ; l'étiquette mord toujours sur une frontière. Les zones de lecture passent sur le lambris : panneaux clairs encadrés d'une moulure (filet inset à 20 px).

## Elevation & Depth

Aucune ombre décorative, sauf l'étiquette : une ombre portée courte, comme un carton qui se détache du gâteau. Profondeur par superposition (étiquette > photo > mur).

## Shapes

Angles vifs partout (rayon 0). Les moulures sont des filets de 1 px. La seule forme oblique est l'étiquette, toujours au même angle (−7°, −10° pour les petites).

## Motion & Micro-interaction

Pondération Jakub (principal) · Jhey (secondaire) · Emil (navigation et éléments fréquents). Filtre de fréquence : l'étiquette du titre se « pique » une fois par page (rare : 620 ms, léger dépassement) ; survols (fréquents) en 240 ms sans rebond ; appui à 0,97 en 120 ms ; navigation clavier jamais animée. Survol signé : soulignement vert qui se trace de gauche à droite sur les liens, étiquette qui se redresse sur les pièces de vitrine, image qui avance de 3 % dans son cadre. `@view-transition` multipage avec noms partagés (`logo`, `etiquette`). Tout est dans `prefers-reduced-motion: no-preference` ; aucun contenu ne dépend d'une animation pour être visible.

## Voice & Content Strategy

Phrases courtes, concrètes, au présent. Uniquement les faits de la maison (carte, prix, horaires, adresse, histoire). Ce qui n'est pas connu est omis ou dit simplement (« Prix affiché au comptoir »).

## Components

- **Étiquette** : carton papier, encre, petite capitale en tête, nom en Gloock, filet en pied ; ombre courte ; −7°.
- **Panneau lambris** : fond lambris, moulure inset, contenu en encre.
- **Ligne de carte** : nom (Work Sans 700) + description (Work Sans 400, encre-700), prix aligné à droite en chiffres tabulaires.
- **Lien** : texte papier ou encre, soulignement vert tracé au survol et au focus.

## Do's and Don'ts

- Do : une seule grande étiquette par page ; le vert seulement en filet ; photos réelles sur le mur.
- Don't : cartes à coins arrondis en grille, dégradés décoratifs, fond crème, mot en italique décoratif, emoji, animations en boucle.
