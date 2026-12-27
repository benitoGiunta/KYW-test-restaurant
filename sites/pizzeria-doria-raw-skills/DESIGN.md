---
version: alpha
name: Pizzeria Doria, le mur de casiers
description: Site vitrine D5 de la Pizzeria Doria (Malonne). Le mur de casiers de la salle des coffres devient le système graphique.
colors:
  primary: "#a35133"
  on-primary: "#ffffff"
  primary-press: "#8a4229"
  graphite: "#2b2825"
  on-graphite: "#e4e0d9"
  tole: "#e4e0d9"
  tole-ombre: "#c9c3b9"
  bois: "#b89a74"
  texte: "#2b2825"
  texte-doux: "#57514a"
  filet-vert: "#00a650"
  filet-rouge: "#d4143a"
typography:
  affiche:
    fontFamily: Archivo
    fontSize: 168px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  titre:
    fontFamily: Archivo
    fontSize: 48px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.01em
    fontVariation: "'wdth' 125"
  plat:
    fontFamily: Source Serif 4
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
  corps:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  plaque:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.06em
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  casier: 3px
  bouton: 2px
spacing:
  unit: 8px
  casier-gap: 6px
  section: 128px
  section-mobile: 88px
  gouttiere: 32px
motion:
  survol:
    duration: 200ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  tiroir:
    duration: 320ms
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
  entree:
    duration: 700ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  page:
    duration: 520ms
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
components:
  bouton-action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.plaque}"
    rounded: "{rounded.bouton}"
    padding: 16px 24px
  bouton-action-press:
    backgroundColor: "{colors.primary-press}"
    textColor: "{colors.on-primary}"
  casier:
    backgroundColor: "{colors.tole}"
    textColor: "{colors.texte}"
    rounded: "{rounded.casier}"
    padding: 16px
  casier-ombre:
    backgroundColor: "{colors.tole-ombre}"
    textColor: "{colors.texte}"
  casier-ferme:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.on-graphite}"
  plaque:
    backgroundColor: "{colors.tole}"
    textColor: "{colors.texte-doux}"
    typography: "{typography.plaque}"
    padding: 4px 10px
  bandeau-bois:
    backgroundColor: "{colors.bois}"
    textColor: "{colors.texte}"
    typography: "{typography.titre}"
  scene:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.on-graphite}"
    typography: "{typography.affiche}"
  plat:
    textColor: "{colors.texte}"
    typography: "{typography.plat}"
  texte:
    textColor: "{colors.texte}"
    typography: "{typography.corps}"
  filet-logo-vert:
    backgroundColor: "{colors.filet-vert}"
    width: 2px
  filet-logo-rouge:
    backgroundColor: "{colors.filet-rouge}"
    width: 2px
---

# DESIGN.md : Pizzeria Doria, le mur de casiers (D5)

## Overview

**Concept (R1, une phrase tirée d'un fait du lieu)** : depuis mai 2023, Doria sert ses pizzas dans la salle des coffres d'une banque restaurée de Malonne ; le site est rangé comme ce mur de casiers.

Objet directeur : les casiers d'acier à deux boutons de la salle des coffres (`data/restaurants/pizzeria-doria/photos/01-salle-des-coffres.jpg`). Direction choisie et directions écartées : `DIRECTION.md`.

### Implementation principles
- **Typographie** : Archivo étendue grasse pour l'affiche (gravure des plaques de coffre), Source Serif 4 pour la lecture. Le seul script du site est le logo réel.
- **Couleur** : acier clair, graphite, bois du plafond, un accent orange brique réservé à l'action principale.
- **Espacement** : module 8 px ; les casiers ont un écart de 6 px, comme les joints du mur.
- **Imagerie** : photo du lieu encastrée dans un casier ouvert ; plats en petit format, traitement commun.
- **Hiérarchie** : un seul effet d'échelle extrême (> 100 px) par page, chaque fois différent.

### Stratégie sans photo de plat (R7)
Aucune photo de pizza du restaurant n'existe (les photos 07 à 10 sont des banques d'images, exclues). Stratégie retenue : **système typographique fort porté par l'objet**. Les plats sont présentés comme des plaques gravées dans des tiroirs de coffre ; la seule photo du lieu est encastrée dans un casier ouvert du héros. Aucune icône SVG agrandie, aucun pictogramme répété (0 pictogramme sur le site, hors flèche de lien externe).

## Colors

Palette relevée sur les photos (échantillons moyennés, script hors dépôt) :
| Rôle | Valeur | Origine |
|---|---|---|
| Fond clair « tôle » | `#e4e0d9` | portes des casiers, reflet des boutons (`01-salle-des-coffres.jpg`, relevé `#bfb2a2`, éclairci) |
| Ombre des casiers | `#c9c3b9` | joints et portes à l'ombre (`01`) |
| Fond sombre « graphite » | `#2b2825` | pilier central et sol (`01`, relevés `#36312c` et `#2f2c2a`) |
| Bandeau « bois » | `#b89a74` | plafond en bois de la salle (`01`, relevé `#b89a74`) |
| Accent « brique » | `#a35133` | mur orangé (`04-decor-bouchons.jpg`, relevé `#a35133`) ; blanc dessus : 5,6:1 |
| Filets du logo | `#00a650`, `#d4143a` | filets entre les lettres de « PIZZERIA » (`05-logo-doria.png`) |

Trois fonds de section (tôle, graphite, bois) et un accent (R9). L'accent ne sert qu'au bouton d'action principal et à l'état actif de l'index.

## Typography

web-typography (wondelai, 5702729) : deux voix contrastées (grotesque étendue / serif de lecture à fort œil), corps 18 px, interlignage 1,55, mesure 60 à 70 caractères, chiffres tabulaires pour prix et horaires.

Échelle à 5 niveaux : affiche (88 à 220 px, une fois par page), titre (32 à 56 px), plat (20 à 24 px), corps (17 à 18 px), plaque (15 px, capitales espacées, moins de 4 mots).

Polices auto-hébergées en woff2, sous-ensemble latin + français + €, préchargées : `ae.woff2` (Archivo wdth 125 wght 800, 11,2 Ko), `a6.woff2` (Archivo 600, 10,2 Ko), `s4.woff2` (Source Serif 4 400, 15,6 Ko), `s6.woff2` (Source Serif 4 600, 16,7 Ko). Total 53,8 Ko.

## Layout

Conteneur large (1 320 px), grille de 12 colonnes à 1 440 px, 4 colonnes à 390 px. Les sections ne sont jamais séparées par un filet : les changements de fond se font par une rangée de casiers (composant « joint de casiers ») ou par un tiroir qui déborde sur la section suivante.

### Direction photo (design-imagery-photography, R5, R6, R7)
DA photo : lumière chaude d'intérieur, contraste moyen, sujet net au centre, pas de personne. Traitement commun : `filter: saturate(.92) contrast(1.06) sepia(.08)` + grain 5 % (SVG feTurbulence en surimpression). Ratios : **4:5** (photo du lieu, casier ouvert), **3:2** (plats), **8:5** (plan). Un héros par page, jamais la même photo en héros sur deux pages.

Classement par qualité (R5) et affectation :
| Rang | Fichier | Natif | Affichage max (÷ 1,5) | Emplacement | Raison |
|---|---|---|---|---|---|
| 1 | `01-salle-des-coffres.jpg` | 640 × 800 | 427 px | **héros de l'accueil**, casier ouvert | seule photo du lieu signature (R6), petite : encastrée, jamais pleine largeur |
| 2 | `04-decor-bouchons.jpg` | 1 800 × 2 400 | 1 200 px | maison, section cave (support, 4:5) | nette, décor réel ; pas de héros (décor, pas produit) |
| 3 | `02-plat-friture-poisson.jpg` | 1 440 × 945 | 960 px | maison, section cuisine (support, 3:2) | plat réel, amateur : traitement commun, format moyen ; le plat n'est pas présenté comme disponible |
| 4 | `03-plat-carpaccio-roquette.jpg` | 921 × 691 | 614 px | carte, signature « Carpaccio » (3:2, petit format) | correspond à la description du Carpaccio (bœuf, roquette, copeaux, tomates bonbon) |
| — | `05-logo-doria.png`, `06-logo-doria-carre.png` | 600 | — | en-tête (logo réel), favicon, image OG | logo réel |
| écartée | `07`, `08`, `09`, `10` (stock) | — | — | aucun | banques d'images Unsplash, pas le restaurant |
| — | plan de Malonne | 960 × 600 | 640 px | infos, plan stylisé | rendu OpenStreetMap passé en duotone graphite/tôle, attribution visible |

## Elevation & Depth

Pas d'ombre de carte. La seule profondeur est celle d'un casier : un retrait intérieur (ombre interne de 2 px) pour un casier ouvert, une ombre portée courte sous un tiroir sorti.

## Shapes

Rectangles à angles presque vifs (3 px), comme les portes de coffre. Pas de pilule, pas de cercle décoratif.

## Motion & Micro-interaction

Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift ; skills 3ee2f06). Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- **Séquence d'entrée** (accueil) : les portes du mur s'éclairent en vague (stagger 30 ms), puis le casier de la photo s'ouvre (porte qui pivote, 700 ms) et le h1 glisse comme un tiroir.
- **Révélation au défilement liée à l'objet** : les tiroirs des plats de l'accueil sortent du mur au défilement (`animation-timeline: view()`, translation seule ; le contenu est visible sans elle).
- **Interaction signature** : les familles de la carte sont des tiroirs ; à l'ouverture, la façade avance et les deux boutons du casier tournent d'un quart de tour (clé).
- **Transition de page avec élément partagé** : `@view-transition { navigation: auto }`, `view-transition-name: titre` sur le h1 de chaque page, 520 ms.
- **Survols** : tous les liens changent au moins 2 propriétés (couleur + épaisseur/décalage du soulignement, ou fond + translation). Gating `(hover: hover) and (pointer: fine)`. Tout est coupé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Phrases courtes, concrètes, adressées au client. Faits seulement depuis `donnees.json`. Heures et prix au format fr-BE (12 h, 21 h 30, 9,50 €). Rien de méthode visible.

## Components

Composants du système de l'objet (R1), réutilisés sur chaque page :
1. **Mur de casiers** (`.mur`) : grille de portes d'acier à deux boutons. Accueil : scène pleine page ; carte : fond de l'index ; maison : en-tête ; infos : grille des jours ; 404 : mur vide.
2. **Casier ouvert** (`.casier-ouvert`) : masque d'image dans une porte ouverte (retrait intérieur). Accueil : photo de la salle ; maison : photos ; infos : plan.
3. **Tiroir** (`.tiroir`) : façade + contenu qui sort. Accueil : plats tirés ; carte : familles repliables ; infos : à emporter.
4. **Plaque gravée** (`.plaque`) : étiquette courte en capitales Archivo. Partout (rubriques, jours, index).
5. **Joint de casiers** (`.joint`) : rangée de demi-casiers qui sert de changement de section, à la place d'un filet. Toutes les pages.
6. **Filets du logo** (`.filets`) : les filets vert et rouge de « PIZZERIA », seulement dans le pied du restaurant.

## Do's and Don'ts

### Socle D5 (R1 à R20), écrit avant le code
- **R1** L'objet directeur devient un système : au moins 3 composants nommés (ci-dessus), réutilisés sur chaque page ; l'objet est visible comme composant dans au moins un écran de chaque page.
- **R2** Pas de charpente commune : chaque page a une ouverture propre et une section de forme exclusive ; l'accueil a une scène pleine page tirée de l'objet ; au plus 2 sections photo/texte par page, jamais deux de suite.
- **R3** Premier écran plein à 1 440 × 900 : aucune zone vide de plus de 200 px dans une colonne ; titre et image composés ensemble (le h1 passe sur le mur et sur le casier de la photo).
- **R4** h1 de l'accueil : élément le plus gros du premier écran, ≥ 88 px à 1 440, dit le nom.
- **R5** Photos classées (tableau ci-dessus), affichage ≤ natif / 1,5, srcset jusqu'au natif, traitement commun, jamais de filet autour d'une photo, aucune photo en héros sur deux pages.
- **R6** Le premier écran de l'accueil montre le lieu signature (salle des coffres) avec la meilleure photo disponible.
- **R7** Sans photo de plat : stratégie typographique écrite ; jamais d'icône SVG primitive agrandie ; au plus 6 pictos du même gabarit.
- **R8** Deux voix (Archivo / Source Serif 4) ; texte ≥ 15 px ; AA ; 5 niveaux ; un seul effet > 100 px par page, différent d'une page à l'autre ; un prix jamais plus grand que le nom du plat.
- **R9** Palette du lieu (fichiers notés), au plus 3 fonds et 1 accent, fonds qui alternent (au moins 2 changements sur l'accueil, au moins une section claire), une matière (acier brossé), changements de section dessinés.
- **R10** Mouvement signé : entrée, révélation liée à l'objet, interaction signature, transition avec élément partagé (400 à 700 ms), survols à 2 propriétés sur tous les liens, tout coupé en reduced-motion.
- **R11** Carte de 181 lignes (> 60) : familles repliables, filtre, sélection illustrée en tête, index collant aussi en mobile, < 6 000 px de hauteur mobile à l'ouverture ; 3 niveaux (vedette, signatures, reste) ; rubriques insécables ; données normalisées.
- **R12** Tous les prix de `donnees.json` sur la ligne de leur plat.
- **R13** L'accueil nomme au moins 3 plats réels avec leur prix (tiroirs).
- **R14** Rien d'affirmé sans valeur sûre : suggestions de novembre 2026 affichées seulement si la date de build est en novembre 2026 ; pas de statut ouvert/fermé (jours fériés incomplets) ; offre à emporter dite sans le détail contradictoire.
- **R15** Chaque fait à un seul endroit : tableau des horaires seulement sur la page infos, résumé d'une ligne dans le pied ; pas de frise (2 dates seulement) ; une grande citation par avis ; format fr-BE ; titres de section propres au lieu.
- **R16** Une action principale par écran (Appeler pour réserver, ou Commander à emporter), pleine, en brique ; téléphone en très grand une seule fois (page infos) ; chaque page finit par un appel propre ; en-tête sticky avec le logo réel ; liens externes signalés ; plan stylisé sur la page infos ; Facebook et Tripadvisor mis en avant ; pied du restaurant complet au-dessus du pied KYW inchangé.
- **R17** Héros mobile composé à part (object-position explicite) : marque, image et action dans 390 × 844 ; rien de tronqué ; index défilant avec indice.
- **R18** h1 des pages intérieures dans les 500 premiers pixels à 1 440 × 900.
- **R19** Liste de livraison : og:* + og:image 1 200 × 630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices woff2 ≤ 60 Ko préchargées sans CSS Google, images AVIF/WebP. Vérifiée par `controle/livraison.mjs` (échec = code 1).
- **R20** Relecture visuelle composant par composant à 1 440 et 390, deux tours au plus, liste dans `CONTROLE.md`.

### Don'ts propres au lieu
- Pas de vert-blanc-rouge en dehors des filets du logo. Pas de crème + serif d'affiche + italique coloré. Pas de numéros de casier inventés : les casiers ne portent que leurs deux boutons.
- Pas de photo de banque d'images. Pas de note chiffrée (aucune note sûre).

## Outils D5

Retenus (4) :
- **O1 Nom en affiche** : le nom court « Pizzeria Doria » gravé sur le mur de casiers, comme une plaque de banque ; h1 de l'accueil.
- **O7 Plats signatures en affiche** : quatre plats réels tirés du mur dans des tiroirs (nom en grand, ingrédients, prix), sur l'accueil.
- **O8 Horaires en image** : grille jours × services en casiers (fermé = porte graphite, aujourd'hui allumé), sur la page infos ; sans statut ouvert/fermé (R14, jours fériés incomplets).
- **O12 Index de carte enrichi** : index collant de plaques, une par famille, avec le nombre de lignes ; marqueur = les deux boutons du casier.

Écartés :
- **O2 Héros photo à fond perdu** : la photo du lieu fait 640 px de large, elle serait agrandie.
- **O3 Photo pleine largeur à mi-accueil** : aucune photo assez large (bouchons : 1 200 px au plus).
- **O4 Bandeau de chiffres réels** : notes et nombres d'avis `null` ; un bandeau serait décoratif.
- **O5 Note et distinctions** : aucune note ni distinction sûre.
- **O6 Grille complète des tarifs** : pas de formule à prix fixe hors cornets du midi, traités en liste.
- **O9 Contraste d'échelle des titres** : l'effet extrême est déjà pris par un seul élément par page (R8).
- **O10 Pages intérieures en côte à côte** : photos trop petites pour aller jusqu'au bord.
- **O11 Une section par espace** : un seul espace photographié.
- **O13** : retiré par d5.md.
