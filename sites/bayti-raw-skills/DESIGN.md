---
version: alpha
name: Bayti — le carreau vert
description: Site vitrine de Bayti (Namur), composé comme le carrelage vert émaillé sur lequel ses mezzés sont photographiés.
colors:
  carreau: "#1d3634"
  carreau-profond: "#142624"
  email: "#6f8a88"
  joint: "#d9d6cc"
  creme: "#f4efe5"
  kraft: "#c89a68"
  betterave: "#a3122a"
  encre: "#1d3634"
  texte-clair: "#f4efe5"
  texte-doux: "#4a5a57"
typography:
  affiche:
    fontFamily: Anton
    fontSize: 136px
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: 0em
  titre:
    fontFamily: Anton
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1
  sous-titre:
    fontFamily: Spectral
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.2
  lecture:
    fontFamily: Spectral
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  detail:
    fontFamily: Spectral
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
rounded:
  carreau: 3px
  bouton: 3px
spacing:
  joint: 4px
  case: 24px
  section: 120px
components:
  bouton-principal:
    backgroundColor: "{colors.betterave}"
    textColor: "{colors.texte-clair}"
    rounded: "{rounded.bouton}"
    padding: 16px
  carreau-case:
    backgroundColor: "{colors.carreau}"
    textColor: "{colors.texte-clair}"
    rounded: "{rounded.carreau}"
    padding: 24px
  bande-creme:
    backgroundColor: "{colors.creme}"
    textColor: "{colors.encre}"
  bande-kraft:
    backgroundColor: "{colors.kraft}"
    textColor: "{colors.encre}"
---

# Bayti — le carreau vert

## Overview
Chez Bayti, les mezzés se posent sur le carreau vert ; le site est ce carrelage, chaque plat y a sa case. Objet directeur : le carreau carré vert sombre, émaillé, à joint clair (`data/restaurants/bayti/photos/27-olives-fond-carrelage-vert.jpg`). Voir `DIRECTION.md`.

## Implementation principles
- **Typographie** : Anton (grotesque condensée, parente du logo « Bayti » du site actuel) pour l'affiche ; Spectral (serif de lecture, contraste fort avec la condensée) pour le texte. Échelle à 5 niveaux (affiche, titre, sous-titre, lecture, détail). Un seul titre de plus de 100 px par page.
- **Couleur** : vert carreau en fond sombre, crème en fond clair, kraft en troisième fond (une bande au plus par page). Un seul accent : rouge betterave, réservé au bouton principal et aux marques de prix vedette.
- **Espacement** : tout se cale sur la grille de carreaux (case de 24 px de gouttière, joint de 4 px). Sections de 120 px en bureau, 72 px en mobile.
- **Image** : photos posées dans la grille (masque « carreau », angles de 3 px), jamais de filet autour ; un héros par page ; traitement commun léger (contraste + chaleur).
- **Hiérarchie** : une action principale par écran (réserver le soir) ; le comptoir se signale par l'adresse et les horaires, sans second bouton plein.

## Colors
Palette tirée des photos (échantillons au script, voir `ETAT.md`) :
| Rôle | Couleur | Fichier source |
|---|---|---|
| carreau (fond sombre) | `#1d3634` | `29-olives-vertes.jpg` (#283f3d) et `30-mutabal-aubergine.jpg` (#192e2c) |
| émail (reflet, matière) | `#6f8a88` | `27-olives-fond-carrelage-vert.jpg` (#556c71, éclairci) |
| joint (filets de la grille) | `#d9d6cc` | joints clairs de `27` à `32` |
| kraft (troisième fond) | `#c89a68` | bords des bols `23-salade-betterave-feta.jpg` |
| crème (fond clair) | `#f4efe5` | houmous, labneh (`30`, `32`) |
| betterave (accent unique) | `#a3122a` | `28-pickles-navet.jpg` (#810b18, avivé) |

Contrastes : crème sur carreau 11,6:1 ; carreau sur crème 11,6:1 ; crème sur betterave 6,9:1 ; carreau sur kraft 5,3:1.

## Typography
Deux voix (R8) : **Anton** (affiche, capitales et bas de casse, interlignage 0,9) et **Spectral** 400/600 (lecture ≥ 17 px, détails ≥ 15 px). Polices auto-hébergées en woff2, sous-ensemble latin (pyftsubset), 52,8 Ko au total, Anton et Spectral 400 préchargées. Échelle : 136 / 56 / 26 / 18 / 15 px en bureau ; 64 / 38 / 22 / 17 / 15 px en mobile (clamp).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Carreau** (`.carreau`) | case carrée vert émaillé : fond `carreau`, reflet d'émail en dégradé diagonal, angle 3 px ; porte un plat, un jour, un service. | accueil (8 services en frise), carte (menu du soir, signatures), infos (horaires), maison (coffret) |
| **Joint** (`.calepinage`) | grille de carreaux séparés par un joint clair de 4 px (le fond `joint` apparaît entre les cases) ; c'est la seule « ligne » du site, jamais un filet décoratif. | toutes les pages |
| **Photo posée** (`.pose`) | photo recadrée en carreau carré (1:1) ou en double carreau (2:1), placée dans la grille, coins de 3 px, jamais de cadre. | toutes les pages |
| **Émail** (`.email`) | matière : reflet de lumière diagonal + grain léger sur les fonds `carreau`, comme la glaçure des photos 27 à 32. | toutes les pages (fonds sombres) |
| **Mur** (`.mur`) | scène pleine page : la photo héros vue à travers une grille de joints (le carrelage recouvre l'image), titre posé sur les carreaux. | accueil (scène), 404 |

## Table photo → emplacement (R5, R6, R7)
Classement par qualité (index.json + revue de la planche) ; affichage maximal = largeur source / 1,5.
| Rang | Photo | Source | Emplacement | Largeur max affichée |
|---|---|---|---|---|
| 1 | 01-hero-mezzes-herbes | 2400×1043 | héros accueil (Mur), le produit en couleur | 1600 |
| 2 | 12-mezzes-rouleaux-kefta | 2400×1714 | héros carte (double carreau) | 1600 |
| 3 | 11-desserts-ashta-semoule | 2400×1920 | carte, signature desserts | 1600 |
| 4 | 17-mezzes-vue-dessus-pelouse | 2048×1463 | héros maison | 1365 |
| 5 | 02-mezzes-feuilles-automne | 2048×1639 | accueil, photo pleine largeur à mi-page (O3) | 1365 |
| 6 | 13-rakakat-kebbeh-fond-noir | 2048×1639 | carte, signature mezzés chauds | 1365 |
| 7 | 33-kebbeh-boulgour-grenade, 23-salade-betterave-feta, 26-maghmour | 1080² | accueil, plats en affiche (carreaux 1:1) | 720 |
| 8 | 30-mutabal, 31-salade-carotte, 32-houmous, 28-pickles | 1714×2400 | carte, carreaux du comptoir (recadrage carré) | 1140 |
| 9 | 43-brochettes, 38-saucisses | 2400² / 1300² | carte, grillades / chauds | 866 |
| 10 | 45-baklava, 44-cookies, 51-simit, 50-pain | 1124 à 2143 | carte desserts / accompagnements | 749 à 1428 |
| 11 | 04-boite-traiteur-ouverte, 03-coffret | 2048×1463 | maison, Bayti chez vous | 1365 |
| 12 | 19-mezzes-ail-des-ours | 2048×1463 | infos, héros (lieu sans façade) | 1365 |
| 13 | 09-kebbeh-falafel-mains | 2400×1714 | 404 | 1600 |

Écartées : 05-buffet-evenement (qualité 3, nappe rouge saturée qui contredit le vert), 10 (doublon portrait de 02), 14, 16, 18, 20, 42, 46 (doublons de sujet), 27, 29 (gardées comme preuves de l'objet, pas affichées : un bol vide de contexte en grand serait « objet vide »). Il n'y a ni façade ni salle : la stratégie R7 « meilleure photo d'ambiance » s'applique aux pages maison et infos (mezzés sur pelouse et ail des ours), et le plan stylisé de la rue du Pont tient lieu de façade.

Ratios fixés : 1:1 (carreau), 2:1 (double carreau), 21:9 (Mur, pleine largeur). Un héros par page, jamais deux fois la même photo en héros. Traitement commun : `filter: contrast(1.04) saturate(1.06)`.

## Do's and Don'ts (R1 à R22)
- **R1** Do : carreau, joint, photo posée, émail et mur réutilisés sur chaque page. Don't : la grille comme simple fond décoratif.
- **R2** Don't : la charpente héros/moitié photo/liste à filets/numéro géant/pied. Do : une scène « Mur » sur l'accueil ; une forme exclusive par page (voir PLAN-SECTIONS.md) ; au plus 2 photo/texte par page, jamais de suite.
- **R3** Do : premier écran plein, titre posé sur l'image (surimpression dans le Mur). Don't : demi-largeur vide.
- **R4** Do : h1 de l'accueil « Bayti, mezzés du Levant rue du Pont » ≥ 88 px à 1440, élément le plus gros.
- **R5** Do : table ci-dessus ; srcset jusqu'à la largeur native ; Don't : filet autour d'une photo, même héros sur deux pages.
- **R6** Do : héros accueil = mezzés en couleur (photo 01).
- **R7** Do : sans façade, photo d'ambiance + plan stylisé ; Don't : icône SVG primitive en héros ; ≤ 6 pictos.
- **R8** Do : Anton + Spectral ; texte ≥ 15 px ; un seul effet > 100 px par page, différent d'une page à l'autre ; prix jamais plus grand que le nom du plat.
- **R9** Do : fonds carreau / crème / kraft (3 au plus), accent betterave seul ; alternance (≥ 2 changements à l'accueil) ; matière émail ; transitions dessinées par la grille (débord de carreaux), pas par filets.
- **R10** (phase 2) Do : entrée « pose des carreaux », révélation case par case, interaction « carreau qui se retourne » sur la carte, transition de page à élément partagé (h1) ; tout coupé en reduced-motion.
- **R11** Do : comptoir de 34 lignes → grille régulière + navigation collante par familles ; 3 niveaux : vedette (menus), signatures avec photo, reste. Rubriques insécables. « Prix sur place » jamais nécessaire (tous les prix du comptoir sont connus ; le menu du soir a un prix global).
- **R12** Do : chaque prix de donnees.json sur la ligne de son plat.
- **R13** Do : accueil nomme ≥ 3 plats ou formules avec prix (Menu 8 services 45 €, Menu Découverte 28 €, kebbeh, houmous, maghmour…).
- **R14** Don't : statut ouvert/fermé, nombre d'avis non vérifié (« +150 »), chef, année. Do : « 4,9 sur Google » seulement (note affichée par le site client), étiquetée.
- **R15** Do : horaires complets seulement sur infos (tableau, car les jours diffèrent), une ligne dans le pied ; fr-BE (18 h, 8 €, 7,50 €).
- **R16** Do : bouton plein betterave « Réserver une table » (Barestho) ; numéro en très grand une seule fois (infos) ; en-tête sticky avec « Bayti » en texte HTML (pas de logo vectoriel) ; liens externes signalés ; plan stylisé sur infos ; pied du restaurant complet au-dessus du pied KYW.
- **R17** Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844.
- **R18** Do : h1 des pages intérieures dans les 500 premiers px.
- **R19** Do : og 1200×630 composées, favicon + apple-touch, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôle `verifier-livraison.mjs`.
- **R20** (phase 3) Do : relecture visuelle composant par composant.
- **R21** Don't : aucun glyphe ↗ → ✓ ☎ ★ ; Do : un composant `Fleche.astro` SVG inline, « (nouvel onglet) » masqué.
- **R22** Do : aspect-ratio + object-position sur chaque image recadrée ; pas de `vw` calculé ni d'`overflow-x` sur html/body.

## Outils raw-skills
Retenus (6) :
- **O2 Héros photo à fond perdu** : la photo 01 (2400 px, produit en couleur) est la meilleure ; elle porte le Mur.
- **O3 Photo pleine largeur à mi-accueil** : 02 (six bols sur feuilles d'automne) ; légende = l'avis réel de Brenda C.
- **O5 Note en clair** : 4,9 sur Google, chiffre affiché par le site client, étiqueté ; pas de nombre d'avis (non vérifié).
- **O7 Plats en affiche** : trois plats du comptoir en carreaux photo avec prix (kebbeh, betterave-fêta, maghmour).
- **O8 Horaires en image** : grille jours × services en carreaux (fermé en sombre) ; sans statut calculé (R14 : aucune donnée de fériés).
- **O12 Index de carte enrichi** : index collant des 5 familles du comptoir, marqueur = petit carreau.

Écartés :
- O1 Nom en affiche : « Bayti » est court mais le h1 doit dire quoi + où ; le nom en très grand est gardé pour la 404.
- O4 Bandeau de chiffres réels : pas 3 chiffres réels sûrs (nombre d'avis non vérifié, aucune année).
- O6 Grille complète des tarifs : les formules sont deux ; elles vont en vedette de carte, pas en grille sur l'accueil.
- O9 Contraste d'échelle des titres : redondant avec l'affiche Anton déjà limitée à un effet par page.
- O10 Pages intérieures côte à côte : pas de photo de lieu ; la maison s'ouvre sur un Mur partiel.
- O11 Une section par espace : aucun espace photographié.

## Mouvement (R10, phase 2)
Une seule courbe, la pose d'un carreau (`cubic-bezier(0.2, 0.7, 0.2, 1)`), aucune boucle infinie, tout coupé sous `prefers-reduced-motion` ; contenu visible sans JS (`src/styles/mouvement.css`, `src/scripts/mouvement.js`).
- **Entrée** : le Mur se carrelle (photo qui se pose, joints tracés, carreau du titre qui monte, lignes en cascade).
- **Révélation** : dans chaque calepinage, le joint d'abord, puis les carreaux se posent un à un.
- **Signature** : la lumière glisse sur l'émail (reflet radial qui suit le pointeur, inclinaison ± 2,5°).
- **Transition de page** : le h1 est l'élément partagé (`titre-tete`, 560 ms), l'ancien titre sort avant que le nouveau entre.
- **Survols** : bouton cerné d'un joint et soulevé ; liens au soulignement creusé et épaissi ; petit carreau d'index qui pivote en losange.

## Révision 1 (30/12/2026, REVUE-1) : décisions qui remplacent le texte ci-dessus
- Mur : panneau titre ≤ 45 % de la largeur au-delà de 900 px, hauteur du Mur bornée à 660 px (la photo 2,3:1 n'est pas agrandie au-delà de 1,3 à DPR 2) ; joints sur la photo à 2 px et 30 % d'opacité.
- Mur mobile en hauteur : source portrait `10-mezzes-feuilles-portrait` ; titre coupé « Bayti, / mezzés / du Levant / rue du Pont », interligne 1,05.
- Focus : variable `--focus` par surface (crème sur fond sombre, betterave sur fond clair).
- La maison : section des trois carreaux de valeurs supprimée (redites) ; traiteur et contact réunis dans le seul bloc « Bayti chez vous » (l'appel kraft de fin devient un carreau kraft).
- Copie : la métaphore du carrelage ne reste que sur la 404.
