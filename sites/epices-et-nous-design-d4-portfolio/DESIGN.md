---
version: alpha
name: Épices & Nous · D4 « Le mât »
description: Site vitrine d'Épices & Nous (Erpent). Direction tirée du mât-enseigne brun de la façade et de son disque à points orange.
colors:
  mat: "#2B201B"
  taupe: "#564F41"
  girolle: "#F79E35"
  girolle-texte: "#9A4A00"
  crepi: "#EEEBE6"
  nappe: "#FFFFFF"
  sur-mat: "#EEEBE6"
  sur-mat-doux: "#C9BFB2"
  primary: "{colors.girolle}"
  on-primary: "{colors.mat}"
  surface: "{colors.crepi}"
  on-surface: "{colors.mat}"
typography:
  display-xl:
    fontFamily: Outfit
    fontSize: 128px
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: -0.035em
  display-lg:
    fontFamily: Outfit
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  plat-affiche:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.015em
  title-md:
    fontFamily: Outfit
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.2
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  prix:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "\"tnum\" 1"
rounded:
  none: 0px
  sm: 2px
  dot: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
motion:
  survol:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  presse:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  bouton-reserver:
    backgroundColor: "{colors.girolle}"
    textColor: "{colors.mat}"
    rounded: "{rounded.sm}"
    padding: 14px
  bouton-reserver-hover:
    backgroundColor: "{colors.nappe}"
    textColor: "{colors.mat}"
  bandeau-mat:
    backgroundColor: "{colors.mat}"
    textColor: "{colors.sur-mat}"
  bandeau-girolle:
    backgroundColor: "{colors.girolle}"
    textColor: "{colors.mat}"
  section-crepi:
    backgroundColor: "{colors.crepi}"
    textColor: "{colors.mat}"
  section-nappe:
    backgroundColor: "{colors.nappe}"
    textColor: "{colors.taupe}"
  lien-texte:
    textColor: "{colors.girolle-texte}"
  pied-texte-secondaire:
    backgroundColor: "{colors.mat}"
    textColor: "{colors.sur-mat-doux}"
---

# Épices & Nous · D4 « Le mât »

## Overview

### Direction artistique (website-art-direction)

**Cadre.** Site vitrine de 4 pages (accueil, carte, la maison, infos) pour un restaurant de couple à Erpent. Public : convives namurois qui cherchent une table de cuisine française de saison, et qui veulent la carte, le prix du menu et un moyen de réserver. Décision : choisir une direction visuelle avant tout code. Décideur : l'agent (l'étape « stop for approval » est remplacée par un choix motivé, voir plus bas).

**Preuves et limites.** Matière visuelle : 24 photos (`photos/01` à `24`), 4 fichiers de logo (`25` à `28`), captures du site Wix actuel (`site-actuel/`). Faits : `donnees.json` seul. Manquent : note publique, avis, carte des vins, photos de desserts, terrasse photographiée, coordonnées GPS. Conséquence : pas de bandeau de note, pas de section boissons, pas de photo de dessert ni de terrasse.

**Audit du site actuel — observations.** Fond brun taupe plein en haut de page, accents orange du logo sur les boutons, façade détourée en héros, titres en serif italique orange (« Notre histoire »), texte centré, photos de plats sous cadre blanc avec marges, carte et horaires bien présents en texte.
**Hypothèses de design.** La façade détourée prend la place d'une assiette alors que les photos de plats sont la meilleure matière du dossier. Le serif italique orange n'a aucun lien avec le logo (géométrique, bas de casse, sans empattement). Le brun et l'orange du logo sont justes et identifiables : ils sont aussi sur le mât de la façade.

**Trois directions, chacune sur un objet réel du lieu.**
1. **« Le mât »** — objet : le mât-enseigne brun de la façade, avec le logo et la colonne de disques orange (`13-facade.jpg`, logo `25-logo-carre.png`). Concept : le site se lit comme l'enseigne. Grandes plaques brun « mât » qui portent le nom et le menu, l'orange girolle du logo pour l'action, le crépi gris clair de la façade comme fond. Un seul ornement : le disque à points du logo (cercle, point central, couronne de points), qui marque la rubrique active de la carte et le jour courant. Typo géométrique bas de casse, sœur du logo. Risques : brun + orange peut faire « automne » si on l'étale partout. Implications : fonds qui alternent crépi / nappe blanche / mât / girolle, photos de plats en grand dans des cadres francs.
2. **« L'ardoise »** — objet : les ardoises noires où sont dressés la biche et l'aloyau, avec leurs points de purée orange et jaune (`11-plat-biche-carottes.jpg`, `20-plat-viande-ardoise.jpg`). Concept : site sombre « ardoise », les points de purée deviennent la palette. Risques : direction sombre par défaut (réflexe IA), ardoise et points de purée se retrouvent dans des dizaines de restaurants. **Éliminée : transposable à un autre restaurant.**
3. **« La poêle inox »** — objet : la poêle inox des girolles et le passe de la cuisine (`10-cuisine-girolles-poele.jpg`, `21-cuisine-pass.jpg`). Concept : site « cuisine ouverte », gris acier, bon de commande. Risques : toute cuisine professionnelle a une poêle inox et un passe ; les girolles ne sont même pas sur la carte actuelle. **Éliminée : transposable et sans lien avec la carte.**

**Comparaison et choix.** Critères écrits : (a) singularité, (b) faisabilité avec les photos, (c) lisibilité de la carte.
- « Le mât » : (a) seul objet qui n'appartient qu'à ce lieu (logo et enseigne réels) ; (b) les photos de plats sur fond sombre (biche, saumon) se posent naturellement sur une plaque brune ; (c) carte sur fond clair, l'orange réservé aux prix d'appel et à l'action.
- « L'ardoise » : (a) faible ; (b) 2 photos seulement ; (c) carte sur fond noir, lecture plus pénible.
- « La poêle » : (a) faible ; (b) photos de cuisine bonnes mais hors carte ; (c) neutre.
**Recommandation retenue : « Le mât ».** Refero sert ensuite uniquement à l'exécution (voir plus bas).

### Implementation principles
- **Typography** : Outfit (géométrique, bas de casse ronds, cousine du logo) pour les titres et les noms de plats ; Source Sans 3 (humaniste, grande hauteur d'x) pour le texte courant et les prix en chiffres tabulaires. Titres en casse de phrase. Capitales espacées réservées à l'en-tête (nom) et aux étiquettes de 1 à 3 mots, deux au plus par page.
- **Color** : brun mât `#2B201B` (enseigne, `13-facade.jpg`) pour les plaques sombres et le texte ; taupe `#564F41` (lettres « épices » du logo, `25-logo-carre.png`) pour le texte secondaire ; orange girolle `#F79E35` (« & nous » du logo) pour l'action et une grande plaque par page ; crépi `#EEEBE6` (mur de la façade) et nappe blanche `#FFFFFF` (nappes de `05-salle-avant.jpg`) pour les fonds clairs. Jamais d'orange en texte sur fond clair : la variante `#9A4A00` sert aux liens.
- **Spacing** : marges de section 96 à 144 px à 1440, 64 à 96 px à 390. Plaques à bords droits (le mât est rectangulaire) ; seul le disque à points est rond.
- **Imagery** : des assiettes pleines, en grand, dans des cadres francs. Une photo de salle ou de façade n'est jamais l'image principale de l'accueil.
- **Hierarchy** : le nom ou le titre de page crie une fois par écran ; les noms de plats en affiche restent sous la taille des h2.

### Références d'exécution (Refero, sans abonnement : références embarquées)
Pas d'outils MCP Refero dans cette session : application du mode « bundled craft references » (typography.md, color.md, anti-ai-slop.md, craft-details.md). Décisions tirées : pas de crème + serif + mot en italique (tell n° 4), pas de cartes à ombre (tell n° 2), fond clair par défaut (tell n° 3), aucune bande latérale décorative (tell n° 6), une signature mémorable (le disque à points qui s'allume), `text-wrap: balance` sur les titres.

### Direction photo (design-imagery-photography)
**Inventaire** (`photos/`, 24 fichiers utiles + 4 logos ; largeur max d'affichage = native / 1,2) :
| Fichier | Taille | Sujet | Point focal | Largeur max |
|---|---|---|---|---|
| 11-plat-biche-carottes | 1840 × 1225 | biche tranchée, carottes, purées, ardoise | centre-gauche | 1533 |
| 20-plat-viande-ardoise | 1225 × 1840 | même plat, cadrage vertical | centre | 1020 |
| 14-plat-girolles-sauce | 1225 × 1840 | girolles, sauce versée | centre bas | 1020 |
| 03-plat-sauce-versee | 1225 × 1840 | beurre blanc versé sur scampis | haut-centre | 1020 |
| 23-amuse-bouche-veloutes | 1225 × 1840 | verrines de velouté | centre | 1020 |
| 05-salle-avant | 1333 × 2000 | salle avant, tables dressées | centre | 1110 |
| 12-salle-verriere | 1333 × 1934 | table sous la verrière | centre bas | 1110 |
| 04-table-verres | 1840 × 1225 | verres sur nappe, sombre | droite | 1533 |
| 08-cuisine-saumon-tranche | 2000 × 1989 | mains, saumon tranché | centre | 1666 |
| 10-cuisine-girolles-poele | 1840 × 1225 | poêle inox de girolles | centre | 1533 |
| 13-facade | 1280 × 1751 | façade et mât-enseigne | droite (mât) | 1066 |
Les autres (01, 02, 06, 07, 09, 15–19, 21, 22, 24) restent en réserve : doublons de sujet ou plats absents de la carte.

**DA photo** : sujet = assiettes de la maison et gestes de Denis en cuisine ; température chaude (tungstène) ; contraste moyen à fort, fonds sombres ; profondeur de champ courte ; pas de visage (mains seulement).
**Ratios** : 3:2 (paysage : héros d'accueil, bandes), 4:5 (portrait : photos d'appui et côte à côte), 16:9 en mobile pour le héros seulement. Rien d'autre.
**Traitement commun** : aucun filtre sur les plats (S4 : ni flou, ni désaturation, ni voile) ; cadre franc à bords droits ; fond de chargement = brun mât.
**Un héros par page** : accueil = `11-plat-biche-carottes` ; carte = `20-plat-viande-ardoise` (côte à côte, petit) ; la maison = `05-salle-avant` (côte à côte) ; infos = `13-facade` (côte à côte, l'adresse est lisible sur le mât).
**Affectation** : accueil → 11 (héros), 12 (la salle), 14 (entre les plats et le menu) ; carte → 20, 23 (menu) ; la maison → 05, 08, 10, 04 ; infos → 13. Aucune photo deux fois sur une page, aucune sur deux héros.
**Substitut graphique** : le disque à points du logo (SVG redessiné), là où il n'y a pas de photo.

## Colors

Palette tirée du lieu (S2) : brun mât relevé sur le mât de `13-facade.jpg` (pixels ≈ `#201816` à `#2A201C`) et taupe + orange relevés sur `25-logo-carre.png` (`#564F41`, `#F79E35`). L'orange girolle est le fond plein de la bande d'appel de chaque page ; le brun mât est le fond du héros d'accueil, du bandeau menu et du pied. Contrastes : mât sur girolle 8,0:1, mât sur crépi 14,6:1, taupe sur blanc 8,1:1, `#9A4A00` sur crépi 5,6:1, crépi sur mât 14,6:1.

## Typography

Outfit 500/600 (Google Fonts) pour l'affichage, Source Sans 3 400/600 pour le texte. Corps 18 px (20 px pour les chapeaux), interlignage 1,6, mesure 62 caractères max. Échelle : h1 accueil 128 px à 1440 (`clamp(56px, 9vw, 128px)`), h2 60 px, noms de plats en affiche 48 px, h3 26 px. Prix et horaires en chiffres tabulaires, `white-space: nowrap`.

## Layout

Grille 12 colonnes, gouttière 24 px, largeur de contenu 1320 px, plaques pleine largeur. Héros d'accueil : plaque mât 42 % / photo 58 %. Pages intérieures : côte à côte (texte ≤ 40 %, photo jusqu'au bord droit). Carte : une grille 2 colonnes à ≥ 1024 px.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des plaques de couleur qui se succèdent, comme les panneaux de l'enseigne.

## Shapes

Rectangles à bords droits (rayon 0 à 2 px). Seule forme ronde : le disque à points du logo, utilisé comme marqueur d'état.

## Motion & Micro-interaction

Pas d'animation d'entrée : tout est visible au chargement. Survols en 200 ms (`cubic-bezier(0.23, 1, 0.32, 1)`) : fond du bouton girolle → blanc, soulignement des liens qui s'étire (`::after`, scaleX), translation de 2 px des lignes de navigation de la carte. Pression : `scale(0.97)` en 160 ms. `@view-transition { navigation: auto; }`. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Phrases courtes, concrètes, au présent. On nomme les produits (biche, coucou de Malines, Saint-Jacques de Dieppe) et les gens (Denis, Sophie). Aucun chiffre ni fait hors `donnees.json`. Ce qui manque est omis.

## Components

- **Bouton Réserver** : fond girolle, texte mât, rayon 2 px ; survol fond blanc. Lien réel `https://www.epicesetnous.com/reservations`.
- **Lien Appeler** : `tel:+3281313224`, icône téléphone.
- **Ligne de plat** : nom (Outfit 500), description sur la même ligne de lecture, prix à droite en chiffres tabulaires.
- **Grille d'horaires** : 7 jours × midi / soir ; fermé en brun mât, jour courant marqué du disque à points (classe posée en JS, contenu lisible sans JS).
- **Disque à points** : SVG, cercle + point central + 8 points, taupe ou girolle.

## Outils D4

| Outil | Décision | Raison tirée du lieu |
|---|---|---|
| O1 Nom en affiche | écarté | Le nom a déjà sa forme dans le logo (bas de casse, j-ligature) ; un nom bord à bord en grotesque grasse ferait concurrence au vrai logo. Le h1 reste grand (S1) sans aller au bord à bord. |
| O2 Héros photo à fond perdu | **retenu** (forme « photo ≥ 55 % + panneau de la couleur de la photo ») | `11-plat-biche-carottes` fait 1840 px pour ~835 px affichés ; son ardoise sombre se prolonge dans la plaque brun mât. |
| O3 Photo pleine largeur à mi-accueil | écarté | Aucune vue ni salle assez large : les salles sont en portrait (1333 px), une bande 100 vw les agrandirait. |
| O4 Bandeau de chiffres réels | écarté | Trois chiffres seulement (1999, 52 €, 13,5/20), chacun dit mieux ailleurs ; un bandeau les rendrait décoratifs. |
| O5 Note et distinctions en clair | **retenu** | `donnees.json` : Gault&Millau 13,5/20 et Guide Michelin (recommandé, 2024). Dans le premier écran, en 15 px gras, source en étiquette. |
| O6 Grille complète des tarifs | **retenu** | Le menu 3 services à 52 € est le prix fixe de la maison : bandeau mât, « 52 € » en chiffres d'affiche girolle, les trois services en grille. |
| O7 Plats signatures en affiche | **retenu** (bande « à la carte ») | Quatre plats de la carte aux noms forts (biche, Saint-Jacques, ris de veau, coucou de Malines) : nom en grand, ingrédients, prix. |
| O8 Horaires en image | **retenu** | Horaires irréguliers : deux services du mardi au vendredi, le soir seul le samedi, fermé dimanche et lundi. Grille jours × services. Pas de statut ouvert/fermé (aucune donnée de congés). |
| O9 Contraste d'échelle des titres | écarté | Direction d'enseigne, pas éditoriale. |
| O10 Pages intérieures en côte à côte | **retenu** | La maison (salle avant) et les infos (façade avec le mât) ont chacune une bonne photo verticale. |
| O11 Une section par espace | écarté | Deux espaces photographiés en portrait, pas de terrasse : trop mince, et un zigzag de plus. |
| O12 Index de carte enrichi | écarté | 18 plats en 3 rubriques + 1 menu : une navigation collante simple suffit. |
| O13 Variantes de la bande d'appel | écarté comme outil | Les phrases changent quand même d'une page à l'autre, mais sans numéro en affiche. |

## Do's and Don'ts

### Socle D4 (obligatoire, contrôlé après build)
- **S1** Titre du héros dominant : h1 d'accueil = « Épices & Nous » en Outfit, ≥ 88 px à 1440 (128 px), ≥ 80 % de la largeur ou ≤ 3 lignes à 390, élément typographique le plus gros du premier écran ; paragraphe suivant ≤ 2 lignes ; jamais une copie du logo.
- **S2** Palette tirée du lieu : brun mât (`13-facade.jpg`) et girolle (`25-logo-carre.png`) en accent et en fond d'au moins un bandeau plein.
- **S3** Fonds qui alternent : ≥ 3 changements de fond sur l'accueil ; girolle en grande surface sur chaque page ; ≥ 2 sections claires.
- **S4** Nourriture d'abord : assiette pleine en couleur dans le premier écran (biche), jamais de salle, de verre ou d'assiette vide en image principale, aucun flou ni désaturation sur les plats.
- **S5** Bouton d'action principal plein : « Réserver » en girolle, l'élément le plus saturé du premier écran ; l'appel porte l'icône téléphone.
- **S6** En-tête sticky, nom en texte HTML en capitales ≥ 13 px ; à 390 une ligne ≤ 64 px et « Réserver » hors du menu replié.
- **S7** Premier écran mobile (390 × 844) : h1, bouton Réserver et photo bord à bord, rien de décoratif avant le h1.
- **S8** Tous les prix de `donnees.json` affichés sur la ligne de leur plat.
- **S9** Carte : une seule grille, 2 colonnes à ≥ 1024 px, description sur la ligne du nom, noms en police proportionnelle, même format pour chaque rubrique.
- **S10** Navigation de rubriques collante à 1440 et 390, rubrique en cours marquée (IntersectionObserver).
- **S11** L'accueil nomme au moins 3 plats réels avec leur prix.
- **S12** Horaires en grille de 7 jours sur la page infos et dans le pied, jour courant marqué, jours fermés visibles.
- **S13** Chaque page finit, avant le pied, par une bande girolle avec le téléphone en `tel:` et le lien de réservation.
- **S14** Pied du restaurant complet sur fond brun mât : adresse + itinéraire, horaires, téléphone, Réserver, Facebook, liens des pages ; pied KYW inchangé dessous.
- **S15** Pages intérieures : h1 dans les 500 premiers pixels à 1440 × 900.
- **S16** Survols mesurables (fond, transform ou `::after`) en 150–300 ms ; `@view-transition` ; neutralisés sous reduced-motion.
- **S17** Titres de section : phrases courtes propres au lieu, avec un verbe ou une image concrète ; pas d'étiquette seule, pas de triade, pas de slogan, pas de « pas X, mais Y ».

### Do
- Faire entrer le brun et l'orange par plaques entières, jamais par petites touches partout.
- Nommer les produits tels qu'écrits dans la carte.
- Garder le disque à points pour les états (rubrique active, jour courant) et nulle part ailleurs.

### Don't
- Pas de crème + serif + mot en italique coloré, pas de sur-titres numérotés « 01 », pas de rangée de 3 cartes, pas de note en chiffre géant.
- Pas de « à confirmer », source ou note de méthode visible.
- Pas de mention saisonnière ni d'année en dur hors faits datés (1999, Michelin 2024, Vlan 2025).
