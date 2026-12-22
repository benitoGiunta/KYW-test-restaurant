---
version: alpha
name: Épices & Nous · carte de saison
description: Site vitrine d'Épices & Nous (Erpent, Namur), pensé comme la carte pliée posée sur la nappe d'une maison familiale, avec l'ardoise des assiettes pour contrepoint.
colors:
  primary: "#2A231E"
  on-primary: "#F6F1E9"
  secondary: "#5C5548"
  tertiary: "#9A4710"
  spice: "#FD9F30"
  surface: "#F6F1E9"
  surface-sunk: "#EDE5D8"
  on-surface: "#2A231E"
  slate: "#1E1B19"
  on-slate: "#F1EBE1"
  on-slate-muted: "#C9BFB1"
  rule: "#D6CBBB"
typography:
  display:
    fontFamily: Newsreader
    fontSize: 5rem
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.02em
    fontVariation: "'opsz' 72"
  headline-lg:
    fontFamily: Newsreader
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.015em
    fontVariation: "'opsz' 60"
  headline-md:
    fontFamily: Newsreader
    fontSize: 2rem
    fontWeight: 450
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'opsz' 36"
  dish:
    fontFamily: Newsreader
    fontSize: 1.375rem
    fontWeight: 500
    lineHeight: 1.25
    fontVariation: "'opsz' 24"
  body-lg:
    fontFamily: Newsreader
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'opsz' 16"
  body-md:
    fontFamily: Source Sans 3
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Source Sans 3
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.12em
  price:
    fontFamily: Source Sans 3
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.25
    fontFeature: "'tnum' 1, 'lnum' 1"
rounded:
  none: 0px
  sm: 2px
  full: 999px
spacing:
  unit: 8px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  gutter: 1rem
  measure: 38rem
  page: 76rem
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-note:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
  band-sunk:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.on-surface}"
  band-sunk-note:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.secondary}"
  band-slate:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-slate}"
  band-slate-note:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.on-slate-muted}"
  band-slate-accent:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.spice}"
  link-inline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
  link-inline-sunk:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.tertiary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 1rem
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-primary}"
  button-on-slate:
    backgroundColor: "{colors.spice}"
    textColor: "{colors.slate}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    height: 48px
  menu-item:
    textColor: "{colors.on-surface}"
    typography: "{typography.dish}"
  menu-price:
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  menu-rule:
    backgroundColor: "{colors.rule}"
    size: 1px
  nav-current:
    textColor: "{colors.on-surface}"
    backgroundColor: "{colors.surface}"
    typography: "{typography.label-md}"
---

# Épices & Nous · carte de saison

## Overview

La référence est précise : **la carte de saison pliée qu'on pose sur la nappe blanche d'une maison familiale de la campagne namuroise**. Carton crème, une seule encre brun taupe, un filet d'orange épice tiré du logo, et la carte se lit de haut en bas comme on la lirait à table, un verre à la main. En contrepoint, **l'ardoise** : les assiettes de Denis Delvigne sont souvent dressées sur ardoise noire et les salles sont sombres et feutrées ; les sections photographiques et les infos du soir passent donc sur fond ardoise, comme on retourne la carte.

Le public : des couples, des familles et des habitués de l'est namurois qui veulent savoir trois choses (ce qu'on mange, combien ça coûte, quand c'est ouvert) et réserver. Le site doit inspirer confiance et appétit, pas éblouir. Une maison tenue par un couple depuis 1999 : chaleur, retenue, générosité.

Ce que la carte n'est pas : un magazine de luxe, une application, une affiche de festival. Pas de vidéo plein écran, pas de dégradé, pas d'effet de verre, pas de carrousel automatique.

## Colors

Une encre plus un accent, sur carton.

- **Carton** {colors.surface} : le fond de toutes les pages, crème chaud, jamais blanc pur.
- **Carton ombré** {colors.surface-sunk} : la deuxième face du carton, pour les encadrés (menu à 52 €, horaires).
- **Encre** {colors.primary} : brun très sombre, porte toute la typographie, les filets forts et le bouton principal. Jamais de noir pur.
- **Taupe** {colors.secondary} : le brun du logo, pour les descriptions de plats, les légendes et les métadonnées.
- **Épice brûlée** {colors.tertiary} : l'orange du logo assombri pour passer l'AA sur carton ; réservé aux liens et au survol du bouton. Jamais pour un titre.
- **Épice** {colors.spice} : l'orange vif du logo. Interdit sur carton (contraste trop faible) ; il n'apparaît que sur ardoise (texte d'accent, bouton de réservation du soir) et dans les deux pastilles décoratives du nom.
- **Ardoise** {colors.slate}, **craie** {colors.on-slate} et **craie usée** {colors.on-slate-muted} : la face sombre.
- **Filet** {colors.rule} : les points de conduite et filets fins de la carte, uniquement.

## Typography

Deux familles, deux rôles, selon la distinction « type pour un moment / type pour vivre avec ».

- **Newsreader** (serif contemporain à axe de taille optique) porte la voix de la maison : titres, noms de plats, et le texte de l'histoire. L'axe `opsz` est poussé à 60–72 pour les titres (contraste plus fin, plus élégant) et redescend à 16 pour le texte courant (empattements plus robustes, lisibles à l'écran). Graisse 400 à 500 seulement, pas de gras.
- **Source Sans 3** (sans humaniste, chiffres tabulaires) porte l'utile : navigation, étiquettes en petites capitales espacées, descriptions de plats, horaires et **prix**. Les prix sont en chiffres tabulaires alignés à droite, comme une colonne de carte imprimée.
- Échelle : rapport d'environ 1,5 entre niveaux ({typography.display} → {typography.headline-lg} → {typography.headline-md} → {typography.dish}). Les tailles des jetons sont les **maximums** desktop ; à l'écran elles sont fluides (`clamp()`), avec un minimum mobile plus serré pour l'affichage et un corps qui ne descend jamais sous 17 px.
- Mesure : 38rem au plus pour la prose ({spacing.measure}), environ 65 caractères.
- Titres équilibrés (`text-wrap: balance`), paragraphes `text-wrap: pretty`.

## Layout

Une seule colonne de lecture, centrée, posée dans une page de {spacing.page} au plus. La carte est une liste à points de conduite (nom … prix) sur une colonne à 390 px comme à 1440 px : on ne casse pas une carte en grille de cartes. Les photos, elles, sortent de la colonne et vont jusqu'aux bords, comme une assiette qu'on pose devant soi.

Rythme vertical en multiples de {spacing.unit} : {spacing.xl} entre sections sur mobile, {spacing.xxl} sur desktop. Gouttière latérale de {spacing.gutter} minimum à 390 px.

## Elevation & Depth

Aucune ombre portée. La profondeur vient uniquement du passage carton → carton ombré → ardoise, comme les faces d'un objet imprimé.

## Shapes

Angles droits partout. {rounded.sm} uniquement pour les boutons, afin d'adoucir la cible tactile sans en faire une pilule. Les photos ne sont jamais arrondies.

## Motion & Micro-interaction

Presque rien ne bouge : c'est un objet imprimé. Changements d'état (survol, focus) en {motion.state-change.duration}, ouverture du menu mobile en {motion.surface-enter.duration} et fermeture en {motion.surface-exit.duration}, uniquement `opacity` et `translate`. Aucune animation d'entrée au défilement. Sous `prefers-reduced-motion: reduce`, les déplacements disparaissent ; les changements de couleur restent.

## Voice & Content Strategy

- **Ton** : chaleureux, sobre, précis. On parle comme Sophie à l'accueil, pas comme une agence. Pas de points d'exclamation, pas de superlatifs (« exceptionnel », « inoubliable »).
- **Casse** : majuscule initiale seulement pour titres, boutons et menus. Les étiquettes en petites capitales sont obtenues en CSS, jamais tapées en capitales.
- **Termes** : « la carte », « le menu 3 services », « la verrière », « la salle avant ». On écrit « Épices & Nous » avec accent et esperluette.
- **Boutons** : un verbe qui nomme le résultat (« Réserver une table », « Appeler le restaurant »).
- **Nombres** : prix à la belge, virgule décimale et euro après espace insécable (« 33,50 € ») ; heures en « 12 h – 13 h 45 ».
- **Faits** : rien n'est inventé. Ce qui manque est omis ou marqué « à confirmer ».

## Components

- **Ligne de carte** ({components.menu-item}, {components.menu-price}) : nom du plat en Newsreader 500, points de conduite en {colors.rule}, prix tabulaire à droite ; description en Source Sans taupe sur la ligne suivante, mesure limitée.
- **Bouton principal** ({components.button-primary}) : encre sur carton, 48 px de haut, étiquette en petites capitales ; au survol il prend l'épice brûlée.
- **Bouton du soir** ({components.button-on-slate}) : épice vive sur ardoise, pour la réservation dans les bandes sombres.
- **Navigation** : nom de la maison à gauche, quatre liens ; page courante soulignée d'un filet de 2 px ({components.nav-current}), jamais par la seule couleur.
- **Encadré horaires** ({components.band-sunk}) : tableau de jours avec chiffres tabulaires, jour courant non mis en avant (pas de script de date).

## Do's and Don'ts

- **Do** traiter chaque page comme une face de carte : un titre, du texte, des prix alignés.
- **Do** garder l'orange vif sur ardoise uniquement ; sa rareté le rend appétissant.
- **Do** laisser respirer : une section qui finit aux deux tiers de l'écran est correcte.
- **Don't** mettre les plats en cartes à vignettes ou en grille d'icônes.
- **Don't** ajouter d'ombres, d'arrondis larges, de dégradés ou d'effets de verre.
- **Don't** utiliser plus de deux graisses par famille, ni de gras dans Newsreader.
- **Don't** afficher une note d'avis, un nombre de couverts ou un fait non sourcé.
