---
version: alpha
name: La Dolce Vita Boninne — le médaillon aux huit parts
description: Système noir, or et farine tiré du logo réel de la pizzeria (médaillon de pizza en huit parts tenu par des rinceaux de vigne).
colors:
  primary: "#c09c61"
  noir: "#0a0806"
  or: "#c09c61"
  or-fonce: "#7a5a24"
  farine: "#f3ebdd"
  encre: "#1c1510"
  braise: "#3a1c0c"
  tomate: "#b8432c"
typography:
  affiche:
    fontFamily: Bodoni Moda
    fontSize: 128px
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: -0.02em
  titre:
    fontFamily: Bodoni Moda
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.02
  plat:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.15
  corps:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.18em
rounded:
  none: 0px
  bouton: 999px
  medaillon: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.or}"
    textColor: "{colors.noir}"
    rounded: "{rounded.bouton}"
  medaillon:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.or}"
    rounded: "{rounded.medaillon}"
  carte-famille:
    backgroundColor: "{colors.farine}"
    textColor: "{colors.encre}"
  prix:
    textColor: "{colors.or-fonce}"
    backgroundColor: "{colors.farine}"
  part:
    backgroundColor: "{colors.tomate}"
    textColor: "{colors.farine}"
  bandeau-braise:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.farine}"
---

# DESIGN.md — La Dolce Vita, Boninne

## Overview
Concept : *la pizza coupée en huit que la maison a mise au cœur de son logo devient la mécanique du site.* Chaque page s'ouvre sur ce médaillon tenu par ses rinceaux dorés ; la carte se sert « part par part ». Objet directeur : médaillon central du logo, `data/restaurants/pizzeria-de-boninne/photos/05-logo.png`.

### Implementation principles
1. Le logo réel est l'unique source d'ornement : les rinceaux sont des découpes du PNG (alpha tiré de la luminance), jamais redessinés.
2. Un grand médaillon par page, jamais deux au même corps.
3. Le noir et l'or portent l'identité ; la farine (crème) porte la lecture longue (carte, infos).
4. Les parts (1/8 de disque) numérotent et ordonnent : familles de la carte, étapes, repères.
5. Tout le contenu se lit sans JS ; les familles repliables sont des `<details>`.
6. Toutes les données viennent de `data/restaurants/pizzeria-de-boninne/donnees.json` via `src/data.ts`.

## Colors
Palette tirée du lieu (R9) :
- `noir` #0a0806 et `or` #c09c61 : fond et or moyen mesurés sur le logo (`photos/05-logo.png`, 6 119 pixels dorés moyennés).
- `braise` #3a1c0c : bois brûlé de la planche et ombre du four (`photos/histoire.jpg`, zone 100–200 × 330–400, #562d0b assombri pour l'AA). Fond du bandeau « à emporter / livraison ».
- `farine` #f3ebdd : fond clair des pages de lecture ; `encre` #1c1510 texte sur farine (16,1:1).
- `or-fonce` #7a5a24 : or lisible sur farine (5,4:1) pour prix et étiquettes.
- `tomate` #b8432c : seulement dans le médaillon des parts (remplissage décoratif), jamais en texte.
Accent unique : `or`. Fonds de section : noir, farine, braise (3 au plus).
Matière : grain fin (SVG feTurbulence en fond, opacité 6 %) et lueur de braise (dégradé radial orangé issu de la flamme de `histoire.jpg`, #fee5b8 → transparent) derrière le médaillon.

## Typography
Deux voix (R8), justifiées par le logo :
- **Bodoni Moda** (affiche) : didone à fort contraste, écho des empattements gravés de « LA DOLCE VITA ».
- **Figtree** (lecture) : géométrique ouverte, écho de « BONINNE » en capitales espacées.
Échelle à 5 niveaux : affiche (88–168 px, une fois par page), titre (40–64 px), plat (22–26 px), corps (17 px), étiquette (15 px, capitales espacées). Aucun texte de contenu sous 15 px. Prix en Figtree 600, toujours plus petits que le nom du plat. Polices auto-hébergées, 2 fichiers woff2, 45 Ko au total, préchargées (web-typography : `font-display: swap`, 60–75 caractères par ligne, interligne 1,6 en lecture).

## Layout
Grille 12 colonnes, gouttière 24 px, marges `clamp(20px, 5vw, 80px)`. Largeur de lecture 68 ch.

## Elevation & Depth
Aucune ombre portée de carte. La profondeur vient de la lueur de braise et du chevauchement titre / médaillon.

## Shapes
Composants nommés du système de l'objet (R1) :
| Composant | Forme | Pages |
|---|---|---|
| **Médaillon** | Disque à double anneau doré, découpé en huit par des filets fins ; contient la photo de la pizza, un texte ou un chiffre. | accueil (scène), carte (sélection), maison (huit parts du savoir-faire), infos (plan stylisé), 404 |
| **Rinceau** | Découpe réelle des vignes du logo (gauche, droite, haut, bas). Encadre un médaillon ou un titre, sert de séparateur entre deux sections. | toutes |
| **Part** | Secteur de 45° (clip-path) en or ou tomate, numéroté I à VIII ; marqueur d'ordre. | carte (index et familles), maison (huit valeurs), infos (étapes d'accès), accueil (plats) |
| **Cartouche** | Titre de section posé entre deux rinceaux, comme le lettrage du logo ; étiquette en capitales espacées dessous. | toutes |
| **Bord festonné** | Haut de section en arcs successifs (masque radial), comme le bord d'une pâte, pour passer du noir à la farine. | accueil, carte, maison |

## Motion & Micro-interaction
Règle unique : « on tourne la pizza d'une part » (rotation de 45°). Courbes Emil Kowalski : `--ease-out` cubic-bezier(0.23, 1, 0.32, 1), `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1) ; survols 200 ms `ease`. Fichier : `src/styles/mouvement.css`.
- **Entrée (accueil)** : la photo et les huit coupes du médaillon tournent de −45° à 0 (900 ms), l'anneau reste immobile (repère) ; les rinceaux se déploient vers l'extérieur (+250 ms) ; les trois segments du h1 montent avec des écarts décroissants (320/440/530 ms) ; adresse et CTA à 620 ms. Pages intérieures en chargement direct : le titre monte, les coupes du médaillon de tête tournent d'une part. Rien ne bloque le clic.
- **Révélation au défilement (CSS scroll-driven, sans JS)** : chaque Part se pose en tournant de 45° (accueil, sélection, familles) ; sur la maison, les huit valeurs se posent l'une après l'autre autour du médaillon (timeline nommée `--huit`, décalage 9 % par part) et les coupes du médaillon pivotent avec le défilement. Navigateurs sans `animation-timeline` : contenu statique.
- **Signature (carte)** : une part tomate dans la roue vise la famille survolée ou focalisée (rotation 360 ms) ; dans l'index collant, une mini-roue avance d'un cran de 45° par famille lue (IntersectionObserver), la puce active passe en or et défile dans la barre. Les ancres ouvrent la famille visée ; les `<details>` s'ouvrent en 260 ms (`::details-content`).
- **Transition de page** : `@view-transition` (cross-document), élément partagé `titre` (h1 de chaque page) et `medaillon` (accueil ↔ carte), en-tête immobile (`entete`). Groupe 520 ms ; l'ancien titre s'efface en 160 ms, le nouveau apparaît de 330 à 530 ms : jamais deux titres lisibles superposés. Le médaillon d'arrivée tourne d'une part.
- **Survols** : 2 propriétés au moins sur tous les liens (contrôle Playwright : 101 liens, 0 écart), pression `scale(0.97)` sur les boutons, flèche qui avance de 4 px.
- **Reduced motion** : animations, transitions et transition de page coupées (`@view-transition` seulement sous `no-preference`).
- Pas de boucle infinie.

## Voice & Content Strategy
Tutoiement absent, ton familial et direct, phrases courtes. Formats fr-BE : 12 h – 14 h, 11,50 €. Aucun avis, aucune année, aucun nom de personne (absents des données).

## Components
- `bouton-principal` : pilule or, texte noir, « Réserver au 081 21 11 13 ». Un seul par écran.
- `bouton-fantome` : pilule cerclée d'or (en-tête « Appeler », pied « Réserver une table ») ; se remplit au survol. Garde un seul bouton plein par écran.
- `medaillon`, `carte-famille`, `bandeau-braise` : voir tokens.

## Direction photo
Inventaire (script PIL hors dépôt) :
| Fichier | Dimensions | Sujet | Point focal | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|---|
| `histoire.jpg` | 800 × 534 | pizza devant la bouche du four | croûte au centre bas (55 % / 62 %) | 3/5, nette, probablement de stock | héros de l'accueil, dans le grand médaillon (le plus grand emplacement) | 356 px de haut → médaillon de 340 px |
| `05-logo.png` | 659 × 517 | logo noir et or | médaillon central | 4/5 | en-tête (logo réel), rinceaux découpés, og:image | 430 px de large → rinceaux ≤ 280 px |
Ratios : 1:1 (médaillon), 3:2 (og). Un héros photo sur l'accueil seulement ; les pages intérieures ouvrent sur un médaillon typographique. Traitement commun : légère chaleur (+ lueur de braise), jamais de filet autour de la photo (l'anneau doré est un composant détaché, séparé de la photo par un vide).
Stratégie R7 (manque de photos) : **système typographique fort** (didone + parts numérotées) appuyé sur l'ornement réel du logo. Aucune photo libre ajoutée.

## Do's and Don'ts
- **R1** Do : médaillon, rinceau, part, cartouche, bord festonné sur chaque page. Don't : un site valable pour une autre pizzeria.
- **R2** Do : ouverture propre par page, une scène pleine page (médaillon + rinceaux) sur l'accueil. Don't : la charpente héros/plats à filets/photo-texte/numéro géant/pied en colonnes.
- **R3** Do : premier écran 1440 × 900 plein, titre et médaillon superposés. Don't : vide de plus de 200 px.
- **R4** Do : h1 « Pizzas au feu de bois à Boninne », ≥ 88 px, le plus gros du premier écran.
- **R5** Do : la meilleure photo au plus grand emplacement, affichage ≤ source / 1,5. Don't : filet autour d'une photo.
- **R6** Do : la pizza en couleur dans le premier écran de l'accueil.
- **R7** Do : stratégie typographique écrite. Don't : icône SVG primitive agrandie en héros ; plus de 6 pictos.
- **R8** Do : Bodoni Moda + Figtree ; effet > 100 px une fois par page. Don't : prix plus grand que le plat ; texte < 15 px.
- **R9** Do : 3 fonds (noir, farine, braise), 1 accent (or), grain et lueur. Don't : filet systématique entre sections.
- **R10** Do : entrée (médaillon qui tourne d'une part), révélation des parts au défilement, signature de la roue, transition à élément partagé `titre`/`medaillon` ; survols à 2 propriétés.
- **R11** Do : 86 lignes → familles repliables, filtre, sélection illustrée en tête, index collant en mobile, < 6 000 px mobile à l'ouverture, 3 niveaux. Don't : column-count sur la carte.
- **R12** Do : chaque prix de donnees.json sur la ligne de son plat.
- **R13** Do : 3 plats réels avec prix sur l'accueil (forme : parts du médaillon).
- **R14** Don't : statut ouvert/fermé (fermetures exceptionnelles inconnues), avis, année d'ouverture.
- **R15** Do : horaires en phrase (jours ouverts identiques), un fait à un seul endroit, formats fr-BE.
- **R16** Do : CTA plein or « Réserver », numéro en très grand une seule fois (infos), logo réel en en-tête sticky, liens externes signalés, plan stylisé sur infos, pied complet.
- **R17** Do : héros mobile composé à part (object-position explicite).
- **R18** Do : h1 des pages intérieures dans les 500 premiers pixels.
- **R19** Do : og 1200 × 630, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- **R20** Do (phase 3) : relecture visuelle composant par composant.
- **R21** Don't : glyphes Unicode d'icône ; une seule flèche SVG (`src/lib/fleche.ts`).
- **R22** Do : `aspect-ratio` + `object-position` explicites ; aucun débordement ; pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est porté par le logo réel ; le h1 dit « quoi + où ». |
| O2 Héros photo à fond perdu | écarté | photo de 800 px, insuffisante en fond perdu. |
| O3 Photo pleine largeur | écarté | même raison. |
| O4 Bandeau de chiffres réels | écarté | pas 3 chiffres sûrs (note publique absente). |
| O5 Note et distinctions | écarté | aucune note ni distinction dans les données. |
| O6 Grille des tarifs | **retenu** | « Crée ta pizza » : bases 9,00 € et 11,50 € et suppléments fixes, grille sur la carte. |
| O7 Plats signatures en affiche | **retenu** | sur l'accueil, trois plats autour du médaillon (La Dolce Vita, Tartufata, Pâtes pistache). |
| O8 Horaires en image | écarté | horaires réguliers : une phrase suffit (R15). |
| O9 Contraste d'échelle des titres | **retenu** | cartouches didones ≥ 80 px sur la maison et la carte. |
| O10 Pages intérieures en côte à côte | écarté | pas de photo pour les pages intérieures. |
| O11 Une section par espace | écarté | aucun espace photographié. |
| O12 Index de carte enrichi | **retenu** | 86 lignes en 10 familles : index en parts numérotées, collant. |

## Révision 1 (30/12/2026)
- Huit familles exactement : Softs et Bières forment « Boissons », la roue et l'index concordent.
- Sous 520 px la roue devient une liste nommée en deux colonnes (cibles ≥ 48 px) : le cadran de chiffres seuls ne disait rien.
- Sous 900 px le champ de recherche passe sous l'en-tête au défilement ; seules les familles restent collées.
- La maison : la citation est remplacée par un bloc « four à bois » avec la photo existante en grand (532 px, légende « Photo illustrative ») ; les huit parts portent huit faits distincts.
