---
version: alpha
name: La carte noire
description: Les Terrasses de Crupet, site D3. Le site se feuillette comme la carte de la maison, chemise noire au médaillon cuivré, pages blanches en machine à écrire cuivrée.
colors:
  cover: "#141414"
  paper: "#FFFFFF"
  ink: "#1D1A18"
  ink-soft: "#5A524D"
  copper: "#A04820"
  copper-on-cover: "#D88A5A"
  on-cover: "#F2EDE9"
  on-cover-soft: "#B9AEA6"
  rule: "#E6DED8"
  rule-on-cover: "#3A332F"
  photo-wait: "#2A2421"
typography:
  cover-title:
    fontFamily: Jost
    fontSize: 4.5rem
    fontWeight: 300
    lineHeight: 1
    letterSpacing: 0.06em
  page-title:
    fontFamily: Jost
    fontSize: 2.5rem
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: 0.05em
  section-title:
    fontFamily: Jost
    fontSize: 1.75rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.04em
  body:
    fontFamily: Jost
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Jost
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  carte-item:
    fontFamily: Courier Prime
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.02em
  carte-head:
    fontFamily: Courier Prime
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.12em
  carte-note:
    fontFamily: Courier Prime
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: 0px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  gutter: 24px
  measure: 64ch
motion:
  page-in:
    duration: 520ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    timingFunction: ease-out
  hover:
    duration: 180ms
    timingFunction: ease
components:
  cover-panel:
    backgroundColor: "{colors.cover}"
    textColor: "{colors.on-cover}"
    rounded: "{rounded.none}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  button-primary:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: 14px 22px
  button-on-cover:
    backgroundColor: "{colors.copper-on-cover}"
    textColor: "{colors.cover}"
    rounded: "{rounded.none}"
    padding: 14px 22px
  carte-line:
    textColor: "{colors.ink}"
    typography: "{typography.carte-item}"
  carte-price:
    textColor: "{colors.copper}"
    typography: "{typography.carte-item}"
  medallion:
    backgroundColor: "{colors.copper}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
---

## Overview

**Objet directeur : la carte de la maison** (`photos/22-carte-menu-sur-table.jpg`, mise en page lue dans `site-actuel/carte.pdf`). Chemise noire mate, médaillon cuivré « T », pages blanches en machine à écrire cuivrée avec points de conduite jusqu'au prix. Le site se feuillette comme elle : chaque page s'ouvre sur une couverture noire posée à côté d'une planche photo, puis tourne sur des pages blanches composées comme la carte.

### Implementation principles

- **Typography** : deux familles aux rôles fixes. Jost (les capitales minces du logo) pour les titres, en capitales espacées pour les titres de couverture seulement ; Jost bas de casse pour la prose. Courier Prime (la machine à écrire de la carte) pour tout ce qui est « carte » : noms de plats, prix, horaires, téléphone, légendes. Jamais de serif d'affichage, jamais de script (le script reste dans le logo), jamais de mot en italique coloré.
- **Color** : noir de chemise, blanc de page, cuivre du médaillon. Le cuivre a deux teintes selon le fond (sur blanc `#A04820`, sur noir `#D88A5A`) et deux rôles seulement : prix et actions. Le noir couvre au plus la couverture et le dos de chaque page (≈ 30 % de la hauteur), le reste est blanc. Le sarcelle de la salle reste dans les photos, il n'est jamais peint.
- **Spacing** : pages aérées (96 px entre sections à 1 440, 48 px à 390), listes de carte serrées (lignes à 1,45). Mesure de prose 64 ch. Pas de padding uniforme : la carte est dense, la prose respire.
- **Imagery** : planches posées sur la page, jamais à fond perdu à 1 440 (largeur ≤ native / 1,2). Deux ratios (3:2 héros, 4:5 support), traitement commun `saturate(.88) sepia(.06) contrast(1.04)`, angles droits, aucun texte sur photo. Un héros par page. Substitut sans photo : le médaillon cuivré (disque) et la ligne à points de conduite.
- **Hierarchy** : couverture (titre de page en capitales minces cuivrées) → page (titres de section Jost, puis lignes de carte). Aucune numérotation de section, aucun sur-titre en capitales au-dessus des titres, aucun compteur ni icône de puce : les seules capitales de la carte sont les en-têtes de catégorie, comme sur la carte imprimée.

## Colors

- **cover (#141414)** : noir mat de la chemise de carte. Couvertures et dos de page.
- **paper (#FFFFFF)** : pages intérieures de la carte, blanc franc (pas de crème).
- **ink (#1D1A18)** : texte courant, 17,3:1 sur blanc.
- **ink-soft (#5A524D)** : descriptions de plats, légendes, 7,6:1.
- **copper (#A04820)** : cuivre relevé sur le médaillon du logo. Prix, liens, bouton principal sur blanc (6,1:1).
- **copper-on-cover (#D88A5A)** : cuivre éclairé, pour le texte et les boutons sur la couverture noire (6,8:1).
- **on-cover / on-cover-soft** : texte sur noir (prose et secondaire, ≥ 8,4:1).
- **rule / rule-on-cover** : filets fins et points de conduite.
- **photo-wait (#2A2421)** : fond de réservation des photos pendant le chargement.

## Typography

Échelle à rapport 1,333 (quarte) bornée par `clamp()` entre 390 et 1 440 px. Corps 18 px (17 px mini sur mobile via clamp sur 1,0625–1,125 rem). Titres `text-wrap: balance`, prose `text-wrap: pretty`. Polices auto-hébergées en WOFF2 (≈ 64 Ko au total), `font-display: swap`, Jost variable préchargée.

## Layout

Grille de 12 colonnes, conteneur de 1 320 px avec gouttières de 24 px (pas le 1 200 px par défaut). La couverture occupe 5 colonnes, la planche héros 7 colonnes plafonnées à 1 000 px. À 390 px : couverture pleine largeur au-dessus de la planche ; les lignes de carte gardent leurs points de conduite, la description passe sous le nom.

## Elevation & Depth

Aucune ombre. La profondeur vient du contraste couverture noire / page blanche, comme une chemise ouverte sur la table.

## Shapes

Angles droits partout (la carte imprimée est à angles vifs). Une seule forme ronde : le médaillon cuivré (logo et substitut des horaires).

## Motion & Micro-interaction

Mouvement minimal : entrée de la couverture et de la planche au chargement (opacité + 12 px, 520 ms, ease-out fort), retour de pression 120 ms sur les boutons (scale .97), soulignement des liens qui glisse au survol. Tout est désactivé sous `prefers-reduced-motion`, et rien n'est caché sans JS.

## Voice & Content Strategy

Faits seulement depuis `donnees.json`. Phrases courtes, au présent, voix de la maison (« nous »), sans superlatif. Ce qui manque est omis.

## Components

- **cover-panel** : panneau noir pleine hauteur avec logo (PNG d'origine sur noir), titre en capitales minces cuivrées, phrase, actions.
- **carte-line** : nom (Courier Prime) · points de conduite · prix cuivré ; description éventuelle en Jost dessous.
- **medallion** : disque cuivré, porte les horaires.
- **button-primary / button-on-cover** : rectangles à angles vifs, texte Courier Prime en capitales espacées (comme les en-têtes de la carte).

## Do's and Don'ts

- Faire : des listes à points de conduite pour tout ce qui a un prix ou une heure.
- Faire : une planche photo à taille native, légendée en machine à écrire.
- Ne pas faire : fond perdu photo à 1 440, texte sur photo, rangées de trois cartes, sur-titres, numéros de section, crème + serif + italique.
- Ne pas faire : peindre le sarcelle ou inventer une texture de cuivre au-delà du médaillon.
