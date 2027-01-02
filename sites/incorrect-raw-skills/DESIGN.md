---
version: alpha
name: INCORRECT raw-skills
description: Le R retourné de l'enseigne devient le système graphique.
colors:
  primary: "#1f271d"
  secondary: "#f1ebdf"
  tertiary: "#d9822b"
  neutral: "#f1ebdf"
  on-primary: "#f1ebdf"
  on-tertiary: "#1f271d"
typography:
  display:
    fontFamily: Big Shoulders Display
    fontSize: 12rem
    fontWeight: 800
    lineHeight: 0.86
  headline:
    fontFamily: Big Shoulders Display
    fontSize: 4.5rem
    fontWeight: 800
    lineHeight: 0.92
  title:
    fontFamily: Big Shoulders Display
    fontSize: 1.75rem
    fontWeight: 800
  body-md:
    fontFamily: IBM Plex Mono
    fontSize: 1.0625rem
    lineHeight: 1.6
  label:
    fontFamily: IBM Plex Mono
    fontSize: 0.9375rem
    fontWeight: 600
rounded:
  none: 0px
spacing:
  sm: 8px
  md: 16px
  lg: 48px
  xl: 120px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.none}"
  plaque:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
---

# DESIGN — INCORЯECT, « le R retourné de l'enseigne »

## Overview
Concept (R1) : même l'enseigne de la rue Haute Marcelle a une lettre à l'envers ; le site retourne ce qui devrait être droit. Objet directeur : le Я du logo (`photos/06-logo.svg`) peint sur la vitrine (`photos/11-facade-terrasse.jpg`).

## Implementation principles
- **Typographie** : voix d'affiche Big Shoulders Display 800 (condensée, taillée comme le lettrage du logo) ; voix de lecture IBM Plex Mono 400/600 (le mono du site actuel, mais en casse normale, 17 px, interligne 1,6). Échelle 5 niveaux : affiche clamp(5.5rem → 12rem), titre 4,5 rem, sous-titre 1,75 rem, corps 1,0625 rem, étiquette 0,9375 rem.
- **Couleur** : vert nuit `#1f271d` (fond du site actuel, `site-actuel/desktop-haut.png`, et châssis de la vitrine `11`), papier `#f1ebdf` (cadres et murs blancs, `09`, `01`), accent ambre `#d9822b` (croûte, `02`/`03`). Ambre = fonds et texte sur vert nuit uniquement, jamais texte sur papier (2,4:1).
- **Espacement** : sections en `padding-block: clamp(4rem, 10vw, 8rem)`, gouttière `clamp(1.25rem, 4vw, 3rem)`, conteneur 84 rem.
- **Image** : 3 ratios seulement, 16:10 (grands formats), 2:3 (portraits 410 px), 7:6 (polaroïds) ; coupe diagonale « jambe » sur un coin ; traitement commun des petites photos : contraste +6 %, léger grain CSS.
- **Hiérarchie** : un seul élément > 100 px par page (le h1), prix toujours au corps du nom, jamais plus grand.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Lettre retournée** (`.retourne`) | une seule lettre R (ou E) d'un grand titre, `scaleX(-1)`, en ambre ; lue normalement par les lecteurs d'écran | toutes (h1 de chaque page, h2 de section) |
| **Jambe** (`.jambe`) | diagonale de la jambe du Я, tracée de droite à gauche : coupe le coin bas-gauche des photos (`clip-path`) et dessine les changements de section (bord oblique) | toutes |
| **Plaque d'enseigne** (`.plaque`) | bloc vert nuit à lettrage condensé papier, comme l'enseigne de vitrine ; porte les titres de rubrique de la carte et l'adresse | accueil, carte, infos, maison |
| **Marqueur Я** (`.puce`) | petit Я SVG (tracé du logo simplifié) devant les lignes vedettes et dans l'index collant | carte, accueil |

## Direction photo (skill design-imagery-photography, R5–R7)
Inventaire par script (dimensions, `photos/index.json`) ; affichage maximal = largeur / 1,5.
| Rang | Photo | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 03 table pizza verte, bières | 1687×1035 | 5 | héros accueil (scène) | 1125 px |
| 2 | 01 salle, cuisine ouverte | 1687×1035 | 5 | héros maison | 1125 px |
| 3 | 02 pizza au four, gants | 1687×1035 | 4 | héros carte | 1125 px |
| 4 | 09 polaroïd Alex et Estelle | 618×560 | 4 | maison, le duo | 412 px |
| 5 | 08 polaroïd pétrissage | 1032×735 | 4 | accueil, la pâte | 688 px |
| 6 | 12 mains tatouées, pâton | 410×615 | 4 | accueil, la pâte | 273 px |
| 7 | 13 dressage pizza | 410×615 | 4 | carte, pizzas de nous | 273 px |
| 8 | 11 façade, enseigne | 410×615 | 4 | infos (objet entier) | 273 px |
| 9 | 14 chef pétrit | 410×615 | 3 | maison, parcours | 273 px |
| 10 | 10 polaroïd table | 628×547 | 3 | maison, la salle | 418 px |
| — | 15, 16 illustrations au trait | ~200 px | 3 | ponctuation 200 px (accueil, 404) | 200 px |
Écartées : 04, 05 (vignettes 150 px), 07 (logo incrusté ; og:image composée à la place).
Un héros par page, jamais la même photo en héros deux fois.

## Do's and Don'ts (socle R1–R22)
- R1 Do : lettre retournée, jambe, plaque et marqueur Я visibles sur chaque page. Don't : objet réduit à la palette.
- R2 Don't : charpente commune ; Do : scène pleine page à l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : héros accueil plein écran, titre en surimpression sur la photo coupée en jambe.
- R4 Do : h1 accueil « Pizzas au levain pas correctes, à Namur », ≥ 88 px à 1440.
- R5 Do : table ci-dessus ; srcset jusqu'à la largeur native ; pas de filet autour d'une photo.
- R6 Do : héros accueil = pizza en couleur (03).
- R7 N/A (photos disponibles) ; illustrations maison ≤ 200 px, jamais en héros.
- R8 Do : deux voix Big Shoulders / Plex Mono ; rien sous 15 px ; un seul > 100 px par page.
- R9 Do : 3 fonds (vert nuit, papier, ambre) alternés ; matière = grain CSS ; bords de section en jambe.
- R10 Phase 2 (entrée, révélation, interaction Я qui se retourne au survol, view-transition du h1).
- R11 Do : 56 lignes → grille régulière + index collant qui suit la lecture ; 3 niveaux ; rubriques insécables.
- R12 Do : tous les prix de donnees.json sur la ligne du plat.
- R13 Do : 4 plats nommés avec prix à l'accueil.
- R14 Do : horaires : seule la partie concordante (mardi au samedi soir) en phrase ; le midi renvoie à la réservation ; aucun statut ouvert/fermé.
- R15 Do : chaque fait développé à un seul endroit ; formats fr-BE (18 h, 14,50 €).
- R16 Do : CTA plein ambre « Réserver une table » (Barestho) ; numéro en très grand une seule fois (infos) ; en-tête sticky avec le logo réel ; pied restaurant complet.
- R17 Do : héros mobile composé à part (object-position explicite).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composée, favicon, canonical, JSON-LD, 404 de marque ; polices 44 Ko.
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; pas d'`overflow-x` sur html/body.

## Outils raw-skills
Retenus :
- **O2 Héros photo à fond perdu** : 03 fait 1687 px, pizza en couleur ; h1 en surimpression.
- **O5 Note et distinctions en clair** : Google 4,8 (281) et Gault&Millau HIP, Le Fooding sont dans donnees.json.
- **O7 Plats signatures en affiche** : Dwight Schrute, Ananas Montana, Poti Poney, Dead Adèle, noms de plats qui sont déjà des titres rock.
- **O12 Index de carte enrichi** : 11 rubriques, marqueur Я tiré de l'objet.
- **O11 réduit à O10 Pages intérieures en côte à côte** : maison, avec 01 jusqu'au bord.
Écartés :
- O1 Nom en affiche : le logo porte déjà le nom ; le h1 dit quoi + où.
- O3 Photo pleine largeur à mi-accueil : 03 est déjà en héros, les autres grands formats vont aux pages intérieures.
- O4 Bandeau de chiffres : 48 h, 80 %, 4,8 existent, mais O5 suffit et évite le motif.
- O6 Grille des tarifs : pas de formule ni de prix fixe.
- O8 Horaires en image : horaires contradictoires (R14).
- O9 Contraste d'échelle des titres : un seul effet > 100 px par page.

## Révision 1

- En-tête sous 768 px : navigation au-dessus du logo, seule la rangée logo et réservation reste collée (56 px).
- Venir : plus de dessin de plan, un bouton vers la carte en ligne.
- La maison : parcours non numéroté, valeurs en liste à côté du polaroïd, presse sans les annonces du restaurant.
- Hero à partir de 768 px : voile sombre latéral sous le titre.
- Logo : viewBox recadré sur le mot, sans l’adresse incrustée.

## Révision 2

- Hero : le bord de la photo qui traversait le titre est fondu dans le fond (bas sous 768 px et tablette portrait, gauche ailleurs).
- En-tête sous 768 px : il revient entier quand un de ses éléments a le focus.
