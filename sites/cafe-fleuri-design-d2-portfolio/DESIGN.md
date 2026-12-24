---
version: alpha
name: Café Fleuri — Assises sucrées
description: Site vitrine du Café Fleuri (Rue des Fossés Fleuris 38, Namur). Façade mosane relue en assises de couleurs de table ; une grotesque à axes et une mono gravée.
---

# Café Fleuri — Assises sucrées

## Overview

Le site se construit comme un mur du centre historique de Namur : des **assises** horizontales pleine
largeur (les sections), séparées par des **joints** de mortier réguliers, tenues au bord gauche par un
**chaînage en harpe** (blocs alternés long/court en pierre bleue). Il n'y a pas de photographie du lieu :
les visuels sont des compositions d'assises colorées et le typogramme du nom, jamais une image qui se ferait
passer pour le café. Philosophie complète : `concept/philosophie.md` ; affiche-concept : `concept/affiche.png`.

Deux échelles seulement : le **monumental** (le nom, les titres d'étage, compressés, serrés) et le **gravé**
(étiquettes mono en capitales espacées). Entre les deux, un texte courant sobre et très lisible.

## Colors

**Origine de la palette.** Aucune photo n'existe : les sept couleurs viennent de la matière attestée du lieu
et de sa rue, pas d'un nuancier. Le **mortier** (fond, chaux à peine chaude, volontairement pas crème) et la
**pierre bleue** (encre) viennent des façades de brique et de pierre bleue du centre historique ; la
**framboise** de la limonade maison ; la **pêche** du thé glacé maison ; le **saumon** du gravlax maison ;
l'**aneth** du pancake au saumon ; l'**érable** du sirop des pancakes.

**Trois approches étudiées (color-expert : « plusieurs approches, puis un choix »).**
1. *Façade mosane* — pierre bleue + mortier en 60/30, une seule couleur alimentaire en accent. Caractère
   « profond/sourd », lisibilité maximale (Lc 92), mais froid seul.
2. *Verre de limonade* — framboise et pêche dominantes, teintes pâles et vives. Joyeux, mais la framboise en
   aplat dominant fatigue et ne laisse plus d'accent pour l'action (téléphone).
3. *Assiette de brunch* — saumon, aneth, érable en tons moyens. Chaleureux, mais ces trois tons sont de
   luminosité moyenne : aucun ne porte du texte courant (Lc 50 à 56 avec la pierre) et ils se confondent en gris.

**Choix : 1 dominante, avec 2 et 3 en assises graphiques.** Répartition **60-30-10** : 60 % mortier
(surfaces), 30 % pierre bleue (texte, assises sombres, harpe), 10 % couleurs de table, dont la **framboise est
la seule couleur d'action** (liens, bouton d'appel). Pêche, saumon, aneth et érable n'apparaissent qu'en
assises décoratives et en fonds de bandeaux, jamais pour du texte courant sauf la pêche (Lc 78 avec la pierre).

**Contraste (APCA, calculé sur les valeurs sRGB).** Pierre sur mortier Lc 92,4 (WCAG 12,8) ; pierre-2 sur
mortier Lc 82,3 (8,1) ; framboise-encre sur mortier Lc 75,5 (6,6) ; pierre sur pêche Lc 78,4 (10,2) ;
mortier sur pierre Lc −94,4 ; mortier sur framboise-encre Lc −79,5 (6,6). Tout texte courant ≥ Lc 75.
Le saumon et l'érable (Lc 50–56) sont réservés aux grands aplats sans texte. Les aplats framboise vive
(`#cb3052`) ne portent que du très grand texte (Lc −69,6, WCAG 4,5).

```yaml
colors:
  ref:
    mortier: "oklch(95.5% 0.008 85)"
    mortier-2: "oklch(91.5% 0.012 80)"
    pierre: "oklch(28% 0.028 255)"
    pierre-2: "oklch(40% 0.025 255)"
    framboise: "oklch(56% 0.19 14)"
    framboise-encre: "oklch(47% 0.17 14)"
    peche: "oklch(88.5% 0.065 60)"
    saumon: "oklch(76% 0.1 38)"
    aneth: "oklch(52% 0.085 140)"
    erable: "oklch(72% 0.13 70)"
  primary: "{colors.ref.pierre}"
  surface: "{colors.ref.mortier}"
  surface-alt: "{colors.ref.mortier-2}"
  surface-inverse: "{colors.ref.pierre}"
  on-surface: "{colors.ref.pierre}"
  on-surface-muted: "{colors.ref.pierre-2}"
  on-inverse: "{colors.ref.mortier}"
  action: "{colors.ref.framboise-encre}"
  action-vive: "{colors.ref.framboise}"
  on-action: "{colors.ref.mortier}"
  joint: "{colors.ref.mortier}"
  harpe: "{colors.ref.pierre}"
  assise-peche: "{colors.ref.peche}"
  assise-saumon: "{colors.ref.saumon}"
  assise-aneth: "{colors.ref.aneth}"
  assise-erable: "{colors.ref.erable}"
```

## Typography

**Bricolage Grotesque** (variable : `opsz` 12–96, `wdth` 75–100, `wght` 300–800) pour tout : compressée
(`wdth` 86–88) et grasse aux grandes tailles, où ses contre-formes irrégulières donnent la voix « faite main »
sans tomber dans le serif éditorial ; à `opsz` bas et `wdth` 100 pour le texte courant. **DM Mono** pour les
étiquettes gravées (numéros d'assise, catégories, coordonnées), en capitales espacées de 0,12 em.
Échelle à rapport ~1,333 (quarte) entre niveaux de titres, tailles fluides par `clamp()`. Corps 18 px
(1,125 rem), interligne 1,6, mesure 62 ch. Titres : interligne 0,9 à 1,1, approche négative.
Chargement : WOFF2 latin auto-hébergés, `font-display: swap`, préchargement de la variable.

```yaml
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 9rem
    fontWeight: 760
    lineHeight: 0.82
    letterSpacing: -0.045em
    fontVariation: "'wdth' 88, 'opsz' 96"
  h1:
    fontFamily: Bricolage Grotesque
    fontSize: 4.5rem
    fontWeight: 740
    lineHeight: 0.9
    letterSpacing: -0.035em
    fontVariation: "'wdth' 88, 'opsz' 96"
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.03em
    fontVariation: "'wdth' 88, 'opsz' 72"
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 1.75rem
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: -0.015em
    fontVariation: "'wdth' 90, 'opsz' 32"
  lead:
    fontFamily: Bricolage Grotesque
    fontSize: 1.375rem
    fontWeight: 420
    lineHeight: 1.45
    letterSpacing: -0.005em
    fontVariation: "'wdth' 100, 'opsz' 20"
  body:
    fontFamily: Bricolage Grotesque
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
    fontVariation: "'wdth' 100, 'opsz' 14"
  label:
    fontFamily: DM Mono
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.12em
```

## Layout

Grille à 12 colonnes dans un conteneur de 84 rem maximum, marges latérales fluides (1,25 rem à 4 rem).
Chaque section est une **assise** pleine largeur ; l'unité verticale est le **rang** (6 rem sur grand écran,
4 rem sur mobile) et le **joint** vaut 8 px (0,5 rem), toujours en mortier. Les titres d'étage s'ouvrent sur une
harpe de trois blocs (long, court, long). Sur mobile (390 px), la harpe passe au-dessus du titre, à
l'horizontale réduite, et toutes les assises restent pleine largeur.

```yaml
spacing:
  joint: 0.5rem
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  rang: 6rem
  conteneur: 84rem
  mesure: 62ch
```

## Elevation & Depth

Aucune ombre portée : la profondeur vient de l'empilement des assises et du contraste de luminosité
(pierre sombre en bas, couleurs claires en haut). Le seul relief est le joint de mortier.

## Shapes

Angles vifs partout (pierre taillée) : rayon 0, sauf le bouton d'appel (rayon 2 px, à peine adouci pour
l'accroche du doigt) et les anneaux de focus.

```yaml
rounded:
  none: 0px
  sm: 2px
```

## Motion & Micro-interaction

Pondération *design-motion-principles* (site vitrine) : Jakub en principal, Jhey en secondaire, Emil pour
la navigation. Filtre de fréquence : l'apparition des assises de l'accueil (rare) peut être expressive ;
survols (fréquents) courts et retenus ; navigation clavier jamais animée.
- Pas de révélation au défilement : la lecture ne s'anime pas (filtre de fréquence ; audit motion).
- **Pose des assises** à l'arrivée sur l'accueil : chaque bande se révèle par `clip-path` de gauche à droite,
  en cascade de 70 ms, courbe `cubic-bezier(0.77, 0, 0.175, 1)`, 700 ms.
- **Survol signé** : liens = le trait framboise se pose de gauche à droite (`background-size`), 220 ms ;
  assises de la carte = la harpe glisse de 8 px et la bande passe du mortier-2 à la pêche ; compositions graphiques =
  les assises se décalent d'un demi-joint en quinconce.
- **Transitions de page** : `@view-transition { navigation: auto }`, le nom du café et la bande de titre
  partagent un `view-transition-name`, fondu court ailleurs.
- `prefers-reduced-motion: reduce` : aucune translation, aucun clip-path ; transitions de page coupées.

```yaml
motion:
  pose:
    duration: 700ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
  survol:
    duration: 220ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  page:
    duration: 320ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
```

## Voice & Content Strategy

Français, phrases courtes, ton de comptoir chaleureux sans superlatifs. Aucun horaire ni prix publiés :
« Horaires et réservations par téléphone », « Prix affichés sur place ». La note Google se dit dans une
phrase (4,2/5 sur 223 avis), jamais en chiffre géant. Seule citation littérale : « Wonderful place! ».

## Components

```yaml
components:
  bouton-appel:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.sm}"
    typography: "{typography.h3}"
    padding: 1rem
  lien:
    textColor: "{colors.action}"
    typography: "{typography.body}"
  assise-carte:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
  assise-carte-survol:
    backgroundColor: "{colors.assise-peche}"
    textColor: "{colors.on-surface}"
  etiquette:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label}"
  bandeau-sombre:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-inverse}"
  bandeau-peche:
    backgroundColor: "{colors.assise-peche}"
    textColor: "{colors.on-surface}"
  aplat-framboise:
    backgroundColor: "{colors.action-vive}"
    textColor: "{colors.on-action}"
    typography: "{typography.display}"
  assise-saumon:
    backgroundColor: "{colors.assise-saumon}"
  assise-aneth:
    backgroundColor: "{colors.assise-aneth}"
  assise-erable:
    backgroundColor: "{colors.assise-erable}"
  titre:
    textColor: "{colors.primary}"
    typography: "{typography.h1}"
```

## Do's and Don'ts

- **Do** composer chaque section comme une assise pleine largeur, séparée par un joint de 8 px.
- **Do** réserver la framboise aux actions (liens, appel) : si tout est framboise, rien ne l'est.
- **Do** composer le nom en typographie seule : pas de pictogramme, pas de faux logo.
- **Don't** utiliser saumon ou érable sous du texte courant.
- **Don't** imiter une photo du lieu, ni mettre une image de banque.
- **Don't** arrondir les blocs, ajouter des ombres ou des cartes flottantes.
- **Don't** publier d'horaires, de prix, ni d'autre citation que « Wonderful place! ».
