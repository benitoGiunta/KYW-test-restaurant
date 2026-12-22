---
version: alpha
name: Épices & Nous · La passe
description: Système visuel de la maquette Épices & Nous (Erpent). Inox clair, encre taupe du logo, orange épice réservé à l'action et aux pastilles de service. Photo d'abord.
colors:
  primary: "#2E2A24"
  secondary: "#5C5548"
  tertiary: "#F79C31"
  neutral: "#EFEFED"
  surface: "#FFFFFF"
  on-surface: "#2E2A24"
  muted: "#6B6458"
  line: "#D6D3CD"
  night: "#1F1C18"
  on-night: "#EFEFED"
  on-night-muted: "#B5AEA3"
  on-tertiary: "#1F1C18"
typography:
  display:
    fontFamily: Jost
    fontSize: 88px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Jost
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Jost
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Jost
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.25
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Jost
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.12em
  price:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: '"tnum" 1, "lnum" 1'
  sm:
    display:
      fontFamily: Jost
      fontSize: 48px
      fontWeight: 400
      lineHeight: 1.06
      letterSpacing: -0.02em
    headline-lg:
      fontFamily: Jost
      fontSize: 36px
      fontWeight: 400
      lineHeight: 1.08
      letterSpacing: -0.015em
rounded:
  none: 0px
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
  gutter-lg: 48px
  measure: 65ch
  max-width: 1320px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  stagger-step:
    duration: 600ms
    delay: 60ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 52px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 16px
    height: 52px
  menu-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 48px
  menu-item-description:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.body-sm}"
  menu-item-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  caption:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-md}"
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
  pastille-open:
    backgroundColor: "{colors.tertiary}"
    rounded: "{rounded.full}"
    size: 14px
  pastille-closed:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.full}"
    size: 14px
  band-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  band-night-meta:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night-muted}"
    typography: "{typography.body-sm}"
  photo:
    rounded: "{rounded.none}"
---

# Épices & Nous · La passe

## Overview

**Direction verrouillée (Refero, références embarquées, sans MCP live).** La maquette part de ce que la maison possède déjà : un logo géométrique monolinéaire taupe et orange, deux pastilles rondes (un point seul, puis une constellation de points, comme deux coupelles d'épices), et des photos prises sur la passe : inox, ardoise noire, sauces versées, girolles. Le nom de la direction, « La passe », dit le lieu d'où sortent les assiettes.

Reference lock :

- **Direction primaire :** site de restaurant porté par l'image (photo plein cadre, voile sombre, texte posé en bas), sur un canvas clair d'inox.
- **À préserver :** canvas gris inox clair (jamais crème) ; encre taupe tirée du logo ; orange épice rare ; photos franches à angles vifs ; typographie géométrique cousine du logo pour les titres.
- **Emprunt unique :** les pastilles du logo deviennent un instrument, la grille des services (midi et soir, du lundi au dimanche) où une pastille pleine signifie « service ouvert ».
- **Règles de rôle :** l'orange sert l'action (réserver) et les pastilles ouvertes, rien d'autre ; le taupe sert les métadonnées et légendes ; le noir de nuit sert le bandeau infos et le voile des photos.
- **Média :** vraies photos de la maison uniquement, `astro:assets` en AVIF/WebP, recadrage dirigé (paysage sur grand écran, portrait sur téléphone pour le même plat).
- **Rejeté :** crème + serif + italique sur un mot, cartes à ombre, accent violet, mode sombre par défaut, grille de trois « features », badges Michelin/Gault&Millau (marques tierces).

Public : couples et familles de l'est namurois, convives d'affaires du midi, gens qui cherchent la carte, le prix du menu et un numéro avant tout. Ton : chaleureux, net, sans emphase.

## Colors

La palette tient en une encre, un canvas, une épice et une nuit.

- **Encre (#2E2A24, `primary`) :** taupe très sombre, texte courant et titres (12,4:1 sur le canvas).
- **Taupe logo (#5C5548, `secondary`) :** la couleur exacte du logo, réservée aux légendes, étiquettes et métadonnées (6,4:1).
- **Orange épice (#F79C31, `tertiary`) :** l'orange exact du logo. Fond du bouton « Réserver » (texte nuit, 7,9:1) et pastilles de service ouvert. Jamais en texte sur fond clair (2,2:1).
- **Inox clair (#EFEFED, `neutral`) :** canvas de toutes les pages, gris neutre à peine chaud, rappel des plans de travail des photos.
- **Blanc assiette (#FFFFFF, `surface`) :** la feuille de carte et les zones de lecture longue.
- **Nuit (#1F1C18, `night`) :** bandeau infos pratiques, pied de page restaurant, voile des photos. Orange admis dessus (7,9:1).
- **Gris passe (#6B6458, `muted`) :** descriptions de plats (5,1:1 sur canvas, 5,9:1 sur blanc).
- **Filet (#D6D3CD, `line`) :** séparateurs d'un pixel, jamais porteur d'information. Le contour des pastilles fermées est en taupe logo (6,4:1, contraste non textuel 1.4.11 respecté).

## Typography

Deux familles, deux rôles, chargées en local (WOFF2 variables, sous-ensemble latin, 55 Ko au total, `font-display: swap`, préchargées).

- **Jost (titres, navigation, étiquettes) :** géométrique monolinéaire de filiation Futura, la cousine directe des lettres du logo (o circulaires, traits égaux). Typographie « pour un moment » : grandes tailles, graisse 400, approche resserrée.
- **Source Sans 3 (texte, carte, prix) :** humaniste à grand œil et ouvertures larges, typographie « à vivre avec » pour les descriptions de plats ; chiffres tabulaires alignés pour les prix.
- Contraste d'époque (géométrique 1927 contre humaniste contemporaine), pas de deuxième famille décorative, pas d'italique de mise en scène.
- Corps 18 px (16 px minimum pour les descriptions), interlignage 1,6, mesure 65ch. Titres en `text-wrap: balance`, prose en `pretty`. Étiquettes en capitales espacées de 0,12em.
- Échelle fluide par `clamp()` entre le groupe `sm` (390 px) et la valeur de base (1440 px).

## Layout

Grille fluide à 12 colonnes, largeur maximale 1320 px, gouttières de 16 px (mobile) à 48 px (bureau). Espacement sur une base de 8 px.

- Accueil : photo plein cadre (100svh plafonné), puis rythme asymétrique : texte étroit décalé, photo verticale haute, liste de plats en colonne.
- Carte : feuille blanche centrée, catégories en ancres collantes, chaque plat sur une ligne (nom à gauche, prix tabulaire à droite) avec la description dessous.
- Aucune carte à ombre : les groupes se font par filets, marges et changement de fond.

## Elevation & Depth

Plat. La profondeur vient des photos et du passage canvas → blanc → nuit. Pas d'ombre portée, sauf l'en-tête collant qui reçoit un filet inférieur au défilement.

## Shapes

Deux formes, deux sens. Le rectangle à angle vif (`rounded.none`) pour tout ce qui se regarde : photos, feuille de carte, bandeaux. Le cercle (`rounded.full`) pour tout ce qui s'actionne ou signale : boutons, pastilles de service, puces de navigation active. Le cercle vient des deux coupelles du logo.

## Motion & Micro-interaction

Mouvement bref et utile. Retour de pression en 120 ms (échelle 0,97), changements d'état en 160 ms avec une courbe ease-out franche, apparition des sections au défilement en 600 ms (translation de 16 px + opacité), décalage de 60 ms entre éléments frères. Rien ne boucle. Avec `prefers-reduced-motion: reduce`, seules les transitions d'opacité courtes subsistent.

## Voice & Content Strategy

- **Ton :** chaleureux, net, concret. Phrases courtes, pas de superlatifs, pas de point d'exclamation.
- **Casse :** phrase (majuscule initiale seule) partout ; capitales seulement par CSS pour les étiquettes.
- **Terminologie :** « la carte », « le menu 3 services », « la salle avant », « la verrière », « réserver une table ».
- **Actions :** verbe + objet (« Réserver une table », « Voir la carte », « Appeler le restaurant »).
- **Chiffres :** prix au format belge `20,50 €` (espace insécable avant €), heures `12 h 00 – 13 h 45`, téléphone `+32 81 31 32 24`.
- **Honnêteté :** toute donnée non vérifiée est omise ou marquée « à confirmer ».

## Components

- **Bouton principal :** pilule orange, texte nuit en capitales espacées, 52 px de haut. Un seul par écran visible.
- **Bouton secondaire :** pilule blanche, filet encre.
- **Feuille de carte :** fond blanc, filets entre plats, prix en chiffres tabulaires.
- **Grille des services :** 7 colonnes (lun → dim) × 2 rangées (midi, soir), pastille orange pleine = ouvert, cercle vide = fermé, libellé lisible par lecteur d'écran.
- **Bandeau nuit :** infos pratiques, adresse, téléphone, bouton réserver.

## Do's and Don'ts

- Do réserver l'orange à « Réserver » et aux pastilles ouvertes.
- Do montrer une vraie photo de la maison dans chaque premier écran.
- Do garder les prix alignés en chiffres tabulaires.
- Don't utiliser de crème, de serif décorative ni d'italique sur un mot.
- Don't encadrer le contenu dans des cartes à ombre.
- Don't afficher de badge de guide ni d'avis inventé.
- Don't écrire l'orange en texte sur fond clair.
