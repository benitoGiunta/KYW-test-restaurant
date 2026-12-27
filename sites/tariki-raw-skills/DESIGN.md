---
version: alpha
name: Tariki D5
description: "La flamme ocre déchirée du logo Tariki devient le système du site : masque d'image, bord déchiré, onglet de service et feuille de carte."
colors:
  charbon: "#14100c"
  papier: "#fafaf9"
  ocre: "#d7aa66"
  encre: "#15181a"
  braise: "#c03c0b"
  on-braise: "#ffffff"
  cendre: "#5b544b"
  cendre-clair: "#c9bfae"
typography:
  affiche-xl:
    fontFamily: Gloock
    fontSize: 232px
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: -0.02em
  affiche-lg:
    fontFamily: Gloock
    fontSize: 96px
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: -0.01em
  affiche-md:
    fontFamily: Gloock
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.05
  plat:
    fontFamily: Schibsted Grotesk
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.3
  lecture:
    fontFamily: Schibsted Grotesk
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  etiquette:
    fontFamily: Schibsted Grotesk
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  none: 0px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  survol:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 640ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  transition-page:
    duration: 520ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  bouton-principal:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.on-braise}"
    rounded: "{rounded.bouton}"
    typography: "{typography.etiquette}"
    padding: 18px
  onglet-service:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.encre}"
    typography: "{typography.etiquette}"
  feuille-carte:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    typography: "{typography.plat}"
  bandeau-ocre:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.encre}"
    typography: "{typography.affiche-md}"
  scene-charbon:
    backgroundColor: "{colors.charbon}"
    textColor: "{colors.papier}"
    typography: "{typography.affiche-xl}"
---

# Tariki · D5

## Overview

**Concept (R1), en une phrase tirée d'un fait du lieu** : Tariki veut dire « mon chemin » et sa cuisine se fait au feu de bois ; la flamme de papier ocre déchiré du logo est la feuille sur laquelle ce chemin s'écrit, et elle découpe chaque page du site.

### Direction artistique (website-art-direction)

**Cadre.** Site vitrine de 4 pages + 404 pour Tariki, restaurant levantin au feu de bois, rue de l'Ouvrage 2 à Namur. Public : Namurois et visiteurs qui cherchent où dîner ou déjeuner, réservent par téléphone ou par le module du site actuel. Décision : la direction visuelle, choisie par l'agent sur critères écrits (l'étape « stop for approval » est remplacée par ce choix motivé).

**Inventaire des preuves et limites.**
- `photos/04-logo-fond-noir.png` : logo réel, flamme de papier ocre déchiré (une déchirure blanche en diagonale), calligraphie arabe « طريقي » noire, « TARIKI » en serif à empattements triangulaires, baseline en capitales grotesques. Qualité 4. Pièce maîtresse.
- `photos/06-carte-soir-la-carte.jpg` et `07-carte-midi.jpg` : affiches de carte. Feuille blanche, grille à trois colonnes (nom gras / description / prix aligné à droite), filets fins entre rubriques, mot « Soir » ou « Midi » vertical en ocre dans le coin haut droit. Non utilisables comme photo (qualité 1).
- `photos/01-braises.jpg` (1920 × 1080) : braises et flammes en gros plan, très sombres. Peut-être une image de banque, mais c'est la meilleure image d'ambiance du feu. `02-feu-de-camp.jpg` (1024²) : feu sur fond noir, banque d'images probable.
- `photos/03-arcades.jpg` : rendu d'arcades probablement généré, qui n'est pas le restaurant. **Écarté.**
- Manques : aucune photo de plat, de salle, de façade ni de l'équipe. Pas de GPS. Pas d'avis.

**Audit de l'existant (site Wix).**
- Observations : logo posé au centre sur les braises ; deux affiches de carte en images sur fond d'arcades ; histoire en texte centré ; module de réservation ; pied de page noir avec horaires. Palette noir, ocre doré, blanc. Mobile : héros qui déborde.
- Hypothèses : l'identité (flamme ocre + arabe + serif) est forte mais n'est utilisée que comme image collée ; la carte en image empêche de lire les prix ; les arcades dénaturent le lieu.

**Trois directions, chacune sur un objet réel.**
1. **La flamme de papier déchiré** (objet : la flamme ocre du logo, `04-logo-fond-noir.png`). La silhouette exacte de la flamme, vectorisée depuis le logo, devient un masque d'image ; son bord déchiré devient le séparateur des sections ; l'ocre du papier devient le bandeau. Fond charbon (le feu) alterné avec le papier blanc des affiches. Risques : silhouette irrégulière à tenir lisible en petit ; tentation de la répéter comme un tampon.
2. **L'affiche de carte** (objet : les affiches Midi/Soir, `06` et `07`). Site composé comme une suite de feuilles imprimées blanches, grille à trois colonnes, onglet vertical « Midi / Soir ». Très lisible, mais très calme, sans image forte, et une grille de carte blanche resterait valable pour d'autres restaurants qui affichent leur carte : **éliminée comme direction**, gardée comme composant (feuille de carte, onglet de service) de la direction 1.
3. **Les braises** (objet : `01-braises.jpg`). Site entièrement sombre et photographique, lueur orange. Transposable à n'importe quel grill ou steakhouse en changeant les textes, et repose sur une photo probablement de banque : **éliminée**.

**Comparaison (critères : singularité, faisabilité avec les photos, lisibilité de la carte, objet → système de composants R1).**
| Critère | 1 Flamme déchirée | 2 Affiche | 3 Braises |
|---|---|---|---|
| Singularité (propre à Tariki) | forte : forme exacte du logo | moyenne | faible |
| Faisabilité sans photo de plat | bonne : le masque met en scène la seule bonne image | bonne | dépend d'une photo douteuse |
| Lisibilité de la carte | bonne (feuille de carte intégrée) | très bonne | moyenne (texte sur sombre) |
| Système de composants (R1) | 4 composants | 2 | 0 |

**Choix : direction 1, qui absorbe les deux composants de l'affiche.** C'est la seule qui transforme l'objet en système et qui ne vaut pour aucun autre restaurant.

**Références d'exécution (Refero, après le choix).** Refero ne sert qu'à l'exécution : affiches typographiques où une forme découpe une photo (masque plutôt que cadre), menus imprimés à grille stricte, contraste noir chaud / blanc papier sans crème. Garde-fous retenus de `anti-ai-slop.md` : pas de cartes partout, pas de crème + serif calme par défaut (le blanc vient des affiches, la serif vient du logo), pas d'image faite en formes CSS, pas d'accent hors de son rôle.

## Implementation principles

- **Typographie** : voix d'affiche Gloock (serif à fort contraste et empattements aigus, la plus proche du « TARIKI » du logo), voix de lecture Schibsted Grotesk (grotesque des affiches de carte et de la baseline). 5 niveaux : affiche-xl, affiche-lg, affiche-md, plat, lecture (+ étiquette). Un seul effet > 100 px par page, jamais le même : accueil = nom « Tariki » géant ; carte = mot « Midi » ou « Soir » de l'onglet en grand ; chemin = calligraphie « طريقي » du logo ; infos = numéro de téléphone (seule apparition en grand du site) ; 404 = aucun.
- **Couleur** : ocre et encre relevés sur `04-logo-fond-noir.png` (ocre médian 215,170,102 ; encre 21,24,26) ; braise relevée sur `01-braises.jpg` (tons moyens 186,54,6, assombris en #c03c0b pour un texte blanc AA) ; charbon relevé sur les noirs de `01-braises.jpg`. Papier = blanc des affiches `06`/`07`, pas de crème.
- **Espacement** : sections de 96 à 160 px à 1440 ; le héros remplit le premier écran ; les changements de section se font par le bord déchiré, jamais par un filet systématique.
- **Imagerie** : une seule vraie image forte (braises), toujours vue à travers la flamme ; jamais de cadre ni de filet autour d'une photo.
- **Hiérarchie** : le h1 domine chaque premier écran ; les prix restent au corps des noms de plats ; un seul bouton plein (braise) par écran.

## Direction photo (design-imagery-photography + R5, R6, R7)

**DA photo** : sujet = le feu (braises, flamme) ; température chaude ; contraste fort, noirs profonds ; faible profondeur de champ ; aucune présence humaine (il n'y en a pas). Traitement commun : légère montée du contraste et grain de 4 % (matière charbon) ; jamais de désaturation.

**Classement par qualité (R5)** et affectation :
| Rang | Fichier | Natif | Affichage max (÷ 1,5) | Emplacement | Raison |
|---|---|---|---|---|---|
| 1 | 01-braises.jpg | 1920 × 1080 | 1280 px | héros de l'accueil, dans la flamme (≈ 640 px de large) | meilleure image, la plus large, sujet = cuisson au feu de bois |
| 2 | 02-feu-de-camp.jpg | 1024 × 1024 | 683 px | page Chemin, section « Autour du feu », dans la flamme (≤ 440 px) | feu entier, fond noir qui se fond dans le charbon |
| 3 | 04-logo-fond-noir.png | 1320 × 537 | — | en-tête (logo réel), 404, og:image, calligraphie de la page Chemin | logo réel |
| écartée | 03-arcades.jpg | 1856 × 1472 | — | aucun | rendu généré, ce n'est pas le restaurant |
| écartées | 05, 06, 07 (affiches) | — | — | aucun | scans de texte ; leur forme devient la feuille de carte |

Ratios : flamme 264:367 (silhouette du logo, unique ratio photo) ; 1200:630 pour l'og:image. Un héros par page : accueil = braises ; carte = aucun (typographie + onglet) ; chemin = calligraphie ; infos = numéro et plan stylisé. Aucune photo en héros sur deux pages.

**Stratégie sans photo (R7)** : il n'existe aucune photo de plat ni du lieu. Stratégie retenue : **système typographique fort** (feuille de carte, nom en affiche, onglet de service) + **meilleure photo d'ambiance** (les braises) vue à travers la flamme réelle. Aucune icône SVG en formes primitives ; seul pictogramme : la flamme du logo (au plus 6 occurrences par page, toujours tirées du même tracé).

**R6** : faute de plat photographié, le premier écran montre le feu de cuisson lui-même (le « produit » de Tariki est la cuisson au feu de bois) dans la flamme du logo, en couleur, net.

## Colors

Charbon (#14100c) et papier (#fafaf9, blanc neutre des affiches) sont les deux fonds de base ; ocre (#d7aa66) est le troisième fond (bandeaux) ; braise (#c03c0b) est l'unique accent, réservé au bouton principal et à l'état actif. Encre (#15181a) pour le texte sur papier et sur ocre. Contrastes : papier/charbon 18:1, encre/ocre 8,3:1, ocre/charbon 8,9:1, blanc/braise 5,3:1.

## Typography

Gloock 400 (sous-ensemble latin, 23 Ko) et Schibsted Grotesk variable 400–700 (sous-ensemble, 37 Ko) auto-hébergées en woff2, préchargées. Corps 18 px, jamais de texte de contenu sous 15 px. Chiffres tabulaires sur prix et horaires.

## Layout

Grille 12 colonnes, marges 6 vw (min 20 px). Pas de conteneur centré de 1 200 px partout : les scènes vont au bord, la feuille de carte occupe la largeur utile.

## Elevation & Depth

Aucune ombre de carte. La profondeur vient du chevauchement (titre sur flamme) et du bord déchiré qui recouvre la section suivante.

## Shapes

Formes uniquement tirées du logo : silhouette de la flamme (masque), profil du bord déchiré (séparateur). Boutons à angle presque vif (2 px), comme les affiches imprimées.

## Motion & Micro-interaction

Voir R10. Entrée : la flamme s'ouvre (clip-path de la braise qui monte) puis le nom monte ligne à ligne. Révélation : sur la page Chemin, la ligne du chemin se trace au défilement et chaque étape s'allume. Interaction signature : l'onglet de service Midi/Soir de la carte, qui bascule la feuille. Transition de page : la flamme (`view-transition-name: flamme`) passe d'une page à l'autre, 520 ms. Survols : couleur + épaisseur/position du soulignement, ou fond + translation pour les boutons. Tout est coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Faits uniquement depuis donnees.json. Tutoiement exclu, vouvoiement sobre. Pas de triade, pas de slogan creux, pas de « pas X mais Y ». Formats fr-BE : 18 h 30, 17 €. Rien de visible sur la méthode.

## Components

**Composants du système de l'objet (R1)**, chacun présent sur chaque page :
1. **Flamme-masque** (`.flamme`) : la silhouette exacte de la flamme du logo, vectorisée (clipPath `objectBoundingBox`). Elle découpe une photo (accueil : braises ; chemin : feu) ou un aplat ocre (carte, infos, 404). C'est l'élément partagé de la transition de page.
2. **Bord déchiré** (`.dechire`) : profil du bord gauche de la flamme, détendu et répété en miroir, utilisé en masque CSS sur le bas des sections pour passer d'un fond à l'autre.
3. **Onglet de service** (`.onglet`) : le mot vertical « Midi » / « Soir » des affiches, en ocre ; sur la carte c'est un commutateur, sur les autres pages un repère vertical de page (« Feu », « Chemin », « Venir »).
4. **Feuille de carte** (`.feuille`) : grille nom / description / prix des affiches, rubriques insécables. Carte complète sur la page Carte, extrait de 4 lignes sur l'accueil, grille jours × services sur la page Infos.

Bouton principal : plein braise, texte blanc, une seule fois par écran. Liens externes signalés par « ↗ » et `rel="noopener"`.

## Outils D5

| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **retenu** | « Tariki » : 6 lettres, nom fort ; composé en Gloock géant qui chevauche la flamme du héros. |
| O2 Héros photo à fond perdu | écarté | la meilleure photo (braises) est d'origine incertaine et sombre ; elle est mise en scène dans la flamme, pas à fond perdu. |
| O3 Photo pleine largeur à mi-accueil | écarté | aucune vue, salle ou plat photographié. |
| O4 Bandeau de chiffres réels | écarté | pas 3 faits chiffrés réels (pas de note, pas d'année d'ouverture). |
| O5 Note et distinctions | écarté | aucune note publique ; la mention Moustique est traitée en phrase sur la page Chemin. |
| O6 Grille complète des tarifs | écarté | une seule formule (midi, 17 €) : elle devient la vedette de la carte. |
| O7 Plats signatures en affiche | **retenu** | 4 spécialités réelles (Tawook, Kefta, Magret à la grenade, formule midi) en feuille de carte de grand corps sur l'accueil. |
| O8 Horaires en image | **retenu** | service midi seulement du mercredi au samedi, soir du lundi au samedi : grille jours × services ; aucun statut ouvert/fermé (pas de jours fériés dans les données, R14). |
| O9 Contraste d'échelle des titres | **retenu** | titres de section en Gloock ≥ 80 px sur la page Chemin, avec une métadonnée courte. |
| O10 Pages intérieures en côte à côte | écarté | pas de photo assez bonne pour les pages intérieures. |
| O11 Une section par espace | écarté | aucun espace photographié. |
| O12 Index de carte enrichi | écarté | 6 rubriques, 25 lignes : une navigation collante simple suffit (R11). |

## Do's and Don'ts

Socle D5, à tenir sur chaque page :
- **R1** L'objet directeur (flamme du logo) devient un système : flamme-masque, bord déchiré, onglet de service, feuille de carte, réutilisés sur chaque page. L'objet est visible comme composant sur au moins un écran de chaque page.
- **R2** Pas de charpente commune : chaque page a une ouverture propre et une section de forme exclusive ; l'accueil a une scène pleine page (la flamme) ; au plus 2 sections photo/texte par page, jamais 2 de suite.
- **R3** Premier écran plein à 1440 × 900 : aucune zone vide de plus de 200 px dans une colonne, titre et image composés ensemble (chevauchement).
- **R4** h1 du héros : l'élément le plus gros du premier écran, ≥ 88 px à 1440, nom ou « quoi + où » de 4 à 8 mots, jamais une copie du logo.
- **R5** Photos classées (table ci-dessus), affichage ≤ largeur native / 1,5, srcset jusqu'à la largeur native, jamais de filet autour d'une photo, aucune photo en héros sur deux pages.
- **R6** Le premier écran de l'accueil montre le feu de cuisson en couleur, net, dans la flamme.
- **R7** Sans photo de plat : système typographique fort + meilleure photo d'ambiance ; aucune icône SVG primitive agrandie ; ≤ 6 pictos de même gabarit.
- **R8** Deux voix (Gloock / Schibsted Grotesk), corps ≥ 15 px, AA, 5 niveaux, un seul effet > 100 px par page, différent d'une page à l'autre, prix jamais plus grand que le nom du plat.
- **R9** Palette du lieu (fichiers cités), 3 fonds (charbon, papier, ocre) et 1 accent (braise), au moins 2 changements de fond sur l'accueil dont une section claire, matière = grain du charbon et papier déchiré, changements de section dessinés par le bord déchiré.
- **R10** Séquence d'entrée, révélation liée à l'objet, interaction signature (onglet Midi/Soir), transition avec élément partagé (flamme, 520 ms), survols à 2 propriétés sur tous les liens (pied compris), tout coupé sous reduced-motion.
- **R11** Carte de 25 lignes (entre 15 et 60) : grille régulière + navigation collante qui suit la lecture ; 3 niveaux (vedette : formule midi ; signatures : plats marqués de la flamme ; reste) ; rubriques insécables, jamais de column-count ; données normalisées fr-BE.
- **R12** Chaque prix de donnees.json sur la ligne de son plat.
- **R13** L'accueil nomme au moins 3 plats ou formules réels avec leur prix.
- **R14** Rien d'incertain affirmé : pas de statut ouvert/fermé, « Le début du voyage » (version de carte non confirmée) omis, jour courant surligné seulement d'après les horaires réels.
- **R15** Chaque fait à un seul endroit : horaires complets sur Infos seulement (tableau car les jours diffèrent), résumé d'une ligne dans le pied ; pas de frise datée (aucune date réelle) ; titres de section propres au lieu ; formats fr-BE ; relecture orthographique.
- **R16** Un bouton principal plein braise par écran (Réserver une table) ; numéro en très grand une seule fois (page Infos) ; chaque page finit par un appel propre ; en-tête sticky avec le logo réel ; liens externes signalés ; plan stylisé sur Infos ; Instagram mis en avant ; pied du restaurant complet au-dessus du pied KYW inchangé.
- **R17** Héros mobile composé à part (object-position explicite) : logo, image, CTA dans 390 × 844, aucun titre coupé ; onglets avec indice de défilement ; commandes d'en-tête au même style.
- **R18** h1 des pages intérieures dans les 500 premiers pixels à 1440 × 900.
- **R19** og:* complet + og:image 1200 × 630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque ; polices woff2 sous-ensemble préchargées ≤ 60 Ko ; images AVIF/WebP ; contrôle bloquant au build.
- **R20** Relecture visuelle composant par composant à 1440 et 390, deux tours de correction au plus.

Don'ts propres au lieu : ne jamais montrer les arcades ; ne jamais redessiner le logo ; pas de crème ; pas de numérotation 01/02 ; pas de filet autour d'une image ; pas de « Le début du voyage ».
