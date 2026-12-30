---
name: Pizzeria Roma, l'arcade du Colisée
colors:
  primary: "#231f20"
  secondary: "#f3eee6"
  tertiary: "#b58545"
  neutral: "#6d6967"
  on-primary: "#f3eee6"
  on-secondary: "#231f20"
  on-tertiary: "#231f20"
typography:
  display:
    fontFamily: Jost
    fontWeight: 300
    fontSize: 7rem
    lineHeight: 0.92
  headline:
    fontFamily: Jost
    fontWeight: 400
    fontSize: 3rem
    lineHeight: 1
  label:
    fontFamily: Jost
    fontWeight: 500
    fontSize: 0.875rem
    letterSpacing: 0.32em
  body:
    fontFamily: Source Serif 4
    fontWeight: 400
    fontSize: 1.125rem
    lineHeight: 1.55
rounded:
  arche: 999px
  none: 0px
spacing:
  pilier: 1.5rem
  travee: 6rem
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.none}"
  corniche:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.tertiary}"
---

# DESIGN.md : Pizzeria Roma (raw-skills)

## Overview
Concept : « Depuis 2003, la pizzeria qui a pris le Colisée pour enseigne sert le centre de Namur ; chaque page s'ouvre sous ses arcades. » Objet directeur : la gravure du Colisée du logo (`data/restaurants/pizzeria-roma/photos/01-logo.jpg`).

## Implementation principles
1. L'arche en plein cintre est la seule forme courbe du site ; tout le reste est à angles vifs (piliers).
2. Le noir du logo porte les ouvertures de page et la corniche ; la pierre claire porte la lecture.
3. L'ocre est réservé à l'action (bouton Commander) et aux étiquettes en capitales espacées sur fond noir.
4. Chaque photo passe par un composant (Arcade ou cadre droit) et reçoit le même traitement.
5. Aucun fait hors de `donnees.json` ; une donnée absente est omise.

## Colors (R9)
| Rôle | Valeur | Tiré de |
|---|---|---|
| Fond sombre (ouvertures, corniche, pied) | #231f20 | fond du logo, `photos/01-logo.jpg` (couleur dominante mesurée) |
| Fond clair (lecture) | #f3eee6 | gravure blanche du logo, réchauffée vers la pierre |
| Fond pierre (bandeau livraison, carte) | #e4ddd2 | pierre du Colisée, clair du granit |
| Accent | #b58545 | « PIZZERIA » du logo (médiane mesurée), texte noir dessus (5,9:1) |
| Gris granit (filets, matière) | #6d6967 | plan de travail, `photos/02-pizza-capricciosa.jpg` (médiane mesurée) |

Trois fonds de section au plus (noir, pierre claire, pierre). Matière : grain de granit en SVG `feTurbulence` à faible opacité sur les fonds noirs.

## Typography (R8)
- Voix d'affiche : **Jost** (variable 300 à 600), géométrique fine comme « ROMA » du logo ; capitales espacées 0,32 em pour les étiquettes, comme « PIZZERIA ».
- Voix de lecture : **Source Serif 4** 400, serif romain qui contraste avec la géométrique.
- Échelle (5 niveaux) : affiche clamp(3.5rem, 9vw, 8.5rem) une fois par page ; titre 2,25 à 3,5 rem ; sous-titre 1,5 rem ; corps 1,125 rem ; étiquette 0,875 rem capitales (seul texte sous 15 px autorisé : étiquettes non-contenu, 14 px).
- Polices auto-hébergées woff2 (Jost 22,4 Ko + Source Serif 21,2 Ko = 43,6 Ko), préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Arcade** | masque d'image en plein cintre (`border-radius: 50% 50% 0 0 / X`), photo et étiquette dessous | accueil (scène, plats), carte (sélection), maison (héros, trois âges), infos (photo camionnettes en arche large) |
| **Gradins** | frise d'arches répétées (masque CSS radial), séparateur dessiné entre sections, rappel des étages du Colisée | toutes les pages, au changement de fond |
| **Corniche** | bande noire, titre en capitales espacées ocre et filet fin, fond de titre de rubrique | carte (rubriques), infos (horaires), maison, pied |
| **Anneau** | ellipse de l'arène : cercles en proportion réelle 33 / 50 cm sur l'accueil, anneaux des zones de livraison sur infos | accueil, infos |

## Photos (R5, R6, R7) : skill design-imagery-photography
Classement (qualité index.json + examen) et emplacements. Affichage max = largeur source / 1,5.
| Rang | Photo | Source | Max affiché | Emplacement |
|---|---|---|---|---|
| 1 | 04-carpaccio | 1536×2048 | 1024 px | carte : sélection illustrée, grande arche |
| 2 | 09-plat-valdostana | 1200×1328 | 800 px | maison : héros en arche |
| 3 | 02-pizza-capricciosa | 768×1024 | 512 px | **accueil : héros dans l'arche centrale** (R6, produit principal) |
| 4 | 06-ravioles-truffe | 870×611 | 580 px | carte : sélection (pâtes) ; accueil : plat nommé |
| 5 | 08-tagliere-charcuterie | 722×642 | 481 px | accueil : arcade de plat |
| 6 | 03-camionnettes-livraison | 1661×667 | 1107 px | infos : héros en arche surbaissée (livraison) |
| 7 | 05-comptoir-pizzas | 882×642 | 588 px | maison : préparation maison |
| 8 | 10-pizza-garnie | 640×361 | 426 px | carte : sélection (pizzas) |
| 9 | 11-salle-mosaique | 1125×969 | 750 px | maison : la salle, petit format recadré sur une vue |
| — | 07-salle-entree | 592×642 | écartée | très penchée, qualité 2 |
| — | 01-logo | 540×196 | 360 px | en-tête (objet entier) |

Ratios : arche portrait 3:4, arche paysage 16:9, carré 1:1. Un héros par page, jamais deux fois le même. Traitement commun : `filter: contrast(1.05) saturate(1.05)` + léger voile chaud, aucune bordure. Stratégie R7 sans objet : il existe des photos de plats.

## Do's and Don'ts (R1 à R22)
- R1 Do : Arcade, Gradins, Corniche, Anneau sur chaque page ; logo entier en en-tête. Don't : site interchangeable.
- R2 Don't : charpente « héros nom géant + moitié photo → liste à filets → photo/texte → numéro géant → pied colonnes ». Do : une ouverture propre par page, une forme exclusive par page (voir PLAN-SECTIONS.md), scène pleine page sur l'accueil, au plus 2 photo/texte par page, jamais 2 de suite.
- R3 Do : premier écran plein à 1440×900, titre et image superposés.
- R4 Do : h1 ≥ 88 px à 1440, « quoi + où ».
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : pizza en couleur dans le premier écran de l'accueil.
- R7 Don't : icône SVG primitive agrandie ; ≤ 6 pictos.
- R8 Do : Jost + Source Serif, ≥ 15 px pour le contenu, un seul effet > 100 px par page, prix jamais plus grand que le nom.
- R9 Do : 3 fonds max, 1 accent, ≥ 2 changements de fond sur l'accueil, grain de granit.
- R10 Do : entrée, révélation liée aux arches, interaction signature, transition de page à élément partagé, survols à 2 propriétés, coupés sous reduced-motion (détail ci-dessous, section « Mouvement »).
- R11 Do : carte > 60 lignes : familles repliables, filtre, sélection illustrée en tête, index collant en mobile, < 6 000 px mobile à l'ouverture ; 3 niveaux ; rubriques insécables ; casse et ponctuation normalisées.
- R12 Do : tous les prix sur la ligne de leur plat (33 cm et maxi 50 cm).
- R13 Do : ≥ 3 plats nommés avec prix sur l'accueil.
- R14 Don't : statut ouvert/fermé, dates de nouveauté expirées, notes « à confirmer ».
- R15 Do : horaires complets sur infos seulement, une ligne dans le pied ; format fr-BE.
- R16 Do : bouton plein ocre « Commander », un par écran ; numéro en très grand une seule fois (infos) ; en-tête sticky avec logo réel ; CTA collant mobile ; liens externes signalés ; plan stylisé sur infos ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og complet + og:image 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes Unicode d'icône ; flèches en SVG inline (composant `Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée ; aucun overflow-x masqué sur html/body.

## Outils raw-skills
Retenus (5) :
- **O7 Plats signatures en affiche** : 94 plats dont 2 nouveautés et des pizzas « Roma » et « Colosseo » qui font écho à l'objet ; liste de grand corps sur l'accueil.
- **O8 Horaires en image** : horaires irréguliers (midi en semaine, soir seul le samedi, dimanche fermé) ; grille jours × services sur infos, sans statut calculé (pas de jours fériés dans les données).
- **O12 Index de carte enrichi** : carte longue à 7 familles ; index en arcades collant.
- **O9 Contraste d'échelle des titres** : direction typographique géométrique fine, titres de section ≥ 80 px une fois par page.
- **O11 Une section par espace (adapté)** : sur place, livraison, à emporter sont les trois « espaces » réels du lieu (site actuel), traités en trois arches sur la page maison.

Écartés :
- O1 Nom en affiche bord à bord : le logo dit déjà « ROMA » ; le h1 dit « quoi + où ».
- O2 Héros photo à fond perdu : aucune photo assez large (02 fait 768 px).
- O3 Photo pleine largeur : aucune photo de salle nette ni assez large.
- O4 Bandeau de chiffres : seuls « 2003 », « 33/50 cm », « dès 2 plats » sont sûrs ; traités dans l'Anneau, pas en bandeau.
- O5 Note et distinctions : notes non affichées par le site (null dans donnees.json), aucune distinction.
- O6 Grille des tarifs : pas de formule ni de prix fixe.
- O10 Pages intérieures côte à côte : remplacé par l'arche qui porte le titre.

## Mouvement (R10, phase 2) : skills Emil Kowalski (emil-design-eng, choreograph)
Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (morph de page). Jamais `ease-in`, jamais `scale(0)`, propriétés nommées dans chaque transition. Tout est armé par `html.motion` (posée dans le `<head>` seulement sans reduced-motion, retirée à 2,5 s si le module ne s'exécute pas) : sans JS ni en reduced-motion, tout est peint d'emblée.

| Élément | Rôle | Départ | Durée | Mouvement |
|---|---|---|---|---|
| Arche de tête (toutes pages) | meneur | 0 | 950 ms | se construit de la base à la clé de voûte (`clip-path: inset(100% 0 0 0)` → 0), photo 1,12 → 1 en 1 250 ms |
| Galeries du haut / du bas (accueil) | décor | 0 | 1 100 ms | frises d'arches qui glissent en sens contraire (`background-position`), fondu |
| Étiquette | décor | 0 | 400 ms | fondu sur place |
| h1 | meneur | 120 ms | 700 ms | fondu + montée 24 px |
| Chapeau, actions | appui | 260 / 340 ms | 500 ms | fondu + montée 8 px |

- Révélation au défilement : chaque arche (Arcade, portes de la maison, anneaux de livraison) monte du sol une fois (IntersectionObserver), écarts décroissants 0 / 90 / 160 / 210 ms entre arches entrées ensemble ; l'arène de l'accueil : anneau 50 cm en fondu, disque 33 cm qui « tombe » dans l'arène.
- Interaction signature : « Mettre une autre pizza dans l'arène » : 6 boutons-arches (Margherita + les pizzas à l'affiche ayant les deux prix) ; le disque 33 cm se pose (0,94 → 1, 420 ms), prix et nom montent (300 ms) ; annonce `aria-live`. Sans JS : la Margherita reste affichée, boutons cachés.
- Transition de page : `@view-transition { navigation: auto }` (sous `no-preference`), éléments partagés `arche` (arche de tête, 404 comprise) et `titre` (h1), en-tête et barre mobile figés ; groupes 560 ms ease-in-out ; ancien titre éteint en 180 ms avant l'apparition du nouveau (240 ms → 540 ms) : aucune superposition de deux textes ; racine : sortie 200 ms, entrée 340 ms à 160 ms. Sur une navigation avec transition (`pagereveal` → `html.vt`), la séquence d'entrée ne se rejoue pas.
- Survols (forme + couleur) : boutons pleins qui se cintrent en arche (rayon haut 1,6 rem) et montent de 2 px ; liens soulignés (écart du soulignement + couleur + flèche décalée) ; navigation (filet qui se dessine + couleur, 3 px sur la page courante) ; logo (montée + opacité) ; index en arcades (fond + montée) ; sélection de la carte (montée, zoom, légende espacée) ; numéro (interlettrage + couleur) ; bouton Menu (fond + rayon d'arche). Pied KYW intact.
- Retirés : aucun défilement fluide, aucune boucle, pas d'échelonnement des 94 plats (liste à haute fréquence), pas d'animation sur les rubriques repliables.

## Révision 1 (REVUE-1)
- Accueil : le titre ne recouvre plus la photo d'ouverture (pizza entière, surtitre lisible) ; arche et titre bornés par la hauteur d'écran.
- « À l'affiche » : photos 05 et 10 (pizzas) à la place de 08 et 06, empilées en bureau.
- Carte : vignette carpaccio (04) retirée, aucune salade au carpaccio à la carte ; deux vignettes.
