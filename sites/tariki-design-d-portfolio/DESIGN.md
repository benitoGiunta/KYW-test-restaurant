---
version: alpha
name: Tariki — Affiche de route
description: Système de la maquette D de Tariki (cuisine levantine au feu de bois, Namur). Direction issue de la méthode Refero (références embarquées, sans MCP) ; typographie selon web-typography.
colors:
  primary: "#17120E"
  on-primary: "#F3EAD6"
  secondary: "#5C4D3E"
  tertiary: "#A8350F"
  on-tertiary: "#F3EAD6"
  neutral: "#F3EAD6"
  surface: "#F3EAD6"
  surface-deep: "#E8DABD"
  on-surface: "#17120E"
  on-surface-muted: "#5C4D3E"
  rule: "#C9B48E"
  flame: "#D4A96A"
  coal: "#110D0A"
  on-coal: "#F3EAD6"
  on-coal-muted: "#C2B193"
  ember-on-coal: "#EE8A55"
typography:
  display:
    fontFamily: Besley
    fontSize: 88px
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Besley
    fontSize: 56px
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Besley
    fontSize: 34px
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Besley
    fontSize: 23px
    fontWeight: 700
    lineHeight: 1.2
  body-lg:
    fontFamily: Libre Franklin
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Libre Franklin
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Libre Franklin
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label-caps:
    fontFamily: Libre Franklin
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  price:
    fontFamily: Besley
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: '"tnum" 1, "lnum" 1'
  arabic:
    fontFamily: Noto Naskh Arabic
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.6
  sm:
    display:
      fontFamily: Besley
      fontSize: 40px
      fontWeight: 850
      lineHeight: 1.0
      letterSpacing: -0.015em
    headline-lg:
      fontFamily: Besley
      fontSize: 36px
      fontWeight: 800
      lineHeight: 1.06
rounded:
  none: 0px
  sm: 2px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 128px
  gutter: 24px
  margin-sm: 16px
  margin-lg: 56px
  measure: 64ch
  content-max: 1320px
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
  route-draw:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
  button-on-coal:
    backgroundColor: "{colors.on-coal}"
    textColor: "{colors.coal}"
    rounded: "{rounded.sm}"
    height: 48px
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    height: 48px
  menu-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: 16px
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
  menu-description:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-sm}"
  menu-rule:
    backgroundColor: "{colors.rule}"
    height: 1px
  route-line-on-coal:
    backgroundColor: "{colors.flame}"
    height: 2px
  hero-meta:
    textColor: "{colors.on-coal-muted}"
  hero-live:
    textColor: "{colors.ember-on-coal}"
  menu-price:
    textColor: "{colors.on-surface}"
    typography: "{typography.price}"
  route-stop:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
  route-stop-active:
    textColor: "{colors.tertiary}"
  hours-today:
    backgroundColor: "{colors.surface-deep}"
    textColor: "{colors.tertiary}"
    typography: "{typography.body-md}"
  brand-plate:
    backgroundColor: "{colors.surface}"
    padding: 8px
  hero:
    backgroundColor: "{colors.coal}"
    textColor: "{colors.on-coal}"
    typography: "{typography.display}"
---

# Tariki — Affiche de route

## Overview

**Affiche de route au feu de bois.** Le site se lit comme les affiches de carte que Tariki imprime déjà : papier crème, encre presque noire, une flamme ocre, des capitales de bois (Clarendon) et une carte composée en colonnes avec prix alignés. Une seule zone sombre, le charbon (`coal`), porte la photo de braises : c'est le feu, pas un « mode sombre ». Le fil conducteur est littéral : la baseline « De notre route… jusqu'à votre table » devient une ligne de route (Syrie → Liban → Turquie → Grèce → Belgique → Namur) dont la dernière étape est la table, c'est-à-dire la réservation.

Verrou de référence (méthode Refero, références embarquées, aucun MCP) :

- **Source primaire** : l'identité réelle du client (logo flamme ocre + طريقي + capitales à empattements triangulaires ; affiches midi/soir en colonnes nom / description / prix). Elle possède le canevas, la palette et la typographie.
- **À préserver** : papier crème + encre ; ocre réservé à la flamme ; capitales de bois lourdes ; carte en table typographique (pas de cartes UI) ; bilinguisme français / arabe en accent.
- **Emprunts limités** : (1) l'ère victorienne « Clarendon + grotesque Franklin » (web-typography, appariement par époque) ; (2) la ligne de route comme signature (le récit du client, pas un motif décoratif).
- **Média** : vraies images seulement ; braises = héros plein cadre ; feu de camp = bande « au feu de bois » ; arcades = illustration légendée « illustration » (rendu IA, pas le lieu) ; aucune photo de plat inventée, la typo tient la place.
- **Rejets** : cartes arrondies à ombre, héros texte-gauche/image-droite, mot isolé en italique de couleur, terracotta « calm editorial » générique, sombre partout, indigo.

## Colors

Palette tirée des actifs du client (logo, affiches, braises), pas d'une palette par défaut.

- **Encre (#17120E, primary)** : tout le texte courant et l'action principale. Contraste 15,5:1 sur papier.
- **Papier (#F3EAD6, surface/neutral)** : canevas de toutes les pages, repris du fond des affiches.
- **Papier profond (#E8DABD, surface-deep)** : couche tonale (bloc midi, ligne « aujourd'hui »), jamais de carte flottante.
- **Brun secondaire (#5C4D3E, secondary)** : descriptions et métadonnées, 6,8:1 sur papier.
- **Braise (#A8350F, tertiary)** : rôle unique « vivant / maintenant » : jour courant des horaires, page courante, étape active de la route, survol de l'action principale, anneau de focus. Jamais en fond de section.
- **Braise sur charbon (#EE8A55)** : même rôle dans les zones sombres.
- **Flamme (#D4A96A, flame)** : décor de marque uniquement (logo, filets de la route sur charbon). Jamais du texte sur papier (1,8:1).
- **Charbon (#110D0A, coal)** : héros et bande feu ; texte crème (16:1), texte atténué #C2B193 (9,2:1).
- **Filet (#C9B48E, rule)** : filets décoratifs des tables de carte.

## Typography

Appariement par époque (web-typography, « Victorian : Clarendon + Franklin Gothic ») : **Besley** (revival Clarendon, variable 500–900) pour l'affiche, **Libre Franklin** (variable 400–700) pour la lecture et l'interface. **Noto Naskh Arabic 600** en sous-ensemble (seulement les glyphes de طريقي, بيتي, des pays et de Namur, 6 Ko) pour les accents arabes, jamais pour du texte courant.

- Corps 17 px (lecture mobile 17–18 px), interligne 1,6, mesure 64ch.
- Titres en `clamp()` du token `sm` au token de base, `text-wrap: balance`.
- Prix en Besley, chiffres tabulaires alignés à droite.
- Capitales d'étiquette : 13 px, 600, approche 0,12em.
- Polices auto-hébergées WOFF2 (≈ 72 Ko au total), `font-display: swap`, préchargement de Besley et Franklin, faces de repli `size-adjust` mesurées sur le texte réel (Franklin/Arial 103,5 % ; Besley/Times gras 130 %). Mesures de ligne en `em`, jamais en `ch` (le « 0 » diffère entre police web et repli et faisait changer les retours à la ligne).

## Layout

Grille fluide jusqu'à 1320 px, marges 16 px (mobile) à 56 px (desktop), échelle d'espacement 4/8/16/32/64/128. Compositions asymétriques : titres de section dans une colonne étroite à gauche, contenu sur 8 colonnes à droite (desktop) ; empilés sur mobile. La carte reprend la table des affiches : nom | description | prix.

## Elevation & Depth

Aucune ombre. La profondeur vient du contraste tonal (papier / papier profond / charbon) et des filets d'un pixel.

## Shapes

Formes d'imprimerie : rayon 2 px pour les boutons, 0 pour les images et sections. Seuls les points d'étape de la route sont ronds (`full`).

## Motion & Micro-interaction

Mouvement bref et utile. Retour d'état en 140 ms (ease-out fort), entrées de surface en 420 ms, sorties plus rapides (180 ms). Une seule animation expressive : la ligne de route qui se trace au défilement (scroll-driven, `route-draw`), désactivée sous `prefers-reduced-motion`. Pas de boucle, pas de parallaxe, rien d'animé au chargement qui retarde la lecture.

## Voice & Content Strategy

- **Ton** : direct, chaleureux, factuel. Les faits du client avant les adjectifs ; pas d'avis inventés.
- **Casse** : majuscule de phrase partout ; capitales typographiques seulement pour les étiquettes.
- **Terminologie** : « la carte », « le midi », « le soir », « au feu de bois », « mezzés à partager ». « Réserver une table » pour l'action principale.
- **Données incertaines** : marquées « à confirmer » en petit, sans les cacher.
- **Nombres** : prix « 9 € » (espace insécable), heures « 18:00–21:00 », téléphone « +32 492 92 18 39 ».

## Components

- **button-primary** : encre sur papier, texte crème en capitales d'étiquette, 48 px de haut ; survol → braise.
- **button-on-coal** : crème sur charbon, dans le héros.
- **menu-row** : ligne de table nom / description / prix, filet inférieur `rule`.
- **route-stop** : étape de la route, nom français en Besley + nom arabe ; l'étape active passe en braise.
- **brand-plate** : le logo original (encre + flamme ocre) posé sur une plaque papier dans les zones charbon ; on ne recolore jamais le logo.
- **hours-today** : la ligne du jour dans le tableau des horaires, fond papier profond, texte braise.

## Do's and Don'ts

- Do garder l'ocre pour la flamme et la braise pour « maintenant » ; une seule couleur d'action.
- Do composer la carte comme une table typographique lisible, avec prix réels.
- Don't inventer de photos de plats, d'avis, de chef ou de chiffres.
- Don't envelopper le contenu dans des cartes arrondies à ombre.
- Don't mettre un mot isolé en italique ou en couleur dans un titre.
- Do respecter AA (4,5:1 texte courant) et `prefers-reduced-motion`.
