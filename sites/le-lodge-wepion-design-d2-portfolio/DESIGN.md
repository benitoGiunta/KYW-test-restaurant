---
version: alpha
name: Le Lodge Wépion — Ligne d'eau
description: Site vitrine de la brasserie Le Lodge, au bord de la Meuse à Wépion. Direction « Ligne d'eau » (variante R&D D2).
colors:
  primary: "oklch(21% 0.008 235)"
  on-primary: "oklch(96.5% 0.006 85)"
  secondary: "oklch(38% 0.03 135)"
  on-secondary: "oklch(96.5% 0.006 85)"
  tertiary: "oklch(46% 0.16 30)"
  on-tertiary: "oklch(96.5% 0.006 85)"
  tertiary-pressed: "oklch(40% 0.15 30)"
  neutral: "oklch(96.5% 0.006 85)"
  surface-sunken: "oklch(91% 0.022 72)"
  ink-muted: "oklch(40% 0.012 235)"
  meuse: "oklch(52% 0.035 130)"
  chene: "oklch(63% 0.05 61)"
typography:
  display-xl:
    fontFamily: Belleza
    fontSize: 4.5rem
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Belleza
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.005em
  headline-md:
    fontFamily: Belleza
    fontSize: 1.875rem
    fontWeight: 400
    lineHeight: 1.15
  title-sm:
    fontFamily: Instrument Sans
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.35
  body-lg:
    fontFamily: Instrument Sans
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Instrument Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: Instrument Sans
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
  gauge-mono:
    fontFamily: DM Mono
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.06em
rounded:
  none: 0px
  sm: 2px
  arch: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  gutter: 24px
  measure: 66ch
motion:
  press:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 240ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  reveal:
    duration: 700ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  page:
    duration: 320ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  page-muted-text:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink-muted}"
  band-sunken:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.primary}"
  notice-meuse:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    padding: 16px
  band-ardoise:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 52px
  button-primary-pressed:
    backgroundColor: "{colors.tertiary-pressed}"
    textColor: "{colors.on-tertiary}"
  button-ghost:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    height: 52px
  price-tag:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.tertiary}"
    typography: "{typography.title-sm}"
  gauge-rule:
    backgroundColor: "{colors.chene}"
    textColor: "{colors.primary}"
    typography: "{typography.gauge-mono}"
    height: 1px
  meuse-wash:
    backgroundColor: "{colors.meuse}"
    textColor: "{colors.on-secondary}"
  image-arch:
    rounded: "{rounded.arch}"
---

## Overview

**Ligne d'eau.** Le site se lit comme la façade du Lodge vue depuis la Meuse : un monde d'horizontales (la roche, l'eau, la terrasse, la table) interrompu par une seule courbe, la grande baie en demi-lune de la façade (photos `01-facade-jour.jpg`, `10-salle-voutee.jpg`, `08-facade-nuit.jpg`). Cette lunette est l'objet directeur : c'est la seule forme courbe autorisée, réservée aux images principales. Le reste est droit, posé sur une « ligne d'eau » graduée comme une échelle de crue.

Le contexte commande le ton : la maison de Wépion est fermée depuis l'incendie du 21 mai 2026 et l'équipe accueille ses clients au Wine & More, à Erpent. Le site est donc d'abord un **avis clair** (où trouver l'équipe, comment réserver), puis une vitrine de la carte et de la maison qui reviendra au bord de l'eau. Aucune date de réouverture n'est promise.

Direction verrouillée (Refero, sans MCP, à partir des références de métier embarquées et de la matière photo) :
- **Référence dominante** : la signalétique riveraine et les relevés de niveau (échelle de crue, plaque gravée), pas l'« éditorial calme ».
- **À préserver** : fond minéral clair, encre ardoise, une seule courbe (lunette), graduations fines, rouge fraise réservé à l'action.
- **Emprunt limité** : la capitale humaniste à empattements évasés du logo « LE LODGE » (titres en Belleza, cousine de ce dessin).
- **Rejeté** : fond sombre par défaut (malgré le site actuel), cartes à ombre, mot isolé en italique ou en couleur, palette olive/terracotta générique, dégradés.

## Colors

Palette prélevée par code dans les photos (k-moyennes en OKLab, couleur « vive » de chaque groupe), puis arbitrée parmi trois approches : **A « Façade de jour »** (clair minéral 60, ardoise 30, fraise 10), **B « Salle du soir »** (ardoise 60, chêne 30, sable 10 ; rejetée : sombre par défaut et lecture longue de la carte plus pénible), **C « Meuse »** (lavis vert-gris dominant, accent roche ; rejetée : glisse vers le cliché olive/terre). **A est retenue**, le vert-gris de la Meuse gardé en rôle secondaire (l'avis de situation).

- **Neutral, crépi de façade (oklch 96.5% 0.006 85)** : 60 % de la surface, fond de toutes les pages.
- **Primary, ardoise (oklch 21% 0.008 235)** : 30 %, texte, filets, bandeau du pied de page. Toits, châssis et sol en marbre noir des photos.
- **Tertiary, fraise de Wépion (oklch 46% 0.16 30)** : 10 % au plus, uniquement les actions (Réserver, Appeler) et les prix. Prélevée sur les fraises du dessert `04-dessert-coupelle.jpg`.
- **Secondary, Meuse profonde (oklch 38% 0.03 135)** : fond de l'avis de situation, rien d'autre.
- **Surface-sunken, biscuit (oklch 91% 0.022 72)** : bandes de repos (carte, citations).
- **Chêne (oklch 63% 0.05 61)** : décoratif seulement (graduations, filets fins), jamais du texte.
- **Ink-muted (oklch 40% 0.012 235)** : légendes et descriptions de plats sur fond clair seulement (pas sur biscuit).

Contrastes mesurés (APCA Lc / WCAG) : ardoise sur crépi 97,5 / 16:1 ; ardoise sur biscuit 86,8 / 13,5:1 ; ink-muted sur crépi 84,2 / 8,3:1 ; crépi sur fraise 82,6 / 7:1 ; fraise sur crépi 78,5 / 7:1 ; crépi sur Meuse profonde 89,4 / 8,9:1. Tout texte courant ≥ Lc 75.

Tokens en trois étages dans le CSS : références `--ref-*` (oklch) → sémantiques `--color-*` (exportées de ce fichier) → composants (`--btn-bg`, `--price`…). Survols dérivés en `oklch(from …)`, jamais une seconde couleur saisie à la main.

## Typography

- **Belleza** (titres) : capitale humaniste évasée, parente du dessin du logo. Une seule graisse, utilisée grande (≥ 30 px) pour que ses fins contrastes tiennent.
- **Instrument Sans** (texte, 400 à 600, variable) : grotesque sobre, très lisible ; corps 17 px (19 px pour les chapeaux), interligne 1,6, mesure ≤ 66 caractères ; capitales espacées de 0,14 em pour les étiquettes.
- **DM Mono** (graduations, coordonnées, heures) : la voix du « relevé », toujours petite.
- Échelle : 13 / 17 / 19 / 30 / 48 / 72 px (rapport ≈ 1,5 aux paliers de titre), réduite par `clamp()` sur mobile. Chiffres tabulaires pour les prix. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Polices auto-hébergées en WOFF2, `font-display: swap`, ≈ 64 Ko en tout.

## Layout

Grille de 12 colonnes, marges de 24 px (mobile) à 64 px (1440 px), contenu ≤ 1280 px. Rythme vertical par paliers de 8 (48 / 96 px entre sections). Chaque section est séparée par la **ligne d'eau** : filet ardoise de 1 px portant une graduation chêne tous les 16 px (une marque haute tous les 5). La lunette (image à sommet en demi-cercle) n'apparaît qu'une fois par page, sur l'image principale.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des strates de couleur (crépi → biscuit → Meuse → ardoise) et des filets, comme des couches de terrain.

## Shapes

Angles droits partout (rayon 2 px sur les boutons pour adoucir l'arête). Une seule courbe : `image-arch`, demi-cercle complet au sommet des images principales.

## Motion & Micro-interaction

Pondération (design-motion-principles, mode Create) : Jakub (finition de production) en principal, Emil (retenue, fréquence) en second. Filtre de fréquence : la navigation et les liens de la carte, vus souvent, ont des retours de 140 à 240 ms ; seule l'arrivée sur une page (rare) a droit à une révélation plus lente de la lunette (clip-path, 700 ms). Transitions entre pages par `@view-transition { navigation: auto; }` avec noms partagés `logo` et `hero`. Survol signé : soulignement qui se trace depuis la gauche sur les liens, la ligne d'eau qui « monte » sous les cartes de choix, léger zoom (1,03) dans le cadre des images. Tout est dans `@media (prefers-reduced-motion: no-preference)` ; sans mouvement, tout reste visible et identique.

## Voice & Content Strategy

Français de Belgique, vouvoiement, phrases courtes. Les faits viennent uniquement des données du restaurant. Ce qui n'est pas connu n'est pas écrit, ou se dit en formule client (« Demandez la carte du jour à l'équipe »). Aucune année en dur sauf les faits datés (incendie du 21 mai 2026). Pas de superlatifs publicitaires.

## Components

- **Avis de situation** (`notice-meuse`) : en tête de chaque page, dit où est l'équipe et comment réserver.
- **Bouton principal** (`button-primary`) : fraise, capitales espacées, 52 px de haut, retour d'appui `scale(0.97)`.
- **Bouton fantôme** (`button-ghost`) : filet ardoise, même gabarit.
- **Ligne de carte** : nom (600), description (ink-muted), prix en fraise aligné à droite en chiffres tabulaires.
- **Ligne d'eau** (`gauge-rule`) : séparateur gradué.
- **Lunette** (`image-arch`) : image principale à sommet en demi-cercle.

## Do's and Don'ts

- Faire : une seule lunette par page, le rouge seulement pour agir ou pour un prix, des filets plutôt que des boîtes.
- Faire : dire la fermeture de Wépion et l'accueil au Wine & More partout où l'on parle de réserver.
- Ne pas faire : cartes à ombre, fond sombre généralisé, mot en italique de couleur dans un titre, dégradés, animations en boucle.
- Ne pas faire : promettre une date de réouverture, afficher des horaires du Wine & More, des avis chiffrés ou un parking.
