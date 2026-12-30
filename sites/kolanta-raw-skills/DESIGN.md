---
version: alpha
name: Ko Lanta · L'arche d'or
description: Site vitrine du restaurant thaïlandais Ko Lanta (Wépion), système tiré de l'arche dorée de l'enseigne.
colors:
  primary: "#5E1A27"
  on-primary: "#F6EFE4"
  accent: "#D9A84E"
  on-accent: "#2A0E14"
  surface: "#F4EEE6"
  on-surface: "#2A1A1D"
  muted: "#6B5A5C"
  slate: "#2E2C2F"
  on-slate: "#F4EEE6"
typography:
  display-xl:
    fontFamily: Marcellus
    fontSize: 7.5rem
    lineHeight: 0.95
  display-lg:
    fontFamily: Marcellus
    fontSize: 3.5rem
    lineHeight: 1.05
  title:
    fontFamily: Marcellus
    fontSize: 1.75rem
    lineHeight: 1.2
  body:
    fontFamily: Jost
    fontSize: 1.0625rem
    lineHeight: 1.6
  label:
    fontFamily: Jost
    fontSize: 0.9375rem
    fontWeight: 600
    letterSpacing: 0.18em
rounded:
  none: 0px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: 16px
  plaque:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  numero-grave:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent}"
---

# Ko Lanta · L'arche d'or

## Overview
Concept (R1) : *Ko Lanta s'annonce chaussée de Dinant par une arche dorée sur une plaque bordeaux ; le site entier passe sous cette arche.* Objet directeur : l'arche de l'enseigne, `data/restaurants/kolanta/photos/07-enseigne-ko-lanta.jpg` (et `05-facade-entree.jpg`).

### Implementation principles
- L'arche est une forme unique (un seul tracé SVG, `src/components/arche.ts`) déclinée en masque, trait, pointe et petite arche ; aucune autre forme décorative.
- Le bordeaux porte, l'or signale (accent unique : boutons, liserés, numéros), le crème repose.
- Tout le contenu est lisible sans JS ; le mouvement viendra en phase 2 et sera coupé sous `prefers-reduced-motion`.
- Chaque fait vient de `donnees.json` via `src/data/site.ts` (normalisation fr-BE : 18,90 €, 12 h – 14 h 30, bœuf).

## Colors
Palette relevée sur les photos (R9) :
- `primary` bordeaux #5E1A27 : plaque de l'enseigne et serviettes, `07-enseigne-ko-lanta.jpg`, `02-salle-banquette.jpg`.
- `accent` or #D9A84E : arche et lettrage de l'enseigne, `07-enseigne-ko-lanta.jpg`. Jamais en texte sur crème (contraste insuffisant) : seulement en surface, trait, ou texte sur bordeaux / ardoise.
- `surface` crème #F4EEE6 : stuc perle des murs, `01-salle-tables-statue.jpg`.
- `slate` ardoise #2E2C2F : dalles du sol, `03-salle-baie-vitree.jpg`.
Fonds de section : 3 (bordeaux, crème, ardoise). Matière : grain de stuc (bruit SVG très léger) sur les fonds crème.

## Typography
Deux voix (R8), justifiées par l'enseigne : Marcellus, capitales évasées comme un lettrage gravé de fronton, pour l'affiche ; Jost, linéale géométrique fine comme « KO LANTA » et « Restaurant Thaïlandais • Asian Fusion » de la plaque, pour la lecture. Échelle à 5 niveaux (display-xl, display-lg, title, body, label). Corps minimal 15 px. Une seule taille > 100 px par page. Polices auto-hébergées (woff2, ~37 Ko au total).

## Layout
Gouttière `clamp(20px, 5vw, 72px)`, largeur max 1320 px. Changements de section dessinés par le bord en arche (pointe) plutôt que par des filets.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Arche-masque** | Photo taillée dans la silhouette de l'arche (mask SVG, ratio 5:6) | accueil (héros), carte (tête), maison (tête + arcade), infos (façade), 404 |
| **Plaque** | Aplat bordeaux à double liseré d'or, comme la plaque de l'enseigne | accueil (menus A et B), carte (menus), maison (enseigne), infos (téléphone), pied |
| **Pointe** | Pointe de l'arche en trait d'or, sert de séparateur et de bord de section | toutes les pages |
| **Numéro gravé** | Numéro de la carte (1 à 53a) gravé dans une petite arche | accueil (plats nommés), carte (chaque ligne) |
| **Semaine d'arches** | Sept petites arches, mardi éteint | infos (horaires), pied (résumé en une ligne) |

## Elevation & Depth
Aucune ombre portée ; la profondeur vient du chevauchement titre / arche et de l'alternance des fonds.

## Shapes
Une seule forme : l'arche (base droite, épaules, pointe en accolade). Boutons en pilule. Aucun coin arrondi ailleurs.

## Imagery (R5, R6, R7)
Inventaire (dimensions : `photos/index.json`, sujets vérifiés sur planche) classé par qualité :
| Rang | Photo | Taille | Sujet / point focal | Emplacement | Affichage max (largeur/1,5) |
|---|---|---|---|---|---|
| 1 | 15-plat-canard-orange | 1920×1203 | canard, centre | héros accueil (arche-masque) | 1280 |
| 2 | 10-plat-pad-thai | 1000×1333 | nouilles, centre 55 % | accueil, plats nommés | 667 |
| 3 | 01-salle-tables-statue | 1440×1800 | salle + statue, 55 % 40 % | héros maison | 960 |
| 4 | 14-plat-saute-boeuf | 1440×1800 | assiette, 50 % 70 % | héros carte | 960 |
| 5 | 03-salle-baie-vitree | 1080×1350 | baie, 50 % 40 % | maison, arcade | 720 |
| 6 | 02-salle-banquette | 1080×1350 | banquette, 50 % 50 % | maison, arcade | 720 |
| 7 | 12-plat-scampis-legumes | 1000×1333 | assiette, 50 % 65 % | carte, rubrique scampis | 667 |
| 8 | 08-plat-rouleaux | 1000×1333 | rouleaux, 50 % 55 % | carte, entrées chaudes | 667 |
| 9 | 07-enseigne-ko-lanta | 1080×1350 | enseigne entière | maison, objet en entier | 720 |
| 10 | 05-facade-entree | 1000×1333 | plaque + porte, 50 % 35 % | héros infos | 667 |
| 11 | 13-plat-potage | 1000×1333 | bol, 50 % 55 % | carte, potages | 667 |
| 12 | 04-salle-table-ronde | 1080×1350 | table ronde | maison, arcade | 720 |
| 13 | 09-plat-curry-jaune | 1000×1333 | assiette creuse | carte, matrice des currys | 667 |
| 14 | 06-enseigne-centre-paramedical | 1000×1333 | panneau de rue | infos, repère d'accès (petit) | 667 |
| écartée | 11-plat-riz-dessert | 1000×1333 | dessert non listé dans la carte | aucune (pas de dessert à la carte) | — |
| écartée | 16-plat-soupe-rouge | 1920×855 | image de banque probable | aucune (pas un plat du lieu) | — |
Ratios : 5:6 (arche-masque), 4:5 (petites arches), 3:4 (photos libres). Un héros par page, jamais la même photo en héros sur deux pages. Traitement commun : légère chaleur (+ saturation basse) et grain de stuc ; photos amateurs (06) en petit format. R7 sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts
- R1 Do : l'arche devient masque, plaque, pointe, numéro, semaine sur chaque page. Don't : arche seulement en logo.
- R2 Don't : charpente héros / liste / photo-texte / numéro géant / pied colonnes. Do : une forme exclusive par page (voir PLAN-SECTIONS.md), une scène pleine page sur l'accueil.
- R3 Do : premier écran plein à 1440×900, titre posé sur l'arche (chevauchement).
- R4 Do : h1 ≥ 88 px à 1440, phrase « quoi + où ».
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native, affichage ≤ largeur/1,5. Don't : filet autour d'une photo.
- R6 Do : héros accueil = plat en couleur (canard à l'orange).
- R7 Don't : icône en formes primitives agrandie.
- R8 Do : Marcellus / Jost, corps ≥ 15 px, prix plus petit que le nom.
- R9 Do : 3 fonds, 1 accent or, grain de stuc.
- R10 Do (phase 2) : entrée, révélation liée à l'arche, interaction signature, transition avec élément partagé ; coupé en reduced motion.
- R11 Do : carte de 56 lignes = grille régulière, navigation collante, 3 niveaux, matrice des currys, rubriques insécables.
- R12 Do : chaque prix sur la ligne de son plat.
- R13 Do : accueil nomme 4 plats et les 2 menus avec prix.
- R14 Don't : statut ouvert/fermé, note, avis, année. Do : phrases client.
- R15 Do : horaires en phrase (seul le mardi diffère), tableau complet sur infos, une ligne au pied.
- R16 Do : bouton or « Réserver par téléphone », numéro en très grand une seule fois (infos), en-tête collant avec le nom en HTML, liens externes signalés.
- R17 Do : héros mobile composé à part, object-position explicite.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture composant par composant.
- R21 Don't : glyphes Unicode d'icônes ; flèches en SVG inline (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée, aucun débordement, pas de `overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | « Ko Lanta » est déjà le titre de l'enseigne ; le h1 dit « quoi + où », l'arche fait l'affiche. |
| O2 Héros photo à fond perdu | écarté | Remplacé par l'arche-masque (la photo prend la forme de l'objet). |
| O3 Photo pleine largeur | écarté | Une seule photo assez large (canard, 1920) : déjà au héros. |
| O4 Bandeau de chiffres | écarté | Aucune note ni distinction sûre dans donnees.json. |
| O5 Note et distinctions | écarté | Avis à null. |
| O6 Grille complète des tarifs | **retenu** | Menus A 38,90 € et B 49,90 € : plaques d'or dès l'accueil. |
| O7 Plats signatures | **retenu** | Spécialités réelles (pad thaï, massaman, Tom Yum, assortiment) avec numéro gravé. |
| O8 Horaires en image | **retenu** | Semaine d'arches, mardi fermé ; sans statut calculé (R14). |
| O9 Contraste d'échelle des titres | écarté | Une seule échelle extrême par page (R8). |
| O10 Pages intérieures côte à côte | **retenu** | Maison et infos : h1 à gauche, arche-photo à droite. |
| O11 Une section par espace | écarté | Une seule salle (banquette, baie, table ronde) : traitée en arcade. |
| O12 Index de carte enrichi | **retenu** | 9 rubriques : index collant, marqueur pointe d'arche. |

## Motion (R10, phase 2)
Courbes : `--sortie` cubic-bezier(.22, 1, .36, 1) pour ce qui arrive, `--tirer` cubic-bezier(.65, 0, .35, 1) pour les tracés. Aucune boucle. Tout dépend de `html.motion` (script inline, posé seulement sans reduced motion) ; sans JS ou en reduced motion, tout est visible et immobile.
| Mouvement | Composant de l'objet | Réglage |
|---|---|---|
| Entrée | Arche-masque de tête | l'arche se pose (translate + scale, 1 s), le liseré d'or se trace de la base à la pointe (clip-path, 1,5 s), le texte monte ligne à ligne (90 ms d'écart). Sautée si la page arrive par transition (`pagereveal` → `html.vt`). |
| Révélation au défilement | Arche-masque, Pointe, Plaque, Semaine d'arches | la photo monte dans son arche (clip-path depuis la base), le liseré se trace, la pointe se dessine du centre vers les bords, plaques, numéros et jours se lèvent en cascade (70 ms). IntersectionObserver, une seule fois (`src/scripts/mouvement.ts`, `html.io`). |
| Signature « Passer sous l'arche » | Arche-masque | au défilement, la photo de la scène s'agrandit dans l'arche (scale 1,28) et le liseré s'ouvre : on franchit la porte (CSS `animation-timeline: view()`). À la souris, la photo glisse dans sa fenêtre et le liseré part à l'opposé. |
| Transition de page | Arche-masque de tête | `@view-transition` natif ; `view-transition-name: arche-tete` sur l'arche de tête de chaque page (550 ms) ; la page sortante s'efface (200 ms) avant l'entrée (350 ms, +200 ms) : aucun texte superposé ; en-tête fixe pendant la transition. |
| Survols | tous les liens | 2 propriétés au moins (forme + couleur) : bouton (rayon en arche + montée + fond), nav (montée + filet + couleur), marque (arche remplie + chasse), liens fléchés (écart + soulignement), index (pointe agrandie + couleur), pied (décalage + filet), numéro (chasse + montée), jours et plaques (forme). |

## Révision 1
En-tête mobile sur une ligne (arche seule, nom réservé aux lecteurs d’écran), numéro visible près des CTA, photos de la salle empilées en mobile, bloc « salle et accès » sur l’accueil.
