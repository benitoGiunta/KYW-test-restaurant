---
name: Monepi Boulangerie · La bouche du four
colors:
  suie: "#1a130e"
  farine: "#f3ead9"
  brique: "#ab3f29"
  braise: "#df613b"
  mie: "#e3c387"
  croute: "#422916"
  on-suie: "#f3ead9"
  on-farine: "#1a130e"
  on-brique: "#f3ead9"
  on-braise: "#1a130e"
typography:
  affiche:
    fontFamily: Bodoni Moda
    fontSize: 128px
    fontWeight: "500"
    lineHeight: "0.92"
    letterSpacing: -0.02em
  titre:
    fontFamily: Bodoni Moda
    fontSize: 56px
    fontWeight: "500"
    lineHeight: "1.02"
  intertitre:
    fontFamily: Bodoni Moda
    fontSize: 30px
    fontWeight: "500"
    lineHeight: "1.15"
  corps:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.6"
  etiquette:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: "600"
    lineHeight: "1.3"
    letterSpacing: 0.14em
rounded:
  bouche: 999px
  pelle: 6px
spacing:
  gouttiere: 24px
  section: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.on-braise}"
    typography: "{typography.etiquette}"
    rounded: "{rounded.pelle}"
  bandeau-brique:
    backgroundColor: "{colors.brique}"
    textColor: "{colors.on-brique}"
---

# DESIGN.md : Monepi Boulangerie, « La bouche du four »

## Overview
Concept : chez Monepi, tout passe par la bouche du four à bois breton, alors chaque page s'ouvre et se lit à travers elle. L'objet directeur (bouche en arc + voûte de briques, `08-four-facade.jpg`, `07-voute-four.jpg`, dôme du logo `25-logo.jpg`) devient le système graphique.

## Implementation principles
- Typographie : Bodoni Moda (voix d'affiche) répond aux capitales contrastées « MONEPI » du logo ; Figtree (voix de lecture) répond aux capitales espacées « BOULANGERIE ». Corps 18 px, aucun texte sous 15 px. Échelle à 5 niveaux (affiche, titre, intertitre, corps, étiquette).
- Couleur : 3 fonds (suie, farine, brique) et 1 accent (braise), tous relevés sur les photos. Le texte n'est jamais posé sur la braise sauf en encre suie.
- Espacement : sections de 128 px (72 px au téléphone), gouttière 24 px, colonne de lecture 38 em au plus.
- Image : photos du four et des produits sur noir, traitement commun « fournil » (contraste +6 %, légère chaleur), jamais de filet autour d'une photo ; les produits sur fond noir se posent sur fond suie sans cadre.
- Hiérarchie : un seul objet par écran, un seul effet d'échelle extrême par page.

## Colors (R9)
| Jeton | Valeur | Relevé sur | Rôle |
|---|---|---|---|
| suie | #1a130e | fond de `09-petits-pains-raisins.jpg` | fond des scènes du four, texte sur farine |
| farine | #f3ead9 | blanc cassé du logo `25-logo.jpg` | fond de lecture (carte, infos) |
| brique | #ab3f29 | briques sombres de `07-voute-four.jpg` | fond de bandeau, liens et accents de texte sur farine (5,9:1) |
| braise | #df613b | briques incandescentes de `07-voute-four.jpg` | accent unique : bouton principal (encre suie, 5,8:1), lueur |
| mie | #e3c387 | flamme de `05-four-flammes.jpg` | filets de lueur sur suie, jamais du texte courant |
Contrastes : farine sur suie 15,9:1 ; suie sur braise 5,8:1 ; farine sur brique 5,9:1 ; brique sur farine 5,9:1.
Matière : grain de farine (bruit SVG très léger sur fond farine) et lueur de braise (dégradé radial sur suie).

## Typography (R8)
- Affiche : Bodoni Moda 500 (et italique 500 pour un mot par titre), woff2 latin auto-hébergé.
- Lecture : Figtree 400 / 600.
- Poids total des 4 fichiers : 53,5 Ko (≤ 60 Ko, R19). Préchargement : Bodoni 500 et Figtree 400.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Bouche** (`.bouche`) | masque d'image en arc plein cintre (haut en demi-cercle, bas droit), comme la bouche de `08-four-facade.jpg` et le dôme du logo | accueil (scène), carte (pain vedette), four et moulin (portrait de l'enfournement), infos (plan d'accès), 404 |
| **Rang de briques** (`.briques`) | changement de section dessiné : bande de briques appareillées en quinconce (joints mortier), bord supérieur en arc pour les scènes du four | toutes les pages, à chaque passage suie ↔ farine |
| **Voûte** (`.voute`) | anneaux concentriques en arc derrière un titre, comme les rangs de briques de la voûte `07-voute-four.jpg` | accueil (h1), carte (h1), four et moulin (frise), infos (h1), 404 |
| **Pelle** (`.pelle`) | étiquette de prix / repère : palette arrondie prolongée d'un manche fin, comme la pelle à enfourner de `24-enfournement.jpg` | carte (prix vedettes et index), accueil (trois pains), infos (horaires) |
| **Lueur** (`.lueur`) | dégradé radial braise → suie qui éclaire le bas des scènes sombres | accueil, four et moulin, 404 |

## Photos : direction et table (R5, R6, R7)
Skill `design-imagery-photography`. Inventaire par script hors dépôt (`photos/index.json` + planche-contact du scratchpad). Classement : qualité 5 = 01, 05, 06 ; 4 = toutes les autres.
Ratios fixés : **arc 4:5** (bouches), **3:2** (photos natives, pleine largeur), **1:1** (produits sur noir). Un héros par page, jamais deux fois le même.
Affichage maximal = largeur source / 1,5 : photos 1280 px → 853 px ; photos 2400 px → 1600 px.

| Photo | Qualité | Emplacement | Taille max affichée |
|---|---|---|---|
| 01-pains-ronds-sortie-four | 5 | héros accueil, dans la bouche (produit en couleur, R6) | 760 px |
| 05-four-flammes (2400) | 5 | photo pleine largeur à mi-accueil (O3) | 1440 px |
| 06-four-flammes-large (2400) | 5 | héros four et moulin (fond de scène) | 1440 px |
| 16-pains-ronds | 4 | carte : pain vedette dans la bouche | 640 px |
| 17-pains-rustiques, 14-pains-graines, 18-pains-chocolat, 13-baguette-ficelle, 15-pain-seigle | 4 | carte : signatures avec photo, 1:1 sur suie | 420 px |
| 09-petits-pains-raisins | 4 | accueil : viennoiserie (trois pains) | 420 px |
| 20-petrissage, 03-faconnage, 24-enfournement | 4 | four et moulin : la fournée en trois gestes | 560 px |
| 22-boulanger-four | 4 | four et moulin : bouche portrait (identité non nommée, alt neutre) | 560 px |
| 08-four-facade | 4 | infos : héros, bouche entière (objet visible en entier) | 760 px |
| 07-voute-four | 4 | 404 : fond de voûte | 853 px |
| 02-mie-croute | 4 | accueil : section moulin (matière) | 760 px |
Écartées : 04 (doublon de 01, moins net), 10 et 11 (viennoiseries non nommées avec certitude dans la carte), 19 (tarte aux fraises : aucune pâtisserie à la carte de donnees.json), 21 et 23 (pains de mie : produit absent de la carte), 25 (logo, sert d'en-tête).
R7 : sans objet, les photos du lieu et des produits existent.

## Do's and Don'ts (R1 à R20)
- R1 Do : bouche, rangs de briques, voûte, pelle et lueur sur chaque page. Don't : un objet seulement en photo.
- R2 Do : ouverture propre à chaque page, scène pleine page « bouche » sur l'accueil, forme exclusive par page (voir PLAN-SECTIONS.md). Don't : héros nom géant + moitié photo, liste à filets, bande au numéro géant.
- R3 Do : premier écran plein à 1440×900, titre et bouche en chevauchement. Don't : vide de plus de 200 px dans une colonne.
- R4 Do : h1 ≥ 88 px à 1440, « quoi + où ». Don't : copie du logo.
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native. Don't : filet autour d'une photo ; même héros sur deux pages.
- R6 Do : pains en couleur dans le premier écran de l'accueil.
- R7 Do : stratégie photo (sans objet ici). Don't : pictos SVG primitifs agrandis.
- R8 Do : Bodoni + Figtree, 5 niveaux, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- R9 Do : suie / farine / brique + braise, alternance, grain de farine. Don't : filet systématique entre sections.
- R10 Do : entrée « la bouche s'ouvre » (clip-path par le bas 900 ms, voûte qui s'allume, texte qui monte en 80/180/330/400 ms), révélation « chauffe » au défilement (chaque bouche sous le pli passe de la braise sombre à la pleine lumière, une fois), interaction signature « enfourner » (au survol d'un pain la pelle avance : palette braise, manche allongé) + braise qui suit la souris dans la scène d'accueil, transition entre documents (`@view-transition`) avec éléments partagés `titre` (h1) et `bouche` (image de tête) 560 ms, sortie puis entrée sans superposition ; survols à 2 propriétés dont une de forme sur les 77 liens. Don't : boucle infinie, `ease-in`, `scale(0)`. Tout coupé sous reduced motion (classe `motion` absente, `@view-transition` dans `no-preference`).
- R11 Do : 29 produits → grille régulière + navigation collante, 3 niveaux (vedette, signatures avec photo, reste), rubriques insécables. Don't : column-count sur la carte.
- R12 Do : tous les prix de donnees.json sur la ligne de leur produit.
- R13 Do : l'accueil nomme au moins 3 pains réels avec prix.
- R14 Do : horaires connus seulement (vendredi 9 h à 18 h), phrase client pour le reste ; aucune année de four. Don't : « à confirmer » visible, statut ouvert/fermé.
- R15 Do : chaque fait développé à un seul endroit ; horaires en phrase ; frise de 4 dates réelles. Don't : répéter l'histoire sur l'accueil.
- R16 Do : action principale « Appeler pour commander » en braise ; numéro en très grand une seule fois (page infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; plan stylisé sur infos ; pied complet.
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og 1200×630 composée, favicon, apple-touch-icon, canonical, JSON-LD Bakery, 404 de marque, polices ≤ 60 Ko ; contrôle par `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.

## Outils raw-skills
Retenus (5) :
- **O2 Héros photo** (adapté) : la meilleure photo produit (01) dans la bouche du four, sur fond suie de la même couleur que le fond de la photo ; la photo est le produit principal (R6).
- **O3 Photo pleine largeur à mi-accueil** : `05-four-flammes.jpg` fait 2400 px, assez large pour 1440 ; légende d'un fait réel (fagots séchés deux ans au plus).
- **O7 Plats signatures en affiche** : trois pains réels au levain avec leur prix, posés chacun sur une pelle.
- **O10 Pages intérieures en côte à côte** : la page four et moulin ouvre sur le titre à gauche et la voûte en flammes (06) jusqu'au bord droit.
- **O12 Index de carte enrichi** : 5 familles, index collant (aussi en mobile) marqué d'une petite bouche en arc pour la famille courante.
Écartés :
- O1 Nom en affiche : « Monepi » est court mais le h1 doit dire quoi + où ; le nom est porté par le logo.
- O4 Bandeau de chiffres réels : les seuls chiffres sûrs (1992, 1996) vont à la frise ; pas de chiffre décoratif.
- O5 Note et distinctions : aucune note publique fiable (null dans donnees.json).
- O6 Grille complète des tarifs : pas de formule ni prix fixe ; la carte suffit.
- O8 Horaires en image : un seul jour connu, une phrase suffit (R14, R15).
- O9 Contraste d'échelle des titres de section : déjà porté par la voûte et le h1, éviterait la règle « un effet extrême par page ».
- O11 Une section par espace : aucun espace photographié hors fournil (pas de boutique, pas de salle).

## Mouvement (phase 2, skills Emil Kowalski)
- Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées, survols de forme), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (morph de la transition) ; survols de couleur en `ease` ; aucune courbe inventée.
- Une entrée par conteneur (choreograph) : la bouche s'ouvre, le texte monte en décalages variés par importance ; le bouton est cliquable dès qu'il est visible.
- Garde : `html.motion` posé par un script en tête seulement hors reduced motion ; sans JS tout est visible. Arrivée par transition (`pagereveal` + `viewTransition`) : classe `vt`, l'entrée cède la place à l'élément partagé.
- États : `aria-current` sur la page (en-tête) et sur la famille lue (index de la carte, petite bouche pleine + filet braise, défilement horizontal de l'index qui suit) ; `:focus-visible` = survol ; `:active` à `scale(.97)`.

## Révision 1 (30/12/2026)
- En-tête sous 40rem : les trois liens passent sur une seconde ligne (pas de menu caché) ; `.index` de la carte se colle à 6,35rem.
- Héros entre 60 et 110rem : le titre reste dans la colonne de gauche, il ne passe plus sur la photo.
- Les quatre farines sont une liste compacte à filets, plus des « sacs » en arc.
- La photo 12-gaufres n'est plus utilisée (elle se lisait comme liée au sans gluten).
