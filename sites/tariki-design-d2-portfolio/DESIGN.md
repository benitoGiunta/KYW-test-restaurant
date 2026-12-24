---
version: alpha
name: Tariki, Feuille et Braise
description: Site vitrine de Tariki (cuisine levantine au feu de bois, Namur). Une feuille de carte imprimée que le feu entame ; la braise ne se voit qu'à travers la flamme déchirée du logo.
colors:
  primary: "oklch(48.1% 0.159 36)"
  on-primary: "oklch(98.6% 0.004 85)"
  primary-press: "oklch(42% 0.14 34)"
  neutral: "oklch(98.6% 0.004 85)"
  surface-sunk: "oklch(95.5% 0.008 80)"
  ink: "oklch(22% 0.006 145)"
  ink-soft: "oklch(46% 0.012 90)"
  rule: "oklch(22% 0.006 145)"
  secondary: "oklch(76.5% 0.101 77)"
  night: "oklch(22% 0.006 145)"
  on-night: "oklch(98.6% 0.004 85)"
  on-night-accent: "oklch(76.5% 0.101 77)"
  ember-deep: "oklch(27.3% 0.103 31)"
typography:
  display:
    fontFamily: Schibsted Grotesk
    fontSize: 7.5rem
    fontWeight: 820
    lineHeight: 0.92
    letterSpacing: -0.035em
  headline:
    fontFamily: Schibsted Grotesk
    fontSize: 3.25rem
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.025em
  title:
    fontFamily: Schibsted Grotesk
    fontSize: 1.5rem
    fontWeight: 760
    lineHeight: 1.15
    letterSpacing: -0.01em
  dish:
    fontFamily: Schibsted Grotesk
    fontSize: 1.125rem
    fontWeight: 720
    lineHeight: 1.3
  body:
    fontFamily: Schibsted Grotesk
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Schibsted Grotesk
    fontSize: 0.9375rem
    fontWeight: 450
    lineHeight: 1.5
  label:
    fontFamily: Schibsted Grotesk
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.2em
    fontFeature: '"case" 1'
  price:
    fontFamily: Schibsted Grotesk
    fontSize: 1.125rem
    fontWeight: 720
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
  arabic:
    fontFamily: Noto Naskh Arabic
    fontSize: 6rem
    fontWeight: 700
    lineHeight: 1.4
rounded:
  none: 0px
  hair: 2px
spacing:
  hair: 1px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin: 72px
  registration: 10px
motion:
  hover:
    duration: 160ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  press:
    duration: 120ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  reveal:
    duration: 700ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  registration:
    duration: 640ms
    delay: 100ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  page:
    duration: 420ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 18px 24px
    height: 52px
  button-primary-press:
    backgroundColor: "{colors.primary-press}"
    textColor: "{colors.on-primary}"
  link:
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  meta-text:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.small}"
  menu-row:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
    typography: "{typography.dish}"
    padding: 16px 0
  menu-row-hover:
    backgroundColor: "{colors.surface-sunk}"
    textColor: "{colors.ink}"
  registration-plate:
    backgroundColor: "{colors.secondary}"
  rule-line:
    backgroundColor: "{colors.rule}"
    height: 1px
  night-band:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  night-label:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night-accent}"
    typography: "{typography.label}"
  ember-band:
    backgroundColor: "{colors.ember-deep}"
    textColor: "{colors.on-night}"
---

## Overview

**Feuille et Braise.** Le site est une carte imprimée de Tariki que le feu a entamée. L'objet directeur est double et vient du lieu lui-même : la **carte-affiche du soir** (feuille blanche, nom en gras, description en romain, prix aligné à droite, filets fins, étiquette verticale « Soir ») et la **flamme déchirée du logo** (silhouette ocre avec une déchirure en diagonale). La grille appartient à la carte ; la seule forme organique autorisée est la flamme, extraite des pixels du logo, jamais redessinée. Les photographies de braises n'apparaissent qu'à travers elle, doublées d'une plaque ocre légèrement décalée, comme un repérage d'imprimerie imparfait.

Philosophie complète : `da/philosophie.md`. Affiche-concept : `da/affiche-concept.png`. Références et verrou : `da/references.md`.

## Colors

Palette extraite des photos par quantification (médiane) puis convertie en OKLCH, 7 couleurs de référence :

- **Papier (neutral) `oklch(98.6% 0.004 85)`** : le blanc de la carte-affiche, à peine réchauffé. 60 % de chaque page.
- **Encre (ink) `oklch(22% 0.006 145)`** : le noir du lettrage du logo (mesuré 23,6 % / teinte 145). Texte, filets, bande de nuit. 30 %.
- **Ocre (secondary) `oklch(76.5% 0.101 77)`** : la flamme du logo. Réservé à la plaque de repérage, aux marques et aux étiquettes sur fond nuit. Jamais en texte sur papier.
- **Braise (primary) `oklch(48.1% 0.159 36)`** : la braise rouge de `01-braises.jpg`. Réservée à ce qui se touche (liens, bouton Réserver, prix mis en avant). 10 % avec l'ocre.
- **Braise profonde (ember-deep) `oklch(27.3% 0.103 31)`** : le fond rouge-noir des braises ; une seule bande par page au plus.
- **Encre douce (ink-soft) `oklch(46% 0.012 90)`** : le gris chaud des descriptions sur la carte imprimée, assombri pour atteindre APCA 82.
- **Papier creux (surface-sunk) `oklch(95.5% 0.008 80)`** : survol des lignes de carte.

Trois approches comparées avant le choix : (A) **Papier de carte**, clair, encre et une étincelle de braise ; (B) **Nuit de braises**, fond charbon dominant, accents feu ; (C) **Ocre plein**, fond ocre, encre, braise. Retenue : A. B fait du sombre par défaut et noie le texte des prix ; C glisse vers le « terre cuite éditorial » générique et rend l'ocre banal alors qu'il signe la flamme.

Contrastes mesurés (APCA Lc / WCAG) : encre sur papier 101 / 16,6 ; encre douce sur papier 82 / 6,8 ; braise sur papier 80 / 6,7 ; papier sur braise 85 / 6,7 ; papier sur encre 103 ; ocre sur encre 59 / 8,1 (étiquettes et titres seulement). Corps de texte toujours ≥ Lc 75.

## Typography

Une seule famille latine, **Schibsted Grotesk** (variable 400 à 900), parce que la carte imprimée du lieu est composée en grotesque : gras pour les noms, romain pour les descriptions, chiffres tabulaires pour les prix. Le contraste vient du poids et de l'échelle, pas d'une seconde famille décorative. Compagnon : **Noto Naskh Arabic** 700, sous-ensemble réduit aux quatre lettres de طريقي (« mon chemin »), employé uniquement pour ce mot.

Échelle : corps 18 px / 1,6, mesure ≤ 62 ch ; titres en `clamp()` ; le mot affiché (display) monte jusqu'à 120 px, rare. Étiquettes en capitales espacées 0,2 em, 13 px, comme le « Soir » vertical de la carte. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

## Layout

Grille de 12 colonnes, marges `clamp(20px, 5vw, 72px)`, gouttière 24 px, largeur max 1320 px. Chaque page est une « feuille » : repères de coupe aux quatre angles du premier écran. Les listes (carte, horaires, chemin) suivent la cellule de la carte : nom | description | chiffre, séparés par un filet d'1 px. À 390 px, la description passe sous le nom, le chiffre reste à droite.

## Elevation & Depth

Aucune ombre. La profondeur n'existe que par la plaque ocre décalée sous la flamme (repérage) : 10 px en bas à gauche au repos.

## Shapes

Angles droits partout (boutons, champs, images). Une seule forme courbe : la flamme du logo, en masque CSS (`src/assets/flamme-masque.png`, alpha).

## Motion & Micro-interaction

Mode Create de design-motion-principles, pondération vitrine : Jakub (principal), Jhey (sélectif : la plaque de repérage), Emil (navigation et liens, fréquents). Filtre de fréquence : le chargement (rare) a droit à un geste expressif, le survol (fréquent) reste court, le clavier ne déclenche aucune animation.

- **Chargement** : la plaque ocre glisse de 0 à son décalage de repérage (640 ms, une fois, premier écran seulement).
- **Survol signé** : liens, un filet braise se trace de gauche à droite sous le mot ; lignes de carte et étapes du chemin, la plaque ocre apparaît sous la ligne en décalé (le repérage) ; images-flammes, le décalage s'accentue et la photo s'approche de 3 %.
- **Pages** : `@view-transition` multipage ; noms partagés `logo` (marque) et `flamme` (la fenêtre-flamme d'en-tête), le reste en fondu court.
- **Défilement** : les filets se tracent à l'entrée (animation liée au défilement, amélioration progressive).
- `prefers-reduced-motion: reduce` : tout passe à l'état final, sans transition de page.

## Voice & Content Strategy

Des mots d'inventaire, pas de réclame. Toutes les informations viennent de `donnees.json` ; ce qui manque est omis. Prix en euros, sans décimales, comme sur la carte.

## Components

- `button-primary` : « Réserver une table », fond braise, angles droits, 52 px de haut.
- `link` : braise, filet tracé au survol.
- `menu-row` : la cellule de carte (nom gras, description encre douce, prix tabulaire), filet bas.
- `registration-plate` : plaque ocre sous les flammes et les lignes survolées.
- `night-band` / `night-label` / `ember-band` : bandes de contraste (horaires, chemin).

## Do's and Don'ts

- Faire : composer chaque liste comme la carte imprimée ; laisser la braise dans les photos.
- Faire : utiliser la flamme découpée du logo et seulement elle comme forme organique.
- Ne pas : cartes arrondies à ombre, dégradés décoratifs, mot isolé en italique ou en couleur dans un titre.
- Ne pas : écrire de l'ocre sur du papier (contraste insuffisant).
- Ne pas : inventer des avis, des plats ou des faits absents de la fiche.
