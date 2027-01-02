---
version: alpha
name: Le Myconos · la nappe double
description: Site vitrine du restaurant grec Le Myconos (Namur), système tiré de la nappe blanche posée sur la nappe bleue de la terrasse.
colors:
  primary: "#1B2545"
  secondary: "#2B4A9B"
  tertiary: "#D99A45"
  neutral: "#F5F1E8"
  on-primary: "#F5F1E8"
  on-neutral: "#1B2545"
typography:
  display:
    fontFamily: Cinzel
    fontSize: 7rem
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: 0.02em
  headline:
    fontFamily: Cinzel
    fontSize: 2.5rem
    fontWeight: 600
    lineHeight: 1.05
  body:
    fontFamily: Alegreya Sans
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Cinzel
    fontSize: 0.9375rem
    fontWeight: 600
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 7rem
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.primary}"
    rounded: "{rounded.none}"
    padding: 1rem
  nappe:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.primary}"
  store:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
---

# Le Myconos · DESIGN.md

## Overview
Concept : *chaque table de la rue de la Halle est dressée d'une nappe blanche sur une nappe bleue ; le site dresse chaque contenu de la même façon.* Objet directeur : la nappe double (`photos/01-facade-terrasse.jpg`).

## Implementation principles
- **Typographie** : voix d'affiche Cinzel 600, capitales d'inscription, justifiée par le lettrage capitales du store (`01`). Voix de lecture Alegreya Sans 400, humaniste chaude. Échelle à 5 niveaux : 112 / 40 / 24 / 18 / 15 px. Un seul effet > 100 px par page (h1 d'accueil, numéro de téléphone sur infos, etc., jamais le même).
- **Couleur** : marine du store, bleu de nappe, blanc de nappe, accent ambre des appliques de la salle. Texte marine sur blanc, blanc sur marine ; l'ambre sert aux boutons principaux (texte marine) et jamais au texte sur blanc.
- **Espacement** : grille de 12 colonnes, gouttière `clamp(1rem, 4vw, 4rem)` ; les « nappes » se décalent de 0,75 à 1,25 rem sur leur nappe bleue.
- **Image** : photos posées comme une nappe blanche sur la bleue, jamais à fond perdu (sources de 800 px) ; traitement commun : léger relèvement des ombres et saturation retenue ; aucun filet autour.
- **Hiérarchie** : un appel principal ambre par écran ; le téléphone en très grand une seule fois (page infos).

## Palette du lieu (R9)
| Rôle | Valeur | Origine |
|---|---|---|
| Fond marine (bandeau store, pied) | `#1B2545` | store de la façade, `photos/01-facade-terrasse.jpg` |
| Bleu nappe (nappe du dessous, aplats secondaires) | `#2B4A9B` | nappes bleues, `photos/01`, `05` |
| Blanc nappe (fond clair principal) | `#F5F1E8` | nappes blanches, `photos/06` |
| Accent ambre (bouton principal) | `#D99A45` | appliques de la salle, `photos/02-salle-entree.jpg` |
Contrastes : marine / blanc 14,2:1 ; blanc / bleu nappe 7,6:1 ; marine / ambre 6,9:1.
Matière : trame de tissage de nappe (motif en `repeating-linear-gradient` très léger sur les aplats bleus) et lumière ambrée de la salle.

## Deux voix typographiques (R8)
Cinzel (affiche, capitales, rappel du lettrage du store) / Alegreya Sans (lecture). Polices auto-hébergées, 2 fichiers woff2, 38 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Nappe** | carré ou rectangle blanc posé décalé (et parfois pivoté de 2 à 4°) sur un carré bleu nappe : cadre photo, fiche de rubrique de carte, fiche de menu | toutes |
| **Serviette** | triangle bleu (pliage en deux d'un carré) posé dans l'angle d'une nappe ; marqueur de rubrique, puce d'index, repère de la section courante | toutes |
| **Rangée** | suite de petites tables carrées blanc sur bleu alignées comme la terrasse dans la ruelle : scène d'accueil, séparateur de sections dessiné, frise | accueil, carte, maison, infos |
| **Store** | bande marine à lettrage Cinzel capitales crème : en-tête collant et bandeau d'ouverture des pages intérieures | toutes |

## Direction photo (R5, R6, R7)
Inventaire par script (PIL, hors dépôt) ; qualité d'après `photos/index.json` et relecture de planche.
| Rang | Photo | Taille | Sujet | Point focal | Emplacement | Affichage max (÷1,5) |
|---|---|---|---|---|---|---|
| 1 | 02-salle-entree | 1200×1200 | salle en brique, lumière ambrée | centre | maison, héros (nappe 1:1) | 800 px |
| 2 | 01-facade-terrasse | 800×533 | façade, store, terrasse bleue | 50 % 40 % | accueil, héros (nappe 3:2) | 533 px |
| 3 | 05-terrasse-ruelle | 800×600 | terrasse dans la ruelle | 45 % 60 % | infos, héros (accès) | 533 px |
| 4 | 03-salle-brique | 800×600 | salle, brique | centre | accueil, section salle | 533 px |
| 5 | 06-terrasse-parasol | 800×600 | rangée de tables, parasol | 40 % 60 % | carte, ouverture | 533 px |
| 6 | 04-salle-service | 800×600 | salle, décor, serveur | 60 % 50 % | groupes, héros | 533 px |
| 7 | 10-terrasse-fleurie | 800×600 | jardinières, rue de la Halle | recadrée au-dessus de l'horodatage | maison, petit format | 400 px |
| — | 07-terrasse-convives | 800×600 | visages identifiables | — | écartée (personnes reconnaissables) | — |
| — | 08, 09-terrasse-2005 | 800×600 | doublons de 10, horodatage | — | écartées (doublons, moins nettes) | — |
Ratios : 3:2, 4:3, 1:1. Un héros par page, jamais la même photo. Aucune photo de plat : stratégie R7 = **système typographique fort** (plats en capitales d'inscription sur nappes) + meilleure photo d'ambiance.

## Do's and Don'ts (R1 à R22)
- R1 Do : 4 composants (nappe, serviette, rangée, store) sur chaque page. Don't : page sans nappe ni serviette.
- R2 Don't : charpente commune ; Do : ouverture propre par page, une scène pleine page (la rangée de tables) à l'accueil, une forme exclusive par page.
- R3 Do : premier écran plein à 1440×900 ; titre et photo se chevauchent.
- R4 Do : h1 ≥ 88 px à 1440, « quoi + où ».
- R5 Do : photos classées (table ci-dessus), affichage ≤ source / 1,5, pas de filet.
- R6 Do : héros d'accueil = façade et terrasse (lieu signature).
- R7 Do : système typographique fort ; Don't : icônes primitives agrandies.
- R8 Do : Cinzel / Alegreya Sans, contenu ≥ 15 px, 5 niveaux, prix jamais plus grand que le plat.
- R9 Do : 3 fonds + 1 accent, fonds alternés, matière de tissage.
- R10 Do (phase 2) : entrée, révélation liée à la nappe, interaction signature (la serviette se plie), transition à élément partagé ; tout coupé en reduced motion.
- R11 Do : carte de 80 lignes = familles repliables, filtre terre / mer / sans viande, index collant, sélection en tête.
- R12 Do : les 80 prix sur leur ligne.
- R13 Do : au moins 3 plats réels avec prix sur l'accueil.
- R14 Don't : note publique non sûre, statut ouvert calculé ; fermetures de fin d'année affichées selon la date de build.
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; fr-BE.
- R16 Do : bouton principal ambre « Réserver : 081 23 19 18 » ; téléphone géant une fois (infos) ; en-tête collant ; pied restaurant complet.
- R17 Do : héros mobile composé à part.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko.
- R20 Do : relecture visuelle (phase 3).
- R21 Don't : glyphes d'icône Unicode ; Do : composant `Fleche.astro` SVG.
- R22 Do : `aspect-ratio` + `object-position` explicites, aucun débordement.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le h1 « quoi + où » suffit ; nom long de 10 lettres déjà porté par le store |
| O2 Héros photo à fond perdu | écarté | sources de 800 px : fond perdu interdit par R5 |
| O3 Photo pleine largeur | écarté | même raison |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres sûrs (note Google non sûre) |
| O5 Note et distinctions | écarté | note non vérifiée, aucune distinction |
| O6 Grille des tarifs | **retenu** | deux menus groupes à prix fixe (40 € et 55 €) : page groupes |
| O7 Plats signatures en affiche | **retenu** | spécialités réelles (brochette Myconos, gigot flambé, mézès, moussaka) sur l'accueil |
| O8 Horaires en image | **retenu** | horaires irréguliers (mercredi fermé, jeudi soir seul) : grille jours × services sur infos, sans statut calculé |
| O9 Contraste d'échelle des titres | **retenu** | voix d'inscription Cinzel |
| O10 Pages intérieures côte à côte | écarté | remplacé par la nappe pivotée propre à chaque page |
| O11 Une section par espace | **retenu** | terrasse et salle photographiées : accueil |
| O12 Index de carte enrichi | **retenu** | 80 lignes, 11 familles : index collant à serviettes |

## Révision 1 (blanc de nappe)
Les blocs « nappe blanche » (fiches, menus, familles de la carte, cadres photo) utilisent `--nappe: #fffefb`, plus clair que le fond `#f5f1e8`, avec un filet marine à 24 % et une ombre légère : sur fond crème, la nappe était invisible.
