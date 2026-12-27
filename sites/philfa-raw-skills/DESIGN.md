---
name: PhilFa · La plaque et le sceau
description: Brasserie PhilFa, rue de Marchovelette, Namur. Système tiré de la plaque-enseigne olive et de son sceau de couverts.
colors:
  primary: "#414922"
  on-primary: "#F6F0E2"
  secondary: "#24221F"
  on-secondary: "#F6F0E2"
  tertiary: "#F2BD2F"
  on-tertiary: "#24221F"
  neutral: "#F6F0E2"
  on-neutral: "#24221F"
  muted: "#5E5A50"
typography:
  display:
    fontFamily: Jost
    fontSize: 6.5rem
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: -0.02em
  headline:
    fontFamily: Jost
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1
  label:
    fontFamily: Jost
    fontSize: 0.875rem
    fontWeight: 500
    letterSpacing: 0.32em
  body:
    fontFamily: Newsreader
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.55
  dish:
    fontFamily: Jost
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.2
rounded:
  plaque: 2.4rem
  coin: 3rem
  pill: 999px
spacing:
  gutter: 1.25rem
  section: 7rem
components:
  plaque:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.plaque}"
  bouton-reserver:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.pill}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-neutral}"
  bande-sombre:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
---

# PhilFa · DESIGN.md (raw-skills)

## Overview
Concept (R1) : *PhilFa signe sa façade d'une plaque verte posée de biais et d'un sceau de couverts ; le site est fait de ces plaques.* Objet directeur : `data/restaurants/philfa/photos/13-logo-restaurant.png`, repris en enseigne sur `09-facade.jpg`.

## Implementation principles
1. Chaque titre de page repose sur une **Plaque** (olive, coins de 2,4 rem, inclinée de −3° à −6°), qui chevauche toujours une photo ou une bande voisine.
2. Le **Sceau** (extrait du logo réel, `src/assets/sceau.png`) marque ce qui compte : plats signatures, rubrique active de la carte, emplacement sur le plan, action principale.
3. Toute photo passe par le **Coin de plaque** (masque à grands arrondis), sans filet ni ombre décorative.
4. Les métadonnées courtes sont des **Étiquettes espacées** en capitales Jost (interlettrage 0,32 em), comme « RESTAURANT » sous le logo.
5. Le site se lit en bandes verticales, comme la salle en couloir.
6. Pas de JS nécessaire au contenu ; mouvements (phase 2) coupés sous `prefers-reduced-motion`.

## Colors (R9)
| Rôle | Valeur | Source |
|---|---|---|
| Olive (plaque, fond de bandeau) | #414922 | pixel du fond du logo, `13-logo-restaurant.png` |
| Anthracite (murs, fonds sombres) | #24221F | mur sombre de `01-salle-couloir.jpg` |
| Crème (papier, fond clair) | #F6F0E2 | lettres « Phil » éclaircies, nappes claires de `03` |
| Accent unique : jaune « Fa » | #F2BD2F | lettres « Fa » du logo (#F8C030 mesuré) |
| Texte secondaire | #5E5A50 | dérivé anthracite (contraste 6,4:1 sur crème) |
Fonds : 3 (crème, olive, anthracite). Matière : le sceau d'aquarelle (texture réelle) et un grain léger sur l'anthracite. Le jaune n'est jamais du texte sur crème (contraste insuffisant) : boutons pleins (texte anthracite) et texte sur olive/anthracite seulement.

## Typography (R8, web-typography)
- Voix d'affiche : **Jost** variable (300–600), géométrique fine comme les lettres du logo et le « RESTAURANT » espacé.
- Voix de lecture : **Newsreader** 400, serif de lecture pour textes et descriptions de carte (contraste sans/serif).
- Échelle à 5 niveaux : display (clamp 3,5–7,5 rem, une fois par page au plus au-dessus de 100 px), headline (clamp 2,25–3,5 rem), plat (1,25–1,5 rem), corps 1,125 rem, étiquette 0,875 rem (capitales espacées ; jamais de contenu sous 15 px).
- Mesure 60–70 caractères ; chiffres tabulaires pour les prix ; prix toujours plus petits que le nom du plat.
- Polices auto-hébergées en woff2 sous-ensemble (Jost 23 Ko, Newsreader 19 Ko), préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Plaque** | rectangle olive à coins de 2,4 rem, incliné, porte h1 ou formule | accueil (h1, menu du moment), carte (h1, vedette), maison (frise), infos (h1, plan), 404 |
| **Sceau** | tache rouge aux couverts, extraite du logo | accueil (angle de la plaque, liste des signatures), carte (signatures, index), maison (frise), infos (repère du plan), 404, favicon |
| **Coin de plaque** | masque d'image à grands arrondis asymétriques (3 rem) | toutes les photos de toutes les pages |
| **Étiquette espacée** | capitales Jost interlettrées 0,32 em | métadonnées de sections, sur chaque page |

## Direction photo (R5, R6, R7 · skill design-imagery-photography)
Ratios : 3:4 (portrait de salle), 4:5 (terrasse, niches), 1:1 (vignettes). Traitement commun : légère chaleur, coins de plaque, jamais de filet. Affichage maximal = largeur source / 1,5.
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 03-salle-table-longue (1200×1600) | 4, suspensions, longue table, profondeur | **héros accueil** | 800 px |
| 2 | 05-table-plantes (1536×2048) | 4 | héros maison | 1024 px |
| 3 | 08-terrasse (1440×1800) | 4 | héros infos | 960 px |
| 4 | 01-salle-couloir (1440×1920) | 4 | maison, section salle | 960 px |
| 5 | 04-salle-lampe-table (1200×1600) | 4 | carte, ouverture (vignette) | 800 px |
| 6 | 07-table-niches-colorees (1080×1206) | 3 | accueil, section salle | 720 px |
| 7 | 12-bar-cave-vitree (1440×1920) | 3 | maison, section bar et cave | 960 px |
| 8 | 09-facade (400×494) | 2 | infos, plan (petit) | 266 px |
| 9 | 02-salle-vitrine (960×540) | 3 | 404 (petit) | 640 px |
| — | 06-detail-salle-plante | 3 | écartée : premier plan flou, sujet confus | — |
| — | 10-bar-bouteilles | 3 | écartée : marques de spiritueux au premier plan | — |
| — | 11-etagere-spiritueux | 3 | écartée : redite du bar (12), marques visibles | — |
| — | 13/14 logos | — | objet directeur (en-tête, sceau extrait, og) | — |
R7 : aucune photo de plat ; les plats sont traités en **système typographique fort** (liste d'affiche à sceaux), jamais en pictos.

## Do's and Don'ts (R1 à R20)
- R1 Do : plaque, sceau, coin de plaque, étiquette espacée sur chaque page. Don't : un composant qui marcherait pour un autre restaurant.
- R2 Don't : charpente héros/plats à filets/photo-texte/numéro géant/pied. Do : une scène pleine page à l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md), au plus 2 photo/texte par page, jamais consécutives.
- R3 Do : premier écran plein à 1440×900, titre et image en chevauchement.
- R4 Do : h1 de l'accueil ≥ 88 px, phrase quoi + où (« PhilFa, brasserie rue de Marchovelette »).
- R5 Do : photos classées (table ci-dessus), srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : le héros montre la salle signature (03).
- R7 Do : stratégie typographique pour les plats. Don't : icône SVG primitive agrandie.
- R8 Do : Jost + Newsreader, 5 niveaux, effet > 100 px une seule fois par page. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds, 1 accent jaune, au moins 2 changements de fond sur l'accueil, transitions dessinées (plaques qui débordent).
- R10 Do (phase 2) : entrée, révélation liée à la plaque, interaction signature (le sceau), transition de page avec élément partagé (plaque du h1), survols à 2 propriétés, reduced-motion.
- R11 Do : 24 lignes → grille régulière + index collant qui suit la lecture, rubriques insécables, 3 niveaux (menu du moment, signatures au sceau, reste).
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : 6 plats réels avec prix sur l'accueil.
- R14 Don't : statut ouvert/fermé, mention « à confirmer » ou de source ; reconduction G&M 2027 non affirmée.
- R15 Do : horaires en une phrase (jours ouverts identiques), complets sur infos, une ligne au pied ; formats fr-BE (12 h, 18 h 15, 27,00 €).
- R16 Do : bouton Réserver plein jaune, un par écran ; téléphone en très grand une seule fois (infos) ; en-tête sticky avec logo réel ; liens externes signalés ; plan stylisé sur infos ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og complet + og.png 1200×630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, images AVIF/WebP ; contrôle par `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant à 1440 et 390.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le logo réel porte le nom ; le h1 dit « quoi + où » sur la plaque |
| O2 Héros photo à fond perdu | **retenu** (forme : photo 03 ≥ 55 % sous la plaque) | 03 en qualité 4, 1200 px pour ≤ 800 affichés |
| O3 Photo pleine largeur | écarté | aucune photo assez large (max 1536 px source pour 1440 affichés) |
| O4 Bandeau de chiffres | écarté | chiffres réels peu nombreux et déjà placés (12/20, 55 + 20 places) ; motif signalé par l'anti-slop |
| O5 Note et distinctions | **retenu** | Gault&Millau 12/20 (2025) dans donnees.json, au premier écran |
| O6 Grille des tarifs | écarté | une seule formule (menu du moment), traitée en plaque |
| O7 Plats signatures en affiche | **retenu** | 6 spécialités réelles avec prix |
| O8 Horaires en image | écarté | horaires identiques du mardi au samedi : une phrase suffit (R15) |
| O9 Contraste d'échelle des titres | écarté | l'effet d'échelle est réservé au h1 sur plaque (R8) |
| O10 Pages intérieures côte à côte | **retenu** (maison) | 05 en qualité 4, 1536 px |
| O11 Une section par espace | **retenu** (maison) | salle (01), bar et cave (12) photographiés ; terrasse sur infos |
| O12 Index de carte enrichi | **retenu** | 6 rubriques, marqueur sceau |

## Outils du harnais (phase 1)
- website-art-direction, design-imagery-photography, section-layout-systems : lus et appliqués (DIRECTION.md, table photo, PLAN-SECTIONS.md).
- DESIGN.md (google-labs-code) : format tenu ; lint/export tentés par npx (voir ETAT.md).
- web-typography, Refero, Modern Web Guidance, Emil Kowalski : non téléchargés en phase 1 (budget de réponses) ; principes typographiques appliqués de mémoire, à rattraper en phase 2.

## Révision 1 (27/12/2026)
- Sous 390 px, l'en-tête passe sur deux lignes (logo, puis les quatre liens entiers) ; l'index collant de la carte se cale dessous.
- Plan d'accès : une seule rue et un seul repère (le sceau), mention visible « Plan schématique » ; aucune rue non sourcée.
- Transition de page : plaque partagée en 380 ms (au lieu de 560), nouveau texte à 120 ms.
- Sceau : « spécialités de la maison, gibier en saison » (sept assiettes).
