---
version: alpha
name: Le Brunchist — Affiche du matin
description: Signalétique matinale pour un café-brunch namurois. Grotesque grasse sur blanc froid, encre bleue, un seul disque jaune d'œuf, données en mono.
colors:
  primary: "#1F44A8"
  on-primary: "#FFFFFF"
  ink: "#13224A"
  ink-soft: "#45506B"
  canvas: "#FFFFFF"
  surface: "#EEF2F9"
  line: "#CBD3E3"
  yolk: "#FFC233"
  on-yolk: "#13224A"
  open: "#146C43"
  on-open: "#FFFFFF"
  closed: "#45506B"
  on-ink: "#FFFFFF"
  on-ink-soft: "#C9D1E4"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 104px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.028em
    fontVariation: "'opsz' 96, 'wdth' 85"
  display-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 54px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.03em
    fontVariation: "'opsz' 72, 'wdth' 85"
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 48px
    fontWeight: 750
    lineHeight: 1.0
    letterSpacing: -0.025em
    fontVariation: "'opsz' 60, 'wdth' 90"
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.01em
    fontVariation: "'opsz' 24"
  lead:
    fontFamily: Bricolage Grotesque
    fontSize: 22px
    fontWeight: 450
    lineHeight: 1.45
    fontVariation: "'opsz' 18"
  body:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'opsz' 14"
  label:
    fontFamily: DM Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.08em
  data:
    fontFamily: DM Mono
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
rounded:
  none: 0px
  pill: 999px
spacing:
  gutter: 16px
  gutter-wide: 48px
  s1: 8px
  s2: 16px
  s3: 24px
  s4: 40px
  s5: 64px
  s6: 104px
  measure: 640px
  page: 1280px
motion:
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  menu-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-lead:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-sun:
    duration: 800ms
    delay: 100ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-support:
    duration: 500ms
    delay: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.on-yolk}"
    typography: "{typography.h3}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: 16px
  link:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
  link-on-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  page-secondary-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
  band:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    height: 1px
  status-open:
    backgroundColor: "{colors.open}"
    textColor: "{colors.on-open}"
    rounded: "{rounded.pill}"
  status-closed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.closed}"
    rounded: "{rounded.pill}"
  sun:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  footer-label:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink-soft}"
  label:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
---

# Le Brunchist — système « Affiche du matin »

## Overview

Un café-brunch du centre de Namur, ouvert en journée : le site parle comme une affiche de signalétique du matin,
pas comme un magazine. Grotesque grasse et serrée, blanc froid, encre bleue, et une seule image : un disque jaune
d'œuf qui est aussi le soleil de 9:30. La personnalité est directe et conviviale ; la densité est franche
(gros titres, peu de texte, données nettes). Ce qui n'est pas confirmé est dit en clair, en étiquette mono.

## Colors

- **Bleu action (#1F44A8, `primary`) :** liens et focus. Contraste 8,6:1 sur blanc.
- **Encre (#13224A, `ink`) :** titres et texte courant ; jamais de noir pur.
- **Encre douce (#45506B) :** textes secondaires et étiquettes (7,9:1 sur blanc, AA aussi sur `surface`).
- **Blanc (#FFFFFF, `canvas`) et bleu brume (#EEF2F9, `surface`) :** fond de page et bandes d'information.
- **Filet (#CBD3E3, `line`) :** séparateurs 1 px ; les filets forts sont en encre, 2 px.
- **Jaune d'œuf (#FFC233, `yolk`) :** UNIQUEMENT le bouton d'action principal (texte encre) et le disque soleil.
- **Vert ouvert (#146C43) :** UNIQUEMENT la pastille « ouvert maintenant ».
- **Pied encre (#13224A) avec blanc et bleu pâle (#C9D1E4) :** bloc de coordonnées en bas de page.

## Typography

Une famille pour la voix, une mono pour les données (web-typography : « type for a moment » vs « type to live with »).

- **Bricolage Grotesque** (variable : wght, opsz, wdth) : titres en 750–800, axe `wdth` 85 pour serrer les affiches ;
  corps de texte 18 px en `opsz` bas, interlignage 1,6, mesure ≤ 64 ch.
- **DM Mono** : heures, téléphone, statut, colonne « prix à confirmer » ; étiquettes en capitales espacées de 0,08 em.
- Titres en `text-wrap: balance`, prose en `text-wrap: pretty`. Tailles fluides avec `clamp()` entre les jetons
  `display-mobile` et `display`. Polices servies par Google Fonts (`display=swap`, sous-ensemble latin), fallback système.

## Layout

Grille de 12 colonnes, page de 1280 px max, gouttière 16 px (mobile) à 48 px (desktop). Sections séparées par des filets
pleine largeur, pas par des cartes. Le disque soleil sort volontairement de la grille (un seul élément hors grille).
Espacement sur une échelle 8 / 16 / 24 / 40 / 64 / 104.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (`surface`) et des filets ; seul le disque soleil passe « devant » le texte.

## Shapes

Angles droits partout. Une seule forme ronde, en deux usages : le disque soleil et les pastilles (boutons, statut), en 999 px.

## Motion & Micro-interaction

Peu et utile (Emil Kowalski). Accueil seulement, une fois par visite : le titre monte (meneur, 0 ms, 600 ms, 24 px),
le disque se lève (soutien, +100 ms, 800 ms), chapô puis bouton suivent (+220 ms, +300 ms, 12 px) ; écarts décroissants,
pas de stagger uniforme. Le repère « maintenant » de la règle horaire est une donnée : il ne bouge pas.
Menu mobile : 180 ms, opacité + translation. Boutons : `scale(0.97)` en 120 ms. Courbe unique `cubic-bezier(0.23, 1, 0.32, 1)`.
Rien au défilement. Avec `prefers-reduced-motion: reduce` : fondus d'opacité seuls, sans déplacement.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple. Phrases courtes. Les faits incertains portent l'étiquette « À CONFIRMER ».
Jamais de prix inventé, jamais de promesse de réservation : on donne le téléphone.

## Components

- **Bouton principal** : pastille jaune, texte encre, 16 px de padding vertical ; un seul par écran.
- **Bouton secondaire** : pastille blanche, filet encre 2 px.
- **Règle horaire** : barre de 7 h à 18 h, plage d'ouverture en jaune pâle hachuré d'encre, repère « maintenant ».
- **Ligne de carte** : nom du plat, points de conduite, « prix à confirmer » en mono à droite.
- **Pastille de statut** : verte « Ouvert maintenant » ou brume « Fermé ».

## Do's and Don'ts

- Do : garder le jaune pour l'action et le soleil ; écrire « à confirmer » visiblement.
- Do : filets et alignements plutôt que boîtes.
- Don't : crème, serif italique, terracotta, ombres, cartes en grille, emoji, fausses photos.
- Don't : animer au défilement ou animer le texte courant.
