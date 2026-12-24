---
version: alpha
name: Épices & Nous — Seuil Inox
description: Système visuel du site vitrine d'Épices & Nous (Erpent). Une passe de cuisine en acier, deux pastilles orange, l'horaire comme bon de commande.
colors:
  inox-50: "oklch(96.5% 0.006 250)"
  inox-200: "oklch(89% 0.012 250)"
  inox-500: "oklch(62% 0.014 255)"
  assiette: "oklch(98.8% 0.004 90)"
  taupe-600: "oklch(45.23% 0.0224 83)"
  taupe-800: "oklch(31% 0.02 75)"
  casserole-950: "oklch(21% 0.018 66)"
  brun-700: "oklch(40% 0.02 75)"
  orange-500: "oklch(76% 0.153 65)"
  orange-700: "oklch(52% 0.13 52)"
  girolle-400: "oklch(75% 0.106 81)"
  surface: "{colors.inox-50}"
  surface-raised: "{colors.assiette}"
  surface-strong: "{colors.taupe-600}"
  surface-deep: "{colors.taupe-800}"
  ink: "{colors.casserole-950}"
  ink-muted: "{colors.brun-700}"
  on-strong: "{colors.assiette}"
  line: "{colors.inox-200}"
  line-strong: "{colors.inox-500}"
  accent: "{colors.orange-500}"
  accent-text: "{colors.orange-700}"
  focus: "{colors.orange-700}"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 96px
    fontWeight: 300
    lineHeight: 0.95
    letterSpacing: -0.035em
    fontVariation: "'opsz' 96"
  h1:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: 350
    lineHeight: 1.02
    letterSpacing: -0.03em
    fontVariation: "'opsz' 96"
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em
    fontVariation: "'opsz' 72"
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 23px
    fontWeight: 560
    lineHeight: 1.25
    letterSpacing: -0.005em
    fontVariation: "'opsz' 24"
  body:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
    fontVariation: "'opsz' 14"
  body-small:
    fontFamily: Bricolage Grotesque
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.005em
    fontVariation: "'opsz' 12"
  ticket:
    fontFamily: DM Mono
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: 0.02em
    fontFeature: "'tnum' 1"
  label:
    fontFamily: DM Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.14em
rounded:
  none: 0px
  pill: 999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 24px
  "6": 32px
  "7": 48px
  "8": 64px
  "9": 96px
  "10": 144px
  rail: 12px
  gutter: 24px
  measure: 64ch
motion:
  hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  reveal:
    duration: 520ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  page:
    duration: 340ms
    delay: 0ms
    timingFunction: cubic-bezier(0.32, 0.72, 0, 1)
components:
  rail:
    backgroundColor: "{colors.surface-strong}"
    height: 12px
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  nav-link-current:
    textColor: "{colors.ink}"
    backgroundColor: "{colors.accent}"
  button-reserve:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 16px
    height: 52px
  button-reserve-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.accent}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 16px
  ticket:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    typography: "{typography.ticket}"
    rounded: "{rounded.none}"
    padding: 24px
  band-strong:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.on-strong}"
  band-deep:
    backgroundColor: "{colors.surface-deep}"
    textColor: "{colors.on-strong}"
  price:
    textColor: "{colors.ink}"
    typography: "{typography.ticket}"
  caption:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
---

## Overview

**Seuil Inox.** Épices & Nous est un restaurant de couple : Denis en cuisine, Sophie en salle, depuis 1999 à Erpent. Le site prend pour objet directeur **la passe de cuisine** (`photos/21-cuisine-pass.jpg`) : la bande d'acier où l'assiette passe de l'un à l'autre. Elle devient un filet taupe épais qui partage le héros entre une photo de cuisine et une photo de salle, puis revient comme séparateur. Les **deux pastilles cerclées du logo** (⊙⊙) se lisent comme les deux personnes du « Nous » : elles marquent la page courante, les puces, le survol. Les chiffres (prix, heures) sont composés en chasse fixe, alignés comme un bon de commande.

Philosophie de DA et affiche-concept : `concept/philosophie.md`, `concept/affiche-concept.png`.

**Verrou de références** (Refero sans MCP : références embarquées `anti-ai-slop.md`, `typography.md`, `color.md`, plus références nommées) :
- Dominante : la signalétique d'équipement de cuisine professionnelle (plaques inox, étiquettes de poste, bons de commande imprimés) — surfaces métalliques pâles, chiffres en chasse fixe, filets épais.
- Secondaire, détail étroit : les grilles horaires ferroviaires suisses (heures en colonnes, absences visibles) pour la page infos.
- Refus explicites (anti-slop) : pas de crème + serif éditoriale « de bon goût », pas de mode sombre par défaut, pas de grille de cartes égales, pas de héros texte-gauche/image-droite, pas d'accent orange en aplat de fond.

## Colors

Palette extraite des photos par **colorgram** (skill color-expert) : 7 couleurs relevées sur `21-cuisine-pass`, `20-plat-viande-ardoise`, `10-cuisine-girolles-poele`, `12-salle-verriere`, `19-cuisine-saumon-poele`, `27-logo-blanc-fond-brun`, `13-facade`.

| Relevé | Valeur photo | Rôle retenu |
|---|---|---|
| Inox bleuté (passe, ardoise) | #dbe2e8 · L .91 C .011 H 244 | `inox-50/200` |
| Taupe d'enseigne (fond du logo) | #5c5548 · L .45 C .022 H 83 | `taupe-600` |
| Orange épice (lettres du logo) | #f39b34 · L .76 C .153 H 65 | `orange-500` |
| Fond de casserole | #1f170f · L .21 C .020 H 66 | `casserole-950` |
| Girolle | #d1a75c · L .75 C .106 H 81 | `girolle-400` (réserve, non utilisé en UI) |
| Blanc d'assiette | #eee9dd · L .93 C .017 H 88 | `assiette` (désaturé à C .004) |
| Ardoise de façade | #5a606a · L .49 C .018 H 261 | `inox-500` (filets forts) |

**Trois approches essayées :**
1. *Enseigne* — taupe dominant 60 %, blanc 30 %, orange 10 %. Fidèle au logo, mais tout le site devient sombre et lourd ; les photos (fonds gris) s'y noient.
2. *Inox* — acier pâle 60 %, taupe 30 %, orange 10 %, encre casserole. Tension froid/chaud (métal contre épice) ; les photos de plats sur inox et ardoise s'y posent naturellement. **Retenue.**
3. *Casserole* — brun très sombre 60 %, girolle 30 %, blanc. Ambiance « photo de food » sombre, générique, et mode sombre par défaut (signal IA).

**60-30-10 :** 60 % `surface` (inox-50), 30 % `surface-strong`/`surface-deep` (bandes taupe, passe, pied de page), 10 % `accent` (pastilles, bouton Réserver, page courante). L'orange n'est jamais un fond de section ni une couleur de texte courant.

**Contraste vérifié (APCA Lc / WCAG) :** `ink` sur `surface` 97,6 / 16,0 ; `ink-muted` sur `surface` 84,4 / 8,3 ; `on-strong` sur `surface-strong` 88,1 / 7,2 ; `on-strong` sur `surface-deep` 100 / 12,7 ; `ink` sur `accent` 59 / 8,0 (bouton, libellé 13 px 500 capitales espacées : WCAG AA tenu, APCA limité aux libellés courts) ; `accent-text` sur `surface` 71 / 5,2 (réservé ≥ 18 px). Tout le texte courant est ≥ Lc 75.

Implémentation : tokens référence → sémantique → composant en `oklch()` ; survols dérivés par `oklch(from var(--accent) calc(l - .08) c h)` plutôt qu'une seconde valeur codée en dur.

## Typography

Deux familles, auto-hébergées (`public/fonts/`) :
- **Bricolage Grotesque** (variable, axes `opsz` 12–96 et `wght` 200–800) pour titres et texte : grotesque aux minuscules rondes qui rappelle le lettrage minuscule du logo. L'axe optique sert vraiment : `opsz 96` en titre (contrastes serrés), `opsz 14` en texte (ouvert, lisible).
- **DM Mono** (400, 500) pour les « bons » : prix, heures, libellés. Chiffres tabulaires.

Échelle 1,333 (quarte) bornée par `clamp()` : corps 18 px / 1,6, mesure 64ch ; h3 23 px ; h2 40 px ; h1 64 px ; display 96 px (en mobile ramenés à 17, 21, 30, 44, 56 px). Les libellés capitales sont espacés à 0,14em. `font-display: swap`, `size-adjust` non requis (repli `ui-sans-serif` proche en métrique), préchargement de la police variable seulement.

## Layout

Grille 12 colonnes, gouttière 24 px, marge latérale `clamp(20px, 5vw, 72px)`. Le héros est partagé par la **passe** (filet `rail`, 12 px) : photo cuisine d'un côté, photo salle de l'autre, nom au milieu sur la bande. Sections asymétriques (7/5, 5/7), jamais de rangée de cartes égales. La carte est une colonne de « bons » : nom à gauche, points de conduite, prix en chasse fixe à droite.

## Elevation & Depth

Aucune ombre portée décorative. La profondeur vient du matériau : stries brossées très faibles sur `surface`, papier `assiette` plus clair pour les bons, bandes taupe pleines. Un seul effet d'élévation : le bon de la carte au survol se décale de 2 px (ombre `0 1px 0` couleur `line-strong`).

## Shapes

Angles vifs partout (`rounded.none`) : métal, papier, ardoise. Seule exception : les pastilles (cercles) et les boutons, en pilule, qui reprennent la forme des pastilles du logo.

## Motion & Micro-interaction

Contexte vitrine de restaurant : pondération **Jakub > Jhey > Emil** (design-motion-principles, mode Create) ; Emil pour le filtre de fréquence. Le survol, fréquent, reste court (180 ms) ; la transition de page (340 ms) relie le logo et l'image de tête par `@view-transition` multipage et noms partagés. Révélation des images en `clip-path` liée au défilement, seulement si `animation-timeline` est pris en charge et sans masquer le contenu au départ. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement sobre. Phrases courtes, concrètes, au présent. Pas de superlatifs ni de promesses invérifiables. Les faits viennent uniquement des données du restaurant ; ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Les libellés sont en minuscules dans la signature (comme le logo), en capitales espacées pour les repères.

## Components

- `rail` : la passe, filet taupe plein de 12 px, porte la navigation.
- `nav-link` / `nav-link-current` : libellé mono ; la page courante reçoit une pastille cerclée orange.
- `button-reserve` : seule surface orange pleine, texte encre ; au survol, inversion encre/orange.
- `ticket` : bon de commande sur papier `assiette`, angles vifs, prix en chasse fixe tabulaire.
- `band-strong` / `band-deep` : bandes taupe pleine largeur (citation, horaires, pied de page).

## Do's and Don'ts

- Faire : un seul orange, en pastille ou bouton ; chiffres en DM Mono ; photos réelles en cadrage serré.
- Faire : garder tout le contenu visible sans JS ni animation.
- Ne pas faire : crème + serif italique, dégradés, ombres floues, cartes arrondies, emoji, mode sombre par défaut.
- Ne pas faire : inventer des avis, des notes, une capacité ou une terrasse chiffrée.
