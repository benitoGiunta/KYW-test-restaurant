---
version: alpha
name: Escale en Vue ! — L'affiche au trait
description: Site vitrine d'une guinguette-terrasse saisonnière à Dave (Namur). Le système prolonge la bâche du restaurant (photos/05-terrasse-mur-pierre.jpg) et son logo dessiné (photos/12-logo.png) — fond blanc, trait vert d'un seul poids, petites capitales manuscrites, arche comme fenêtre sur les photos.
colors:
  primary: "#3F4C25"
  on-primary: "#FFFFFF"
  line: "#687C42"
  paper: "#FFFFFF"
  stone: "#E8E5DE"
  stone-ink: "#5E5A52"
  night: "#34312B"
  on-night: "#FFFFFF"
  leaf: "#C9D3A8"
typography:
  display:
    fontFamily: Amatic SC
    fontSize: 112px
    fontWeight: "700"
    lineHeight: 0.9
    letterSpacing: 0.01em
  headline:
    fontFamily: Amatic SC
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 1
    letterSpacing: 0.01em
  title:
    fontFamily: Amatic SC
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 1.05
  body:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.6
  body-sm:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: 0.02em
  data:
    fontFamily: Figtree
    fontSize: 20px
    fontWeight: "500"
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  arch: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 160px
motion:
  draw:
    duration: 1100ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  heading-display:
    textColor: "{colors.line}"
    typography: "{typography.display}"
  button-call:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  button-call-hover:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-primary}"
  button-call-on-night:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 16px
    height: 48px
  band-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.primary}"
  caption:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.stone-ink}"
    typography: "{typography.body-sm}"
  band-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  band-night-accent:
    backgroundColor: "{colors.night}"
    textColor: "{colors.leaf}"
    typography: "{typography.headline}"
  arch-frame:
    rounded: "{rounded.arch}"
    textColor: "{colors.line}"
---

## Overview

### Principes d'implémentation (issus de `direction.md`, direction retenue « L'affiche au trait »)

- **Typographie** : petites capitales manuscrites (Amatic SC, la police libre la plus proche du lettrage de la bâche) seulement pour le nom et les titres, jamais sous 32 px, jamais en texte courant. Texte en Figtree, ronde et monoline comme le trait du dessin. Aucun mot isolé en italique ou en couleur.
- **Couleur** : blanc de bâche (`paper`) en fond, vert du logo (`line`, #687C42) pour les traits et les titres de 32 px et plus, vert sombre (`primary`) pour le texte et le bouton d'appel. Gris de pierre (`stone`) et pierre sombre (`night`) en surfaces secondaires. Aucune autre teinte : la couleur vient des photos.
- **Espacement** : marges d'affiche, contenu posé sur un « trait de sol » dessiné, pas de boîtes. Aucune carte arrondie, aucune ombre.
- **Images** : photos portrait dans l'arche à deux traits (2:3), paysages en 16:9, petites photos de détail en 4:5. Jamais plein écran, jamais au-delà de largeur native / 1,2. Un seul héros par page. Sans photo : un élément du dessin (logo, nuage, maison) sert de substitut.
- **Hiérarchie** : le nom en très grand, puis l'information utile (jours, heures, téléphone) avant l'ambiance.

### Concept

Le restaurant a déjà son identité, mais elle est accrochée au mur et pas sur son site : une bâche blanche avec un dessin au trait vert (arbre, trois personnages, maison à étage) inscrit dans une arche tracée à deux traits, et le nom en petites capitales manuscrites. Le site prolonge cette bâche : on regarde la terrasse et la vallée à travers l'arche. Le ton est celui des données : familial, frais, imparfait.

### Références

- Primaire : la bâche du lieu (`photos/05-terrasse-mur-pierre.jpg`) et son double sur le panneau du pré (`photos/07-pres-transats.jpg`), le logo (`photos/12-logo.png`).
- Exécution (Refero, références embarquées faute de MCP) : règles anti-slop (pas de cartes partout, pas de crème + serif + mot en italique, rôle des tokens préservé, rôle de l'image préservé), échelle typographique et capitales (`typography.md`), focus et images (`craft-details.md`).

Verrou de référence :
- Primaire : la bâche.
- À préserver : fond blanc, trait vert d'un seul poids, arche à deux traits posée sur un trait de sol, petites capitales manuscrites pour les titres, photos dans l'arche.
- Emprunt : aucun.
- Rôles : `line` = traits et titres ≥ 32 px uniquement ; `primary` = texte et bouton d'appel ; `night` = une seule bande par page (informations pratiques) ; `leaf` = titres sur `night` uniquement.
- Rejeté : héros plein écran, crème, serif d'affichage, sur-titres en capitales espacées, cartes, numéros de section, compteurs.

### Direction photo (skill design-imagery-photography)

- Sujet : la terrasse et la vallée en plein air, la table posée devant la vue, les matériaux (pierre, bois, gravier, osier). Pas de visages : les gens sont ceux du dessin.
- Température : chaude (soleil d'été, contre-jour). Les trois photos à ciel froid (01, 04, 07) sont ramenées vers le chaud par le traitement commun.
- Contraste : moyen, ombres ouvertes ; pas de noirs bouchés.
- Profondeur : profonde (vallée nette) pour les paysages, faible pour les détails (08, 10).
- Traitement commun (toutes les photos) : `filter: saturate(0.9) sepia(0.1) contrast(1.03)`, puis un filet vert `line` de 2 px dessiné à la main autour ou sous l'image. Aucun voile coloré décoratif ; un voile sombre dégradé seulement si du texte passe sur l'image (ce n'est le cas nulle part : le texte reste hors des photos).
- Ratios : 2:3 (arche, héros portrait), 16:9 (paysages, héros paysage), 4:5 (détails). Rien d'autre.
- Affectation (une photo au plus une fois par page, jamais sur deux héros) :

| Page | Héros | Supports |
|---|---|---|
| Accueil | 02 planchette devant la vallée (arche 2:3) | 04 panorama Orval (16:9), 01 terrasse parasol (16:9) |
| Carte | 06 bières trappistes (16:9) | 03 bol au coucher du soleil (4:5, ≤ 318 px) |
| Esprit | 05 terrasse et bâche (arche 2:3) | 10 boule d'osier (4:5), 08 chaise à contre-jour (4:5) |
| Infos | 07 pré, transats et panneau (16:9) | aucun (substitut : maison du dessin) |

- Point focal (object-position) : 01 parasol 28 % 30 % ; 02 planchette et parasol 30 % 60 % ; 04 bouteille 68 % 60 % ; 05 bâche et chaises 70 % 55 % ; 06 centre ; 07 panneau et transats 35 % 55 % ; 08 chaise 55 % 40 % ; 10 boule 50 % 60 % ; 03 bol 45 % 70 %.
- Substitut graphique : le logo dessiné (12) en vert sur blanc, et le nuage et l'arche du dessin redessinés en SVG au trait.

## Colors

- **paper (#FFFFFF)** : fond de bâche. Pas de crème.
- **primary (#3F4C25)** : vert sombre du texte et du bouton d'appel (9,2:1 sur blanc).
- **line (#687C42)** : vert du logo, pour les traits du dessin et les titres de 32 px et plus (4,6:1 sur blanc).
- **stone (#E8E5DE)** et **stone-ink (#5E5A52)** : joint du mur de pierre, surface secondaire et légendes (5,5:1).
- **night (#34312B)** : pierre sombre, bande d'informations pratiques ; texte blanc (13:1) et titres `leaf` (8,3:1).

## Typography

- **Amatic SC 700** : nom et titres. Display 112 px (72 px à 390), headline 64 px (48 px), title 40 px (36 px). Interligne serré (0,9 à 1,05). Jamais de capitales espacées.
- **Figtree** (variable 300-800) : texte 18 px / 1,6, mesure 60 ch ; petits textes 16 px ; libellés 15 px 600 ; heures et téléphone en chiffres tabulaires 20 px 500.
- Auto-hébergées (WOFF2, `font-display: swap`, préchargement d'Amatic 700 et Figtree).

## Layout

- Grille de 12 colonnes, marge latérale `clamp(20px, 5vw, 72px)`, largeur de texte 60 ch. Pas de conteneur unique de 1 200 px : chaque section choisit sa largeur selon son motif (voir `plan-sections.md`).
- Rythme vertical : `xl` (96 px) entre sections, `xxl` (160 px) avant une bande `night`.

## Elevation & Depth

Aucune ombre. La profondeur vient de l'arche (fenêtre) et du trait de sol.

## Shapes

- Angles droits partout (`rounded.none`), sauf l'arche (`rounded.arch` en haut seulement) qui ne s'applique qu'aux photos portrait héros.
- Traits : 2 px, `line`, extrémités arrondies, légèrement irréguliers (deux tracés décalés comme sur la bâche).

## Motion & Micro-interaction

- **draw** (1 100 ms, ease-out fort) : l'arche et le trait de sol se tracent une fois au chargement (stroke-dashoffset). Désactivé en `prefers-reduced-motion` ; contenu visible sans JS.
- **press** (140 ms) : bouton d'appel `scale(0.97)` à l'appui.
- Transitions de page : View Transitions natives (cross-document) en fondu court, désactivées en mouvement réduit.

## Voice & Content Strategy

Phrases courtes, tutoiement exclu, vouvoiement léger. Seulement des faits de `donnees.json`. Pas de prix publiés : « Prix affichés sur place ». Saison 2026 terminée : on le dit simplement et on renvoie vers Facebook et Instagram.

## Components

- `button-call` : seul bouton plein, pour appeler (tel:). Sur la bande `night`, sa variante `button-call-on-night` (fond `paper`, texte `primary`). Les autres liens sont soulignés au trait.
- `arch-frame` : photo portrait 2:3 dans l'arche, deux tracés SVG décalés, base posée sur le trait de sol.
- `band-night` : une bande par page au plus (horaires et contact).
- `caption` : légende de photo en `stone-ink`.

## Do's and Don'ts

- Faire : laisser respirer le blanc, poser le contenu sur des traits, garder les photos à leur taille.
- Ne pas faire : cartes arrondies, ombres, héros plein écran, sur-titres en capitales, numéros de section, mot en italique coloré, texte sur photo.
