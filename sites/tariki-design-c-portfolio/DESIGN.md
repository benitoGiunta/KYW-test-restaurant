---
version: alpha
name: Tariki — Carnet de route
description: Système visuel du site vitrine de Tariki (cuisine levantine au feu de bois, Namur). Papier crème, encre charbon, ocre de la flamme du logo et une seule nuit de braises.
colors:
  primary: "#15191A"
  on-primary: "#F4EDE1"
  secondary: "#D3A862"
  on-secondary: "#15191A"
  tertiary: "#A33B17"
  on-tertiary: "#FBF7F0"
  neutral: "#F4EDE1"
  surface: "#FBF7F0"
  on-surface: "#15191A"
  on-surface-muted: "#5A554C"
  ochre-ink: "#7A4E12"
  night: "#0E1112"
  on-night: "#F4EDE1"
  on-night-muted: "#BDB4A4"
  rule: "#D9CDB8"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 4.5rem
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.02em
    fontVariation: "'opsz' 144"
  headline-lg:
    fontFamily: Fraunces
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.015em
    fontVariation: "'opsz' 120"
  headline-md:
    fontFamily: Fraunces
    fontSize: 2rem
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'opsz' 72"
  title:
    fontFamily: Fraunces
    fontSize: 1.375rem
    fontWeight: 600
    lineHeight: 1.25
    fontVariation: "'opsz' 36"
  quote:
    fontFamily: Fraunces
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.3
    fontVariation: "'opsz' 48"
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
  body-sm:
    fontFamily: Commissioner
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Commissioner
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
  price:
    fontFamily: Fraunces
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.2
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'opsz' 24"
  arabic:
    fontFamily: Aref Ruqaa
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.2
rounded:
  none: 0px
  sm: 2px
  md: 4px
  full: 9999px
spacing:
  unit: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  xxl: 7rem
  gutter: 1.5rem
  margin-sm: 1rem
  margin-lg: 3.5rem
  measure: 38rem
  page: 78rem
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
  page-transition:
    duration: 360ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 1rem
  button-primary-hover:
    backgroundColor: "{colors.on-primary}"
    textColor: "{colors.primary}"
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 1rem
  button-ember:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    padding: 1rem
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  band-paper:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  eyebrow:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ochre-ink}"
    typography: "{typography.label-caps}"
  band-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  band-night-muted:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night-muted}"
  night-accent:
    backgroundColor: "{colors.night}"
    textColor: "{colors.secondary}"
    typography: "{typography.arabic}"
  menu-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title}"
  menu-price:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tertiary}"
    typography: "{typography.price}"
  divider:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.on-surface}"
    height: 1px
  nav-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-caps}"
    padding: 0.75rem
---

# Tariki — Carnet de route

## Overview

Tariki veut dire « mon chemin ». Le site se lit comme un **carnet de route** : des pages de papier crème, une encre charbon, l'ocre de la flamme du logo et, une seule fois par page, une nuit de braises. La cuisine est levantine, cuite au charbon et à flamme ouverte ; le récit va de la Syrie à Namur en passant par le Liban, la Turquie et la Grèce. L'interface doit évoquer la chaleur et l'hospitalité sans folklore : pas de motifs orientalistes, pas de dorures. Le rythme est éditorial (grandes respirations, titres serif à fort contraste optique, texte courant sobre) et l'itinéraire Syrie → Belgique sert de fil conducteur graphique (une ligne d'étapes).

Public : Namurois et visiteurs qui cherchent où dîner ou déjeuner, souvent sur téléphone ; les infos pratiques (horaires, téléphone, réservation) doivent être à un geste.

## Colors

La palette est tirée du logo (flamme ocre, lettrage noir) et des braises.

- **Primary — Encre charbon (#15191A) :** texte principal, titres, bouton secondaire. Noir légèrement vert, comme l'encre du logo.
- **Secondary — Ocre flamme (#D3A862) :** la couleur de la flamme du logo. Bouton principal (Réserver) et accents sur fond nuit. Jamais en texte sur fond crème (contraste insuffisant).
- **Tertiary — Braise (#A33B17) :** rouge de braise, réservé aux prix de la carte et aux petits accents sur papier.
- **Neutral — Papier (#F4EDE1) :** fond des bandes de papier ; **Surface (#FBF7F0)** est le fond de page, plus clair.
- **Ochre ink (#7A4E12) :** version foncée de l'ocre pour le texte (surtitres) sur papier.
- **Night (#0E1112) :** la bande « nuit de braises » (photo des braises, citation, horaires) ; texte **on-night (#F4EDE1)** et **on-night-muted (#BDB4A4)**.
- **Rule (#D9CDB8) :** filets et séparateurs de la carte.

Tous les couples texte/fond visent WCAG AA (4,5:1).

## Typography

Deux familles à contraste structurel net (serif optique + sans humaniste), plus une calligraphie réservée au seul mot طريقي.

- **Fraunces** (variable, axe `opsz` 9–144, graisses 400–600) pour les titres, la citation et les prix : un serif « Old Style » doux aux empattements marqués, cousin du lettrage TARIKI du logo. L'axe optique est poussé à 144 pour les grands titres (contraste fin) et ramené à 24 pour les prix.
- **Commissioner** (variable 300–700) pour le texte courant, la navigation et les étiquettes : sans humaniste, grande hauteur d'x, lisible sur mobile.
- **Aref Ruqaa** (700), sous-ensemble limité aux quatre glyphes de طريقي (6 Ko), uniquement pour le nom en arabe.

Échelle : rapport d'environ 1,333 (quarte) entre niveaux, tailles fluides avec `clamp()` en `rem` (maximum ≤ 2,5 × minimum). Texte courant 17 px minimum, interlignage 1,6, mesure ≤ 38rem (~65 caractères). Les surtitres sont en capitales espacées (0,14em) et courts. Chiffres tabulaires (`tnum`) pour les prix et les horaires.

## Layout

Grille fluide à 12 colonnes au-delà de 64rem, une colonne en dessous ; largeur de page maximale 78rem, marges 1rem (mobile) à 3,5rem (desktop). Espacement sur une échelle en rem (0,5 / 1 / 1,5 / 2,5 / 4 / 7). Les blocs de texte ne dépassent jamais la mesure (38rem). La carte se compose en deux colonnes sur grand écran, prix alignés à droite sur une ligne de conduite pointillée.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des **tons** (surface → papier → nuit) et des filets `rule`. La seule « profondeur » photographique est la bande nuit des braises, assombrie par un dégradé pour garantir le contraste du texte.

## Shapes

Formes architecturales : coins droits pour les surfaces et les images, sauf une **arche** (demi-cercle en tête) utilisée comme cadre pour les visuels, écho des arches levantines. Les boutons sont en pilule (`rounded.full`). Filets de 1 px.

## Motion & Micro-interaction

Mouvement rare et lent, comme une braise qui s'anime. Les changements d'état (survol, focus) prennent 140 ms ; l'entrée des blocs au défilement (opacité + légère translation) utilise les animations liées au défilement CSS (`animation-timeline: view()`), en amélioration progressive sans repli JS. Les navigations entre pages utilisent les transitions de vue inter-documents (fondu de 360 ms). Tout mouvement spatial est conditionné à `prefers-reduced-motion: no-preference` ; rien ne boucle, rien ne clignote.

## Voice & Content Strategy

- **Ton :** chaleureux, sobre, direct. Phrases courtes, à la première personne du pluriel quand le restaurant parle (« notre route »). Pas d'exclamations ni de superlatifs.
- **Capitalisation :** casse de phrase partout (titres, boutons, menus).
- **Terminologie :** « la carte » (pas « le menu ») ; « au feu de bois » ; « mezzés à partager » ; « formule midi ».
- **Boutons :** verbe + objet (« Réserver une table », « Voir la carte », « Appeler le restaurant »).
- **Données manquantes :** jamais inventées ; mention « à confirmer » en petit.
- **Nombres :** prix en euros sans décimales inutiles (« 9 € », espace insécable), horaires au format 24 h « 18:00–21:00 ».

## Components

- **Bouton principal** (`button-primary`) : pilule ocre, texte charbon en capitales espacées ; au survol, passe en crème.
- **Bouton secondaire** (`button-secondary`) : pilule charbon, texte crème.
- **Entrée de carte** (`menu-item`, `menu-price`) : nom en Fraunces 600, description en Commissioner muted, prix en braise à chiffres tabulaires, ligne de conduite pointillée `rule`.
- **Bande nuit** (`band-night`) : photo des braises, texte crème, accent ocre, nom arabe en Aref Ruqaa.
- **Lien de navigation** (`nav-link`) : capitales espacées ; page courante soulignée d'un trait ocre foncé (pas seulement la couleur).
- **Itinéraire** : liste ordonnée Syrie → Liban → Turquie → Grèce → Belgique → Namur, reliée par un filet, dernière étape en braise.

## Do's and Don'ts

- Do garder une seule bande nuit par page, pour qu'elle reste un événement.
- Do utiliser l'ocre flamme seulement sur fond nuit ou comme fond de bouton ; en texte sur papier, utiliser `ochre-ink`.
- Do afficher horaires, téléphone et bouton de réservation sur chaque page (pied de page).
- Don't inventer de photo de plat, d'avis, de chef ou de chiffre.
- Don't utiliser d'ombres, de dégradés décoratifs ou de motifs « orientaux » génériques.
- Don't utiliser plus de deux graisses par famille sur un même écran.
- Don't animer autre chose que `opacity` et `transform`.
