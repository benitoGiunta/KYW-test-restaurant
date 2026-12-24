---
version: alpha
name: Yayami — Horizon laqué
description: Système visuel du site vitrine de Yayami Sushi (Namur). Un comptoir noir verni, une ligne d'horizon au cheveu, un seul trait vermillon.
---

# Yayami — Horizon laqué

## Overview

Tout repose sur une ligne : le bord d'un comptoir laqué. Au-dessus, l'objet (un nigiri, un bol d'udon, une Ramune) ; en dessous, son reflet qui s'éteint dans le noir. Le choix du sombre n'est pas un défaut de modèle : il vient des photographies du restaurant, prises sur fond noir miroir (nigiri, california, gyoza, wakame, Asahi), et du logo blanc à barres rouges.

- **Objet directeur** : `23-nigiri-saumon-noir.jpg` (nigiri saumon posé sur laque, reflet net).
- **Signature 1, l'horizon** : un filet horizontal de 1 px traverse chaque héros à la hauteur de contact de l'objet ; les images « se posent » sur ce filet.
- **Signature 2, la règle des heures** : une règle de 24 graduations où les deux services (12–14, 18–22) sont des segments allumés. Elle remplace le tableau d'horaires.
- **Signature 3, le trait vermillon** : repris des barres du logo, un tiret court (24 × 3 px) marque l'élément courant ; jamais une surface, sauf le bouton « Commander ».
- Rejeté : cartes à ombre, fond crème, serif éditorial, mot en italique coloré, dégradés décoratifs, photos sur fond blanc (04 à 08).

## Colors

Palette extraite des photos par k-means OKLab (7 grappes) et passe de saillance des 3 % de pixels les plus chromatiques, plus le rouge du logo (`#F1222A`). Trois approches comparées : (A) laque + vermillon du logo, (B) laque + saumon de la nourriture, (C) fond riz clair. **Choix A** : B confond l'interface avec la nourriture (le saumon doit rester dans l'image) ; C transforme les photos sur fond noir en blocs noirs. Règle 60-30-10 : 60 % laque, 30 % graphite et riz (surfaces secondaires, texte), 10 % vermillon (tirets, bouton, segments actifs). Wasabi réservé au seul état « ouvert maintenant ».

Contrastes vérifiés (APCA Lc / WCAG) : riz sur laque 95 / 16,6 ; riz-doux sur laque 78 / 12,9 ; riz sur vermillon 75 / 5,1 ; vermillon-vif (anneau de focus, non textuel) sur laque 7,3:1 ; wasabi sur laque 65 / 10,3 (libellé ≥ 14 px en capitales seulement).

```yaml
colors:
  ref:
    laque: "oklch(14.5% 0.006 60)"
    graphite: "oklch(21.5% 0.010 55)"
    ardoise: "oklch(39% 0.030 59)"
    riz: "oklch(94% 0.016 85)"
    riz-doux: "oklch(86% 0.018 75)"
    vermillon: "oklch(54% 0.200 28)"
    vermillon-vif: "oklch(72% 0.180 32)"
    wasabi: "oklch(78% 0.150 125)"
  primary: "{colors.ref.vermillon}"
  surface: "{colors.ref.laque}"
  surface-raised: "{colors.ref.graphite}"
  on-surface: "{colors.ref.riz}"
  on-surface-muted: "{colors.ref.riz-doux}"
  line: "{colors.ref.ardoise}"
  accent: "{colors.ref.vermillon}"
  on-accent: "{colors.ref.riz}"
  focus: "{colors.ref.vermillon-vif}"
  status-open: "{colors.ref.wasabi}"
```

## Typography

Trois voix aux rôles stricts. **Unbounded** (variable 200–500), large et fine, en capitales espacées : elle prolonge les lettres larges du logo ; réservée aux titres et au mot-symbole. **Instrument Sans** (variable, largeur 75–100) : texte courant, 17–18 px, interligne 1,6, mesure ≤ 62 ch. **DM Mono** : libellés cliniques (numéros de plats, heures, prix, coordonnées), chiffres tabulaires. Poids total 123 Ko en WOFF2 latin, `font-display: swap`, préchargement d'Unbounded et d'Instrument Sans. Échelle fluide `clamp()` de rapport ~1,333.

```yaml
typography:
  display:
    fontFamily: Unbounded
    fontSize: 4.5rem
    fontWeight: 250
    lineHeight: 1.02
    letterSpacing: 0.02em
  h1:
    fontFamily: Unbounded
    fontSize: 3rem
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: 0.02em
  h2:
    fontFamily: Unbounded
    fontSize: 2rem
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: 0.03em
  h3:
    fontFamily: Instrument Sans
    fontSize: 1.25rem
    fontWeight: 560
    lineHeight: 1.3
    letterSpacing: 0em
  body:
    fontFamily: Instrument Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label:
    fontFamily: DM Mono
    fontSize: 0.8125rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.08em
    fontFeature: '"tnum" 1'
  price:
    fontFamily: DM Mono
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
    fontFeature: '"tnum" 1'
```

## Layout

Grille de 12 colonnes, gouttière 24 px, marges latérales fluides (20 px à 390, 64 px à 1440), largeur de contenu 1312 px. Le rythme vertical suit la règle graduée : petits pas de 8, sections séparées par 128 à 192 px de laque vide. L'horizon d'un héros est placé à 58 % de sa hauteur (point de contact du nigiri dans la photo directrice). Aucune boîte : les groupes se séparent par filets `line` et par le vide.

```yaml
spacing:
  hair: 1px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  section: 160px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
```

## Elevation & Depth

Pas d'ombre portée. La profondeur vient de la lumière dans les photos et du reflet : sous chaque image posée, un reflet inversé (`scaleY(-1)`) à 22 % d'opacité, masqué par un dégradé vers la laque, purement décoratif (`aria-hidden`). Le graphite sert de second plan (bandeau d'informations), jamais de carte flottante.

## Shapes

Angles vifs partout (0 px) : la laque est taillée, pas moulée. Seule exception : le point d'état « ouvert » (cercle de 8 px).

```yaml
rounded:
  none: 0px
  dot: 999px
```

## Motion & Micro-interaction

Pondération vitrine : Jakub (finition) > Jhey (une idée forte) > Emil (fréquence). Filtre de fréquence : la navigation et le clavier ne s'animent pas ; le survol est rapide ; seul le premier affichage de l'accueil a une entrée (l'horizon se trace de gauche à droite, puis les segments de service s'allument). Survol signé : le filet de soulignement d'un lien se trace depuis la gauche et repart vers la droite ; une image monte de 4 px au-dessus de son horizon pendant que son reflet s'éloigne ; un bouton s'enfonce (`scale(0.97)`). Transitions entre pages par `@view-transition` (fondu court ; le logo et l'image de tête portent des noms partagés et glissent d'une page à l'autre). `prefers-reduced-motion` : déplacements supprimés, fondus conservés, transitions de page coupées.

```yaml
motion:
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover-in:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover-out:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  image-lift:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  horizon-draw:
    duration: 1100ms
    delay: 150ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
  settle:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  page:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
```

## Voice & Content Strategy

Français direct, phrases courtes, aucune promesse invérifiable. Seuls les faits de la fiche : carte et prix, horaires, adresse, téléphone, commande en ligne, livraison gratuite dès 30 € dans les codes postaux listés, −10 % à l'emporter, moyens de paiement. Pas d'histoire, d'année, d'avis ni de provenance. Les numéros de plats de la carte sont conservés (ils servent à commander). Verbes d'action : « Commander en ligne », « Appeler ».

## Components

```yaml
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 52px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 52px
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    padding: 16px
  menu-price:
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  hours-ruler:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label}"
    height: 48px
  info-band:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    padding: 48px
  current-mark:
    backgroundColor: "{colors.accent}"
    width: 24px
    height: 3px
  horizon-line:
    backgroundColor: "{colors.line}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.focus}"
    width: 2px
  status-open:
    textColor: "{colors.status-open}"
    typography: "{typography.label}"
    rounded: "{rounded.dot}"
```

## Do's and Don'ts

- Faire : poser chaque image sur un filet d'horizon ; garder le vermillon pour un seul geste par écran ; aligner prix et numéros en chiffres tabulaires.
- Faire : laisser la couleur chaude venir des photos.
- Ne pas faire : cartes à ombre, coins arrondis, dégradés décoratifs, fond crème, mot isolé en italique ou en couleur.
- Ne pas faire : utiliser les photos sur fond blanc ; animer la navigation ; faire clignoter l'état « ouvert ».
