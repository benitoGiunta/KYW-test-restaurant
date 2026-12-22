---
version: alpha
name: Escale en Vue — Carnet de terrasse
description: Système visuel du site vitrine d'Escale en Vue !, terrasse et restaurant saisonniers à Dave (Namur). Papier crème, trait olive du dessin de l'enseigne, trois codes couleur repris de l'affiche des horaires 2026.
colors:
  primary: "#4B5A23"
  on-primary: "#FCF9F2"
  secondary: "#A8431C"
  on-secondary: "#FCF9F2"
  tertiary: "#1F4D66"
  on-tertiary: "#FCF9F2"
  bottle: "#1F4A2C"
  neutral: "#F7F1E3"
  surface: "#FCF9F2"
  surface-sky: "#E4EEF2"
  on-surface: "#24271D"
  on-surface-muted: "#5E5A4C"
  outline: "#C9BFA6"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 4.75rem
    fontWeight: 560
    lineHeight: 1
    letterSpacing: -0.02em
    fontVariation: "'opsz' 144, 'SOFT' 100"
  headline-lg:
    fontFamily: Fraunces
    fontSize: 3rem
    fontWeight: 540
    lineHeight: 1.08
    letterSpacing: -0.015em
    fontVariation: "'opsz' 96, 'SOFT' 100"
  headline-md:
    fontFamily: Fraunces
    fontSize: 2rem
    fontWeight: 520
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'opsz' 48, 'SOFT' 80"
  title:
    fontFamily: Fraunces
    fontSize: 1.375rem
    fontWeight: 560
    lineHeight: 1.25
    fontVariation: "'opsz' 24, 'SOFT' 60"
  body-lg:
    fontFamily: Commissioner
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Commissioner
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Commissioner
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Commissioner
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  caption:
    fontFamily: Commissioner
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.45
  sm:
    display:
      fontFamily: Fraunces
      fontSize: 2.75rem
      fontWeight: 560
      lineHeight: 1.02
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Fraunces
      fontSize: 2.125rem
      fontWeight: 540
      lineHeight: 1.1
    headline-md:
      fontFamily: Fraunces
      fontSize: 1.625rem
      fontWeight: 520
      lineHeight: 1.18
rounded:
  none: 0px
  sm: 4px
  md: 10px
  lg: 20px
  arch: 999px
spacing:
  base: 16px
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 104px
  gutter: 16px
  measure: 66ch
  max-width: 1240px
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-transition:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.arch}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.bottle}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.arch}"
    padding: 14px
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  caption-text:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.caption}"
  code-apero:
    backgroundColor: "{colors.bottle}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.arch}"
  code-maison:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.arch}"
  code-local:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.arch}"
  season-banner:
    backgroundColor: "{colors.surface-sky}"
    textColor: "{colors.tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 16px
  table-row-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title}"
  divider:
    backgroundColor: "{colors.outline}"
    textColor: "{colors.on-surface}"
    height: 1px
---

# Escale en Vue — Carnet de terrasse

## Overview

Escale en Vue ! est une guinguette-terrasse saisonnière posée au-dessus de la vallée, à Dave. Le site doit donner la sensation d'un carnet tenu à la main sur une table en bois au soleil : papier crème, trait vert olive (celui du dessin de l'enseigne : l'arche, l'arbre, la maison, la famille), photos généreuses de la vue. Le ton est chaleureux, simple et honnête, jamais « luxe ». La cuisine se dit elle-même « fraîcheur, respectable, variée et imparfaite » : le design accepte une part d'imperfection douce (Fraunces en axe SOFT, cadres en arche) mais garde une grille et une lisibilité rigoureuses.

Public : familles, promeneurs et habitués de la région namuroise qui veulent savoir quand c'est ouvert, ce qu'on y mange et comment réserver le plat maison par téléphone.

## Colors

La palette part de trois sources réelles : le trait du logo, le gravier et la nappe de la terrasse, et l'affiche des horaires 2026 qui code l'offre en trois couleurs.

- **Primary — Vert olive du trait (#4B5A23)** : couleur de marque, titres d'accent, boutons principaux, liens. 7,2:1 sur la surface.
- **Secondary — Terre de parasol (#A8431C)** : le code « MAISON » de l'affiche (plat maison sur réservation). Réservé à ce sens et au mot « réservation ».
- **Tertiary — Bleu ardoise (#1F4D66)** : le code « LOCAL » (bocaux d'artisans et produits locaux) et le bandeau de saison.
- **Bottle — Vert bouteille (#1F4A2C)** : le code « APÉRO » (verre de l'affiche) et l'état survolé des boutons.
- **Neutral — Gravier clair (#F7F1E3)** : fond des pages.
- **Surface (#FCF9F2)** : cartes, tableaux, en-tête.
- **Surface sky (#E4EEF2)** : rappel du ciel des photos, uniquement pour l'information de saison.
- **On-surface (#24271D)** et **on-surface-muted (#5E5A4C)** : texte courant et légendes (6,1:1 minimum).
- **Outline (#C9BFA6)** : filets et bordures, jamais du texte.

Les trois codes couleur ne sont jamais seuls porteurs du sens : chacun est toujours accompagné de son mot (Apéro, Maison, Local).

## Typography

Choix guidé par le contexte « type for a moment / type to live with » :

- **Fraunces** (variable, axes opsz, wght, SOFT) pour les titres : une serif « old style » ronde et chaleureuse, dont l'axe SOFT adoucit les empattements comme le trait du dessin. Optical size haut (144) pour l'affichage, bas pour les titres de cartes.
- **Commissioner** (variable, wght) pour le texte et l'interface : sans-serif humaniste à grande hauteur d'x, ouverte, lisible à 17 px sur mobile. Contraste structurel net avec Fraunces (serif + sans), deux familles maximum.
- Corps 17 px (1.0625rem) minimum, interlignage 1.6, mesure plafonnée à 66ch. Titres à 1.0–1.15.
- Échelle : les tokens `sm.*` donnent la taille plancher mobile, les tokens de premier niveau la taille plafond desktop ; le CSS interpole avec `clamp()` (rapport plafond/plancher ≤ 2,5 pour rester zoomable à 200 %).
- Chargement : WOFF2 auto-hébergés en sous-ensemble latin (≈ 157 Ko au total), `font-display: swap`, préchargement de Fraunces seul (titre du héros), `font-size-adjust: from-font` pour stabiliser le repli.
- Les petites capitales espacées (`label-caps`) ne servent qu'aux étiquettes courtes ; jamais pour l'emphase dans le texte.

## Layout

Grille fluide jusqu'à 1240 px de large, gouttière latérale de 16 px sur mobile, 40 px dès que l'écran le permet. Échelle d'espacement 4/8 avec des respirations larges (64–104 px) entre sections pour laisser la vue « respirer ». Les blocs de texte ne dépassent pas 66ch. Les photos panoramiques peuvent sortir de la grille (pleine largeur) ; les photos portrait sont encadrées en arche.

## Elevation & Depth

Pas d'ombres portées décoratives. La profondeur vient des couches tonales (gravier → surface crème) et de filets olive clair. Seul le menu mobile ouvert, posé dans la couche supérieure, reçoit une ombre douce pour se détacher de la page.

## Shapes

Le motif signature est l'**arche** du dessin de l'enseigne : les photos portrait et le visuel du héros ont un sommet en plein cintre (`rounded.arch` sur les coins supérieurs, angles inférieurs droits). Les boutons et pastilles de code sont en forme de pilule. Les cartes ont un rayon de 20 px, les tableaux de 10 px. On ne mélange pas angles vifs et arrondis dans un même composant.

## Motion & Micro-interaction

Mouvement discret, au service de la lecture. Retour d'état (survol, focus, pression) en 140 ms ease-out. Ouverture du menu en 260 ms décélérée, fermeture plus rapide. Transitions entre pages par fondu enchaîné natif (`@view-transition`). Les photos apparaissent en léger fondu-montée liées au défilement, uniquement si le navigateur gère les animations pilotées par le défilement : effet décoratif, sans repli. Tout mouvement est désactivé sous `prefers-reduced-motion: reduce`. On n'anime que `opacity` et `transform`/`translate`.

## Voice & Content Strategy

- **Ton** : simple, chaleureux, direct, comme le tableau noir du comptoir. Pas de superlatifs ni de promesses invérifiables.
- **Honnêteté** : aucune donnée inventée. Ce qui n'est pas connu est écrit « à confirmer » (prix, dates de la prochaine saison, histoire). Les notes d'avis tierces sont toujours suivies de « à confirmer ».
- **Casse** : phrase normale pour les titres, boutons et menus. Le nom s'écrit « Escale en Vue ! » avec l'espace insécable avant le point d'exclamation.
- **Terminologie** : « plat maison » (jamais « menu du chef »), « apéro planchette », « bocaux d'artisans », « terrasse » (tables en extérieur uniquement).
- **Actions** : verbe + résultat (« Appeler le 0493 46 79 71 », « Voir les horaires », « Itinéraire »).
- **Heures** : format belge « 17 h 30 – 20 h 30 » ; dates « 19 juin – 6 septembre 2026 ».

## Components

- **Boutons** : `button-primary` (pilule olive, texte crème) pour l'appel téléphonique ; `button-secondary` (contour olive) pour les actions secondaires. Hauteur minimale 44 px.
- **Pastilles de code** : `code-apero`, `code-maison`, `code-local` reprennent l'affiche des horaires ; toujours avec leur libellé.
- **Bandeau de saison** : `season-banner`, ciel clair et texte ardoise, en tête de l'accueil et des infos.
- **Tableau des horaires et de l'offre** : en-têtes de ligne collants (`table-row-header`), empilement en cartes sous 600 px de conteneur.
- **Cartes** : `card` pour les familles de l'offre et les coordonnées.
- **Légendes** : `caption-text` pour les crédits et précisions.

## Do's and Don'ts

- Do garder chaque code couleur attaché à son sens (vert bouteille = apéro, terre = maison, ardoise = local).
- Do écrire « prix affichés sur place, à confirmer » plutôt que d'inventer un prix.
- Do encadrer les photos portrait en arche, laisser les panoramiques en pleine largeur.
- Do respecter un contraste AA (4,5:1) pour tout texte ; les filets `outline` ne portent jamais de texte.
- Don't utiliser plus de deux familles ni plus de trois graisses par écran.
- Don't agrandir une photo au-delà de sa résolution d'origine (le bol au coucher de soleil reste une vignette).
- Don't utiliser la photo des champs (rendu possiblement IA) ni la photo de façade en basse résolution.
