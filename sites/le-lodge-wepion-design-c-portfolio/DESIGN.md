---
version: alpha
name: Le Lodge Wépion — Carnet de bord de Meuse
description: Système visuel de la maquette KYW du Lodge Wépion (brasserie, restaurant et tea-room au bord de la Meuse). Papier calcaire, encre de Meuse, une seule couleur d'action brique.
colors:
  primary: "#1E2B28"
  on-primary: "#F4EFE6"
  primary-soft: "#2C3B37"
  on-primary-muted: "#C9D1CB"
  secondary: "#4F5A56"
  tertiary: "#9A3F22"
  on-tertiary: "#FFF8F1"
  tertiary-hover: "#7E321A"
  neutral: "#F4EFE6"
  surface: "#F4EFE6"
  on-surface: "#1E2B28"
  surface-container: "#EAE2D4"
  on-surface-variant: "#4F5A56"
  outline: "#B9AE9C"
  notice: "#F3DCC8"
  on-notice: "#4A1D0E"
  focus: "#9A3F22"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  title-md:
    fontFamily: Newsreader
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.25
  quote:
    fontFamily: Newsreader
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.3
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Sans 3
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Source Sans 3
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.06em
  price:
    fontFamily: Source Sans 3
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1, "lnum" 1'
  sm:
    display:
      fontFamily: Newsreader
      fontSize: 2.5rem
      fontWeight: 400
      lineHeight: 1.05
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Newsreader
      fontSize: 2rem
      fontWeight: 400
      lineHeight: 1.1
    headline-md:
      fontFamily: Newsreader
      fontSize: 1.5rem
      fontWeight: 400
      lineHeight: 1.2
rounded:
  none: 0px
  sm: 2px
  md: 4px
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
  measure: 65
  container: 1240px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.on-tertiary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 14px
  button-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 14px
  band-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: "{spacing.xl}"
  band-dark-muted:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-primary-muted}"
  notice-banner:
    backgroundColor: "{colors.notice}"
    textColor: "{colors.on-notice}"
    typography: "{typography.body-sm}"
    padding: 12px
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  card-info:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  menu-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title-md}"
    padding: "{spacing.md}"
  menu-item-description:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-sm}"
  menu-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-sm}"
  rule:
    backgroundColor: "{colors.outline}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.focus}"
    size: 3px
---

# Le Lodge Wépion — Carnet de bord de Meuse

## Overview

Le Lodge est une brasserie familiale posée sur la rive de la Meuse, face aux rochers de Wépion. Le site doit ressembler à un **carnet de brasserie imprimé** plutôt qu'à une plaquette : papier calcaire, encre vert-de-Meuse, une seule couleur d'action brique, de grandes photos de la salle et de la terrasse, et une carte qui se lit comme une page de menu bien composée (noms à gauche, prix alignés à droite en chiffres tabulaires).

Le ton émotionnel : calme, honnête, local. Le restaurant est **fermé depuis l'incendie du 21 mai 2026** ; l'interface l'annonce sans dramatiser, en tête de chaque page, et oriente vers l'accueil provisoire au Wine & More (Erpent). Aucune promesse d'horaires non confirmés.

Public : familles et habitués namurois, promeneurs du bord de Meuse, groupes ; consultation majoritairement sur téléphone (réservation, adresse, carte).

## Colors

La palette vient des photos : l'eau sombre et les ardoises de la salle (encre), la pierre calcaire et le lin des nappes (papier), la brique et la rouille des rochers au couchant (action).

- **Encre de Meuse — Primary (#1E2B28) :** texte courant, titres, bandeaux sombres (pied de page, bloc d'annonce). 13,4:1 sur le papier.
- **Ardoise — Secondary (#4F5A56) :** légendes, descriptions de plats, métadonnées. Reste au-dessus de 6:1 sur le papier.
- **Brique — Tertiary (#9A3F22) :** seule couleur d'action (bouton « Réserver », liens soulignés au survol, anneau de focus). Jamais en aplat décoratif.
- **Papier calcaire — Neutral / Surface (#F4EFE6) :** fond de toutes les pages, plus chaud qu'un blanc pur.
- **Lin — Surface container (#EAE2D4) :** cartes d'informations pratiques, fond de la navigation de la carte.
- **Avis — Notice (#F3DCC8 / #4A1D0E) :** uniquement pour le bandeau « fermé après l'incendie ».
- **Trait — Outline (#B9AE9C) :** filets de séparation de la carte (décoratifs, jamais porteurs d'information seule).

## Typography

Deux familles, contraste de structure (serif + sans), toutes deux auto-hébergées en WOFF2 sous-ensemble latin (< 100 Ko au total).

- **Newsreader (Production Type), taille optique 72, régulier et italique :** titres, noms de sections, noms de plats et citations. Un serif de transition à fort contraste, éditorial, qui évoque l'ardoise de brasserie imprimée sans pastiche « vintage ». Utilisé uniquement au-dessus de 22 px, là où la taille optique 72 est faite pour travailler. Graisse unique 400 : la hiérarchie vient de la taille, pas du gras.
- **Source Sans 3 (Adobe), variable 300–700 + italique :** texte courant, interface, prix. Grand œil, ouvertures franches, chiffres tabulaires et alignés (`tnum`, `lnum`) pour que les prix tombent en colonne.
- **Corps 18 px (1,125 rem), interlignage 1,6, mesure 65 caractères maximum.** Titres à 1,02–1,15. Échelle ~1,33 (quarte) entre niveaux : 18 → 22 → 32 → 48 → 72 px au bureau, resserrée sur mobile (groupe `sm`).
- Les tailles d'affichage se règlent en `clamp()` entre les jetons `sm` et le jeton de base, maximum ≤ 2,5 × minimum pour garder le zoom à 200 %.
- Étiquettes (`label-md`) en petites capitales espacées (+0,06 em) seulement pour les surtitres et boutons, jamais pour l'emphase.

## Layout

- Conteneur max 1240 px, marges 16 px (mobile) à 48 px (bureau), gouttière 24 px. Échelle d'espacement de 8 px.
- Grille éditoriale asymétrique : photo large + colonne de texte étroite (mesure 65 ch), alternance gauche/droite d'une section à l'autre.
- La carte : une colonne de lecture (max ~46 rem) avec sommaire de catégories collant à gauche au bureau, en ligne déroulante horizontale en haut sur mobile.
- Respiration verticale généreuse entre sections (`xl` à `xxl`), serrée à l'intérieur d'une section (`md`).

## Elevation & Depth

Aucune ombre portée. La profondeur vient des **plans tonals** (papier → lin → encre) et des filets de 1 px. Les photos sont posées à bord franc, sans cadre ni arrondi.

## Shapes

Formes architecturales, presque droites : boutons et cartes à 2–4 px de rayon, photos à angle vif. Le seul cercle est le soulignement-point de l'élément de navigation courant.

## Motion & Micro-interaction

Mouvement discret. Changement d'état (survol, focus) en 120 ms `ease-out`, ouverture du menu mobile en 240 ms décélérée (opacité + translation de 8 px), fermeture en 160 ms. Rien ne boucle, pas de parallaxe, pas d'apparition au défilement. Sous `prefers-reduced-motion: reduce`, seules les transitions de couleur subsistent.

## Voice & Content Strategy

- **Ton :** sobre, chaleureux, factuel. Pas de superlatifs (« inoubliable », « de renom »), pas de points d'exclamation.
- **Casse :** phrase (majuscule initiale seulement) pour titres, boutons et menus.
- **Terminologie :** « le Lodge », « la carte », « la terrasse », « le tea-room ». « Wine & More » pour le lieu provisoire, toujours avec « Erpent ».
- **Actions :** verbe + objet (« Réserver en ligne », « Appeler le 0496 92 55 13 », « Voir la carte »).
- **Données incertaines :** toujours suffixées « (à confirmer) » ; jamais d'horaire présenté comme en vigueur pour Wépion.
- **Nombres :** prix en euros, virgule décimale, deux décimales, espace insécable avant « € » (« 22,00 € ») ; dates « 21 mai 2026 » ; heures « 11 h 30 ».

## Components

- **button-primary** : aplat brique, texte crème, 14 px de marge interne, cible ≥ 44 px. Survol : brique foncée. Un seul par écran visible.
- **button-secondary** / **button-on-dark** : contour 1 px encre (ou crème sur fond sombre), fond transparent.
- **notice-banner** : bandeau d'état en haut de chaque page, sous l'en-tête, avec lien vers les infos pratiques.
- **menu-item** : nom en Newsreader (`title-md`), description en Source Sans 3 ardoise, prix `price` aligné à droite, filet pointillé de conduite entre les deux au bureau.
- **card-info** : fond lin, rayon 4 px, pour adresse, téléphone, horaires « à confirmer ».
- **band-dark** : bloc encre pleine largeur pour l'annonce et le pied de page.
- **focus-ring** : contour 3 px brique, décalé de 3 px ; crème sur fond sombre.

## Do's and Don'ts

- Do : garder la brique pour l'action et le focus uniquement.
- Do : afficher les prix en chiffres tabulaires, alignés à droite.
- Do : écrire « à confirmer » à côté de tout horaire ou information non vérifiée.
- Do : contraste AA minimum (4,5:1 pour le texte courant, 3:1 pour le focus).
- Don't : utiliser Newsreader en dessous de 20 px ni en gras.
- Don't : ajouter ombres, dégradés, verre dépoli ou animations au défilement.
- Don't : présenter les horaires de Wépion comme actuels tant que le restaurant est fermé.
- Don't : afficher des notes d'avis tierces non vérifiées.
