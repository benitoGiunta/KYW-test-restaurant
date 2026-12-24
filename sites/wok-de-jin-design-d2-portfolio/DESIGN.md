---
version: alpha
name: Wok de Jin — Laque et lumière
description: Mur laqué noir percé de niches lumineuses, velours rouge pour l'unique action, lumière jaune pour « ouvert ».
colors:
  laque-950: "oklch(16% 0.008 60)"
  laque-800: "oklch(27% 0.010 60)"
  lumiere-50: "oklch(98.2% 0.004 90)"
  lumiere-200: "oklch(91% 0.014 85)"
  fumee-600: "oklch(43% 0.012 60)"
  fumee-200: "oklch(88% 0.012 75)"
  velours-600: "oklch(45% 0.185 28)"
  velours-700: "oklch(38% 0.160 28)"
  plateau-400: "oklch(82% 0.150 89)"
  primary: "{colors.velours-600}"
  surface: "{colors.lumiere-50}"
  on-surface: "{colors.laque-950}"
  on-surface-muted: "{colors.fumee-600}"
  wall: "{colors.laque-950}"
  wall-raised: "{colors.laque-800}"
  on-wall: "{colors.lumiere-50}"
  on-wall-muted: "{colors.fumee-200}"
  hairline: "{colors.lumiere-200}"
  action: "{colors.primary}"
  action-hover: "{colors.velours-700}"
  on-action: "{colors.lumiere-50}"
  lit: "{colors.plateau-400}"
typography:
  display-xl:
    fontFamily: Big Shoulders
    fontSize: 5.5rem
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.01em
  display-lg:
    fontFamily: Big Shoulders
    fontSize: 3.5rem
    fontWeight: 760
    lineHeight: 0.95
  headline-md:
    fontFamily: Big Shoulders
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1
  price:
    fontFamily: Big Shoulders
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1
    fontFeature: '"tnum" 1'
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
rounded:
  none: 0px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  niche-gap: 12px
motion:
  hover-light:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  niche-reveal:
    duration: 700ms
    delay: 80ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  page:
    duration: 360ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.none}"
    padding: 16px
    typography: "{typography.label-caps}"
  button-action-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
  button-quiet:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall}"
    rounded: "{rounded.none}"
    padding: 16px
  wall-band:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall}"
  wall-band-muted:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall-muted}"
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  page-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
  niche-open:
    backgroundColor: "{colors.lumiere-50}"
    textColor: "{colors.laque-950}"
    rounded: "{rounded.none}"
  niche-today:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.laque-950}"
  divider:
    backgroundColor: "{colors.hairline}"
    textColor: "{colors.laque-950}"
  niche-closed:
    backgroundColor: "{colors.wall-raised}"
    textColor: "{colors.on-wall-muted}"
---

# Wok de Jin — Laque et lumière

## Overview

Le site est un mur. La salle de Wok de Jin (Jambes) a des murs laqués noirs percés de niches blanches éclairées et des chaises sous housse de velours rouge : c'est l'objet directeur (`13-salle-large.jpg`, `11-tablee-fete-detail.jpg`, `12-salle-tables-rouges.jpg`). Philosophie et affiche-concept : `concept/philosophie.md`, `concept/affiche-concept.png`.

Les pages alternent des bandes de « mur » (noir laque, pleine largeur) et des surfaces de « lumière » (blanc de niche). Les photos n'existent que dans des niches : rectangles verticaux, sans arrondi, éclairés par le haut. Les horaires sont un mur de 7 × 2 niches (jours × services) dont la colonne du mardi reste éteinte.

Verrou de référence (Refero, références embarquées, sans MCP) :
- Direction primaire : architecture frontale, image dominante, angles vifs (anti-calm-editorial, anti-cartes).
- À préserver : rayon 0 partout ; grandes capitales étroites ; rouge réservé à l'action ; photos uniquement en niche ; grille de niches comme outil d'information.
- Emprunts bornés : rail de prix façon tableau de menu (chiffres tabulaires) ; petites capitales espacées façon cotation d'architecte.
- Rejeté : fond crème, mot en italique serif, cartes ombrées arrondies, site entièrement sombre, emoji.

## Colors

Palette extraite des photos (quantification médiane, conversion OKLCH) puis réduite à sept couleurs de référence. Trois approches comparées :

1. **Laque et velours** (retenue) : 60 % lumière de niche (surface), 30 % laque noire (bandes de mur, pied de page), 10 % velours rouge (actions) avec une pointe de jaune plateau pour « ouvert aujourd'hui ».
2. **Chaleur du buffet** : saumon, jaune des bacs, flamme du wok sur fond noir. Rejetée : site sombre par défaut, couleurs alimentaires génériques.
3. **Marbre et laiton** : beige du sol, laiton, rouge. Rejetée : glisse vers le fond crème « éditorial calme ».

Graphe de tokens : référence (`laque-*`, `lumiere-*`, `fumee-*`, `velours-*`, `plateau-400`) → sémantique (`surface`, `wall`, `action`, `lit`…) → composant (`button-action`, `niche-today`…). Le CSS ne consomme que les tokens sémantiques ; les états de survol dérivent par `color-mix(in oklch, …)`.

- **laque-950** : noir du mur, texte principal sur lumière (APCA Lc 102).
- **lumiere-50** : blanc de niche, surface principale et texte sur mur (Lc −104).
- **fumee-600** : texte secondaire sur lumière (Lc 85). **fumee-200** : texte secondaire sur mur (Lc −82).
- **velours-600** : rouge des housses, uniquement boutons et liens d'action (blanc dessus : Lc −86, WCAG 7,7).
- **plateau-400** : jaune des bacs du buffet, uniquement l'état « ouvert / aujourd'hui » et la lueur de survol ; jamais du texte.
- **lumiere-200** : filets et séparateurs.

Tout texte courant atteint APCA ≥ 75.

## Typography

Deux familles, contraste de structure et de largeur. **Big Shoulders** (variable, axe de taille optique) pour les titres et les prix : capitales hautes et étroites comme les niches. **Instrument Sans** pour le texte à lire : grande hauteur d'x, ouvertures franches. Corps 17 px minimum (19 px pour les chapeaux), interligne 1,6, mesure ≤ 65ch. Échelle fluide par `clamp()`, ratio ≈ 1,5 entre niveaux. Les étiquettes en petites capitales espacées (0,14em) servent de cotes. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Polices auto-hébergées en WOFF2 (75 Ko au total), `font-display: swap`, `font-size-adjust: from-font`.

## Layout

Grille de 12 colonnes, marge latérale `clamp(20px, 5vw, 80px)`, largeur maximale 1320 px. Rythme vertical par paliers de 48 et 96 px. Les bandes de mur sont pleine largeur ; le contenu y reste dans la grille. Les niches sont espacées de 12 px, comme les joints du mur.

## Elevation & Depth

Aucune ombre portée. La profondeur vient de la lumière : une ombre intérieure en haut de chaque niche (la niche est creusée dans le mur) et, au survol, une lueur jaune diffuse autour de la niche.

## Shapes

Angles vifs partout (rayon 0). Seul le logo, un disque noir, est rond.

## Motion & Micro-interaction

Pondération (design-motion-principles, mode Create, vitrine) : Jakub en principal, Jhey en secondaire, Emil pour la navigation.
- Survol signé « la niche s'allume » : lueur jaune autour des images et des cartes-liens, image +3 %, 220 ms.
- Liens : un trait jaune plateau monte derrière le texte (le lien « s'éclaire »), 220 ms.
- Boutons : pression à 0,97, 140 ms.
- Entre pages : `@view-transition` multipage, fondu court ; le logo et la niche du héros sont nommés et se déplacent d'une page à l'autre.
- Arrivée de l'accueil : les niches du héros s'éclairent l'une après l'autre (clip-path, 700 ms, décalage 80 ms), une seule fois.
- `prefers-reduced-motion` : aucun déplacement ni transition de page ; seules les couleurs changent.

## Voice & Content Strategy

Phrases courtes, concrètes, au présent. Faits uniquement depuis les données du restaurant ; ce qui manque est omis ou dit en formule client. Le téléphone est l'action principale.

## Components

- `button-action` : velours, texte blanc, petites capitales, rayon 0.
- `niche` : cadre photo vertical 3:4, ombre intérieure haute, lueur au survol.
- `wall-hours` : mur des horaires 7 × 2, mardi éteint, aujourd'hui en jaune plateau.
- `price-rail` : tableau des formules, prix en Big Shoulders tabulaires.

## Do's and Don'ts

- Do : réserver le rouge aux actions (appeler, réserver).
- Do : montrer les photos uniquement dans des niches à angles vifs.
- Don't : fond crème, cartes arrondies à ombre, mot isolé en italique.
- Don't : utiliser le jaune plateau pour du texte.
- Don't : animer en boucle ou au clavier.
