---
version: alpha
name: Sushi World Namur · l'assiette galet
description: Une table rose vue d'en haut ; chaque contenu est servi dans une assiette-galet en céramique mouchetée.
colors:
  primary: "#A8135A"
  secondary: "#e43e92"
  tertiary: "#F1E8DA"
  neutral: "#1F1512"
  on-primary: "#FFFFFF"
  surface: "#F1E8DA"
  on-surface: "#1F1512"
  glaze-speck: "#8A6F58"
typography:
  display:
    fontFamily: Unbounded
    fontSize: 104px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.02em
  headline:
    fontFamily: Unbounded
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.05
  title:
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: Newsreader
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Unbounded
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
rounded:
  galet: 46px
  coupelle: 9999px
  sm: 10px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.coupelle}"
    padding: 18px
  coupelle:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.coupelle}"
  moucheture:
    backgroundColor: "{colors.glaze-speck}"
  assiette:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.galet}"
---

# DESIGN · Sushi World Namur (raw-skills)

## Implementation principles
- **Concept (R1)** : « Chez Sushi World, tout arrive dans une assiette crème en forme de galet posée sur une table fuchsia » (fait visuel : `03-plats-fond-rose-large.jpg`, hero de l'enseigne). Le site est cette table vue d'en haut.
- Chaque page a au moins un écran où l'assiette-galet est un **composant** (masque, cadre, fond de titre), pas seulement une photo.
- Ombres dures et décalées vers le bas à droite (lumière de plein soleil des photos), jamais de flou.
- Typographie : voix d'affiche large et grasse, reprise de la géométrie en capitales larges du logo ; voix de lecture sérif, chaude, pour la carte.
- Tout est visible sans JS ; la carte repliable utilise `<details>`.

## Palette du lieu (R9)
| Rôle | Couleur | Source |
|---|---|---|
| Fond « table » | rose `#e43e92` | fond de `03-plats-fond-rose-large.jpg`, `02`, `04` |
| Fond « émail » (clair) | `#F1E8DA` | assiettes céramique de `03`, `05` |
| Fond « soja » (sombre) | `#1F1512` | coupelle de soja et baguettes de `03` |
| Accent (CTA) | rose profond `#A8135A` (blanc dessus 7,0:1) | ombre portée des assiettes sur le fuchsia, `03` |
| Moucheture | `#8A6F58` | points d'émail des assiettes, `05` |
Texte courant : soja sur émail (15:1), soja sur rose (5,1:1) ; jamais de blanc en petit corps sur le rose clair.
Matière : **émail moucheté** (points SVG aléatoires fixes sur les fonds émail), tirée des assiettes.

## Deux voix typographiques (R8, web-typography)
- **Affiche : Unbounded 700** — capitales larges géométriques comme le logo SUSHI WORLD (`00-logo.svg`). Titres, labels, prix en coupelle.
- **Lecture : Newsreader 400/600** — sérif de texte à fort contraste avec la grotesque large ; optimisée pour les longues listes (carte 286 lignes), chiffres lisibles.
- Échelle à 5 niveaux : 104 (h1 accueil, une seule fois) · 64/44 (titres) · 26 · 19 (corps) · 15 (labels, minimum). Auto-hébergées, sous-ensemble latin, 55 Ko au total, préchargées.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Assiette** (`.assiette`) | masque galet irrégulier (border-radius à 8 valeurs, 3 variantes) sur photo ou sur fond émail ; ombre dure rose profond | toutes (scène accueil, assiette de service carte, côte à côte maison, façade infos, 404 vide) |
| **Coupelle** (`.coupelle`) | disque à bord épais (anneau soja), contient un prix, un chiffre ou une étiquette | accueil (prix des menus), carte (index, prix vedettes), maison (valeurs), infos (numéro géant) |
| **Émail** (`.email`) | fond crème moucheté (SVG de points) | toutes |
| **Baguettes** (`.baguettes`) | deux traits parallèles inclinés, séparateur et soulignement de lien | toutes (titres de section, pied) |
| **Ombre portée** (`--ombre`) | décalage dur 14 px 18 px rose profond/soja, sans flou | boutons, assiettes |

## Table photo → emplacement (R5, R6, design-imagery-photography)
Inventaire (dimensions par script, `photos/index.json`). Ratios : portrait 4:5, galet 1:1, paysage 16:10. Traitement commun : légère saturation +5 %, aucun filet. Affichage max = largeur source / 1,5.
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 03-plats-fond-rose-large (1400 × 768) | studio, objet directeur | og accueil ; écartée du héros HTML (933 px max ne remplit pas l'écran ; licence pexels notée au dossier) | — |
| 2 | 02-plats-fond-rose (1080 × 1920) | studio | **héros accueil**, grande assiette | 720 |
| 3 | 04-roll-baguettes-rose (964 × 1300) | studio | accueil scène, assiette moyenne | 640 |
| 4 | 05-roll-piment-rose (964 × 1300) | studio | écartée : petite assiette retirée de la scène, elle couvrait les actions | — |
| 5 | 12-rolls-sesame-ardoise (1000 × 1253) | très bonne | carte ouverture (grappe) | 660 |
| 6 | 15-rolls-baguettes-fond-noir (1200 × 1500) | très bonne | carte assiette de service | 800 |
| 7 | 06-sushi-caviar-noir (1200 × 1500) | très bonne | carte ouverture (grappe) | 800 |
| 8 | 07-bouche-sushi (1334 × 2000) | bonne | accueil section valeurs | 880 |
| 9 | 19-neon-enjoy-your-meal (846 × 1300) | bonne | **héros maison** | 560 |
| 10 | 17-mochis-fond-rose (1200 × 1500) | bonne | carte ouverture / desserts | 800 |
| 11 | 01-facade-namur (600 × 800) | moyenne, petite | **héros infos**, 400 px max | 400 |
| 12 | 16-bao, 13-tour, 08-nigiri, 18-ramune | bonnes | maison (ramune), réserve phase 2 | ≤ 800 |
| — | 09, 10, 11, 14 | redondantes (mêmes gestes baguettes) | écartées | — |
| — | 20-livreur-rose | banque d'images probable | écartée (ne pas présenter comme Namur) | — |
Un héros différent par page : accueil 02, carte 12, maison 19, infos 01.

## Do's and Don'ts (R1 à R22)
- R1 Do : assiette, coupelle, émail, baguettes, ombre sur chaque page. Don't : un galet décoratif sans fonction.
- R2 Don't : la charpente héros/moitié photo/liste à filets/bande numéro/pied en colonnes. Do : scène table rose pleine page sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran rempli à 1440×900, titre et assiettes superposés.
- R4 Do : h1 accueil « Sushis créatifs, rue de la Monnaie » ≥ 88 px (104 px).
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : plats en couleur sur fond rose au premier écran.
- R7 Sans objet (photos disponibles). Don't : icônes primitives agrandies.
- R8 Do : Unbounded + Newsreader, corps ≥ 15 px, un seul effet > 100 px par page, prix jamais plus grand que le nom.
- R9 Do : 3 fonds (rose, émail, soja) + 1 accent, fonds alternés, émail moucheté.
- R10 Phase 2 : entrée des assiettes, révélation au défilement, interaction signature (assiette qui tourne au survol), transition de page à élément partagé ; reduced-motion coupe tout.
- R11 Do : carte > 60 lignes, index collant, familles repliables, sélection illustrée, rubriques insécables.
- R12 Do : 286 prix sur leur ligne.
- R13 Do : 4 menus nommés avec prix sur l'accueil.
- R14 Do : aucun statut « ouvert » ; horaires tels que donnés ; rien de « à confirmer ».
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; format fr-BE (11 h 30, 38,90 €).
- R16 Do : CTA « Réserver une table » plein rose profond ; numéro géant une fois (infos) ; logo réel dans l'en-tête ; barre collante mobile ; liens externes signalés.
- R17 Do : héros mobile composé à part, object-position explicite.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, canonical, JSON-LD Restaurant, 404 propre, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Don't : glyphes ↗ → ✓ ; Do : composant `Fleche.astro` SVG inline.
- R22 Do : aspect-ratio + object-position explicites ; pas d'overflow-x masqué sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom « Sushi World » est celui de la chaîne ; le h1 dit le lieu (rue de la Monnaie) |
| O2 Héros photo à fond perdu | écarté | la meilleure photo large (03) plafonne à 933 px ; la scène en assiettes la remplace |
| O3 Photo pleine largeur | écarté | aucune photo ≥ 2 160 px |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels propres à Namur |
| O5 Note en clair | **retenu** | Google 4,1/5 (70 avis) dans donnees.json, petite étiquette sur infos |
| O6 Grille des tarifs | **retenu** | 4 menus à prix fixes (38,90 à 124,90 €) en plateaux croissants |
| O7 Plats signatures | **retenu** | 6 spécialités réelles et 8 Amazing Rolls en vedette |
| O8 Horaires en image | écarté | horaires réguliers, un tableau simple suffit |
| O9 Contraste d'échelle | écarté | l'échelle est portée par la scène, pas par les titres |
| O10 Côte à côte | **retenu** | page maison avec le néon en assiette |
| O11 Une section par espace | écarté | aucune photo de salle |
| O12 Index de carte enrichi | **retenu** | 9 familles, 286 lignes : index collant en coupelles |

## Révision 1
- Écran tactile : soleil fixe (plus de suivi du défilement) et révélation au défilement en `transform` seul : les ombres repeintes coûtaient la fluidité (accueil 32 i/s, carte 37 i/s avant ; 60 i/s après, CPU x4).
- Plateaux : nombre de pièces (sourcé) en grand dans chaque galet, plus de nombre de convives ; grille 2 x 2 en mobile.
- « Trois règles à table » devient « Deux règles » (le jeton Famille redisait le titre).
