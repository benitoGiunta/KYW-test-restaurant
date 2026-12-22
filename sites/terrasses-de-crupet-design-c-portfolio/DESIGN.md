---
version: alpha
name: Terrasses de Crupet — Carnet de village
description: Système visuel de la maquette KYW des Terrasses de Crupet, brasserie familiale au cœur du village de Crupet (Assesse). Papier pierre, vert de la banquette, cuivre des fauteuils.
colors:
  primary: "#1E4A47"
  on-primary: "#F4EFE7"
  primary-deep: "#12302E"
  secondary: "#9C4A24"
  on-secondary: "#FBF8F3"
  tertiary: "#ECAD84"
  neutral: "#F4EFE7"
  surface: "#FBF8F3"
  surface-stone: "#E6DED2"
  ink: "#1C2321"
  ink-muted: "#56605C"
  line: "#C9BFB0"
typography:
  base:
    display-xl:
      fontFamily: Source Serif 4
      fontSize: 2.625rem
      fontWeight: 400
      lineHeight: 1.04
      letterSpacing: -0.015em
    display-lg:
      fontFamily: Source Serif 4
      fontSize: 2.125rem
      fontWeight: 400
      lineHeight: 1.08
      letterSpacing: -0.01em
    headline-md:
      fontFamily: Source Serif 4
      fontSize: 1.6875rem
      fontWeight: 400
      lineHeight: 1.15
      letterSpacing: -0.005em
    headline-sm:
      fontFamily: Source Serif 4
      fontSize: 1.3125rem
      fontWeight: 600
      lineHeight: 1.25
    body-lg:
      fontFamily: Commissioner
      fontSize: 1.1875rem
      fontWeight: 350
      lineHeight: 1.55
    body-md:
      fontFamily: Commissioner
      fontSize: 1.0625rem
      fontWeight: 380
      lineHeight: 1.6
    label-caps:
      fontFamily: Commissioner
      fontSize: 0.8125rem
      fontWeight: 600
      lineHeight: 1.3
      letterSpacing: 0.12em
    price:
      fontFamily: Commissioner
      fontSize: 1.0625rem
      fontWeight: 500
      lineHeight: 1.4
      fontFeature: '"tnum" 1, "lnum" 1'
  wide:
    display-xl:
      fontFamily: Source Serif 4
      fontSize: 4.5rem
      fontWeight: 400
      lineHeight: 1
      letterSpacing: -0.02em
    display-lg:
      fontFamily: Source Serif 4
      fontSize: 3.1875rem
      fontWeight: 400
      lineHeight: 1.05
      letterSpacing: -0.015em
    headline-md:
      fontFamily: Source Serif 4
      fontSize: 2.25rem
      fontWeight: 400
      lineHeight: 1.12
      letterSpacing: -0.01em
    headline-sm:
      fontFamily: Source Serif 4
      fontSize: 1.5625rem
      fontWeight: 600
      lineHeight: 1.2
    body-lg:
      fontFamily: Commissioner
      fontSize: 1.3125rem
      fontWeight: 350
      lineHeight: 1.55
    body-md:
      fontFamily: Commissioner
      fontSize: 1.125rem
      fontWeight: 380
      lineHeight: 1.6
    label-caps:
      fontFamily: Commissioner
      fontSize: 0.875rem
      fontWeight: 600
      lineHeight: 1.3
      letterSpacing: 0.12em
    price:
      fontFamily: Commissioner
      fontSize: 1.125rem
      fontWeight: 500
      lineHeight: 1.4
      fontFeature: '"tnum" 1, "lnum" 1'
rounded:
  none: 0px
  sm: 2px
  md: 6px
  full: 999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 144px
  gutter: 16px
  measure: 34rem
  page: 82rem
motion:
  quick:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  settle:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  reveal:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.base.body-md}"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 24px
  stone-band:
    backgroundColor: "{colors.surface-stone}"
    textColor: "{colors.ink-muted}"
  note:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.base.label-caps}"
  green-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  green-band-accent:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.tertiary}"
  deep-band:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.tertiary}"
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.base.label-caps}"
    rounded: "{rounded.full}"
    padding: 14px 24px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-ghost:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: 13px 23px
  link-inline:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.base.price}"
  menu-rule:
    backgroundColor: "{colors.line}"
    height: 1px
---

# Les Terrasses de Crupet — Carnet de village

## Overview

Un carnet de brasserie tenu au cœur d'un village de pierre. Le site doit avoir la tenue d'une carte imprimée et la chaleur de la salle : murs en moellons, banquette vert sapin, fauteuils cuivre, bois clair. Rien de « luxe », rien de rustique de catalogue : une maison familiale, généreuse, où l'on partage des plats.

Trois idées guident chaque page :

1. **Le papier d'abord.** Le fond est un papier pierre chaud (`neutral`), le texte une encre presque noire teintée de vert (`ink`). Les photos réelles du lieu apportent la couleur.
2. **La salle en aplats.** Le vert de la banquette (`primary`) sert de grand aplat pour les moments forts (chalet d'hiver, réservation), jamais en petites touches.
3. **Le cuivre pour agir.** Le cuivre des fauteuils (`secondary`) est réservé à l'action : bouton Réserver, liens, focus clavier.

## Colors

- **Vert banquette (`primary`, #1E4A47)** : grands aplats, titres sur papier (8,6:1 sur `neutral`).
- **Vert de nuit (`primary-deep`, #12302E)** : pied de site et bandeau d'horaires.
- **Cuivre fauteuil (`secondary`, #9C4A24)** : bouton principal, liens, anneau de focus. 5,4:1 sur papier.
- **Cuivre clair (`tertiary`, #ECAD84)** : accent typographique uniquement sur les aplats verts (italiques des grands titres, filets).
- **Papier pierre (`neutral`, #F4EFE7)** et **surface (`surface`, #FBF8F3)** : fond de page, fond des cartes de menu.
- **Pierre (`surface-stone`, #E6DED2)** : bandeaux secondaires (notes, infos pratiques).
- **Encre (`ink`, #1C2321)** et **encre douce (`ink-muted`, #56605C)** : texte courant et métadonnées, AA sur papier et pierre.
- **Filet (`line`, #C9BFB0)** : séparateurs des lignes de carte, jamais porteur d'information seul.

## Typography

Deux familles, un contraste de structure net (serif de titrage + sans humaniste), d'après la méthode de couple « contraste de structure » :

- **Source Serif 4, coupe display (opsz 60)** pour les titres et les noms de rubrique : empattements fins, italique expressif pour une seule expression par titre (« au cœur du village »). Un seul fichier variable en graisse (400 à 600) et un italique 400.
- **Commissioner** (variable 300 à 700) pour le texte courant, l'interface, les prix en chiffres tabulaires (`price`, `tnum`).

Échelle : rapport 1,25 sur mobile (corps 17 px), 1,414 sur grand écran (corps 18 px). Les jetons `typography.base.*` sont les minimums (390 px), `typography.wide.*` les maximums (1440 px) ; le CSS interpole entre les deux avec `clamp()`. Mesure du texte courant plafonnée à `spacing.measure` (34rem, environ 65 caractères). Interlignage 1,6 pour le corps, 1 à 1,15 pour les titres. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

Chargement : trois fichiers WOFF2 auto-hébergés, sous-ensemble latin (environ 105 Ko au total), `font-display: swap`, préchargement du seul serif romain (titre du héros, candidat LCP texte) ; `font-size-adjust: from-font` pour stabiliser les replis Georgia et system-ui.

## Layout

Grille de 12 colonnes dans un conteneur `spacing.page` (82rem) avec une gouttière de `spacing.gutter` sur mobile. Sections espacées de `4xl` à `5xl` sur grand écran, `2xl` à `3xl` sur mobile. Le héros est en deux colonnes inégales (texte 5/12, photo 7/12) : les photos sources mesurent 1200 px au plus, elles ne sont jamais étirées sur toute la largeur d'un écran de 1440 px. Sur mobile, tout passe en une colonne, la photo du héros garde un ratio 4:5.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des aplats (papier, pierre, vert) et des photos. Seul le menu de navigation déroulé sur mobile reçoit un filet `line`.

## Shapes

Coins presque droits (`rounded.sm`) pour les photos et panneaux, à l'image des tables en bois et des cadres de la salle. Les boutons sont des pilules (`rounded.full`), écho des miroirs ronds de la salle : la seule forme courbe du système.

## Motion & Micro-interaction

Mouvement discret, au service de la lecture : `quick` pour les survols, `settle` pour l'ouverture du menu, `reveal` pour l'apparition des photos au défilement (opacité et léger glissement, animation liée au défilement, uniquement si le navigateur la gère). Tout est coupé avec `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Français de Belgique, phrases courtes, chaleureuses, sans superlatifs. On n'écrit que ce qui est sourcé : horaires, carte du 15 octobre avec ses prix, chalet d'hiver, cafés Delahaut, carte des vins avec références bio. Ce qui est inconnu (histoire, équipe, avis, parking) est dit « à confirmer », jamais inventé. Les prix sont accompagnés de la mention de leur date.

## Components

- **Bouton Réserver** (`button-primary`) : pilule cuivre, libellé en capitales espacées, passe au vert au survol.
- **Bouton secondaire** (`button-ghost`) : contour vert sur papier.
- **Ligne de carte** (`menu-row`, `menu-rule`) : nom du plat en serif, description en encre douce, prix aligné à droite en chiffres tabulaires, filet fin entre les lignes.
- **Bandeaux** (`green-band`, `green-band-accent`, `deep-band`, `stone-band`) : aplats pleine largeur pour le chalet, les horaires, les notes.
- **Note** (`note`) : petites capitales en encre douce pour les mentions « à confirmer » et la date de la carte.

## Do's and Don'ts

- **À faire** : laisser les vraies photos porter la couleur ; utiliser le cuivre uniquement pour ce qui se clique ; dater la carte ; garder un seul italique par titre.
- **À éviter** : dégradés, ombres, cuivre clair sur papier (contraste insuffisant), photos étirées au-delà de leur largeur d'origine, avis ou chiffres inventés, plus de deux familles de caractères.
