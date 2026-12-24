---
version: alpha
name: Le D'Arville — Toile tendue
description: Maquette KYW (R&D design lot 2, harnais D2). Une toile vermillon tendue au-dessus d'un étang, sous un ciel froid.
colors:
  primary: "oklch(22% 0.035 155)"
  on-primary: "oklch(97.5% 0.008 235)"
  secondary: "oklch(38% 0.04 152)"
  tertiary: "oklch(55% 0.19 33)"
  on-tertiary: "#ffffff"
  neutral: "oklch(97.5% 0.008 235)"
  surface: "oklch(97.5% 0.008 235)"
  surface-sky: "oklch(90.5% 0.028 238)"
  surface-pond: "oklch(22% 0.035 155)"
  on-surface: "oklch(22% 0.035 155)"
  on-surface-muted: "oklch(38% 0.04 152)"
  on-pond: "oklch(97.5% 0.008 235)"
  on-pond-muted: "oklch(90.5% 0.028 238)"
  brick: "oklch(50% 0.09 42)"
  reed: "oklch(62% 0.11 122)"
typography:
  display:
    fontFamily: Archivo
    fontSize: 5.5rem
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: Archivo
    fontSize: 2.75rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  title:
    fontFamily: Archivo
    fontSize: 1.375rem
    fontWeight: 650
    lineHeight: 1.2
    fontVariation: "'wdth' 100"
  body:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  label:
    fontFamily: Archivo
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
    fontVariation: "'wdth' 70"
  price:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 85"
rounded:
  none: 0px
  anchor: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin: 120px
motion:
  hover:
    duration: 160ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  tension:
    duration: 420ms
    timingFunction: "cubic-bezier(0.65, 0, 0.35, 1)"
  page:
    duration: 320ms
    timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
  reveal:
    duration: 900ms
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
  page-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
  band-sky:
    backgroundColor: "{colors.surface-sky}"
    textColor: "{colors.primary}"
  band-pond:
    backgroundColor: "{colors.surface-pond}"
    textColor: "{colors.on-pond}"
  band-pond-muted:
    backgroundColor: "{colors.surface-pond}"
    textColor: "{colors.on-pond-muted}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
  anchor-mark:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.brick}"
    rounded: "{rounded.anchor}"
    size: 10px
  reed-mark:
    backgroundColor: "{colors.surface-pond}"
    textColor: "{colors.reed}"
    size: 12px
  price:
    textColor: "{colors.secondary}"
    typography: "{typography.price}"
---

## Overview

**Toile tendue** (voir `da/philosophie.md` et `da/affiche-concept.png`). L'objet directeur est la voile d'ombrage vermillon tendue au-dessus de la terrasse et de l'étang (photos `05-terrasse-voile-rouge.jpg`, `08-terrasse-table.jpg`, `09-batiment-etang.jpg`). Le site oppose un **plan tendu** (formes anguleuses, triangle vermillon, filins d'un pixel, photos aux coins coupés) et un **plan dormant** (bandes « étang » vert presque noir, striées de rides horizontales, qui portent la carte et les horaires). Image d'abord, saturée et ensoleillée comme les photos du lieu : ni crème, ni éditorial feutré, ni cartes arrondies.

Décisions (registre) :

| Décision | Source | Rôle préservé |
|---|---|---|
| Triangle vermillon + filins | Voile rouge des photos 05/08 | Accent unique : marque, CTA, état courant |
| Bandes « étang » sombres striées | Plan d'eau, photo 09 | Surfaces de lecture longue (carte, horaires) |
| Ciel froid dominant | Ciels des photos 05/07/09 (L 87–89 %, h ≈ 240) | Fond 60 % |
| Assises de brique en filet | Façade de ferme 07/16 | Séparateur entre ciel et eau, jamais en fond |
| Une seule famille à axe de largeur | Craft typo (Refero `typography.md`, web-typography) | Contraste par largeur, pas par fantaisie |
| Légendes « planche d'observation » | Affiche-concept | Étiquettes condensées capitales, numérotées |

## Colors

Palette extraite des photos (colorgram, 8 couleurs × 6 photos, converties en OKLCH), puis trois approches comparées :

1. **Ciel et voile** (retenue) — 60 % ciel froid `oklch(97.5% .008 235)`, 30 % étang `oklch(22% .035 155)`, 10 % voile `oklch(55% .19 33)`. Fidèle au plein air saturé des photos, lisible, évite la crème.
2. **Salle de nuit** — 60 % bleu nuit de la salle (`oklch(21% .04 250)`), 30 % ambre du mur, 10 % vermillon. Rejetée : sombre par défaut, cliché « gastronomique luxe », trahit les photos d'été.
3. **Étang** — 60 % kaki de l'eau (`oklch(52% .07 93)`), 30 % ciel, 10 % voile. Rejetée : olive/terre, contraste faible pour le corps.

Jetons à trois niveaux : **référence** (`--ref-ciel-50`, `--ref-etang-900`, `--ref-voile-600`…) → **sémantique** (`surface`, `on-surface`, `surface-pond`, `accent`…) → **composant** (`button-primary`, `band-pond`…). Les survols se dérivent par `oklch(from var(--accent) calc(l - .06) c h)` plutôt que par une seconde valeur saisie.

Contrastes mesurés (APCA Lc / WCAG) : étang sur ciel 99,1 / 15,97 ; étang-700 sur ciel 87,8 / 9,15 (corps secondaire) ; ciel sur étang 100,9 / 15,97 ; ciel-200 sur étang 86,3 ; blanc sur voile 80,4 / 5,32 (bouton). Le vermillon n'est jamais une couleur de texte courant (70,1 sur ciel : réservé aux grands chiffres et marques). Brique et roseau sont décoratifs.

- **Primary (étang)** : texte, bandes sombres.
- **Tertiary (voile)** : action principale, état courant, triangle-signature. Jamais en fond de section.
- **Neutral / surface (ciel)** : fond dominant.
- **Brick / reed** : filets et repères seulement.

## Typography

Archivo variable (axes `wdth` 62–125, `wght` 100–900), auto-hébergée en WOFF2 latin. Une seule famille : la hiérarchie se fait par **largeur** — étendue (125) pour le nom et les titres, normale (100) pour le texte, condensée (70) pour les légendes de planche en capitales espacées. Corps 17 px, interligne 1,6, mesure ≤ 64ch. Échelle ≈ 1,333 bornée par `clamp()`. Prix en chiffres tabulaires. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

## Layout

Grille de 12 colonnes, marge latérale `clamp(20px, 6vw, 120px)`, gouttière 24 px. Compositions asymétriques : une forme occupe 7 colonnes, l'annotation 3. Alternance verticale ciel → brique → étang, comme sur l'affiche.

## Elevation & Depth

Aucune ombre. La profondeur vient de la superposition (triangle sur photo) et du contraste ciel/étang.

## Shapes

Angles vifs (rayon 0). Les photos ont un coin coupé en biais (`clip-path: polygon`) qui rappelle un pan de toile ; seuls les points d'ancrage sont ronds.

## Motion & Micro-interaction

Pondération design-motion-principles (site vitrine) : Jakub > Jhey > Emil. Filtre de fréquence : navigation et liens = couleur et marque en 160 ms ; images et cartes = « mise en tension » 420 ms (le coin coupé se resserre) ; changement de page = view transition 320 ms avec noms partagés `logo` et `hero`. Rien n'est caché au chargement. Tout mouvement spatial est conditionné à `prefers-reduced-motion: no-preference`.

## Voice & Content Strategy

Vouvoiement, phrases courtes, faits issus des données du restaurant uniquement. Ce qui manque se dit en formule client (« Heures précises au téléphone », « Prix affichés sur place »).

## Components

- **Bouton principal** : fond voile, texte blanc, capitales condensées, rayon 0, triangle à droite.
- **Bande étang** : fond étang, rides horizontales en `repeating-linear-gradient`, texte ciel.
- **Figure** : photo à coin coupé + légende « FIG. n — … ».
- **Ligne de carte** : nom (titre), description (corps secondaire), prix tabulaire aligné à droite avec filet pointillé.

## Do's and Don'ts

- Faire : un seul accent vermillon par écran, des filins fins, beaucoup de ciel.
- Faire : garder les photos ensoleillées, légèrement désaturées (`saturate(.9)`) pour calmer le HDR.
- Ne pas faire : crème, olive, serif italique décoratif, cartes arrondies à ombre, mot isolé en couleur.
- Ne pas faire : texte courant en vermillon ; animation en boucle.
