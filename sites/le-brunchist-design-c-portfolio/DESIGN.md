---
version: alpha
name: Le Brunchist — Faïence du matin
description: Système visuel du site vitrine du Brunchist, café-brunch de la Place d'Armes à Namur. Crème de faïence, bleu de vaisselle ancienne, jaune d'œuf.
colors:
  primary: "#23407A"
  on-primary: "#FBF8F1"
  secondary: "#E9A42B"
  on-secondary: "#1C2433"
  tertiary: "#A63D24"
  on-tertiary: "#FBF8F1"
  neutral: "#F5EEDF"
  surface: "#F5EEDF"
  surface-raised: "#FBF8F1"
  surface-ink: "#1C2433"
  on-surface: "#1C2433"
  on-surface-muted: "#565D6C"
  on-surface-ink: "#F5EEDF"
  line: "#CFC2A6"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 7rem
    fontWeight: 560
    lineHeight: 0.92
    letterSpacing: -0.03em
    fontVariation: "'SOFT' 100, 'WONK' 1, 'opsz' 144"
  headline-lg:
    fontFamily: Fraunces
    fontSize: 4rem
    fontWeight: 520
    lineHeight: 1.02
    letterSpacing: -0.02em
    fontVariation: "'SOFT' 100, 'opsz' 120"
  headline-md:
    fontFamily: Fraunces
    fontSize: 2.5rem
    fontWeight: 520
    lineHeight: 1.1
    letterSpacing: -0.015em
    fontVariation: "'SOFT' 80, 'opsz' 72"
  headline-sm:
    fontFamily: Fraunces
    fontSize: 1.625rem
    fontWeight: 560
    lineHeight: 1.2
    letterSpacing: -0.005em
    fontVariation: "'SOFT' 60, 'opsz' 36"
  body-lg:
    fontFamily: Commissioner
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Commissioner
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Commissioner
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Commissioner
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Commissioner
    fontSize: 0.8125rem
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: 0.12em
  menu-item:
    fontFamily: Fraunces
    fontSize: 1.5rem
    fontWeight: 480
    lineHeight: 1.25
    fontVariation: "'SOFT' 100, 'opsz' 30"
  sm:
    display:
      fontFamily: Fraunces
      fontSize: 3.5rem
      fontWeight: 560
      lineHeight: 0.95
      letterSpacing: -0.025em
    headline-lg:
      fontFamily: Fraunces
      fontSize: 2.5rem
      fontWeight: 520
      lineHeight: 1.05
      letterSpacing: -0.015em
    headline-md:
      fontFamily: Fraunces
      fontSize: 1.875rem
      fontWeight: 520
      lineHeight: 1.12
rounded:
  none: 0px
  sm: 4px
  md: 10px
  lg: 24px
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter-sm: 16px
  gutter-lg: 40px
  measure: 66ch
  page-max: 1320px
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 520ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-change:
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
    textColor: "{colors.on-surface-muted}"
  card-menu:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 32px
  band-ink:
    backgroundColor: "{colors.surface-ink}"
    textColor: "{colors.on-surface-ink}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.surface-ink}"
    textColor: "{colors.on-surface-ink}"
  button-yolk:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 14px
  tag-to-confirm:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 4px
  hairline:
    backgroundColor: "{colors.line}"
    textColor: "{colors.on-surface}"
    height: 1px
  plate-rim:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
---

# Le Brunchist — Faïence du matin

## Overview

Le Brunchist est un café-brunch de quartier, au centre de Namur : cuisine locale et maison, cafés de spécialité, ambiance décontractée et cosy, vaisselle dépareillée de seconde main (selon la presse, à confirmer). Le site ne dispose d'**aucune photo** : il doit tenir par la typographie, la couleur et un seul motif dessiné à la main, **l'assiette de faïence** vue de dessus (cercles concentriques, bord festonné, frise bleue), qui ne se fait jamais passer pour une photo.

Ton recherché : une table du dimanche matin, chaleureuse et un peu malicieuse, jamais clinquante. Mise en page éditoriale, comme une carte de café imprimée : grands titres serif à l'encre bleue, texte courant clair, filets fins, beaucoup de crème.

## Colors

La palette vient de la vaisselle ancienne : crème de faïence, bleu de Delft, jaune d'œuf.

- **Bleu de vaisselle (#23407A) — `primary` :** couleur des titres, des liens et de l'action principale ; contraste 9:1 sur la crème.
- **Jaune d'œuf (#E9A42B) — `secondary` :** accent rare (pastille, soulignement du lien courant, bouton sur fond encre). Jamais pour du texte sur crème : uniquement en aplat avec texte encre.
- **Paprika (#A63D24) — `tertiary` :** réservé aux étiquettes « à confirmer » ; 5,6:1 sur la crème.
- **Crème de faïence (#F5EEDF) — `neutral`/`surface` :** fond de toutes les pages.
- **Porcelaine (#FBF8F1) — `surface-raised` :** cartes de la carte, encadrés.
- **Encre (#1C2433) — `on-surface`/`surface-ink` :** texte courant et bandeaux sombres (horaires, pied de page).
- **Gris ardoise (#565D6C) — `on-surface-muted` :** métadonnées, mentions ; 5,8:1 sur la crème.
- **Filet (#CFC2A6) — `line` :** séparateurs d'un pixel, jamais de texte.

## Typography

Appariement « chaleureux » serif + sans : **Fraunces** (serif « old style » variable, axes `opsz`, `SOFT`, `WONK`) pour les titres et les noms de plats, **Commissioner** (sans humaniste variable) pour le texte et l'interface. Contraste de structure net, deux familles seulement, deux fichiers variables WOFF2 en sous-ensemble latin.

- **Display / headlines :** Fraunces à grand `opsz` et `SOFT` élevé, des empattements ronds de pâtisserie ; `WONK` seulement sur le display.
- **Corps :** Commissioner 18 px (16 px minimum), interligne 1,6, mesure plafonnée à 66 caractères.
- **Labels :** Commissioner semi-gras ; les capitales espacées (`label-caps`) ne servent qu'aux sur-titres courts.
- **Noms de plats (`menu-item`) :** Fraunces 24 px, lus comme une carte manuscrite propre.
- Échelle : environ 1,25 sur mobile (groupe `sm`), 1,333 à 1,6 sur grand écran ; tailles fluides en `clamp()` en `rem` entre la valeur `sm` et la valeur de base, maximum ≤ 2,5 × minimum.

## Layout

Grille éditoriale fluide, largeur maximale 1320 px, gouttière 16 px sur mobile et 40 px sur grand écran. Échelle d'espacement de 8 px (demi-pas de 4 px). Les sections respirent : 64 à 128 px entre blocs. Le texte courant ne dépasse jamais 66 caractères. Compositions asymétriques (titre à gauche, détail à droite) ; une seule colonne sur mobile.

## Elevation & Depth

Pas d'ombres portées. La profondeur vient des aplats tonaux (crème → porcelaine → encre) et de filets d'un pixel. L'assiette dessinée est le seul objet « en volume », suggéré par ses anneaux concentriques.

## Shapes

Formes douces et rondes, comme la vaisselle : boutons en pilule (`full`), cartes à 10 px, étiquettes à 4 px. Le cercle est la forme signature (assiette, pastilles, puces de liste).

## Motion & Micro-interaction

Mouvement discret. Les retours d'état (survol, focus) arrivent en 140 ms. Les blocs entrent une seule fois en glissant légèrement (520 ms, décélération) via des animations liées au défilement, uniquement si `prefers-reduced-motion: no-preference` ; l'état final est l'état statique. Fondu croisé entre pages par les transitions de vue inter-documents (320 ms), lui aussi désactivé en mouvement réduit. L'assiette tourne très lentement au défilement, jamais en boucle autonome.

## Voice & Content Strategy

- **Ton :** chaleureux, simple, précis. Pas de superlatifs inventés, pas de points d'exclamation en série.
- **Capitalisation :** casse de phrase partout (titres, boutons, navigation).
- **Terminologie :** « la carte » (jamais « le menu » pour la liste des plats), « le café » pour le lieu, « brunch » sans majuscule.
- **Actions :** verbe + objet (« Appeler le café », « Voir la carte », « Itinéraire »).
- **Faits non vérifiés :** toujours suivis de l'étiquette « à confirmer ». Aucun prix inventé : « prix à confirmer ».
- **Nombres et heures :** format belge, `9 h 30 – 15 h 30`, numéros de téléphone en `+32 474 06 92 27`.

## Components

- **page** et **page-muted-text** : fond crème, texte encre ou ardoise.
- **card-menu** : encadré porcelaine, rayon 10 px, rubriques de la carte.
- **band-ink** : bandeau encre pour les horaires et l'appel à l'action final.
- **button-primary** / **button-yolk** : pilules ; bleu sur crème, jaune d'œuf sur fond encre.
- **tag-to-confirm** : étiquette paprika en capitales espacées.
- **hairline** : filet d'un pixel.
- **plate-rim** : l'assiette SVG, bleu de vaisselle sur crème.

## Do's and Don'ts

- Do garder deux familles de caractères et trois graisses au plus par page.
- Do maintenir un contraste AA (4,5:1) pour tout texte ; le jaune d'œuf n'est jamais une couleur de texte sur crème.
- Do marquer chaque fait incertain « à confirmer ».
- Don't imiter une photo (pas de faux bokeh, pas de dégradés photographiques).
- Don't utiliser d'ombres portées ni de dégradés décoratifs.
- Don't animer autre chose que `transform` et `opacity`.
