---
version: alpha
name: Escale en Vue ! — Belvédère
description: Système visuel du site D (maquette KYW). Une terrasse de saison au-dessus de la vallée, à Dave ; le ciel, la ligne d'horizon et l'affiche des horaires 2026 dictent le système.
colors:
  primary: "#13293D"
  on-primary: "#FFFFFF"
  paper: "#FFFFFF"
  ink: "#13293D"
  ink-muted: "#46596B"
  sky: "#DCEEF8"
  sky-deep: "#7FB9DD"
  line: "#BFD3E1"
  apero: "#1D5E2A"
  on-apero: "#FFFFFF"
  maison: "#A9420C"
  on-maison: "#FFFFFF"
  local: "#0F4D6E"
  on-local: "#FFFFFF"
  closed: "#EEF2F5"
  on-closed: "#46596B"
  focus: "#A9420C"
typography:
  display-xl:
    fontFamily: Bricolage Grotesque
    fontSize: 128px
    fontWeight: 760
    lineHeight: 0.9
    letterSpacing: -0.035em
    fontVariation: "'wdth' 80, 'opsz' 96"
  display-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: 720
    lineHeight: 0.98
    letterSpacing: -0.025em
    fontVariation: "'wdth' 85, 'opsz' 72"
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: 680
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 90, 'opsz' 32"
  title-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 21px
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: 0em
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.06em
  figure-md:
    fontFamily: Bricolage Grotesque
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  sm: 4px
  pill: 999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 16px
  gutter-wide: 48px
  measure: 66ch
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
  horizon-draw:
    duration: 900ms
    delay: 120ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    padding: 14px 22px
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    rounded: "{rounded.pill}"
    padding: 13px 21px
  season-banner:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 12px 16px
  chip-apero:
    backgroundColor: "{colors.apero}"
    textColor: "{colors.on-apero}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  chip-maison:
    backgroundColor: "{colors.maison}"
    textColor: "{colors.on-maison}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  chip-local:
    backgroundColor: "{colors.local}"
    textColor: "{colors.on-local}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  week-day-closed:
    backgroundColor: "{colors.closed}"
    textColor: "{colors.on-closed}"
    typography: "{typography.label-md}"
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-md}"
  horizon-rule:
    backgroundColor: "{colors.sky-deep}"
    textColor: "{colors.ink}"
    height: 2px
  hairline:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.focus}"
---

## Overview

**Belvédère.** Le site traite Escale en Vue ! comme un point de vue plutôt que comme un restaurant de plus : le ciel occupe le haut des pages, une ligne d'horizon fine traverse chaque section, et l'information pratique (jours, heures, ce qu'on y sert) se lit comme l'affiche des horaires 2026 que le lieu publie lui-même. Le ton est clair, en plein air, honnête : une terrasse saisonnière, tables dehors uniquement, cuisine « fraîcheur, respectable, variée et imparfaite ».

Direction verrouillée (méthode Refero, sans MCP, à partir des sources propres du lieu) :

- **Référence principale** : l'affiche « horaires 2026 » du restaurant (grille hebdomadaire, trois pictogrammes à rôle fixe : apéro vert, plat maison orange, local bleu pétrole) et la photo héro terrasse-vallée.
- **Préserver** : ciel clair et fond blanc (mode clair), grille de semaine lisible d'un coup d'œil, trois couleurs de rôle jamais réaffectées, photo pleine largeur pour le panorama, logo au trait vert conservé tel quel.
- **Emprunter seulement** : le bleu ciel du bandeau du site actuel (bande saison) ; le trait dessiné du logo comme épaisseur des filets (2 px).
- **Rejeter** : fond crème, serif éditoriale avec mot en italique, palette olive/terracotta décorative, cartes à ombre, mode sombre, grille « fonctionnalités » à trois colonnes.

## Colors

Fond `paper` blanc, encre `ink` bleu nuit pétrole (texte de titre, bouton principal), `ink-muted` pour le texte courant. `sky` est la seule teinte de surface : bande saison, haut de page, encarts d'information. `sky-deep` ne sert qu'à la ligne d'horizon décorative.

Les trois couleurs de rôle viennent de l'affiche du lieu et gardent leur sens partout :

- `apero` (vert bouteille) : apéro, planchette, douceurs.
- `maison` (orange brûlé) : plat maison sur réservation. Sert aussi d'anneau de focus (contraste 5,9:1 sur blanc).
- `local` (bleu pétrole) : bocaux d'artisans et produits locaux.

Elles n'habillent jamais un bouton générique ni un fond de section.

## Typography

Deux familles, rôles séparés (skill web-typography : « type for a moment » contre « type to live with »).

- **Bricolage Grotesque** (variable `opsz`/`wdth`/`wght`) pour les titres : grotesque un peu irrégulière, en largeur resserrée (`wdth` 80–90). Elle porte le « imparfaite » revendiqué par le lieu sans tomber dans le manuscrit.
- **Atkinson Hyperlegible Next** pour le texte : humaniste, grandes ouvertures, chiffres distincts ; proche de la sans-serif ronde de l'affiche. Corps 17 px minimum (20 px en chapô), interlignage 1,55–1,6, mesure ≤ 66 caractères.
- Échelle d'environ 1,333 (17 → 21 → 32 → 64 → 128) ; tailles fluides en `clamp()` entre 390 et 1440 px ; `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- Les heures utilisent `figure-md` (chiffres tabulaires) pour s'aligner dans la grille.
- Chargement : Google Fonts, `display=swap`, `preconnect`, `font-size-adjust: from-font` sur le corps pour stabiliser la substitution.

## Layout

Grille fluide, gouttière 16 px en mobile et 48 px en large, contenu max 1240 px. Rythme vertical en multiples de 8 px ; sections espacées de 64 à 128 px. Le héro est une photo pleine largeur (ratio natif 4:3 conservé, jamais agrandie au-delà de 1024 px de large sans voile) avec le nom posé dans le ciel. Les sections alternent texte en mesure étroite et photo en grand format ; pas de cartes.

## Elevation & Depth

Aucune ombre. La profondeur vient de la photo et des filets : `horizon-rule` (2 px, `sky-deep`) et `hairline` (1 px, `line`). Les surfaces superposées (menu mobile) se détachent par un fond `paper` et un filet, pas par une ombre portée.

## Shapes

Angles droits pour les photos et la grille horaire ; `sm` (4 px) pour les pastilles de rôle ; `pill` pour les boutons d'action (téléphone, e-mail), qui doivent se lire comme des boutons tactiles de 44 px minimum.

## Motion & Micro-interaction

Peu et utile (skills d'Emil Kowalski). La ligne d'horizon se trace une fois à l'arrivée (`horizon-draw`, transform `scaleX`). Les boutons répondent à la pression (`scale(0.97)`, `press`). Le menu mobile entre/sort en `opacity` + `translate` (`surface-enter` / `surface-exit`). Navigation entre pages : fondu croisé natif (`@view-transition`). Rien ne boucle, rien ne bouge au défilement en continu. `prefers-reduced-motion: reduce` coupe tout sauf les changements d'état instantanés.

## Voice & Content Strategy

Français, vouvoiement, phrases courtes. Les seules phrases de marque sont celles du lieu (« Faites-y escale », « Et une vue ! », « Nous prévoyons toujours une alternative végé à nos plats »). Aucune donnée inventée : pas de prix (« prix affichés sur place, à confirmer »), pas d'année, pas d'équipe, pas d'avis cités comme vérifiés. La saison 2026 est dite terminée ; la prochaine est « dates à confirmer ».

## Components

- **Bouton principal** `button-primary` : fond encre, texte blanc, pilule. Réservé à l'appel téléphonique.
- **Bouton secondaire** `button-secondary` : fond blanc, filet encre 1 px.
- **Bande saison** `season-banner` : bandeau `sky` en haut de chaque page, état de la saison.
- **Pastilles de rôle** `chip-apero`, `chip-maison`, `chip-local` : légende et grille horaire.
- **Semainier** : sept colonnes lun.→dim., jours fermés en `week-day-closed`, créneaux ouverts posés sur un axe 11 h–22 h, pastilles de rôle par service. Tableau HTML sémantique, empilé sous 600 px de conteneur.
- **Filets** `horizon-rule`, `hairline`.
- **Anneau de focus** `focus-ring` : contour 3 px `focus`, décalage 3 px.

## Do's and Don'ts

- Faire : garder les trois couleurs de rôle exclusivement pour apéro / maison / local.
- Faire : écrire « à confirmer » plutôt que d'inventer.
- Faire : laisser la photo du panorama respirer en pleine largeur.
- Ne pas : ajouter un fond crème, une serif décorative ou un mot en italique coloré.
- Ne pas : envelopper le contenu dans des cartes à ombre.
- Ne pas : agrandir la petite photo du bol (382 × 510) au-delà d'une vignette.
- Ne pas : utiliser la photo 09 (possiblement générée) ni la 13 (trop faible).
