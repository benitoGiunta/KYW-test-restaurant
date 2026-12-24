---
version: alpha
name: Le Brunchist · Plan de table
description: "Site vitrine du café-brunch Le Brunchist (Place d'Armes 8, Namur). Direction « Plan de table » : la table du brunch relevée à la verticale comme un plan d'architecte."
colors:
  primary: "oklch(31% 0.035 250)"
  on-primary: "oklch(97.6% 0.006 240)"
  secondary: "oklch(45% 0.03 250)"
  tertiary: "oklch(82% 0.165 84)"
  on-tertiary: "oklch(31% 0.035 250)"
  neutral: "oklch(97.6% 0.006 240)"
  surface: "oklch(97.6% 0.006 240)"
  surface-alt: "oklch(94.5% 0.01 240)"
  on-surface: "oklch(31% 0.035 250)"
  on-surface-muted: "oklch(45% 0.03 250)"
  line: "oklch(78% 0.015 245)"
  ref-porcelaine: "oklch(97.6% 0.006 240)"
  ref-porcelaine-2: "oklch(94.5% 0.01 240)"
  ref-pierre-bleue: "oklch(31% 0.035 250)"
  ref-pierre-bleue-2: "oklch(45% 0.03 250)"
  ref-jaune-oeuf: "oklch(82% 0.165 84)"
  ref-avocat: "oklch(62% 0.11 130)"
  ref-jus: "oklch(72% 0.16 55)"
  ref-torrefaction: "oklch(40% 0.05 55)"
typography:
  display:
    fontFamily: Archivo
    fontSize: 7.5rem
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.01em
    fontVariation: "'wdth' 125"
  h2:
    fontFamily: Archivo
    fontSize: 3.25rem
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: -0.005em
    fontVariation: "'wdth' 115"
  h3:
    fontFamily: Archivo
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 110"
  lede:
    fontFamily: Archivo
    fontSize: 1.375rem
    fontWeight: 420
    lineHeight: 1.45
  body:
    fontFamily: Archivo
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: IBM Plex Mono
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: 0.12em
  data:
    fontFamily: IBM Plex Mono
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
rounded:
  none: 0px
  full: 999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "6": 24px
  "8": 32px
  "12": 48px
  "16": 64px
  "24": 96px
  "32": 128px
  grid: 40px
motion:
  hover:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page:
    duration: 380ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 16px 24px
    height: 52px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    padding: 16px 24px
  section-inverse:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  panel:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
  caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.on-surface}"
  swatch-matiere:
    backgroundColor: "{colors.ref-avocat}"
  swatch-jus:
    backgroundColor: "{colors.ref-jus}"
    textColor: "{colors.ref-pierre-bleue}"
  swatch-torrefaction:
    backgroundColor: "{colors.ref-torrefaction}"
    textColor: "{colors.ref-porcelaine}"
  swatch-ref:
    backgroundColor: "{colors.ref-porcelaine-2}"
    textColor: "{colors.ref-pierre-bleue-2}"
  swatch-ref-base:
    backgroundColor: "{colors.ref-porcelaine}"
    textColor: "{colors.ref-pierre-bleue}"
  swatch-oeuf:
    backgroundColor: "{colors.ref-jaune-oeuf}"
    textColor: "{colors.ref-pierre-bleue}"
---

## Overview

**Plan de table.** La table du brunch est relevée à la verticale, comme un architecte relève un plan : l'assiette devient un cercle, la soucoupe un anneau, le jaune d'œuf un disque plein, la fenêtre d'ouverture (09:30 à 15:30) un arc de cadran. Le site n'a aucune photo (aucune n'existe dans les données) : il ne fait pas semblant d'en avoir. Il dessine. Philosophie complète et affiche-concept : `concept/philosophie.md`, `concept/affiche.png`.

Références (Refero, mode sans MCP : références de culture graphique nommées, aucune copie) :
- **Primaire : la planche d'architecte / le relevé orthographique** (cartouches, cotes, numéros de repère, lignes d'attache, grille de 40 px). Elle possède la structure, la densité et le ton : clinique, précis, chuchoté.
- **Secondaire 1 : l'affiche suisse d'après-guerre** (une masse, un mot très large, un seul aplat vif) : seulement la règle « une couleur vive par composition » et le mot-marque en Archivo très large.
- **Secondaire 2 : les cadrans d'instruments** (graduations au quart d'heure) : seulement pour l'horaire.

Verrou de référence : préserver le fond blanc froid (pas de crème), l'encre bleu-gris minérale (pas de noir), le jaune unique, les cercles comme seule forme décorative, les légendes en chasse fixe. Rejeter : crème + terracotta, serif éditorial à mot en italique, cartes arrondies à ombre, photos de banque, émoji, dégradés.

## Colors

Méthode color-expert. Faute de photo du lieu, la palette est **extraite d'une matière nommée** dans les données (café de spécialité, jus frais, toast à l'avocat, eggs benedict, Place d'Armes de Namur), chaque teinte relevée en OKLCH :

| Réf. | Matière | OKLCH | sRGB |
|---|---|---|---|
| porcelaine | émail d'assiette, blanc froid | 97.6% 0.006 240 | #f4f8fb |
| pierre-bleue | pierre bleue (petit granit) des façades et pavés namurois | 31% 0.035 250 | #233242 |
| jaune-oeuf | jaune d'un œuf poché (eggs benedict) | 82% 0.165 84 | #f6b915 |
| avocat | chair d'avocat | 62% 0.11 130 | #709349 |
| jus | jus d'orange pressé | 72% 0.16 55 | #ef852e |
| torrefaction | grain torréfié, café de spécialité | 40% 0.05 55 | #5d402d |

**Trois approches essayées :**
1. *Assiette* : porcelaine (60) · pierre bleue (30) · jaune d'œuf (10). Contraste maximal, lumière du matin, ancré dans Namur. **Retenue.**
2. *Torréfaction* : fond brun très sombre, crème de café, orange de jus. Chaleureux mais sombre par défaut (tic d'IA), et un brunch de 09:30 à 15:30 est un lieu de jour. Rejetée.
3. *Jus frais* : orange, vert, jaune, brun en aplats sur blanc. Joyeux mais quatre « gorilles » de même poids, aucune hiérarchie, viole 60-30-10. Rejetée.

Choix motivé : l'approche 1 donne une hiérarchie nette (lumière de 60 %, encre de 30 %, un accent de 10 % réservé à l'action principale et au jaune d'œuf du plan), et la pierre bleue remplace le noir par une matière locale. Avocat, jus et torréfaction restent des **couleurs de matière** : uniquement à l'intérieur des pictogrammes dessinés, jamais sur du texte ni en fond de section.

**Graphe de jetons :** référence (`ref-*`) → sémantique (`surface`, `on-surface`, `on-surface-muted`, `tertiary` = action, `line`) → composant (`button-primary`, `section-inverse`…). Les composants ne consomment que des jetons sémantiques ; les états dérivent en CSS (`color-mix(in oklab, …)`, `oklch(from …)`), jamais d'un second hex inventé.

**Contraste APCA (calculé, script `tools/couleurs.mjs` du scratchpad, APCA-W3 0.0.98G) :**
- corps `on-surface` sur `surface` : **Lc 94.6** (WCAG 12.3:1) ≥ 75 ✓
- `on-surface` sur `surface-alt` : Lc 88.6 (11.2:1) ✓
- texte secondaire `on-surface-muted` sur `surface` : Lc 81.0 (6.9:1) ✓ ; sur `surface-alt` : Lc 75.0 (6.3:1) ✓
- `on-primary` sur `primary` (section inversée) : Lc −97.4 (12.3:1) ✓
- étiquette de bouton `on-tertiary` sur `tertiary` : Lc 65.0 (7.4:1) : réservé au libellé gras de 16 px et plus (seuil APCA de texte non courant), jamais au corps.
- `line` sur `surface` : Lc 33.9 : traits non textuels uniquement.

60-30-10 mesuré sur l'accueil : porcelaine (fond, ~60 %), pierre bleue (texte, traits, bandeau inversé, ~30 %), jaune (bouton principal + disque du plan, ≤10 %).

## Typography

Méthode web-typography. Deux familles, rôles distincts :
- **Archivo** (variable, axes `wght` 100-900 et `wdth` 62-125, OFL) : titres très larges (`wdth` 125, poids 800) pour la masse, corps en `wdth` 100 à 18 px. Une seule famille pour lire et pour frapper : le contraste vient de la largeur et du poids, pas d'un second style décoratif.
- **IBM Plex Mono** (400/500, OFL) : légendes de plan, numéros de repère, horaires en chiffres tabulaires. Petites capitales espacées de 0.12em.

Échelle fluide (rapport ≈1.33 à 1.5 entre niveaux) : display `clamp(3rem, 1.4rem + 6.4vw, 7.5rem)`, h2 `clamp(2rem, 1.45rem + 2.3vw, 3.25rem)`, h3 1.5rem, lede 1.375rem, corps 1.125rem / 1.6, légende 0.875rem. Mesure ≤ 62ch. Titres en `text-wrap: balance`, prose en `pretty`. Polices auto-hébergées en woff2 (≈120 Ko au total), `font-display: swap`, préchargement d'Archivo, `font-size-adjust: from-font` (Modern Web Guidance) pour stabiliser le repli. Diagnostic web-typography visé : 10/10.

## Layout

Grille de plan : 12 colonnes, contenu max 1240 px, marges `clamp(20px, 5vw, 64px)`. Rythme vertical sur multiples de 8 (sections 96 à 128 px). Un quadrillage de 40 px très pâle (`line` à 35 %) n'apparaît que sous les planches dessinées, comme le papier millimétré d'un relevé. Composition asymétrique : texte sur 5 colonnes, planche sur 7.

## Elevation & Depth

Aucune ombre portée : un plan vu de dessus n'a pas d'ombre. La profondeur vient des anneaux concentriques (trait 1 px et 1.5 px) et du bandeau inversé pierre bleue.

## Shapes

Deux formes seulement : le cercle (objets posés) et le rectangle à angles vifs (cadres, cartouches). Boutons en stade (`rounded.full`), comme le marli d'une assiette vue de profil.

## Motion & Micro-interaction

Méthode Emil + design-motion-principles (mode Create ; pondération vitrine : Jakub primaire, Jhey secondaire, Emil pour la navigation). Filtre de fréquence : la navigation et les liens (fréquents) restent rapides (180 ms) ; seule la transition de page (occasionnelle) a de l'ampleur (380 ms).
- **Survol signé « soucoupe »** : tout lien, carte, pictogramme et planche répond. Liens : un trait d'attache se trace de gauche à droite sous le mot. Cartes de la carte : un anneau (la soucoupe) se pose autour du pictogramme et celui-ci tourne de 12°, comme on tourne une assiette. Bouton principal : anneau extérieur + enfoncement `scale(0.97)` à l'appui.
- **@view-transition { navigation: auto; }** multipage : noms partagés `logo` (le mot-marque) et `plan` (la planche de tête de chaque page) qui se métamorphosent d'une page à l'autre.
- Contenu toujours visible sans JS : aucune opacité initiale nulle, aucune révélation au défilement.
- `prefers-reduced-motion: reduce` : transitions de page désactivées, rotations supprimées, seuls les changements de couleur restent.

## Voice & Content Strategy

Français, phrases courtes, ton de légende de plan. Seuls les faits des données : adresse, téléphone, horaires, spécialités, fondation en 2022 par Mélisande et Arnaud, valeurs local et fait maison, deux articles de presse. Aucun prix, aucune note, aucun avis. Formule unique : « Prix et carte du jour affichés sur place. » Action principale : appeler.

## Components

- `button-primary` : stade jaune d'œuf, libellé Plex Mono 500 en pierre bleue.
- `button-secondary` : stade transparent, filet pierre bleue de 1.5 px.
- `section-inverse` : bandeau pierre bleue pour l'horaire.
- Planche (`.planche`) : SVG dessiné à la main, quadrillage, numéros de repère.
- Légende de plan (`.repere`) : numéro cerclé + nom en Plex Mono.

## Do's and Don'ts

- Faire : un seul aplat jaune par planche (plus le bouton d’action) ; des cercles exacts ; des légendes numérotées qui renvoient au plan.
- Faire : appeler (`tel:`) comme action principale partout.
- Ne pas faire : photos, illustrations génériques, émoji, ombres, dégradés, crème, serif italique décoratif.
- Ne pas faire : utiliser avocat, jus ou torréfaction pour du texte ou des fonds.
