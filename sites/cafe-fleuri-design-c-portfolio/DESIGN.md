---
version: alpha
name: Café Fleuri — Carnet de brunch
description: Système visuel du site vitrine du Café Fleuri (café-brunch, rue des Fossés Fleuris, Namur). Papier crème, encre vert bouteille, framboise et miel ; aucune photo, des pétales en CSS.
colors:
  primary: "#1F3A2C"
  on-primary: "#F7F0E4"
  secondary: "#A63A4E"
  on-secondary: "#FFF8F0"
  tertiary: "#E2A93B"
  on-tertiary: "#1F3A2C"
  neutral: "#F7F0E4"
  surface: "#F7F0E4"
  surface-alt: "#EFE3CF"
  on-surface: "#231C18"
  on-surface-muted: "#5C5048"
  petal: "#F2C9C4"
  line: "#B9A88F"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 6rem
    fontWeight: 560
    lineHeight: 0.95
    letterSpacing: -0.025em
    fontVariation: "'SOFT' 100, 'opsz' 144"
  headline-lg:
    fontFamily: Fraunces
    fontSize: 3.5rem
    fontWeight: 540
    lineHeight: 1.05
    letterSpacing: -0.02em
    fontVariation: "'SOFT' 100, 'opsz' 120"
  headline-md:
    fontFamily: Fraunces
    fontSize: 2.25rem
    fontWeight: 520
    lineHeight: 1.12
    letterSpacing: -0.01em
    fontVariation: "'SOFT' 100, 'opsz' 72"
  headline-sm:
    fontFamily: Fraunces
    fontSize: 1.5rem
    fontWeight: 540
    lineHeight: 1.2
    fontVariation: "'SOFT' 100, 'opsz' 36"
  quote:
    fontFamily: Fraunces
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.3
    fontVariation: "'SOFT' 100, 'opsz' 72"
  body-lg:
    fontFamily: Commissioner
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Commissioner
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Commissioner
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Commissioner
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Commissioner
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.04em
  price:
    fontFamily: Commissioner
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1, 'lnum' 1"
  sm:
    display:
      fontFamily: Fraunces
      fontSize: 3.25rem
      fontWeight: 560
      lineHeight: 1
      letterSpacing: -0.02em
      fontVariation: "'SOFT' 100, 'opsz' 96"
    headline-lg:
      fontFamily: Fraunces
      fontSize: 2.25rem
      fontWeight: 540
      lineHeight: 1.08
      letterSpacing: -0.015em
      fontVariation: "'SOFT' 100, 'opsz' 72"
rounded:
  none: 0px
  sm: 6px
  md: 14px
  lg: 32px
  full: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  2xl: 4rem
  3xl: 6.5rem
  gutter: 1.5rem
  page-max: 76rem
  prose-max: 40rem
  margin-mobile: 1rem
  margin-desktop: 3rem
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  petal-bloom:
    duration: 900ms
    delay: 120ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-muted-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 1rem
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 1rem
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
  section-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  menu-card:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 2rem
  menu-card-price:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  note-chip:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 0.375rem
  petal-panel:
    backgroundColor: "{colors.petal}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
  divider:
    backgroundColor: "{colors.line}"
    textColor: "{colors.on-surface}"
  surface-neutral:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
---

# Café Fleuri — Carnet de brunch

## Overview

Le Café Fleuri est un petit café-brunch « cocooning » du centre de Namur, rue des Fossés Fleuris, né en 2020 du succès des brunchs du Bistro Bisou. Le site doit sentir la table du dimanche : chaleureux, gourmand, un peu espiègle, jamais tape-à-l'œil.

Aucune photo du lieu n'existe. Le système le revendique : la typographie porte l'appétit (un Fraunces doux, presque pâtissier) et un motif de **pétales en CSS** — quatre ou cinq ellipses superposées, couleurs framboise, miel et rose pâle — tient lieu d'illustration. Ces formes sont abstraites et assumées comme telles ; elles ne simulent jamais un plat ou une salle.

Le ton graphique est celui d'un carnet imprimé : papier crème, encre vert bouteille, grandes respirations, filets fins. Une seule couleur vive par écran domine.

Honnêteté des données : les informations incertaines (horaires, prix anciens, statut d'activité) sont signalées par la puce « à confirmer » et jamais mises en avant comme des certitudes.

## Colors

La palette part du papier et de l'encre, puis ajoute deux saveurs.

- **Feuillage (#1F3A2C) — `primary`** : vert bouteille profond. Titres, boutons principaux, bandeaux pleins. Il évoque la terrasse et les plantes d'un café « fleuri ».
- **Framboise (#A63A4E) — `secondary`** : clin d'œil à la limonade maison à la framboise citée par les clients. Liens, survol des boutons, détails de pétale. Contraste 5,5:1 sur le papier.
- **Miel (#E2A93B) — `tertiary`** : sirop d'érable et pancakes. Réservé aux puces d'information et à un pétale ; jamais en texte sur le papier (contraste insuffisant), toujours avec l'encre Feuillage par-dessus.
- **Papier (#F7F0E4) — `neutral` / `surface`** : fond de toutes les pages, plus doux qu'un blanc pur.
- **Papier gaufré (#EFE3CF) — `surface-alt`** : cartes de la carte et blocs d'infos.
- **Encre (#231C18) — `on-surface`** et **Encre adoucie (#5C5048) — `on-surface-muted`** : texte courant et métadonnées (sources, mentions).
- **Pétale (#F2C9C4)** : panneaux d'accent et formes décoratives.
- **Filet (#B9A88F) — `line`** : séparateurs et contours (contraste non textuel ≥ 3:1 non requis pour un filet décoratif ; les contours de contrôles utilisent Feuillage).

## Typography

Deux familles, contraste de structure (serif doux + sans humaniste), toutes deux variables et auto-hébergées en WOFF2 (sous-ensemble latin, ~120 Ko au total).

- **Fraunces** (axe `SOFT` figé à 100, axe `opsz` libre) pour les titres, les citations et les noms de plats : un « old style » aux terminaisons arrondies, gourmand comme une enseigne de pâtisserie. L'italique (un seul style, poids 400) sert aux accroches et citations.
- **Commissioner** pour le texte courant, les libellés et les prix : sans humaniste à grand œil, très lisible à 17 px, avec chiffres tabulaires pour les prix.
- Corps de texte à 17 px (1,0625 rem) minimum, interlignage 1,65, mesure plafonnée à 40 rem (~65 caractères).
- Échelle des titres d'un rapport ~1,5 : 6 → 3,5 → 2,25 → 1,5 rem sur grand écran ; les tailles d'affichage deviennent fluides (`clamp()`) entre les jetons `sm` (mobile) et les jetons de base (bureau).
- Libellés en petites capitales espacées (0,08 em) uniquement pour les surtitres et la navigation, jamais pour l'emphase.

## Layout

Grille fluide sur mobile (marges de 1 rem), largeur maximale de 76 rem sur bureau avec marges de 3 rem. Rythme vertical sur une échelle 0,25 / 0,5 / 1 / 1,5 / 2,5 / 4 / 6,5 rem : les sections respirent (6,5 rem entre elles sur bureau), les éléments d'un même groupe restent serrés. Les blocs de texte ne dépassent jamais 40 rem de large. La page d'accueil alterne une colonne éditoriale large et une colonne de pétales ; la carte est une liste à deux colonnes sur bureau, une sur mobile.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des **aplats tonals** (papier → papier gaufré → pétale → Feuillage plein) et de filets fins. Les pétales superposés utilisent `mix-blend-mode: multiply` pour donner une impression d'encre d'imprimerie qui se chevauche.

## Shapes

Formes douces : rayon de 32 px pour les cartes et panneaux, pilules pour les boutons et les puces, 6 px pour les petits éléments (champs, focus). Le motif signature est le pétale : ellipse au rayon `50% 50% 50% 50% / 60% 60% 40% 40%`, tournée autour d'un cœur commun.

## Motion & Micro-interaction

Le mouvement est rare et lent à l'entrée. Seule la fleur d'accueil « éclot » une fois au chargement (rotation et échelle des pétales, 900 ms, décélération), uniquement si `prefers-reduced-motion: no-preference` ; sinon elle s'affiche directement dans son état final. Les retours d'interaction (couleur des boutons, soulignement des liens) durent 120 ms et restent actifs même en mouvement réduit. On n'anime que `transform`, `translate`, `rotate`, `scale` et `opacity`. Rien ne boucle.

## Voice & Content Strategy

- **Ton** : chaleureux, simple, précis. Pas de superlatifs inventés, pas de points d'exclamation, pas de promesse non vérifiée.
- **Casse** : casse de phrase partout (titres, boutons, navigation).
- **Terminologie** : « brunch » (jamais « brunch box »), « la carte », « fait maison », « appeler » pour réserver.
- **Libellés d'action** : verbe + résultat (« Appeler le café », « Voir la carte », « Itinéraire »).
- **Données incertaines** : puce « à confirmer » à côté de la donnée, source citée en petit (Petit Futé, Restaurant Guru, info-lux…). Un prix absent s'écrit « prix non communiqué », jamais un montant estimé.
- **Nombres** : euros à la française (`21,95 €`), heures en `9 h – 14 h 30`, téléphone au format `+32 81 65 89 15`.

## Components

- **Bouton principal** (`button-primary`) : pilule Feuillage, texte papier, libellé en petites capitales ; au survol, il passe en Framboise. Utilisé pour l'appel téléphonique.
- **Bouton secondaire** (`button-secondary`) : pilule au contour Feuillage sur le papier.
- **Lien** (`link`) : Framboise, soulignement fin décalé, épaissi au survol.
- **Carte de plat** (`menu-card`) : bloc papier gaufré arrondi, nom en Fraunces, description en Commissioner, prix ou « prix non communiqué » aligné à droite (`menu-card-price`).
- **Puce d'information** (`note-chip`) : pilule Miel avec encre Feuillage, pour « à confirmer » et les sources.
- **Panneau pétale** (`petal-panel`) : fond rose pâle pour les encarts (promo étudiants, citation presse).
- **Bandeau** (`section-band`) : aplat Feuillage pleine largeur pour l'appel à réserver.
- **Focus** : contour de 3 px Framboise décalé de 3 px sur tous les éléments interactifs (`:focus-visible`), remplacé par `Highlight` en mode couleurs forcées.

## Do's and Don'ts

- Do signaler chaque donnée incertaine avec la puce « à confirmer » et sa source.
- Do garder le Miel pour les aplats et les pétales, jamais pour du texte sur le papier.
- Do respecter un contraste AA (4,5:1) pour tout texte, 3:1 pour les contours de contrôles et l'anneau de focus.
- Don't utiliser de photo de stock ni d'image générée présentée comme le lieu ou les plats.
- Don't afficher d'horaires d'ouverture comme certains, ni « ouvert 7j/7 ».
- Don't mélanger plus de deux familles ni plus de trois graisses sur un écran.
- Don't animer la mise en page (largeur, hauteur, position) ni faire boucler une animation.
