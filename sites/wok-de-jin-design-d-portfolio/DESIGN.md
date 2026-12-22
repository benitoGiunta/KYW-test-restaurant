---
version: alpha
name: Wok de Jin — Salle rouge
description: Système visuel du site vitrine de Wok de Jin (buffet asiatique à volonté, Jambes). Enseigne lumineuse, rouge des chaises de la salle, chiffres grands comme un tableau de prix.
colors:
  primary: "#B3141F"
  primary-press: "#8E0F18"
  primary-on-hall: "#FF5A5F"
  on-primary: "#FFFFFF"
  ink: "#17110F"
  ink-muted: "#5E5550"
  canvas: "#FFFFFF"
  rule: "#E6DFDB"
  hall: "#120D0C"
  on-hall: "#F4EEEA"
  on-hall-muted: "#B9ADA7"
  focus: "#0B5FFF"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: 136px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.01em
    fontVariation: "'wdth' 62"
  display-lg:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: 0em
    fontVariation: "'wdth' 62"
  price:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.01em
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 62"
  heading:
    fontFamily: Archivo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 80"
  body:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-sm:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
    fontVariation: "'wdth' 100"
rounded:
  none: 0px
  pill: 999px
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
  measure: 66
motion:
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 18px
    height: 52px
  button-primary-press:
    backgroundColor: "{colors.primary-press}"
    textColor: "{colors.on-primary}"
  button-ghost:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 18px
    height: 52px
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  caption:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  price-board:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  divider:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.ink}"
    height: 1px
  hall-band:
    backgroundColor: "{colors.hall}"
    textColor: "{colors.on-hall}"
    typography: "{typography.display-lg}"
  hall-figure:
    backgroundColor: "{colors.hall}"
    textColor: "{colors.primary-on-hall}"
    typography: "{typography.price}"
  hall-caption:
    backgroundColor: "{colors.hall}"
    textColor: "{colors.on-hall-muted}"
    typography: "{typography.body-sm}"
  status-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 8px
  focus-ring:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.focus}"
    size: 3px
---

# Wok de Jin — Salle rouge

## Overview

Un buffet familial à volonté, pas un restaurant gastronomique : le site doit se lire comme une **enseigne** et un **tableau de prix**, vite, de loin, au téléphone dans la voiture. Parti pris : fond blanc franc, encre presque noire, un seul rouge — celui des chaises de la salle — et une typographie condensée très grasse, comme les lettres lumineuses d'une façade. Les photos réelles (salle rouge, wok en flamme, sushis) portent l'appétit ; la typographie porte l'information. Aucun décor « asiatique » de pacotille (pas de nuages, pas de pinceaux, pas de dorures) : le logo-dragon du restaurant suffit.

Le geste mémorable : **tous les prix visibles d'un coup**, en chiffres de 88 px sur une grille midi / soir / week-end × buffet seul / avec boissons — l'inverse des onglets du site actuel. Second détail : une pastille d'état « Ouvert · jusqu'à 14:00 » calculée sur les horaires réels.

## Colors

- **Rouge salle (`primary`)** : actions (réserver, appeler), chiffres des prix et numéros de section. Jamais en fond de section, jamais décoratif. 6,4:1 sur blanc.
- **Encre (`ink`)** : texte courant et titres. **Encre douce (`ink-muted`)** : légendes, mentions.
- **Blanc (`canvas`)** : fond par défaut (pas de crème).
- **Rouge salle sur noir (`primary-on-hall`)** : même rôle que `primary` (chiffres, numéros) mais sur fond `hall`, où le rouge profond tomberait sous 3:1. 6,3:1 sur `hall`.
- **Salle (`hall`)** : bandeaux noirs qui reprennent le plafond noir de la salle, uniquement derrière des photos ou un titre d'ambiance.
- **Filet (`rule`)** : séparateurs de tableaux (horaires, prix). Pas de cartes ni d'ombres.
- **Focus (`focus`)** : anneau clavier uniquement.

## Typography

Une seule famille, **Archivo** (Google Fonts, variable `wdth` 62–125, `wght` 100–900), contraste de **largeur** et non de famille : condensé 62 % très gras pour l'enseigne et les prix, chasse normale pour la lecture. Corps 18 px / 1,6, mesure 66 caractères max. Chiffres tabulaires pour prix et horaires. Étiquettes en capitales espacées de 0,08 em. Titres en `text-wrap: balance`, prose en `pretty`. Aucun mot isolé en italique ou en couleur dans un titre.

## Layout

Grille 12 colonnes à 1440 (gouttières 40 px, marges `clamp(16px, 4vw, 64px)`), une colonne à 390 (marges 16 px). Rythme vertical par multiples de 8 ; sections séparées de 128 px (desktop) / 64 px (mobile). Les photos vont en pleine largeur ou en bord perdu, jamais dans des cartes arrondies. Les numéros de section (01, 02…) en rouge servent de repères de lecture.

## Elevation & Depth

Plat. Pas d'ombres portées. La profondeur vient des photos et du contraste blanc / salle noire. Seule la barre de navigation collante reçoit un filet inférieur.

## Shapes

Angles droits partout (`rounded.none`) : boutons, photos, tableaux — comme une enseigne. Seule exception : la pastille d'état (`rounded.pill`), parce qu'elle est un indicateur, pas un bouton.

## Motion & Micro-interaction

Sobre et rapide. Boutons : `scale(0.97)` à l'appui (120 ms). Survols de liens : soulignement qui glisse (180 ms), uniquement sur pointeur fin. Photos au défilement : dévoilement de bas en haut (`clip-path: inset(0 0 100% 0)` → `inset(0)`), 600 ms ease-in-out fort, une seule fois (IntersectionObserver), comme un rideau d'enseigne qui se lève ; le contenu reste visible sans JS. Menu mobile : `scale(0.97)` + opacité depuis le coin du bouton, 200 ms à l'ouverture, 150 ms à la fermeture. Navigation entre pages : fondu croisé natif (`@view-transition`). Tout est coupé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Français direct, phrases courtes, tutoiement exclu. Seuls les faits attestés (données du restaurant) ; ce qui manque est omis ou marqué « à confirmer ». Pas de note d'avis, pas d'année, pas de biographie. Verbes d'action sur les boutons : « Réserver », « Appeler le 081 30 68 88 », « Itinéraire ».

## Components

- **Bouton primaire** : fond rouge, texte blanc, capitales espacées, 52 px de haut, angles droits.
- **Bouton fantôme** : contour encre 1,5 px, même gabarit.
- **Tableau de prix** : grille sans cartes, filets `rule`, chiffres `price` en rouge, libellés `label`.
- **Bandeau salle** : fond `hall`, photo en bord perdu, titre `display-lg`.
- **Pastille d'état** : point coloré + « Ouvert · jusqu'à 22:30 » / « Fermé · ouvre mercredi 12:00 ».
- **Tableau des horaires** : lignes jour / midi / soir, jour courant mis en gras.

## Do's and Don'ts

- Do : montrer tous les prix sans clic. Do : téléphone cliquable partout. Do : photos réelles, recadrées serré.
- Don't : cartes à coins arrondis et ombres. Don't : rouge en fond de section. Don't : dorures, idéogrammes décoratifs, dégradés. Don't : afficher des notes d'avis non vérifiées. Don't : montrer les photos de convives (10, 11).
