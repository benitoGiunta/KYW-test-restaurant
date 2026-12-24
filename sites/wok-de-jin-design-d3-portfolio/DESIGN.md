---
version: alpha
name: Wok de Jin, le mur aux niches
description: Système visuel tiré du mur noir à niches blanches éclairées de la salle (photo 13-salle-large.jpg), rouge des housses de chaise en seul accent d'action.
colors:
  primary: "#121010"
  wall: "#121010"
  wall-raised: "#1E1A19"
  niche-reserve: "#2A2220"
  niche: "#F6F3EE"
  on-wall: "#F6F3EE"
  on-wall-muted: "#B9B0AA"
  on-niche: "#121010"
  on-niche-muted: "#574F4C"
  housse: "#B5121B"
  housse-press: "#8E0E15"
  on-housse: "#FFFFFF"
  rule-wall: "#3A3331"
  rule-niche: "#D9D2CB"
typography:
  panel-xl:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  panel-lg:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: -0.015em
    fontVariation: "'wdth' 125"
  panel-md:
    fontFamily: Archivo
    fontSize: 28px
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  price:
    fontFamily: Archivo
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.01em
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
  body-lg:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100"
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  label:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.005em
    fontVariation: "'wdth' 100"
  nav:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.2
    fontVariation: "'wdth' 108"
rounded:
  none: 0px
spacing:
  step: 48px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
  niche-rim: 2px
  gutter: 24px
  page-max: 1320px
motion:
  niche-light:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    timingFunction: ease-out
  page:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.housse}"
    textColor: "{colors.on-housse}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 52px
  button-primary-active:
    backgroundColor: "{colors.housse-press}"
    textColor: "{colors.on-housse}"
  button-secondary:
    backgroundColor: "{colors.niche}"
    textColor: "{colors.on-niche}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 52px
  panel:
    backgroundColor: "{colors.niche}"
    textColor: "{colors.on-niche}"
    typography: "{typography.panel-lg}"
    rounded: "{rounded.none}"
    padding: 48px
  niche-frame:
    backgroundColor: "{colors.niche-reserve}"
    textColor: "{colors.on-wall}"
    rounded: "{rounded.none}"
    padding: 2px
  wall-section:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall}"
    typography: "{typography.body}"
  wall-raised-band:
    backgroundColor: "{colors.wall-raised}"
    textColor: "{colors.on-wall-muted}"
  ledger-row:
    backgroundColor: "{colors.niche}"
    textColor: "{colors.on-niche-muted}"
    typography: "{typography.price}"
  ledger-divider:
    backgroundColor: "{colors.rule-niche}"
    height: 1px
  wall-divider:
    backgroundColor: "{colors.rule-wall}"
    height: 1px
---

# Wok de Jin : DESIGN.md

## Overview

**Principes d'implémentation (issus de `direction/01-direction-artistique.md`, direction A « Le mur aux niches », choisie sur critères écrits).**
- Typographie : une seule famille, Archivo (variable, axes `wght` et `wdth`). Panneaux en largeur 125 et graisse 800 ; texte en largeur 100 et graisse 400. Aucun italique décoratif, aucun sur-titre en capitales espacées, aucun mot en couleur dans un titre.
- Couleur : mur `#121010`, niche `#F6F3EE` (blanc d'éclairage), housse `#B5121B` réservé aux boutons d'action (page courante soulignée en blanc). Jamais de doré ni de corail ; jamais d'aplat rouge de section.
- Espacement : rythme en escalier : dans une composition de niches, chaque niche est décalée verticalement d'un pas (`spacing.step` = 48 px, 24 px au mobile). Sections denses (tarifs, horaires) serrées ; sections photo aérées.
- Imagerie : toute photo est soit le héros de la page (fond perdu ou grande niche), soit posée dans une niche : rectangle à angles vifs, liseré intérieur blanc de 2 px (l'embrasure éclairée). Pas de carte, d'arrondi ni d'ombre.
- Hiérarchie : panneau blanc (titre de page, grille des prix) > photo en niche > texte sur le mur. Au plus un grand panneau blanc par écran.

**Objet directeur** : le mur noir mat de la grande salle, percé de niches rectangulaires blanches éclairées disposées en escalier, et le panneau blanc en relief encastré dans ce mur (`data/restaurants/wok-de-jin/photos/13-salle-large.jpg`, aussi dans 10 et 11). Le rouge vient des housses de chaise à pivoines et brandebourg (`14-table-dressee.jpg`).

Ton : généreux, familial, direct. Le site doit répondre en 5 secondes à « combien, quand, où, comment réserver » et donner envie par la nourriture réelle. Sombre par l'objet (le mur), pas par défaut : les pages d'information (tarifs, infos) basculent en panneau clair.

## Colors

- `wall` (#121010) : fond du site, comme le mur et le plafond noirs de la salle.
- `wall-raised` (#1E1A19) : bandes secondaires (pied de page, rubriques), le pilier.
- `niche-reserve` (#2A2220) : couleur de réserve d'une niche pendant le chargement de la photo (teinte moyenne sombre des photos).
- `niche` (#F6F3EE) : panneaux et liserés, le blanc éclairé des niches.
- `on-wall-muted` (#B9B0AA) : texte secondaire sur le mur (contraste ≈ 9:1).
- `on-niche-muted` (#574F4C) : texte secondaire sur panneau (≈ 7,6:1).
- `housse` (#B5121B) : boutons d'action seulement (la page courante est soulignée en blanc niche, le rouge sur le mur n'atteignant pas 3:1). Blanc sur housse ≈ 6,6:1. Jamais de texte rouge sur le mur (contraste insuffisant).

## Typography

Une famille, Archivo variable auto-hébergée (sous-ensemble latin, WOFF2 ≈ 90 Ko, `font-display: swap`, préchargée). Rôles :
- `panel-xl` / `panel-lg` / `panel-md` : titres « panneau », largeur étendue, très gras, interlignage serré, `text-wrap: balance`. Tailles fluides par `clamp()` (xl : 44 → 72 px ; lg : 32 → 44 px ; md : 22 → 28 px).
- `price` : prix en chiffres tabulaires, largeur normale, aligné à droite dans le registre des tarifs.
- `body-lg` / `body` : texte courant 17 px minimum (18 px au mobile pour le corps principal), mesure ≤ 62 ch, interlignage 1,5 à 1,6.
- `label` / `nav` : boutons et navigation, graisse 600, pas de capitales.
Échelle ≈ 1,333 (quarte). Score diagnostic web-typography visé : 10/10.

## Layout

- Conteneur maximal 1 320 px, gouttière 24 px ; les héros à fond perdu en sortent.
- Grille de 12 colonnes au desktop ; les niches occupent des spans différents (4, 5, 7) et se décalent d'un pas vertical (escalier). Au mobile (390 px), les niches passent en une colonne avec un retrait alterné de 24 px à gauche puis à droite (l'escalier se lit en zigzag serré), jamais côte à côte de moins de 160 px.
- Le registre (ledger) des prix : lignes libellé / valeur séparées par un filet `rule-niche`, sur panneau clair.

## Elevation & Depth

Aucune ombre. La profondeur vient du contraste mur noir / niche éclairée. Le liseré intérieur de 2 px (`box-shadow: inset` ou `outline` décalé) simule l'embrasure.

## Shapes

Angles vifs partout (`rounded.none`) : les niches, boutons, panneaux. Pas de pastilles arrondies.

## Motion & Micro-interaction

- `niche-light` : au survol (pointeur fin uniquement) ou au focus d'un lien contenant une niche, le liseré passe de 2 à 4 px vers l'intérieur et la photo s'éclaircit très légèrement (`brightness(1.06)`), 180 ms ease-out. C'est la niche qui « s'allume ».
- `press` : bouton `scale(0.97)` à l'appui.
- `page` : transitions de vue inter-pages (`@view-transition { navigation: auto }`), fondu court ; désactivées sous `prefers-reduced-motion: reduce`.
- Aucun contenu n'est masqué en attendant une animation ; aucun défilement piloté.

## Voice & Content Strategy

- Phrases courtes, tutoiement non, vouvoiement oui. Faits seulement depuis `donnees.json`.
- Les prix sont affichés tous ensemble, jamais derrière des onglets.
- Aucune note de méthode, aucun « à confirmer ». Ce qui manque est omis.

## Components

- **Panneau** (`panel`) : bande blanche encastrée portant le titre de page et, sur la page buffet, le registre des prix.
- **Niche** (`niche-frame`) : `<figure>` à ratio fixe (4:3 ou 3:4), liseré intérieur blanc, photo `object-fit: cover` sur son point focal, légende éventuelle sous la niche, sur le mur.
- **Escalier de niches** : 2 à 3 niches de spans différents, décalées d'un pas.
- **Registre** (`ledger-row`) : ligne libellé à gauche, prix à droite, détail en dessous.
- **Bouton** (`button-primary`) : rouge housse, angles vifs, 52 px de haut, cible ≥ 44 px.
- **Pied de page KYW** : composant `@kyw/footer` (obligatoire, un seul logo KYW).

## Do's and Don'ts

- Do : une photo au plus une fois par page ; jamais la même photo en héros de deux pages.
- Do : un seul héros par page, `fetchpriority="high"`.
- Do : traitement photo commun `contrast(1.04) saturate(0.95)` ; voile noir dégradé (0 → 78 %) uniquement sous le texte des héros à fond perdu.
- Don't : idéogrammes décoratifs, doré, corail, pastilles, numéros « 01 · », compteurs, rangées de 3 cartes.
- Don't : texte posé sur une niche ; photo affichée au-delà de sa largeur native ÷ 1,2.
- Do : contraste AA partout, focus visible (contour blanc 3 px sur le mur, rouge housse sur panneau).
