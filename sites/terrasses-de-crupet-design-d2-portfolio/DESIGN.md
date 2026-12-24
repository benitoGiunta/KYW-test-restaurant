---
version: alpha
name: Médaillon faïencé — Les Terrasses de Crupet
description: Système visuel de la maquette D2. Plâtre clair, faïence bleu-vert du bar, cuivre du médaillon ; le disque comme cadre de chaque image.
colors:
  primary: "oklch(21% 0.02 215)"
  on-primary: "oklch(96.5% 0.004 200)"
  secondary: "oklch(27% 0.035 212)"
  on-secondary: "oklch(96.5% 0.004 200)"
  tertiary: "oklch(47% 0.11 44)"
  on-tertiary: "oklch(96.5% 0.004 200)"
  neutral: "oklch(96.5% 0.004 200)"
  ref:
    platre-50: "oklch(96.5% 0.004 200)"
    platre-100: "oklch(92.5% 0.006 200)"
    encre: "oklch(21% 0.02 215)"
    encre-douce: "oklch(38% 0.025 212)"
    faience-800: "oklch(27% 0.035 212)"
    faience-700: "oklch(33% 0.04 210)"
    faience-500: "oklch(46% 0.041 200)"
    faience-200: "oklch(86% 0.022 205)"
    cuivre-700: "oklch(47% 0.11 44)"
    cuivre-500: "oklch(58% 0.12 48)"
    cuivre-300: "oklch(80% 0.085 62)"
    pierre: "oklch(63% 0.04 66)"
  surface: "{colors.ref.platre-50}"
  surface-alt: "{colors.ref.platre-100}"
  surface-inverse: "{colors.ref.faience-800}"
  surface-inverse-raised: "{colors.ref.faience-700}"
  text: "{colors.ref.encre}"
  text-muted: "{colors.ref.encre-douce}"
  text-inverse: "{colors.ref.platre-50}"
  text-inverse-muted: "{colors.ref.faience-200}"
  accent: "{colors.ref.cuivre-700}"
  accent-decor: "{colors.ref.cuivre-500}"
  accent-inverse: "{colors.ref.cuivre-300}"
  line: "{colors.ref.pierre}"
  tile: "{colors.ref.faience-500}"
typography:
  display:
    fontFamily: Josefin Sans
    fontSize: 72px
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: 0.08em
  headline-lg:
    fontFamily: Josefin Sans
    fontSize: 44px
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: 0.06em
  headline-md:
    fontFamily: Josefin Sans
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.05em
  label:
    fontFamily: Josefin Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.22em
  body-lg:
    fontFamily: Instrument Sans
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Instrument Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  menu-item:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.35
  price:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    fontFeature: '"tnum" 1, "lnum" 1'
  caption:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.02em
rounded:
  none: 0px
  sm: 2px
  full: 9999px
spacing:
  2xs: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  2xl: 104px
  3xl: 168px
motion:
  hover:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  reveal:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  page:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 16px
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 16px
  medallion:
    backgroundColor: "{colors.surface-inverse-raised}"
    rounded: "{rounded.full}"
  band-faience:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.text-inverse}"
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.menu-item}"
  menu-row-description:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
    typography: "{typography.caption}"
  menu-divider:
    backgroundColor: "{colors.line}"
    height: 1px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.text}"
  band-faience-body:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.text-inverse-muted}"
    typography: "{typography.body}"
  band-faience-price:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.accent-inverse}"
    typography: "{typography.price}"
  medallion-ring:
    backgroundColor: "{colors.accent-decor}"
    rounded: "{rounded.full}"
  tile-pattern:
    backgroundColor: "{colors.tile}"
---

# Médaillon faïencé

## Overview

Une brasserie familiale de village dont l'intérieur est déjà un système graphique : murs de faïence hexagonale bleu-vert au bar, papier peint sombre percé de miroirs ronds, fauteuils de cuir cuivré, pierre apparente, médaillon cuivre frappé d'un T. Le site ne plaque pas un style : il **prélève** ces matières. Objet directeur : les miroirs ronds de la salle (`11-salle-miroirs-ronds.jpg`), relayés par le médaillon du logo. Toute photo est vue « dans un miroir » : un disque, ou un rectangle à grand rayon, cerclé d'un filet cuivre. Le ton est chaleureux mais net, jamais « éditorial crème ».

Philosophie complète : `@DA-philosophie.md` ; affiche-concept : `affiche-concept.png`.

## Colors

Palette **extraite des photos** (k-means OKLab sur 4 à 7 images par groupe, puis échantillonnage ciblé des pixels bleu-vert) : 7 couleurs sources.

| Source photo | Mesure | Rôle |
|---|---|---|
| Faïence du bar (10, 05) | oklch(32% 0.037 210) | faïence-700/800 |
| Faïence claire (10) | oklch(46% 0.041 198) | faïence-500 (trame) |
| Cuir des fauteuils, médaillon (09, 00) | oklch(53% 0.115 45) | cuivre-500/700 |
| Plafond, plâtre (08, 09) | oklch(92% 0.003 29) | plâtre-50/100 (rendu légèrement froid, vers la faïence) |
| Pierre apparente (07, 03) | oklch(63% 0.040 66) | pierre (filets) |
| Chêne des tables (06) | oklch(75% 0.036 62) | écarté (trop proche du crème) |
| Cuir foncé (09) | oklch(41% 0.092 44) | écarté (doublon cuivre) |

**Trois approches évaluées**
1. *Salle claire* — plâtre 60 / faïence 30 / cuivre 10, mode clair, bandes faïence pour les temps forts. **Retenue** : fidèle à la lumière des salles, lisible, la faïence garde sa force parce qu'elle est rare.
2. *Mur de faïence* — fond sombre faïence 60 / plâtre 30 / cuivre 10. Spectaculaire mais sombre par défaut, carte longue pénible à lire.
3. *Cuir et pierre* — pierre chaude 60 / cuivre 30 / faïence 10. Tombe dans le cliché crème-terracotta, perd le bleu-vert qui distingue le lieu.

**Graphe de jetons** : référence (`ref.*`) → sémantique (`surface`, `text`, `accent`…) → composant (`button-primary`, `band-faience`…). Les composants ne consomment que des jetons sémantiques. Survols dérivés en CSS (`color-mix(in oklab, …)`), jamais une seconde valeur en dur.

**Contraste (APCA Lc / WCAG)** — corps de texte ≥ Lc 75 :
- texte (encre) sur plâtre-50 : Lc 97,5 / 15,96:1 · sur plâtre-100 : Lc 89,8
- texte atténué (encre douce) sur plâtre-50 : Lc 86,1 / 8,97:1
- liens cuivre-700 sur plâtre-50 : Lc 77,4 / 6,47:1 (jamais sur plâtre-100 pour du corps : Lc 69,7)
- plâtre sur faïence-800 : Lc 96,9 · faïence-200 sur faïence-800 : Lc 75,6 (corps autorisé)
- cuivre-300 sur faïence-800 : Lc 63 → **titres, prix et libellés ≥ 18 px seulement**
- bouton : plâtre sur cuivre-700 : Lc 81,7 / 6,47:1

**60-30-10** : plâtre (fonds, carte) 60 · faïence (bandes, en-tête de pied, médaillons) 30 · cuivre (filets, boutons, prix sur faïence) 10.

## Typography

- **Josefin Sans** (300/400/600) pour titres et libellés : géométrie années 1920, O parfaitement ronds, petite hauteur d'x — l'écho direct des capitales fines découpées de l'enseigne. Toujours en capitales espacées pour les libellés, en casse mixte légère pour les grands titres.
- **Instrument Sans** (400–600) pour le corps, la carte et les prix : grotesque à grande hauteur d'x, chiffres tabulaires (`tnum`) pour aligner les prix.
- Contraste de paire : époque et proportion (géométrique vintage / grotesque contemporaine), une seule famille par rôle.
- Corps 17 px (mobile) → 19 px (large), interligne 1,6, mesure ≤ 64 ch. Échelle ≈ 1,333 bornée par `clamp()`. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- Polices auto-hébergées (WOFF2 latin, variables), `font-display: swap`, préchargement de Josefin.

## Layout

Grille 12 colonnes, marges `clamp(20px, 5vw, 88px)`, gouttière 24 px. Sections espacées de 104 à 168 px sur grand écran. Les disques débordent volontairement de la grille (bord droit du héros), le texte, lui, ne déborde jamais. Pas de cartes : la carte est une liste à filets pointillés ; les valeurs sont des anneaux.

## Elevation & Depth

Aucune ombre portée décorative. La profondeur vient des anneaux concentriques cuivre autour des disques et de la trame hexagonale faïence-500 sur faïence-800.

## Shapes

Deux formes seulement : le disque (`rounded.full`) pour images et boutons, l'angle vif (`rounded.none`) pour les bandes et la carte. Filet cuivre 1,25 px autour de chaque disque, décalé de 12 px.

## Motion & Micro-interaction

Pondération (design-motion-principles, mode Create, vitrine) : Jakub primaire, Jhey secondaire, Emil pour la navigation.
- Survol signé (pointeur fin seulement) : liens = soulignement cuivre qui se trace de gauche à droite ; images en disque = reflet de miroir (bande lumineuse diagonale) + anneau qui se resserre ; lignes de carte = filet qui se colore ; boutons = fond qui s'assombrit + pression 0,97.
- Apparition au défilement : disques qui s'ouvrent en `clip-path: circle()`, uniquement via `animation-timeline: view()` sous `@supports`, contenu visible sans JS.
- `@view-transition { navigation: auto }` multipage, noms partagés `medaillon` (logo) et `miroir` (disque du héros de chaque page).
- `prefers-reduced-motion: reduce` : aucune translation, aucun clip, aucune transition de page ; seules les couleurs changent.

## Voice & Content Strategy

Français, phrases courtes, vouvoiement. Uniquement des faits de `donnees.json`. Rien d'inventé : pas d'histoire, pas d'avis, pas de chef nommé.

## Components

- `button-primary` : pilule cuivre, libellé capitales espacées, cible ≥ 48 px.
- `medallion` : disque image cerclé d'un anneau cuivre.
- `band-faience` : bande pleine largeur faïence-800 + trame hexagonale.
- `menu-row` : nom, description en encre douce, prix tabulaire aligné à droite, filet pointillé pierre.

## Do's and Don'ts

- Do : cadrer chaque photo dans un disque ou un miroir ; garder la faïence rare et pleine.
- Do : vérifier l'APCA de chaque nouveau couple texte/fond.
- Don't : crème, terracotta, italique décoratif sur un mot du titre, cartes à ombre.
- Don't : cuivre-300 pour du texte courant ; animations en boucle.
