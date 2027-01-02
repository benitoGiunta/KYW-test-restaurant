---
version: alpha
name: L'Eau Vive · le déversoir
description: Site vitrine de L'Eau Vive (Arbre, Profondeville), système tiré du déversoir du moulin.
colors:
  primary: "#8a2e1f"
  on-primary: "#fbf8ef"
  ink: "#141b13"
  mousse: "#2d392b"
  lichen: "#a3a681"
  ecume: "#eeeee2"
  on-ecume: "#1c241b"
typography:
  display:
    fontFamily: Instrument Serif
    fontSize: 6rem
    fontWeight: 400
    lineHeight: 0.92
  headline:
    fontFamily: Instrument Serif
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: Figtree
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontSize: 0.9375rem
    fontWeight: 600
    letterSpacing: 0.08em
rounded:
  none: 0px
spacing:
  gutter: 24px
  marche: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    padding: 16px
---

# L'Eau Vive · le déversoir

## Overview
Concept : « À Arbre, l'eau vive passe sous le moulin par un seuil de pierre ; le site descend ses pages comme l'eau descend les gradins. » Objet directeur : le déversoir en gradins (`data/restaurants/eau-vive-profondeville/photos/06-cascade.jpg`).

### Implementation principles
- Typographie : Instrument Serif (voix d'affiche, haute, fine, proche de l'élégance du logo manuscrit en minuscules) contre Figtree (voix de lecture, grotesque ronde et claire). Échelle à 5 niveaux : 6rem (affiche, une fois par page), 3rem, 1.5rem, 1.0625rem, 0.9375rem.
- Couleur : fonds vert-noir (ink), mousse, écume ; un seul accent, rouge nappe, pour l'action principale.
- Espacement : unité « marche » de 48 px ; les sections se décalent par marches.
- Image : photos de lieu en grand, plats en masques « bief » ; étalonnage commun légèrement désaturé et chaud (filtre CSS `saturate(.92) contrast(1.04)`).
- Hiérarchie : un h1 dominant par page, une action pleine par écran.

## Colors
Palette mesurée sur `06-cascade.jpg` (ink #141b13, mousse #2d392b, lichen #a3a681, écume #dbdbc2 éclaircie en #eeeee2) et sur `21-table-lampe.jpg` (rouge nappe #812d1e, foncé en #8a2e1f pour le contraste). Contrastes : écume sur ink 16,6:1 ; on-primary sur primary 7,9:1 ; on-ecume sur écume 14,9:1 ; lichen sur ink 7,6:1. Trois fonds de section (ink, mousse, écume), un accent.
Matière : la **strie** verticale de la nappe d'eau (et des voilages de la véranda), en `repeating-linear-gradient` fin.

## Typography
Instrument Serif 400 (21 Ko) et Figtree variable 300–900 (20 Ko), woff2 latin auto-hébergés, préchargés ; total 41 Ko (≤ 60 Ko, R19). Prix en Figtree 600, jamais plus grands que le nom du plat.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Gradins** (`.gradins`) | bord de section découpé en 3 marches (clip-path), dessine chaque changement de fond | accueil, carte, maison, infos, 404 |
| **Lame d'eau** (`.lame`) | bande de stries verticales écume sur ink qui porte les h1 | accueil (scène), carte, maison, infos, 404 |
| **Bief** (`.bief`) | masque photo dont le bas descend en gradins | accueil, carte, maison, infos |
| **Niveaux** (`.niveaux`) | contenus chiffrés posés sur des marches montantes (menus, échelle de crue) | accueil, carte, maison |

## Photos (R5, R6, R7)
Classement (qualité index.json + lecture de planche) : 26, 09 (5) > 06, 05, 03, 27, 19, 24, 14, 23, 04, 33, 31 (4) > 29, 34, 35, 07, 02, 15, 17, 22 (3-4).
Ratios : 3:2 (lieu), 4:5 (plats), 16:9 (bandeaux). Affichage max = largeur source / 1,5 (1620 → 1080 px CSS). Un héros par page, jamais deux fois.
| Photo | Emplacement |
|---|---|
| 06-cascade | héros accueil (objet directeur, plein cadre) |
| 26-saint-jacques | accueil, bief produit (plus grand emplacement produit) |
| 09-salle-veranda-2 | accueil, bande « le lieu » |
| 07-terrasse-voile, 17-salon-verre, 14-salle-banquette | accueil, bande « le lieu » |
| 27-saint-jacques-2 | héros carte |
| 31, 33, 34, 35, 29 | carte, vignettes de rubriques |
| 05-batisse-riviere | héros maison |
| 24-equipe-noir-blanc, 23-cuisinier-dressage | maison |
| 22-table-hotes, 19-table-dressee | maison, services |
| 04-aerienne-vallee | héros infos |
| 02-facade-route | infos, accès |
| 03-aerienne-terrasse | 404 |
Écartées : 37 à 40 (Le Comptoir, autre adresse), 01 (doublon de 02, cadre blanc), 10 à 13 (doublons de 09), 16, 18, 20, 21 (doublons d'ambiance), 25 (équipe floue en contre-jour), 28, 30, 32, 36 (portraits 720 px, trop petits pour un grand emplacement).

## Do's and Don'ts (R1 à R22)
- R1 Do : Gradins, Lame d'eau, Bief, Niveaux sur chaque page. Don't : objet seulement en photo.
- R2 Don't : séquence héros/moitié-photo → liste à filets → bloc photo/texte → numéro géant. Do : scène pleine page sur l'accueil, une forme exclusive par page (escalier des menus, grille de carte, échelle de crue, plan stylisé).
- R3 Do : premier écran plein, titre en surimpression sur l'image.
- R4 Do : h1 ≥ 88 px à 1440, « quoi + où ».
- R5 Do : table photo ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : héros accueil = le lieu signature (moulin et déversoir).
- R7 : sans objet (photos suffisantes). Don't : icône SVG primitive agrandie.
- R8 Do : deux voix, texte ≥ 15 px, une seule taille > 100 px par page.
- R9 Do : 3 fonds alternés, strie comme matière, changements dessinés par Gradins.
- R10 (phase 2) : entrée, révélation liée aux gradins, interaction signature, transition de page partagée ; reduced-motion.
- R11 Do : 18 lignes → grille régulière, index collant, rubriques insécables, sans vedette (bloc retiré en révision 1 : photo répétée).
- R12 Do : tous les prix de donnees.json.
- R13 Do : 3 menus et 3 plats chiffrés sur l'accueil.
- R14 Don't : Gault&Millau, année d'ouverture, samedi midi (contradictoires). Do : fermeture annuelle en phrase.
- R15 Do : horaires en tableau sur Infos seulement, pied en une ligne, format fr-BE.
- R16 Do : bouton plein rouge « Réserver », numéro en grand une seule fois (Infos), en-tête sticky avec le nom en texte (le fichier « logo » du dossier est celui d’une autre marque).
- R17 Do : héros mobile composé à part (object-position explicite).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` fait échouer le build.
- R20 (phase 3) : relecture visuelle.
- R21 Don't : glyphes Unicode d'icône ; Do : composant `Fleche.astro` SVG.
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; pas d'overflow-x sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | « L'Eau Vive » se lit mieux en serif d'affiche qu'en grotesque bord à bord ; le h1 dit quoi + où. |
| O2 Héros photo à fond perdu | **retenu** | `06-cascade.jpg` 1620 px, c'est l'objet directeur. |
| O3 Photo pleine largeur à mi-accueil | écarté | la scène pleine page suffit ; éviter deux pleins cadres. |
| O4 Bandeau de chiffres | écarté | pas de note publique ; chiffres contradictoires (1992/1994). |
| O5 Distinctions en clair | **retenu** | 2 étoiles Michelin 2025 sourcées (Michelin, L'Avenir). |
| O6 Grille des tarifs | **retenu** | 3 menus à prix fixes (100, 150, 200 €) : posés sur les Niveaux. |
| O7 Plats signatures | **retenu** | Saint-Jacques, homard, langoustine au feu de bois avec prix. |
| O8 Horaires en image | écarté | fermeture annuelle et samedi midi incertains : tableau simple sans statut. |
| O9 Contraste d'échelle | écarté | réservé au h1. |
| O10 Intérieures côte à côte | écarté | ouvertures composées en surimpression (R3). |
| O11 Une section par espace | **retenu** (réduit) | véranda, terrasse, salon photographiés : bande défilante. |
| O12 Index de carte | écarté | 4 rubriques seulement : index collant simple. |

## Révision 1 (revue passe 1)
- « Réserver » mène à `/infos/#reserver` (téléphone en premier, e-mail, puis lien « Réserver sur eau-vive.be »).
- Mobile (≤ 56rem) : les quatre pages tiennent sans défilement ; la rangée des pages se replie en descendant (`clip-path`, sans décalage) et revient en remontant ou au focus.
- Sur-titre conservé sur le seul héros d'accueil ; h1 d'une seule encre.
- Niveaux : hauteurs resserrées, plus de soulèvement au survol ni de bande d'eau au repos (les cartes ne sont pas cliquables).
