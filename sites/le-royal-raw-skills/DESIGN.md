---
name: Le Royal Namur · raw-skills
colors:
  brique: "#8F3408"
  brique-profond: "#5E2205"
  creme: "#F9F4E8"
  parasol: "#1E1B1A"
  pierre: "#E9E0CC"
typography:
  affiche:
    fontFamily: Instrument Serif
    fontWeight: 400
  lecture:
    fontFamily: Figtree
    fontWeight: 400
---

# DESIGN.md · Le Royal Namur (raw-skills)

## Implementation principles
1. La couronne (`photos/10-couronne.webp`) est le système : chaque page en porte au moins deux composants.
2. Le rouge brique est l'unique accent ; il sert aux boutons pleins et aux fonds de scène.
3. Aucune photo n'est affichée au-delà de sa largeur source / 1,5 (1200 px → 800 px ; 1920 px → 1280 px).
4. Tout le contenu est visible sans JS ; les familles de la carte sont des `<details>` natifs.
5. Une seule source d'icône : `Fleche.astro` (SVG inline) ; la couronne est un SVG unique (`Couronne.astro`).

## Palette du lieu (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| brique | #8F3408 | couronne `photos/10-couronne.webp` (pixel 150,54,2, assombri pour AA) |
| creme | #F9F4E8 | logo `photos/09-logo.webp` |
| parasol | #1E1B1A | parasols noirs `photos/04-terrasse-theatre.jpg` |
| pierre | #E9E0CC | pierre du Théâtre `photos/03-carte-cocktails.jpg` |
Fonds de section : creme, brique, parasol (3 au plus). Accent : brique. Contrastes : creme sur brique 7,9:1 ; parasol sur creme 16:1.
Matière : grain léger (SVG feTurbulence en fond de la scène brique), tiré de la brique de la façade (08).

## Deux voix typographiques (R8)
- **Affiche : Instrument Serif 400** — serif condensé à fort contraste, proche du « ROYAL » du logo (09).
- **Lecture : Figtree 300–900** — sans humaniste lisible, pour la carte et les infos.
Échelle (5 niveaux) : 15–17 px corps, 20 px intertitre, 32–40 px titre de section, 64–88 px titre de page, 96–200 px effet d'échelle (une fois par page). Polices auto-hébergées : 41 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Crenelage` | bord de section découpé en couronnes répétées (mask SVG repeat-x) | toutes |
| `MasqueCouronne` | bord supérieur d'une image taillé en couronne (clip-path : pointes 0/50/100 %, creux 25/75 %) | accueil, carte, la place, infos |
| `FriseCouronnes` | rangée de petites couronnes, ornement sous un titre ou séparateur | accueil, carte, la place, 404 |
| `RepereCouronne` | couronne pleine en repère de la famille active dans l'index de la carte et de la page active dans la navigation | en-tête (toutes), carte |

## Direction photo (design-imagery-photography, R5 à R7)
Inventaire (script hors dépôt, `photos/index.json`) :
| Rang | Fichier | Taille | Qualité | Sujet | Emplacement | Affichage max |
|---|---|---|---|---|---|---|
| 1 | 04-terrasse-theatre | 1200×1600 | 5 | terrasse face au Théâtre, ardoise | héros accueil (MasqueCouronne) | 800 px |
| 2 | 07-planche-apero | 1920×2560 | 4 | planche, verres, façade | bande large accueil | 1280 px |
| 3 | 02-moules-terrasse | 1200×1600 | 4 | moules, frites | signatures accueil + tête de carte | 800 px |
| 4 | 03-carte-cocktails | 1200×1600 | 4 | carte et cocktails, Théâtre | héros « La place » | 800 px |
| 5 | 08-facade | 1200×896 | 4 | façade brique | héros infos | 800 px |
| 6 | 05-plats-menu | 1200×1600 | 3 | croquettes, volaille | sélection carte (petit) | 400 px |
| 7 | 06-plat-vins | 1200×1600 | 3 | assiette, vins | sélection carte (petit) | 400 px |
| 8 | 01-bieres-chouffe | 1200×1600 | 3 | Chouffe en terrasse | « La place », terrasse (petit) | 480 px |
| — | 09-logo, 10-couronne | | | identité | en-tête, sceau | natif |
Ratios : 3:4 (portraits), 4:5 (petits formats), 16:9 (bande 07, façade 08). Un héros par page, jamais la même photo en héros deux fois. Traitement commun des photos de qualité 3 : petit format, légère désaturation (`filter: saturate(.9) contrast(1.05)`). Pas de filet autour des photos.

## Do's and Don'ts (R1 à R22)
- R1 Do : 3 composants de la couronne ou plus sur chaque page. Don't : un site qui resterait valable en changeant les textes.
- R2 Do : ouverture propre à chaque page, scène pleine page à l'accueil. Don't : héros moitié/moitié → liste à filets → bloc photo/texte → numéro géant.
- R3 Do : premier écran plein à 1440×900, titre et image chevauchés. Don't : zone vide > 200 px.
- R4 Do : h1 ≥ 88 px, 4 à 8 mots « quoi + où ». Don't : copier le logo.
- R5 Do : meilleure photo au plus grand emplacement, srcset. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros accueil = terrasse face au Théâtre (04).
- R7 : sans objet (photos de plats et du lieu disponibles).
- R8 Do : deux voix, texte ≥ 15 px, prix jamais plus grand que le nom du plat.
- R9 Do : 3 fonds au plus, alternance, grain brique. Don't : filets systématiques entre sections.
- R10 : phase 2 (entrée, révélation, signature, transition de page).
- R11 Do : carte de 64 lignes → familles repliables, filtre, sélection illustrée, index collant (y compris mobile). Don't : column-count sur la carte.
- R12 Do : chaque prix sur la ligne du plat.
- R13 Do : 4 plats nommés avec prix sur l'accueil.
- R14 Do : ne rien affirmer d'inconnu (menu des fêtes non affiché : dates inconnues). Une donnée incertaine qui reste affichée porte sa réserve en clair (« à confirmer » : ardoise des moules, desserts vus en photo ; révision 1, F1-3 et F2-2). Don't : effacer la réserve.
- R15 Do : horaires identiques tous les jours → une phrase ; développés sur Infos seulement, pied en une ligne.
- R16 Do : bouton plein brique « Réserver une table » (Zenchef) ; numéro en très grand une seule fois (Infos). En-tête sticky avec le logo réel.
- R17 Do : héros mobile composé à part (object-position explicite).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, AVIF/WebP.
- R20 : relecture visuelle en phase 3.
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position explicites ; pas de overflow-x masqué sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le h1 dit « quoi + où » ; le logo réel porte déjà le nom |
| O2 Héros photo | **retenu** | 04 (qualité 5) sur ≥ 55 % de la largeur à côté d'un panneau brique, bord en couronne |
| O3 Photo pleine largeur | écarté | aucune photo ≥ 2160 px ; 07 est affichée à 1280 px max en bande large |
| O4 Bandeau de chiffres | écarté | peu de chiffres réels non décoratifs ; O5 suffit |
| O5 Note en clair | **retenu** | Google 4,0/5, 577 avis (donnees.json) dans le premier écran |
| O6 Grille de tarifs | **retenu** | vin du patron à prix fixes (5, 9, 17, 24 €) sur la carte |
| O7 Plats en affiche | **retenu** | moules jumbo, boulettes, Royal Burger, vol-au-vent sur l'accueil |
| O8 Horaires en image | écarté | horaires identiques tous les jours : une phrase |
| O9 Contraste d'échelle | **retenu** | page « La place » : « 13 » et titres éditoriaux |
| O10 Côte à côte | écarté | pas d'histoire réelle à développer |
| O11 Une section par espace | écarté | seule la terrasse est photographiée |
| O12 Index de carte enrichi | **retenu** | 14 familles, repère couronne |

## Révision 1

Section « Sceau » de La place et plan SVG d'Infos retirés (F2-3, F2-5) : trois faits en liste, bande de bières sur fond brique entre crénelages, photo de terrasse à la place du plan.

- En-tête sous 390 px (révision 2) : le repère couronne de la page active devient un soulignement, pour que les trois liens tiennent sans défiler.
