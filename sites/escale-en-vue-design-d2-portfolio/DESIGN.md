---
version: alpha
name: Escale en Vue — Belvédère au trait
description: Système visuel de la guinguette-terrasse L'Escale en Vue (Dave, Namur). Feuille blanche, encre verte au trait, arche comme fenêtre sur la vallée, un seul point rouge pour agir.
colors:
  ref:
    papier: "oklch(98.6% 0.005 106)"
    foret: "oklch(29% 0.055 136)"
    trait: "oklch(56% 0.086 125)"
    parasol: "oklch(54% 0.185 33)"
    ciel: "oklch(74% 0.093 241)"
    gravier: "oklch(72% 0.071 82)"
    transat: "oklch(93% 0.19 108)"
  primary: "{colors.ref.foret}"
  secondary: "{colors.ref.trait}"
  tertiary: "{colors.ref.parasol}"
  neutral: "{colors.ref.papier}"
  surface: "{colors.ref.papier}"
  on-surface: "{colors.ref.foret}"
  on-surface-muted: "oklch(44% 0.045 132)"
  label-green: "oklch(46% 0.08 128)"
  line: "{colors.ref.trait}"
  accent: "{colors.ref.parasol}"
  on-accent: "{colors.ref.papier}"
  highlight: "{colors.ref.transat}"
  on-highlight: "{colors.ref.foret}"
  sky: "{colors.ref.ciel}"
  stone: "{colors.ref.gravier}"
  inverse-surface: "{colors.ref.foret}"
  on-inverse-surface: "{colors.ref.papier}"
typography:
  display:
    fontFamily: Arsenal SC
    fontSize: 88px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: 0.01em
  headline-lg:
    fontFamily: Arsenal SC
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: 0.01em
  headline-md:
    fontFamily: National Park
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.005em
  headline-sm:
    fontFamily: National Park
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.25
  body-lg:
    fontFamily: National Park
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: National Park
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  label-caps:
    fontFamily: Arsenal SC
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.08em
  label-sm:
    fontFamily: National Park
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.02em
  sm:
    display:
      fontFamily: Arsenal SC
      fontSize: 52px
      fontWeight: 400
      lineHeight: 0.98
      letterSpacing: 0.01em
    headline-lg:
      fontFamily: Arsenal SC
      fontSize: 38px
      fontWeight: 400
      lineHeight: 1.02
rounded:
  none: 0px
  arch: 9999px
spacing:
  hair: 1.5px
  xs: 6px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 160px
  gutter: 24px
  margin: 20px
  measure: 64ch
  max: 1320px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 1, 0.5, 1)
  hover-draw:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
  image-reveal:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  page-transition:
    duration: 380ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.55, 0, 1, 0.45)
components:
  button-call:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.none}"
    padding: 14px
    height: 52px
  button-call-hover:
    backgroundColor: "oklch(48% 0.18 33)"
  link-inline:
    textColor: "{colors.on-surface}"
  arch-frame:
    rounded: "{rounded.arch}"
    backgroundColor: "{colors.surface}"
  today-row:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.on-highlight}"
  footer-band:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.on-inverse-surface}"
  text-secondary:
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.body-md}"
  caption-label:
    textColor: "{colors.label-green}"
    typography: "{typography.label-caps}"
  rule:
    backgroundColor: "{colors.line}"
    height: 1.5px
  season-status:
    backgroundColor: "{colors.sky}"
    height: 3px
  arch-offset:
    backgroundColor: "{colors.stone}"
---

# L'Escale en Vue — DESIGN.md

Philosophie : `@concept/philosophie.md` (mouvement **Belvédère au trait**). Affiche-concept : `@concept/affiche-concept.png`. Direction et verrou : `@concept/direction.md`.

## Overview

Une guinguette-terrasse ouverte l'été sur les hauteurs de Dave, face à la vallée. Le site se lit
comme l'affiche accrochée au mur de pierre du lieu : une feuille blanche, un dessin au trait vert,
une arche qui sert de fenêtre. On y ajoute une seule idée empruntée aux belvédères : la **table
d'orientation** (demi-cercle gradué en degrés, légendes minuscules posées sur l'arc). Le ton est
simple, au grand air, fait main mais exact. Public : Namurois, familles, promeneurs. Émotion visée :
« on a envie d'y monter pour l'apéro ».

## Colors

Palette extraite des photos du lieu (colorgram + échantillonnage des accents vifs en OKLCH, venv
hors dépôt). Sept couleurs de référence :

- **Papier d'affiche (`ref.papier`, #fbfbf7)** : la feuille de l'affiche (photo 05). Fond de toutes les pages.
- **Forêt (`ref.foret`, #1e3115)** : l'ombre du feuillage contre le mur (photo 05, L 27 %). Texte et encre principale.
- **Trait du logo (`ref.trait`, #697d43)** : le vert exact du dessin (logo 12). Filets, arches, graduations ; jamais pour du texte courant (Lc 68,7).
- **Rouge parasol (`ref.parasol`, #c33315)** : le parasol de la terrasse (photos 01, 02). Réservé à l'action : appeler, réserver.
- **Ciel de vallée (`ref.ciel`, #73b3e0)** : le ciel des photos 04 et 07. Uniquement dans les photos et un filet d'état.
- **Gravier (`ref.gravier`, #bba171)** : gravier et pierre (photos 05, 07). Ombre portée des photos en arche (filet décalé), rien d'autre.
- **Jaune transat (`ref.transat`, #f5f031)** : les transats de la prairie (photo 07). Surligne le jour en cours dans les horaires.

**Trois approches étudiées**
1. *Affiche* — papier blanc 60 %, encre forêt + trait vert 30 %, rouge parasol 10 %. Fidèle à l'objet directeur, lumineux.
2. *Ciel* — aplats bleu ciel en surface, texte forêt. Rejetée : contraste faible, lecture « été générique », le ciel est déjà dans chaque photo.
3. *Pierre et feuillage* — fonds vert sombre et beige gravier. Rejetée : sombre par défaut et palette terre « calm editorial », trahit la feuille blanche de l'affiche.

**Choix : approche 1 (Affiche)**, parce qu'elle reprend littéralement le support que le lieu a
lui-même choisi pour se présenter, et qu'elle laisse les photos porter la couleur.

**Tokens** : référence (`ref.*`) → sémantique (`surface`, `on-surface`, `line`, `accent`,
`highlight`, `sky`) → composant (`button-call`, `today-row`, `arch-frame`, `footer-band`). Les
composants ne consomment que des tokens sémantiques ; les survols sont dérivés en CSS avec
`oklch(from var(--accent) calc(l - 0.06) c h)`.

**60-30-10** : 60 % papier ; 30 % forêt (texte, bandeau de pied) et trait vert (dessin) ; 10 % rouge
parasol (boutons d'appel, point rouge). Le jaune n'apparaît qu'une fois par page.

**Contrastes (APCA / WCAG 2)** : forêt sur papier Lc 97,7 / 13,3:1 (corps, ≥ 75 exigé) ; texte
secondaire sur papier Lc 83,8 / 7,3:1 ; vert d'étiquette sur papier Lc 81,2 / 6,7:1 ; papier sur
parasol Lc 78,5 / 5,3:1 (boutons) ; forêt sur transat Lc 88 / 11,5:1 ; papier sur forêt Lc 100.

## Typography

Deux familles, contraste de structure : **Arsenal SC** (humaniste à petites capitales, écho du
lettrage manuscrit de l'affiche « Terrasse et petite restauration créative ») pour l'affichage et
les légendes ; **National Park** (dessinée d'après les panneaux routés des sentiers) pour le texte
et l'interface, lisible au grand air. Échelle Major Third (1,25) adoucie en `clamp()` entre 390 et
1440 px. Corps 18 px / 1,6, mesure 64 ch. Titres en `text-wrap: balance`, prose en `pretty`.
Chiffres tabulaires pour les horaires. Polices auto-hébergées en WOFF2 (sous-ensemble latin),
`font-display: swap`, `font-size-adjust: from-font` pour stabiliser le repli.

## Layout

Grille fluide 4 colonnes (mobile) → 12 colonnes (≥ 1024 px), marge 20 px → 48 px, largeur max
1320 px. Rythme vertical sur une base de 24 px (`md`), sections espacées de 96 à 160 px. Les
blocs de contenu sont des listes à filets, jamais des cartes. L'arche est l'élément de composition
principal : la photo héros y est inscrite, la table d'orientation graduée l'entoure.

## Elevation & Depth

Aucune ombre floue. La profondeur vient d'un **filet décalé** couleur gravier derrière les arches
(comme l'affiche posée sur la pierre) et du contraste papier / forêt du pied de page.

## Shapes

Angles vifs partout (rayon 0) sauf l'arche : plein cintre en haut (`border-radius: 999px 999px 0 0`).
Filets de 1,5 px en trait vert. Graduations : marque courte tous les degrés, longue tous les 5°,
légendée tous les 30°.

## Motion & Micro-interaction

Pondération design-motion-principles pour une vitrine : Jakub (principal), Jhey (sélectif pour le
signe du survol), Emil (navigation et boutons). Rien ne boucle. Survol **signé** : le trait se
dessine (soulignement des liens qui se trace de gauche à droite, filet d'arche qui se décale sur
les images, graduation qui glisse sur les entrées de carte). Transitions entre pages par
`@view-transition { navigation: auto; }` avec noms partagés `logo` et `heros`. Tout est enveloppé
dans `prefers-reduced-motion: no-preference` ; sans mouvement, seuls les changements de couleur
restent.

## Voice & Content Strategy

- **Ton** : chaleureux, direct, au présent, phrases courtes. Pas de superlatifs ni de « découvrez ».
- **Casse** : phrase (majuscule initiale seulement) ; les petites capitales viennent de la police, pas du texte.
- **Termes** : « terrasse », « apéro planchette », « plat du jour maison ». Jamais « restaurant gastronomique ».
- **Actions** : verbe + résultat (« Appeler pour réserver », « Voir l'itinéraire »).
- **Manques** : ce qui n'est pas publié est dit en formule client (« Prix affichés sur place »), jamais en note de méthode.
- **Heures** : 17 h 30 – 20 h 30, jours en toutes lettres.

## Components

- `button-call` : bouton d'appel rouge parasol, texte papier, 52 px de haut, angle vif ; survol : rouge assombri + trait qui se dessine sous le libellé.
- `arch-frame` : photo en plein cintre avec filet gravier décalé de 10 px.
- `today-row` : ligne d'horaire du jour surlignée en jaune transat.
- `footer-band` : bandeau forêt du pied de page, texte papier, accueille le pied KYW.

## Do's and Don'ts

- Do garder le fond papier blanc ; le vert reste un trait.
- Do réserver le rouge aux actions d'appel et au seul point rouge du héros.
- Do cadrer en arche les photos de paysage ; recadrer les photos portrait en arche haute.
- Don't utiliser de cartes ombrées, de dégradés ni d'icônes génériques.
- Don't afficher de prix inventés ni de notes d'avis non publiées par le lieu.
- Don't mettre un mot isolé en italique ou en couleur dans un titre.
