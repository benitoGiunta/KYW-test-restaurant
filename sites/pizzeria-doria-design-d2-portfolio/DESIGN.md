---
version: alpha
name: Doria — Inventaire des coffres
description: Système visuel du site vitrine de Pizzeria Doria (Malonne), construit sur le mur de casiers de la salle des coffres de l'ancienne banque.
colors:
  ref:
    inox: "oklch(95.5% 0.004 250)"
    inox-2: "oklch(90.5% 0.006 250)"
    inox-3: "oklch(82% 0.008 250)"
    acier: "oklch(70% 0.01 250)"
    encre: "oklch(22% 0.012 60)"
    encre-2: "oklch(40% 0.012 60)"
    noir: "oklch(18% 0.008 60)"
    minium: "oklch(56% 0.125 42)"
    minium-fonce: "oklch(50% 0.13 40)"
    chene: "oklch(70% 0.07 70)"
    liege: "oklch(80% 0.03 79)"
    vert-filet: "oklch(52% 0.12 150)"
    rouge-filet: "oklch(52% 0.18 25)"
  surface: "{colors.ref.inox}"
  surface-raised: "{colors.ref.inox-2}"
  surface-sunken: "{colors.ref.noir}"
  on-surface: "{colors.ref.encre}"
  on-surface-muted: "{colors.ref.encre-2}"
  on-sunken: "{colors.ref.inox}"
  on-sunken-muted: "{colors.ref.liege}"
  line: "{colors.ref.inox-3}"
  knob: "{colors.ref.acier}"
  primary: "{colors.ref.minium-fonce}"
  accent: "{colors.primary}"
  on-accent: "{colors.ref.inox}"
  accent-soft: "{colors.ref.minium}"
  wood: "{colors.ref.chene}"
typography:
  display:
    fontFamily: Archivo
    fontSize: 136px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.01em
    fontVariation: "'wdth' 62"
  h1:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: -0.005em
    fontVariation: "'wdth' 62"
  h2:
    fontFamily: Archivo
    fontSize: 48px
    fontWeight: 750
    lineHeight: 0.95
    fontVariation: "'wdth' 68"
  h3:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 650
    lineHeight: 1.15
    fontVariation: "'wdth' 88"
  body:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  body-sm:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 100"
  price:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1, 'lnum' 1"
  plate:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0.12em
rounded:
  none: 0px
  knob: 999px
  sm: 2px
spacing:
  joint: 6px
  xs: 8px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 96px
  gutter: 24px
  measure: 65ch
motion:
  hover:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    timingFunction: ease-out
  reveal:
    duration: 520ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  page:
    duration: 320ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.h3}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.ref.encre}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
    height: 52px
  casier:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 24px
  casier-ouvert:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.on-sunken}"
    rounded: "{rounded.none}"
    padding: 24px
  plaque:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.plate}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
  tete-casier:
    backgroundColor: "{colors.knob}"
    rounded: "{rounded.knob}"
    size: 7px
  joint:
    backgroundColor: "{colors.line}"
    width: "{spacing.joint}"
  casier-chaud:
    backgroundColor: "{colors.accent-soft}"
  filet-vert:
    backgroundColor: "{colors.ref.vert-filet}"
    width: 3px
  filet-rouge:
    backgroundColor: "{colors.ref.rouge-filet}"
    width: 3px
  cadre-bois:
    backgroundColor: "{colors.wood}"
  etiquette-sombre:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.on-sunken-muted}"
  pied-sombre:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.on-sunken}"
  ligne-carte:
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    padding: 12px 0px
---

## Overview

Pizzeria Doria mange dans une banque : depuis mai 2023, la salle principale est l'ancienne salle des coffres, murs entiers de casiers métalliques numérotés, plafond de bois, chaises de métal noir, carrelage de ciment. Le site prend ce mur comme système. **Objet directeur : le casier de coffre-fort** (photo `01-salle-des-coffres.jpg`) : un module rectangulaire, deux têtes rondes, une plaque numérotée. Toute la mise en page est une trame de casiers ; les sections sont des casiers « ouverts ».

Recherche (Refero, références embarquées, sans MCP) : l'anti-slop impose de refuser trois défauts probables pour une trattoria, le fond crème + serif italique « calme éditorial », l'olive/terracotta par défaut et le sombre par défaut. Direction choisie dans la famille **industrielle / utilitaire, pilotée par l'image** : canevas acier clair, typographie de plaque condensée, une seule couleur d'action. Verrou de référence :

- Primaire : le relevé du mur de casiers (trame stricte, joint de 6 px, numéros en chasse fixe).
- Préserver : canevas inox froid clair ; titres Archivo très condensés en capitales ; numéros de casier en IBM Plex Mono ; accent minium réservé à l'action ; photos réelles en « casiers ouverts » à bords vifs.
- Emprunter seulement : le filet vert-blanc-rouge du logo (trois traits de 3 px, signature du logo uniquement).
- Rejeter : crème, serif italique, cartes arrondies à ombre, dégradés décoratifs, emoji, fond sombre global.

| Décision | Source | Rôle | Pourquoi |
|---|---|---|---|
| Canevas inox froid | photo 01 (casiers), photos 02-03 (plan inox) | 60 % surface | matière réelle du lieu, évite la crème |
| Encre de chaise noire | photo 01 (chaises) | 30 % structure, texte | APCA 95 sur inox |
| Minium (mur orangé) | photo 04 (mur des bouchons) | 10 % action seulement | seule chaleur, gardée « sous clé » |
| Trame de casiers | photo 01 | mise en page | objet directeur, mémorable |
| Archivo condensé | plaques gravées des coffres | titres | voix de plaque, sans serif décoratif |
| Plex Mono | numéros de casier | étiquettes, numéros | inventaire |

## Colors

Palette extraite des photos par quantification (médian-cut, 6 couleurs par image, conversion OKLCH) : casiers éclairés `oklch(73% 0.02 75)`, chaises `oklch(24% 0.009 75)`, mur `oklch(54% 0.12 43)`, plateau de chêne `oklch(70% 0.07 70)`, liège `oklch(79% 0.03 79)`, inox des plans `oklch(95% 0.005 270)`, plus le filet tricolore du logo.

Trois approches comparées :

1. **Salle des coffres** (retenue) : inox froid clair 60 %, encre 30 %, minium 10 %. Lisible, singulière, fidèle à la pièce où l'on mange.
2. **Mur orangé** : minium en fond dominant, texte crème. Forte, mais APCA du corps < 75 et la couleur d'action perd son rôle.
3. **Chêne et liège** : fond bois clair, texte brun. Chaleureux mais retombe dans le gabarit crème/terre interchangeable.

Chaîne de jetons : référence (`ref.*`) → sémantique (`surface`, `on-surface`, `accent`…) → composant (`button-primary`, `casier`…). Les composants ne consomment que des jetons sémantiques.

Contrastes vérifiés (APCA Lc / WCAG) : encre sur inox 95,3 / 15,2 ; encre-2 sur inox 82,4 / 8,1 ; encre sur inox-2 85,7 / 13,1 ; inox sur minium foncé (bouton) 76,3 / 5,6 ; inox sur encre −96,7 / 15,2. Le minium clair (`accent-soft`) ne porte jamais de texte : il colore un fond de casier ou un filet. Le liège sur noir (Lc −66) est réservé aux étiquettes de 13 px en capitales mono, jamais au corps.

## Typography

Une seule famille variable, **Archivo** (axe de chasse 62 → 125), joue deux rôles par la largeur : très condensée et grasse pour les titres « plaque gravée », normale pour le corps. Contraste de largeur + chasse fixe : **IBM Plex Mono** 500 pour les numéros de casier et étiquettes. Échelle fluide en `clamp()` d'environ 1,333 entre niveaux ; corps 18 px (17 px mobile), interligne 1,6, mesure 65 ch ; prix en chiffres tabulaires alignés à droite. Polices auto-hébergées en WOFF2, sous-ensemble latin, total ≈ 120 Ko, `font-display: swap`, Archivo préchargée. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

## Layout

Trame de 12 colonnes, joint de 6 px entre casiers (la « gouttière » du mur), marges latérales `clamp(16px, 4vw, 56px)`. Chaque section est un casier ou une rangée de casiers ; une rangée de petits casiers fermés sert de séparateur et de rythme. Mobile 390 px : 4 colonnes, une seule colonne de contenu.

## Elevation & Depth

Pas d'ombre portée. La profondeur vient de l'intérieur : un casier ouvert a une ombre intérieure (le vide du coffre), un casier fermé un filet intérieur de 1 px `line` et deux têtes `knob`.

## Shapes

Angles vifs (0) pour les casiers et les images ; 2 px pour boutons et plaques ; cercles pour les têtes de casier.

## Motion & Micro-interaction

Peu et précis. Survol d'un casier lien : la porte « s'entrouvre » (translation de 3 px et ombre intérieure, 180 ms, ease-out fort) ; survol d'image : léger zoom 1,03 dans son cadre ; survol de lien texte : soulignement qui se trace de gauche à droite. Transitions entre pages par `@view-transition` (fondu court, logo et titre partagés). Révélation des images au premier affichage par `clip-path` (porte qui s'ouvre), uniquement si `prefers-reduced-motion: no-preference` ; sans JS tout est visible.

## Voice & Content Strategy

Phrases courtes, concrètes, en français. Les faits viennent uniquement des données du restaurant ; ce qui manque est omis. Numéros de casier pour ordonner (« 01 — La carte »). Aucune note de méthode visible.

## Components

- **Casier** : bloc de contenu à filet intérieur, deux têtes rondes en haut, plaque numérotée.
- **Casier ouvert** : fond noir, ombre intérieure, porte photo ou texte inversé.
- **Bouton primaire** : minium foncé, texte inox, réservé à « Appeler » et « Commander à emporter ».
- **Ligne de carte** : nom + description + prix tabulaire, pointillés de conduite.

## Do's and Don'ts

- Faire : garder le minium pour l'action ; aligner les prix ; laisser la trame visible.
- Faire : utiliser les vraies photos du lieu ; les photos de banque d'images ne servent pas.
- Ne pas : cartes arrondies à ombre, crème, italique décoratif, dégradés, emoji.
- Ne pas : texte sur minium clair ; liège pour du corps de texte.
