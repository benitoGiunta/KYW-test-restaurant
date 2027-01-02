---
version: alpha
name: La Dolce Vita · l'enseigne en drapeau
description: Système graphique tiré de l'enseigne suspendue de la chaussée de Dinant (photo 02) et du disque aux couverts (logo 99).
colors:
  plaque: "#1b2845"
  creme: "#f6f1e7"
  olive: "#4f4d2c"
  geranium: "#b3261e"
  encre: "#1c1b19"
  filet: "#d9cfbd"
typography:
  affiche:
    fontFamily: Fraunces
    fontSize: 112px
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: -0.01em
  titre:
    fontFamily: Fraunces
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.05
  plat:
    fontFamily: Fraunces
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
  corps:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  enseigne:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.22em
rounded:
  plaque: 14px
  filet: 8px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  plaque:
    backgroundColor: "{colors.plaque}"
    textColor: "{colors.creme}"
    rounded: "{rounded.plaque}"
  bouton-principal:
    backgroundColor: "{colors.geranium}"
    textColor: "{colors.creme}"
    rounded: "{rounded.full}"
  ligne-enseigne:
    textColor: "{colors.creme}"
    typography: "{typography.enseigne}"
---
# DESIGN · La Dolce Vita (Wépion) · raw-skills

## Overview
Concept : « À Wépion, la Dolce Vita s'annonce par une plaque bleu nuit suspendue au-dessus de la chaussée ; le site s'accroche à la même potence. » Objet directeur : l'enseigne en drapeau (`photos/02-facade-enseigne.jpg`) et son disque aux couverts (`photos/99-logo-cream.png`).

Implementation principles :
- Typographie : Fraunces italique 600 (voix d'affiche, rappelle le lettrage minuscule arrondi de l'enseigne) contre Instrument Sans (voix de lecture, et capitales espacées de la ligne « RESTAURANT »). Corps 18 px, mesure ≤ 68 ch.
- Couleur : bleu nuit de la plaque et crème du logo en base, olive du mur de salle en troisième fond, rouge géranium des jardinières pour l'unique accent (boutons).
- Espacement : échelle 8/16/32/64/128 ; les blocs « pendent » sous une potence, donc marges hautes fortes et basses serrées.
- Image : photos en assiette ronde (disque du logo) ou en 3:2 ; jamais de filet autour d'une photo.
- Hiérarchie : un seul effet > 100 px par page, un CTA principal par écran.

## Colors
Source : plaque `#1b2845` et filet crème relevés sur 02 (enseigne) ; crème `#f6f1e7` = pixel du logo 99 (246, 241, 231) ; olive `#4f4d2c` = mur de 04, assombri pour l'AA avec le crème ; géranium `#b3261e` = fleurs des jardinières de 02. Fonds : crème, bleu nuit, olive (3 au plus). Matière : grain léger (SVG turbulence) sur les plaques, comme la tôle peinte.
Contrastes : crème/plaque 13,9:1 ; crème/olive 8,3:1 ; crème/géranium 5,9:1 ; encre/crème 16:1.

## Typography
Deux voix (R8) : affiche Fraunces 600 italique (woff2 latin, 23 Ko) ; lecture Instrument Sans 400/600 (32 Ko). Total 56 Ko ≤ 60 Ko, préchargées. Échelle 5 niveaux : 15 (ligne d'enseigne, étiquettes) / 18 (corps) / 24 (plat) / 56 (titre) / affiche (clamp, une fois par page). Prix en Instrument Sans 600 tabulaires, toujours plus petits que le nom du plat.

## Layout
Grille 12 colonnes, gouttière `clamp(20px, 4vw, 56px)`, largeur max 1320 px. Mobile 390 : une colonne, héros composé à part.

## Shapes
Plaque : rectangle arrondi 14 px, filet crème intérieur à 8 px du bord. Assiette : cercle parfait. Potence : trait 3 px + deux suspentes.

## Motion & Micro-interaction
Phase 2 (skill emil-design-eng ; jetons `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`), tout sous `html.motion` posée par un script inline seulement sans réduction demandée :
- **Entrée (accueil)** : la barre de la potence se trace (scale X 0,06 → 1, 550 ms), les suspentes descendent (+350 ms), la ligne d'enseigne et le h1 pendent (translate −14 px, rotate −3° → +1,2° → 0, 1 s, décalés de 70 ms), accroche et CTA apparaissent (500 ms), l'assiette se pose d'un quart de tour (−32° → 0, 1,1 s). Le h1 et l'image ne passent jamais par l'opacité 0 (LCP intact).
- **Révélation liée à l'objet** : sous le premier écran, chaque `.plaque` pend depuis sa potence (`@keyframes pendre`, 950 ms), chaque `.assiette` se pose (−28°, 800 ms), chaque potence se trace ; `IntersectionObserver` une seule fois, décalage 70 ms par lot, `data-pend` posé par le script (rien de caché sans JS).
- **Signature** : les plaques suspendues (h1 de l'accueil, plaque de titre de la carte, duo de la maison, horaires, 404) se balancent quand on les frôle, dans le sens et selon la vitesse du pointeur, amorties sur 1,5 s autour du point d'accroche (WAAPI `rotate`, `composite: 'add'`, angle réduit pour les plaques larges) ; au doigt, une pichenette au toucher.
- **Transition de page** : `@view-transition { navigation: auto }` ; élément partagé `view-transition-name: titre-page` sur le h1 de chaque page (groupe 560 ms ease-in-out ; l'ancien titre s'efface en 200 ms avant que le nouveau n'apparaisse à 260 ms : jamais deux textes superposés), en-tête `entete` fixe.
- **Survols** : ≥ 2 propriétés sur chaque lien (bouton fond + translation + écart de la flèche ; nav couleur + translation + filet ; disque du logo qui tourne + nom qui glisse ; numéro couleur + translation ; liens soulignés décalage + couleur ; pied décalage + opacité). `:active` 0,97 sur les boutons.
- `prefers-reduced-motion: reduce` : pas de classe `motion`, pas de view transition, aucune transition ni animation.

## Voice & Content Strategy
Phrases courtes, tutoiement exclu, titres propres au lieu (« Ce qu'on commande en entrant », « Deux façons de s'asseoir »). Aucune mention de méthode. Réservation : téléphone seulement.

## Components
Composants de l'objet (R1) :
| Composant | Forme | Pages |
|---|---|---|
| **Potence** (`.potence`) | trait horizontal + 2 suspentes, d'où pendent titres et plaques | accueil (scène), carte (titre), maison (duo), infos (titre), 404 |
| **Plaque** (`.plaque`) | fond bleu nuit, filet crème intérieur, grain | accueil (scène), carte (rubriques et index), maison (duo, devise), infos (horaires), 404 |
| **Assiette** (`.assiette`) | masque circulaire des photos, disque du logo | accueil (héros, signatures, diptyque), carte (sélection), maison (desserts), infos (repère du plan) |
| **Ligne d'enseigne** (`.ligne-enseigne`) | capitales espacées « RESTAURANT · 081 85 54 20 » | toutes les pages (en-tête de section, pied) ; le numéro en très grand une seule fois (infos) |
| **Lien** (`Fleche.astro`) | flèche SVG inline unique pour CTA et liens externes | toutes |

## Photos (R5, R6, R7) · skill `design-imagery-photography`
Direction : lumière naturelle chaude, faible profondeur de champ, bois blond ; traitement commun léger (`filter: saturate(1.05) contrast(1.03)`), aucun duotone. Ratios : 1:1 (assiette), 3:2 (paysage), 4:5 (portrait côte à côte). Un héros par page. Affichage max = largeur source / 1,5.
| Rang | Photo | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 12 pizza margherita | 1600×1194 | 5, produit principal | héros accueil (assiette ≤ 760 px) | 1066 |
| 2 | 02 façade enseigne | 2000×1334 | 5, objet directeur | héros infos | 1333 |
| 3 | 03 néon | 2000×1334 | 5 | pleine largeur accueil (≤ 1333, centré sur crème au-delà) | 1333 |
| 4 | 05 salle ardoise vins | 2000×1334 | 4 | héros maison | 1333 |
| 5 | 04 salle mur olive | 2000×1334 | 5 | diptyque accueil | 1333 |
| 6 | 10 linguine vongole | 2000×1334 | 5 | sélection carte | 1333 |
| 7 | 08 planche antipasti | 2000×1334 | 5 | sélection carte + signature accueil | 1333 |
| 8 | 11 escalope | 2000×1332 | 5 | sélection carte | 1333 |
| 9 | 09 burrata | 2000×1334 | 5 | signature accueil (assiette) | 1333 |
| 10 | 07 terrasse jour | 2000×1500 | 4 | diptyque accueil, rappel infos | 1333 |
| 11 | 13 dolci moelleux | 2000×1125 | 4 | maison, fait maison | 1333 |
| 12 | 14 geste | 607×1080 | 3, petite | maison, vignette ≤ 400 px | 404 |
| — | 01 façade soir | 1920×1080 | 5 | écartée : doublon de 02, l'enseigne y est coupée | — |
| — | 06 chariot ardoise | 2000×1334 | 4 | écartée : doublon de 05 | — |
R7 sans objet (photos de plats et du lieu disponibles).

## Outils raw-skills
Retenus (5) :
- O5 Notes en clair : Google 4,3 et Tripadvisor 4,2 (107 avis) dans donnees.json ; nombre Google incertain, donc omis.
- O7 Plats signatures en affiche : 8 spécialités nommées, dont 5 avec prix à la carte.
- O3 Photo pleine largeur : le néon 03 porte une grande citation d'avis réelle.
- O12 Index de carte enrichi : 86 lignes en 10 familles, marqueur = plaque.
- O8 Horaires en image : horaires irréguliers (mardi fermé, midis variables) → grille de plaques, sans statut calculé (aucune fermeture connue).
Écartés :
- O1 Nom en affiche bord à bord : le nom est porté par le logo et la plaque, pas par une grotesque.
- O2 Héros photo à fond perdu : aucune photo ≥ 1,2 × 1440 px ; le héros est l'assiette.
- O4 Bandeau de chiffres : pas 3 chiffres sûrs (couverts et date d'ouverture incertains).
- O6 Grille de tarifs : pas de formule ni de prix fixe.
- O9 Contraste d'échelle des titres : réservé à un effet par page, déjà pris par la scène.
- O10 Côte à côte : retenu pour la seule page maison (photo 05), pas comme outil de site.
- O11 Une section par espace : deux espaces seulement, traités en diptyque.

## Do's and Don'ts
- R1 Do : potence, plaque, assiette, ligne d'enseigne visibles sur chaque page ; l'enseigne entière sur infos.
- R2 Don't : la charpente « nom géant + moitié photo → filets → photo/texte → numéro géant → pied ». Do : une forme exclusive par page (scène, index filtrable, duo à potence, plan).
- R3 Do : premier écran plein à 1440×900, titre débordant de sa colonne vers l'assiette sans qu'aucun mot ne la touche (révision 2 : « Wépion » se lisait mal sur le liseré ; assiette à 92 % de sa colonne).
- R4 Do : h1 ≥ 88 px à 1440, le plus gros du premier écran, « quoi + où ».
- R5 Do : meilleures photos en grand, affichage ≤ source / 1,5, srcset, pas de filet, aucun héros partagé.
- R6 Do : margherita en couleur dans le premier écran de l'accueil.
- R7 Sans objet ; jamais d'icône primitive agrandie.
- R8 Do : deux voix, texte ≥ 15 px, AA, 5 niveaux, un effet > 100 px par page, prix < nom.
- R9 Do : 3 fonds (crème, bleu nuit, olive), 1 accent géranium, grain sur les plaques, changements de section dessinés.
- R10 Do (phase 2) : entrée, révélation, interaction signature (plaque qui se balance), transition à élément partagé ; reduced-motion.
- R11 Do : carte > 60 lignes : sélection illustrée, index collant, familles repliables, filtre, < 6 000 px mobile.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : ≥ 3 plats nommés avec prix sur l'accueil.
- R14 Don't : statut ouvert/fermé, nombre d'avis Google, année d'ouverture précise, chef nommé en entier.
- R15 Do : horaires complets sur infos, une ligne au pied ; formats fr-BE (12 h, 16,50 €).
- R16 Do : CTA géranium « Réserver par téléphone », numéro géant une fois (infos), en-tête sticky au logo réel, appel propre à chaque page, liens externes signalés.
- R17 Do : héros mobile composé (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composée, favicons, canonical, JSON-LD Restaurant, 404 de marque, polices woff2 ≤ 60 Ko.
- R20 Do : relecture composant par composant en phase 3.
- R21 Don't : aucun glyphe Unicode d'icône ; flèche SVG unique (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque recadrage, aucun débordement, pas d'overflow-x sur html/body.
