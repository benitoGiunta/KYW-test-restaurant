---
name: Gecko Thai Kitchen · raw-skills
colors:
  primary: "#EF5C0C"
  on-primary: "#1D1D1B"
  ink: "#1D1D1B"
  riz: "#F4EBDD"
  bois: "#211A14"
  on-bois: "#F4EBDD"
  natte: "#B8935A"
typography:
  affiche:
    fontFamily: Kalam
    fontWeight: 700
    fontSize: 7rem
    lineHeight: 0.9
  titre:
    fontFamily: Kalam
    fontWeight: 700
    fontSize: 3rem
    lineHeight: 1
  corps:
    fontFamily: Source Serif 4
    fontWeight: 400
    fontSize: 1.125rem
    lineHeight: 1.55
  nom-plat:
    fontFamily: Source Serif 4
    fontWeight: 600
    fontSize: 1.1875rem
  petit:
    fontFamily: Source Serif 4
    fontWeight: 400
    fontSize: 0.9375rem
rounded:
  none: 0px
spacing:
  gouttiere: 24px
  section: 112px
components:
  carre:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  bouton:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
---
# DESIGN.md · Gecko Thai Kitchen (raw-skills)

## Overview
Concept : « Deux carrés orange, deux villes : le Gecko se commande par son numéro. » L'objet directeur est le logo carré orange à blason de ville (`photos/14-logo-grez-doiceau.jpg`, `15-logo-namur.jpg`). La natte de bambou des photos (01, 03, 08) est la matière.

## Implementation principles
- Typographie : voix d'affiche Kalam 700 (main au pinceau, écho du « gecko » du logo) ; voix de lecture Source Serif 4 400/600 (écho des capitales à empattements « GREZ-DOICEAU »). Aucun texte de contenu sous 15 px. 5 niveaux : affiche, titre, nom-plat, corps, petit.
- Couleur : texte noir sur orange (5,1:1), jamais de blanc sur orange. Riz pour lire, bois pour la matière, orange pour le carré et l'action.
- Espacement : angles vifs partout (un carré n'a pas d'arrondi), cadre noir 4 px comme le logo.
- Imagerie : photos de plats ≤ 533 px affichés (800 / 1,5), toujours en couleur, serrées ; portraits sépia gardés sépia et petits.
- Hiérarchie : un seul effet > 100 px par page, un seul CTA plein orange par écran.

## Colors (R9)
| Rôle | Valeur | Tiré de |
|---|---|---|
| Accent / carré | #EF5C0C | fond du logo, `14-logo-grez-doiceau.jpg` |
| Encre | #1D1D1B | lettrage et cadre du logo, `15-logo-namur.jpg` |
| Riz (fond clair) | #F4EBDD | bois clair du fond du site actuel, `site-actuel/desktop-haut.png` |
| Bois (fond sombre) | #211A14 | fond de `05-curry-scampis.jpg` |
| Natte (matière) | #B8935A | lattes de `08-curry-jaune-basilic.jpg`, `01-entree-rouleaux-printemps.jpg` |
Fonds de section : riz, orange, bois (3). Accent : orange (1).

## Typography (R8)
Kalam 700 (18 Ko) + Source Serif 4 400 et 600 (13 + 14 Ko), sous-ensembles latin, woff2 auto-hébergés, 45 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Carré** (`.carre`) | carré orange cadré de noir 4 px, fond de titre et de scène ; angle réservé au blason | accueil (scène), carte (ouverture), esprit (citation), adresses (horaires), 404 |
| **Blason** (`Blason.astro`) | château (Namur) ou cavalier (Grez-Doiceau) recadré du logo réel, dans l'angle d'un carré | accueil, carte (Namur/Grez), adresses, esprit (équipes) |
| **Diptyque** (`.diptyque`) | deux carrés côte à côte, Grez-Doiceau / Namur, comme l'accueil du site actuel | accueil, adresses, carte (choix de la carte), esprit (équipes) |
| **Ticket** (`Ticket.astro`) | numéro de plat au pinceau dans un petit carré orange | accueil, carte, esprit (Gecko's Mix) |
| **Natte** (`.natte`) | lattes de bambou en CSS (dégradés répétés) en fond sombre ou en séparateur dessiné | toutes les pages (bande de valeurs, séparateurs de familles, pied) |
| **Logo** | le carré orange réel en tête, visible en entier | toutes |

## Table photo → emplacement (R5, R6, design-imagery-photography)
Inventaire par script (PIL, hors dépôt) : toutes les photos de plats font 800 × 640 (ou 800 × 533, 640 × 800). Classement : q5 = 08, 02, 03, 06, 07 ; q4 = 01, 04, 05, 09, 10 ; q3 = 11, 12 ; q2 = 13.
| Photo | Emplacement | Affichage max |
|---|---|---|
| 08 curry basilic (q5) | héros accueil (plus grand emplacement), point focal centre-gauche | 533 px |
| 04 soupe bol noir | héros carte | 533 px |
| 06 soupe coco bol bleu | héros esprit | 533 px |
| 07 sauté scampis, 02 samosas, 09 sauté œuf | tickets de l'accueil (Pad Thai / Gecko's Mix / Pad Kapow) — photo indicative de la famille | 360 px |
| 03 brochettes saté, 05 curry scampis, 10 raviolis | signatures de la carte (33, 53, 15) | 320 px |
| 01 rouleaux | carte, entrées (31) | 320 px |
| 11, 12 équipes (sépia) | esprit, petit format, traitement sépia conservé | 300 px |
| 14, 15 logos | en-tête, diptyque, blasons recadrés | 96–240 px |
| 13 stand traiteur | **écartée** : qualité 2, filtre vignette, floue en grand |
Ratios : 1:1 (carré, tous les plats recadrés serrés), 4:5 (héros), 3:2 (équipes). Un héros par page, jamais le même. Traitement commun : recadrage serré carré, légère saturation conservée, aucun filet.
R7 : sans objet (photos de plats présentes) ; aucune photo de lieu : le lieu est dit par les carrés et le plan stylisé.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : carré, blason, diptyque, ticket et natte sur chaque page. Don't : un site qui resterait valable pour un autre thaï.
- R2 Don't : charpente héros/moitié-moitié/liste/bande numéro. Do : une forme exclusive par page (scène carré, index collant, grande citation, horaires côte à côte).
- R3 Do : premier écran plein à 1440×900, titre et photo superposés. Don't : vide > 200 px.
- R4 Do : h1 Kalam ≥ 88 px, « quoi + où ».
- R5 Do : meilleure photo au plus grand emplacement, ≤ 533 px, srcset natif. Don't : filet autour d'une photo, même héros deux fois.
- R6 Do : le curry (08) en couleur en premier écran.
- R7 Don't : icône SVG agrandie en héros ; au plus 6 pictos.
- R8 Do : deux voix, ≥ 15 px, 5 niveaux, un seul effet > 100 px par page ; prix jamais plus grand que le nom.
- R9 Do : 3 fonds, 1 accent, natte comme matière, changements de section dessinés (crans carrés).
- R10 Do (phase 2) : entrée, révélation, interaction signature, view-transition sur le carré ; reduced-motion.
- R11 Do : 57 lignes → grille régulière + index collant ; 3 niveaux ; rubriques insécables ; « prix TVA comprise » une fois.
- R12 Do : chaque prix sur la ligne de son plat (plats principaux : fourchette sur la ligne + grille par accompagnement en tête de famille).
- R13 Do : 4 plats nommés avec prix sur l'accueil (tickets).
- R14 Don't : statut ouvert/fermé, note non vérifiée (Restaurant Guru, Wanderlog), « 7 tables », « pas de carte ».
- R15 Do : chaque fait à un endroit ; horaires en tableau (les jours diffèrent) sur adresses seulement, une ligne au pied ; fr-BE (11 h 30, 14,50 €).
- R16 Do : CTA plein orange « Commander en ligne » (Grez-Doiceau) ; Namur : appeler ; numéro en très grand une seule fois (adresses) ; en-tête sticky avec le logo réel ; liens externes signalés ; plan stylisé.
- R17 Do : héros mobile composé (marque, image, CTA dans 390×844).
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture composant par composant.
- R21 Don't : glyphes Unicode d'icônes ; flèches en SVG (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position explicites ; pas d'overflow-x sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom « Gecko » est déjà le logo : h1 « quoi + où » au pinceau plutôt qu'une copie du logo (R4) |
| O2 Héros photo à fond perdu | écarté | photos à 800 px : fond perdu impossible sans flou (R5) |
| O3 Photo pleine largeur | écarté | même raison |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels sûrs (note Google « à confirmer ») |
| O5 Note en clair | écarté | aucune note vérifiée |
| O6 Grille des tarifs | **retenu** | prix des plats principaux par accompagnement (7 niveaux, 14,50 à 18,50 €) : grille en tête de famille |
| O7 Plats signatures | **retenu** | tickets numérotés (62, 12, 41, 68) sur l'accueil |
| O8 Horaires en image | **retenu** | horaires irréguliers (mardi soir seul à Grez, dimanche fermé à Namur) : grille jours × services, sans statut |
| O9 Contraste d'échelle | écarté | un seul effet > 100 px par page déjà pris par le carré |
| O10 Côte à côte intérieur | **retenu** | esprit : h1 à gauche, soupe coco à droite |
| O11 Une section par espace | écarté | aucune photo de salle |
| O12 Index de carte enrichi | **retenu** | index collant des 6 familles, marqueur ticket carré |

## Mouvement (phase 2, R10)
- Famille unique : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` ; survols 160-200 ms, entrées 420-600 ms.
- Entrée : carré posé → blason tamponné → photo collée (ombre d'encre) → action. Révélation : « tampon » (soulevé puis pressé, blason/numéro imprimé). Signature : « dites le numéro » sur la carte. Transition de page : h1 partagé (`view-transition-name: titre`).
- Tout sous `html.motion` (prefers-reduced-motion: no-preference) ; aucun contenu masqué sans JS ; aucune boucle.

## Révision 1 (revue passe 1)
- En-tête : signature « gecko » sans ville (recadrage du logo) ; le lien de commande dit « Commander à Grez ».
- Hero bureau : blason au coin haut gauche du carré, coupure « Cuisine thaïe / à emporter ».
- Mobile : barre à deux actions (en ligne Grez, appeler Namur), Namur seule devant sa carte ; sur la carte, l'en-tête défile et l'index passe sur deux rangs.
- Carte : choix Grez / Namur à l'ouverture, tableau de prix unique pour les plats de Namur.
- Adresses : le faux plan est remplacé par un itinéraire dans chaque carte ; section traiteur ajoutée ; ligne « jours fériés ».
