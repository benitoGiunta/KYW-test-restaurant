---
version: alpha
name: Le Zorba · contour néon
description: La maison du Zorba dessinée au néon bleu, sur fond nuit, avec la nappe orangée comme matière chaude.
colors:
  primary: "#2452C9"
  secondary: "#8A3A24"
  tertiary: "#8FA8FF"
  neutral: "#F4EDE3"
  nuit: "#121A2E"
  encre: "#1A1D26"
  creme: "#F4EDE3"
  nappe: "#8A3A24"
  neon: "#8FA8FF"
  geranium: "#D8322B"
typography:
  affiche:
    fontFamily: Syncopate
    fontSize: 96px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: 0.02em
  titre:
    fontFamily: Syncopate
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
  corps:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Syncopate
    fontSize: 13px
    fontWeight: 700
    letterSpacing: 0.18em
rounded:
  none: 0px
  sm: 4px
spacing:
  sm: 8px
  md: 24px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: 16px
---

# Le Zorba · DESIGN.md

## Overview
Concept : *la nuit, la maison du Zorba est dessinée au néon bleu ; le site est tracé de la même ligne.* Objet directeur : les tubes néon bleus de la façade (`data/restaurants/zorba-jambes/photos/01-facade-soir.jpg`). Matière secondaire : la nappe orangée des photos de plats (`03`, `05`, `06`).

## Implementation principles
- **Typographie** : deux voix. Affiche = Syncopate 700, capitales très larges, reprise directe du « LE ZORBA / DEPUIS 1972 » du flyer (`carte-img/carteA4_Page_1.png`). Lecture = Literata 400, sérif de texte robuste, contraste net avec la grotesque large. Échelle 5 niveaux : 13 (étiquette, capitales espacées, jamais du contenu long) · 18 (corps) · 24 (intertitre) · 40 (titre) · affiche (clamp, une seule fois par page au-delà de 100 px). Aucun contenu sous 15 px (les étiquettes de 13 px sont des mots isolés en capitales, pas du contenu : poussées à 15 px sur les plats).
- **Couleur** : 3 fonds (nuit `#121A2E`, crème `#F4EDE3`, nappe `#8A3A24`) et 1 accent (bleu enseigne `#2452C9`, avec sa version lumineuse `#8FA8FF` réservée au trait néon et aux textes sur nuit). Géranium `#D8322B` seulement en points de jardinière (ornement, jamais texte).
- **Espacement** : sections de 96 à 160 px en bureau, 64 à 96 en mobile ; gouttière `clamp(20px, 5vw, 72px)`.
- **Images** : un héros par page ; ratios fixés 3:2 (plats), 4:5 (fenêtre), 21:9 (bandeau). Traitement commun : légère chaleur, contraste doux (CSS `filter: saturate(1.05) contrast(1.03)`), aucun filet autour.
- **Hiérarchie** : le trait néon guide l'œil d'une section à l'autre ; le bouton plein bleu est la seule action principale de chaque écran.

## Palette du lieu (R9)
| Nom | Valeur | Tiré de |
|---|---|---|
| nuit | `#121A2E` | ciel nocturne de `01-facade-soir.jpg` (mesuré `#354660`, assombri pour le contraste) |
| néon | `#8FA8FF` | halo des tubes de `01-facade-soir.jpg` (mesuré `#8d8fb5` au cœur du halo) |
| bleu enseigne (accent) | `#2452C9` | lettrage du flyer `carteA4_Page_1.png` et tubes |
| nappe | `#8A3A24` | nappe orangée de `03-assiette-grillades-orzo.jpg` (mesuré `#8a5c47`, saturé) |
| crème | `#F4EDE3` | nappes blanches de `02-salle.jpg`, assiettes |
| géranium | `#D8322B` | jardinières de `01-facade-soir.jpg` |

Contrastes : crème sur nuit 15,6:1 ; néon sur nuit 7,9:1 ; blanc sur bleu enseigne 6,6:1 ; crème sur nappe 7,4:1 ; encre sur crème 15,8:1.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Faîtière** (`Faitiere.astro`) | séparateur de section : le profil des deux maisons de la façade (toit plat, décroché, angle) tracé en trait néon 2 px avec halo, qui coupe le changement de fond | accueil, carte, maison, infos, 404 |
| **Fenêtre à jardinière** (`Fenetre.astro`) | masque d'image en 4:5 aux angles vifs, posé sur une jardinière : rangée de points géranium sous la photo, comme sous chaque fenêtre de la façade (pas de filet autour de la photo) | accueil, carte, maison |
| **Enseigne** (classe `.enseigne`) | titre en Syncopate avec halo néon (`text-shadow` bleu) sur fond nuit ; sur fond clair, le même titre sans halo en bleu enseigne | toutes les pages (h1) |
| **Tube** (classe `.tube`) | ligne néon verticale ou en équerre qui relie un titre à son contenu (angle de maison), utilisée comme marqueur d'index de carte et de jour courant | carte (index), infos (horaires, plan), accueil (plats) |
| **Nappe** (classe `.nappe`) | fond terre cuite avec trame fine de lys (SVG en data-URI, opacité 7 %) : la matière | accueil (bandeau emporter), carte (sélection), maison |

## Direction photo (design-imagery-photography, R5 à R7)
Inventaire (script PIL hors dépôt, dimensions de `photos/index.json`) et classement :
| Rang | Photo | Taille | Sujet / point focal | Emplacement | Affichage max (source / 1,5) |
|---|---|---|---|---|---|
| 1 | 03-assiette-grillades-orzo | 2400×1603 | grillades, salade, feta ; centre droit | accueil : photo pleine largeur à mi-page (plus grand emplacement) ; carte : vedette grillades | 1600 px |
| 2 | 04-scampis-salade | 2400×1603 | scampis alignés ; diagonale bas | carte : signature scampis ; accueil : fenêtre | 1600 px |
| 3 | 05-poisson-salade | 2400×1603 | rougets ; centre | carte : signature plats | 1600 px |
| 4 | 01-facade-soir | 2084×1248 | façade néon ; gauche (vitrophanie à droite recadrée) | **héros accueil** (62 % de largeur, object-position 30 % 50 %) | 1389 px |
| 5 | 02-salle | 2400×1442 | salle, nappes rouges, bar | **héros maison** | 1600 px |
| 6 | 06-grillade-gros-plan | 2400×1603 | viande grillée, texture | **héros carte** (bandeau 21:9, feu de bois) | 1600 px |
| 7 | 09-salade-grecque-bol | 2400×1603 | salade grecque, pain | maison : fenêtre | 1600 px |
| 8 | 08-salade-feta-piment | 2400×1603 | salade vue du dessus | infos : petite vignette d'appel | 1600 px |
| 9 | 07-salade-assiette | 2400×1603 | salade vue du dessus, redondante avec 08 | **écartée** : doublon de sujet avec 08 et 09 | — |

Un héros par page, jamais la même photo en héros sur deux pages ; infos ouvre sur le plan stylisé (pas de photo). R7 sans objet : photos de plats et du lieu disponibles.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : Faîtière, Fenêtre, Enseigne, Tube, Nappe sur chaque page ; la façade entière visible en héros. Don't : un néon générique sans la maison.
- R2 Don't : la charpente héros-nom / liste à filets / photo-texte / numéro géant / pied en colonnes. Do : une ouverture propre par page, une forme exclusive par page (accueil : scène façade ; carte : index néon ; maison : frise des deux dates ; infos : plan stylisé), au plus 2 photo/texte par page, jamais consécutives.
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur la façade. Don't : moitié vide.
- R4 Do : h1 « Le Zorba » ≥ 88 px à 1440, plus gros texte du premier écran.
- R5 Do : table ci-dessus, srcset jusqu'à 2400, traitement commun. Don't : filet autour d'une photo.
- R6 Do : façade néon (lieu signature) en couleur dans le premier écran de l'accueil.
- R7 Sans objet (photos présentes). Don't : pictos primitifs agrandis.
- R8 Do : Syncopate + Literata ; un seul effet > 100 px par page ; prix jamais plus grand que le nom du plat.
- R9 Do : nuit / crème / nappe, accent bleu ; au moins 2 changements de fond sur l'accueil ; matière nappe ; changements dessinés par la Faîtière.
- R10 (phase 2) : entrée, révélation du trait au défilement, interaction signature (le néon qui s'allume au survol des rubriques), transition de page avec `view-transition-name` sur le h1. Survols à 2 propriétés. Tout coupé en reduced motion.
- R11 Do : 82 lignes → familles repliables (`details`), sélection illustrée en tête, index collant en bureau et en mobile, filtre (phase 2, amélioration progressive), < 6 000 px mobile à l'ouverture, rubriques insécables. Don't : column-count sur la carte entière.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : l'accueil nomme au moins 3 plats avec prix (brochettes à la grecque 26,00 €, mezze 26,00 €, moussaka 24,00 €, youvetsi agneau 26,00 €).
- R14 Do : horaires de donnees.json seulement ; pas de statut ouvert/fermé calculé (jours fériés inconnus) ; pas de note d'avis (null). Don't : « à confirmer », « source ».
- R15 Do : horaires en tableau (le mardi diffère) sur infos seulement, résumé d'une ligne dans le pied ; frise seulement avec 1972 et 1982 + aujourd'hui (3 jalons réels) ; format fr-BE (11 h 30, 26,00 €).
- R16 Do : bouton plein bleu « Réserver par téléphone » ; numéro en très grand une seule fois (page infos) ; en-tête sticky avec le nom en HTML (pas de logo vectoriel) ; Facebook mis en avant ; liens externes signalés ; pied du restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (façade recadrée object-position 28 % 50 %), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composée par page, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko préchargées ; `verifier-livraison.mjs`.
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG inline (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` explicites sur chaque image recadrée ; aucun `overflow-x` sur html/body ; pas de largeur JS.

## Outils raw-skills
Retenus (5) :
- **O2 Héros photo à fond perdu** : la façade néon est la meilleure image du lieu et porte l'adresse lisible ; photo sur 62 % avec panneau nuit de la couleur du ciel.
- **O3 Photo pleine largeur à mi-accueil** : `03-assiette-grillades-orzo` (q5, 2400 px) en 21:9, légendée d'une ligne.
- **O7 Plats signatures en affiche** : 4 plats réels avec prix sur l'accueil, liste typographique tracée au tube.
- **O8 Horaires en image** : grille jours × services (mardi fermé en sombre), sans statut calculé (R14).
- **O12 Index de carte enrichi** : 9 familles, index collant marqué au tube néon.

Écartés :
- O1 Nom en affiche bord à bord : le nom en très grand est déjà sur la façade ; le h1 reste dominant sans couvrir la photo.
- O4 Bandeau de chiffres : un seul chiffre réel fort (1972, 1982) ; note d'avis null.
- O5 Note et distinctions : aucune note ni distinction dans donnees.json.
- O6 Grille complète des tarifs : pas de formules à prix fixe (menu événement sans prix).
- O9 Contraste d'échelle des titres de section : concurrencerait l'effet > 100 px unique par page.
- O10 Pages intérieures côte à côte : la maison ouvre sur la salle en fenêtre, pas en demi-page.
- O11 Une section par espace : deux espaces photographiés (façade/terrasse, salle) ; terrasse non confirmée dans donnees.json.

## Mouvement et interactions (phase 2, R10)
Feuille `src/styles/mouvement.css`, script `src/scripts/neon.ts`. L'état statique est l'état par défaut ; les états de départ n'existent que sous `html.motion` (posé dans le `<head>` si `prefers-reduced-motion: no-preference`). Aucune boucle infinie.
- **Entrée** (accueil, 404) : le h1 Enseigne s'amorce comme un tube (scintillement fini, 1,1 s, `linear`), la façade se dévoile de droite à gauche (`clip-path`, 1 s, ease-out expo), puis sur-titre, phrase, CTA et adresse montent de 14 px en décalé (60 à 80 ms). Pages intérieures : le titre arrive par la transition partagée, le reste monte (0,55 s). Infos : la maison du plan se trace au néon.
- **Révélation liée à l'objet** : chaque Faîtière se trace comme un tube qu'on pose (`pathLength=1`, `stroke-dashoffset`, 1,6 s) à l'entrée dans l'écran ; chaque Fenêtre s'ouvre de bas en haut et sa jardinière se garnit ; l'équerre Tube se déplie. `IntersectionObserver`, une seule fois.
- **Signature « allumer une rubrique »** : au survol ou au focus d'une famille de la carte (et d'un plat signature à l'accueil), le nom passe au néon bleu avec un scintillement d'amorçage (0,6 s) et un tube se trace dessous. L'index collant garde allumée la famille en cours de lecture (tube vertical en bureau, trait horizontal en mobile, l'onglet courant défile en vue).
- **Transition de page** : `@view-transition { navigation: auto }` (transition entre documents, sans routeur JS). Élément partagé : le h1 (`view-transition-name: titre`), groupe de 560 ms ; l'ancien titre sort en 220 ms avant l'entrée du nouveau (240 ms de délai), donc jamais deux titres lisibles superposés. En-tête fixe (`entete`), fond du fondu en nuit. Arrivée par transition : pas de second scintillement (`pagereveal` → `html.vt`).
- **Survols** : au moins deux propriétés, dont une de forme, sur les 85 liens mesurés (soulignement qui s'épaissit et s'écarte, trait néon qui s'étire sous la navigation, boutons qui montent avec halo, flèches qui glissent). Pied KYW intact.
- **Carte (R11)** : filtre par mot et végétarien (formulaire `hidden` sans JS, compte annoncé en `aria-live`).
- **Mobile** : en-tête sticky à deux rangs (marque + Réserver, puis les trois pages) ; sur l'accueil et Venir, le bouton d'en-tête s'efface (le premier écran porte déjà l'action).
