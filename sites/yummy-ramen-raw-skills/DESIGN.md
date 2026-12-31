---
version: alpha
name: Yummy Ramen — la carte numérotée
description: Site vitrine de Yummy Ramen (Namur) bâti sur la carte imprimée 2024 du restaurant.
colors:
  primary: "#E2AD4B"
  on-primary: "#1B120D"
  secondary: "#C62A22"
  surface: "#1B120D"
  on-surface: "#F2E8D5"
  surface-variant: "#0E0B09"
  paper: "#F2E8D5"
  on-paper: "#1B120D"
  muted: "#B9A88E"
typography:
  display-xl:
    fontFamily: Yuji Syuku
    fontSize: 13rem
    fontWeight: 400
    lineHeight: 0.9
  display:
    fontFamily: Yuji Syuku
    fontSize: 4rem
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: Shippori Mincho
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: Shippori Mincho
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Shippori Mincho
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.3
rounded:
  cadre: 10px
  pastille: 3px
  disque: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  pastille-numero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pastille}"
    typography: "{typography.label}"
    size: 1.9em
  cadre-prix:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.cadre}"
    padding: 24px
  bouton-principal:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pastille}"
    padding: 16px
  bande-verticale:
    backgroundColor: "{colors.surface-variant}"
    textColor: "{colors.primary}"
    typography: "{typography.display}"
  disque-bol:
    backgroundColor: "{colors.surface-variant}"
    rounded: "{rounded.disque}"
---

# Yummy Ramen — la carte numérotée

## Overview
Objet directeur : la carte imprimée 2024 (`data/restaurants/yummy-ramen/photos/10-carte-2024.jpg`). Concept en une phrase : **la carte imprimée de Yummy Ramen numérote chaque bol ; le site en reprend les numéros, les cadres dorés et la colonne verticale.** Fond brun sombre à vagues, doré des cadres, crème du papier, rouge seulement dans le filet du disque-bol (le cercle du logo).

### Implementation principles
1. Chaque page se lit comme une page de la carte : un plat = une ligne numérotée, un prix aligné à droite, jamais plus gros que le nom.
2. Les composants de l'objet (ci-dessous) portent la composition ; pas de carte « générique » posée sur un fond.
3. Une seule photo forte (01) va au plus grand emplacement ; les photos d'aspect banque d'images restent petites, en disque, légendées « photo d'illustration ».
4. Tout le contenu se lit sans JS ; le JS n'ajoute que le filtre de la carte et (phase 2) le mouvement.
5. Données : uniquement `src/data/site.js`, qui lit `data/restaurants/yummy-ramen/donnees.json`.

## Colors
Palette tirée de la carte imprimée (`10-carte-2024.jpg`) et du logo (`06-logo.png`) :
- **surface #1B120D** : brun du fond de la carte (relevé sur la zone des ramen 1 à 6).
- **surface-variant #0E0B09** : la colonne noire « YUMMY RAMEN » de la carte.
- **paper #F2E8D5** : crème des noms de plats, sert de fond clair (au moins une section claire par page, R9).
- **primary #E2AD4B** (accent unique) : doré des filets et des numéros de la carte, proche du jaune du site actuel (#fcc24a). Boutons pleins, pastilles. Contraste : #1B120D sur #E2AD4B = 8,9:1 ; #E2AD4B sur #1B120D = 8,9:1.
- **secondary #C62A22** : rouge du cercle du logo, réservé au filet du disque-bol (jamais pour du texte courant).
- **muted #B9A88E** : texte secondaire sur brun (7,6:1).
Matière : motif de vagues (seigaiha) de la carte, redessiné en CSS (dégradés radiaux), à 6 % d'opacité sur les fonds bruns.

## Typography
Deux voix (R8), justifiées par la carte : **Yuji Syuku** (pinceau, affiche) répond au « YUMMY RAMEN » tracé au pinceau en tête de la carte ; **Shippori Mincho** (mincho, lecture) répond au serif des noms de plats et des prix de la carte. Contraste pinceau / serif, pas deux sans-serif voisines. Polices auto-hébergées, sous-ensemble latin français : 35 Ko au total (R19 ≤ 60 Ko).
Échelle à 5 niveaux : display-xl (une fois par page, > 100 px), display (titres de section), title, body (18 px), label (15 px minimum).

## Layout
Grille 12 colonnes, gouttière `clamp(16px, 4vw, 56px)`, largeur maximale 1360 px. Sections séparées par une forme (bord en vague de la matière, chevauchement d'un disque), pas de filet systématique.

## Elevation & Depth
Pas d'ombre portée. Profondeur par superposition : le titre pinceau passe sur le disque-bol.

## Shapes
Coins de 10 px pour le cadre-prix (comme la carte), 3 px pour les pastilles, disques parfaits pour les images.

## Components
Composants nommés du système de l'objet (R1) :
| Composant | Tiré de | Forme | Pages |
|---|---|---|---|
| **Pastille-numéro** (`.no`) | carrés numérotés 1 à 48 de la carte, lettres cerclées A–E | carré doré, numéral serif gras ; variante cerclée pour A–E | accueil (bouillons 1–3, n° 18), carte (chaque ramen et nouille), esprit (étapes du bol), infos (n° 26 de la rue) |
| **Cadre-prix** (`.cadre`) | listes encadrées 1–6 et « Supplément » de la carte | filet doré 1,5 px, coins 10 px, titre posé dans le filet, prix alignés à droite avec points de conduite | accueil (bouillons), carte (suppléments, familles), esprit (suppléments du bol), infos (horaires) |
| **Bande verticale** (`.bande`) | colonne noire « Y U M M Y / R A M E N », mots « MENU », « ACCOMPAGNEMENTS » écrits en colonne | lettres empilées en pinceau doré sur noir, rail de gauche | accueil (scène), carte (index des familles), esprit, infos |
| **Disque-bol** (`.disque`) | bols photographiés d'en haut en cercles sur la carte + cercle rouge du logo | image en disque, filet rouge décalé tracé comme un anneau | accueil (héros), carte (sélection illustrée), esprit (héros), 404 |
| **Fond à vagues** (`.vagues`) | motif du fond brun de la carte | seigaiha CSS à faible opacité | toutes les pages (fonds bruns) |

## Photos (R5, R6, R7) · table photo → emplacement
Inventaire par script (PIL, hors dépôt) : toutes en 1000 px de large sauf 05 (1000×668) et 10 (1804×2520). Affichage maximal = 1000 / 1,5 = **667 px CSS**. Ratios fixés : **1:1 en disque** (tous les plats), **3:2** non utilisé. Un héros par page. Traitement commun : légère montée de contraste et chaleur (`filter: saturate(1.05) contrast(1.04)`), disque.
| Rang | Photo | Qualité | Point focal | Emplacement |
|---|---|---|---|---|
| 1 | 01-ramen-signature.jpg | 4 | œuf mollet, 38 % / 70 % | **héros accueil**, disque 620 px max |
| 2 | 03-tempura.jpg | 3 | tempura levée, 50 % / 40 % | héros esprit, disque 440 px, « photo d'illustration » |
| 3 | 02-gyoza.jpg | 3 | gyozas, 55 % / 45 % | carte, sélection illustrée (disque 220 px) |
| 4 | 04-yakitori.jpg | 3 | brochettes, 50 % / 50 % | carte, sélection illustrée (disque 220 px) |
| — | 05-bol-pierre-bibimbap.jpg | 2 | — | **écartée** : plat absent de la carte, photo de stock |
| — | 06-logo.png | 2 | — | en-tête 44 px seulement (70 px natif) |
| — | 07, 08, 09 (planches) | 1 | — | écartées : visuels de menu, pas des photos |
| — | 10-carte-2024.jpg | 1 | — | écartée de l'affichage (filigrane) : source du système uniquement |
Pas de stratégie R7 nécessaire (une photo de produit forte existe) ; aucune icône SVG en formes primitives en héros.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : 5 composants de la carte imprimée (table ci-dessus) sur chaque page. Don't : un site valable pour un autre restaurant en changeant les textes.
- R2 Do : une ouverture propre par page, une forme exclusive par page (accueil : scène carte-recto ; carte : planche numérotée à familles ; esprit : bol décomposé en anneau ; infos : adresse et lien carte, sans plan dessiné). Don't : la charpente héros moitié/moitié → liste à filets → photo/texte → numéro géant → pied en colonnes.
- R3 Do : premier écran plein à 1440×900, titre pinceau qui chevauche le disque-bol. Don't : un vide de plus de 200 px dans une colonne.
- R4 Do : h1 accueil « Yummy Ramen » en pinceau ≥ 160 px, le plus gros du premier écran. Don't : une image du logo en guise de h1.
- R5 Do : 01 au plus grand emplacement, ≤ 667 px, srcset jusqu'à 1000 w. Don't : filet autour d'une photo, une photo en héros sur deux pages.
- R6 Do : le bol 01 en couleur au premier écran de l'accueil. Don't : objet vide ou photo floue en grand.
- R7 Do : sans objet ici (photo produit disponible). Don't : icône SVG primitive agrandie ; plus de 6 pictos.
- R8 Do : pinceau + mincho, texte ≥ 15 px, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- R9 Do : brun, crème, noir (3 fonds), doré seul accent, vagues en matière, au moins une section crème par page. Don't : filet systématique entre sections.
- R10 Do (phase 2) : entrée, révélation liée aux numéros, interaction signature (filtre de la carte qui « coche » les numéros), transition de page avec élément partagé (titre). Don't : mouvement sans `prefers-reduced-motion`.
- R11 Do : 89 lignes → familles repliables (`details`), filtre végétarien / épicé en tête de la liste (collant en bureau, amène la liste à l'écran et annonce le nombre), sélection illustrée en tête, index en bande verticale collante au-delà de 1000 px, barre d'onglets défilante en dessous (collante sous 760 px, avec une colonne de plats jusqu'à 1000 px), < 6 000 px en mobile à l'ouverture, 3 niveaux (vedette n° 18, signatures avec photo, reste). Don't : column-count sur la carte entière, rubrique coupée.
- R12 Do : les 89 prix sur la ligne de leur plat. Don't : un prix omis.
- R13 Do : l'accueil nomme tonkotsu, shoyu, miso (9,80 / 9,80 / 10,80 €), le Yummy's signature ramen (16,80 €) et les menus A à E (15,80 €).
- R14 Do : horaires de donnees.json en phrase, aucun statut ouvert / fermé, aucune affirmation hors données. Don't : « à confirmer », « source » visibles.
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; prix fr-BE (9,80 €), heures « 12 h – 15 h 30 ». Don't : un fait développé à deux endroits.
- R16 Do : bouton plein doré « Commander en ligne » (lien réel yummyramennamur.be) ; numéro en très grand une seule fois (page infos) ; CTA collant en mobile ; en-tête sticky avec le logo réel + nom en texte. Don't : deux CTA principaux dans un écran.
- R17 Do : héros mobile composé à part (disque plus petit, titre sur deux lignes, CTA dans les 844 px). Don't : titre coupé au pli.
- R18 Do : h1 des pages intérieures dans les 500 premiers px à 1440×900.
- R19 Do : og complet + og:image 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices woff2 préchargées ≤ 60 Ko, AVIF/WebP ; contrôle par `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant à 1440 et 390.
- R21 Do : flèches et repère externe en SVG inline (composant `Fleche.astro`), texte masqué « (nouvel onglet) ». Don't : ↗ → ✓ ☎ en texte ou en CSS.
- R22 Do : chaque image recadrée a `aspect-ratio` et `object-position` explicites ; débordements traités par conteneur. Don't : `overflow-x: hidden` sur html/body, largeur en JS.

## Outils raw-skills
| Outil | Décision | Raison tirée du lieu |
|---|---|---|
| O1 Nom en affiche | **retenu** | « Yummy Ramen » est tracé au pinceau en tête de la carte imprimée ; nom court et fort. |
| O7 Plats signatures en affiche | **retenu** | La carte met en avant le n° 18 « Yummy's signature ramen » et le n° 17 « Yummy's special ramen » (encadrés à part). |
| O12 Index de carte enrichi | **retenu** | 89 lignes en 7 familles ; marqueur = bande verticale de la carte (« MENU », « ACCOMPAGNEMENTS »). |
| O5 Note et distinctions en clair | **retenu** | Google 4,4 (266 avis) et 5 extraits d'avis réels dans donnees.json. |
| O6 Grille complète des tarifs | **retenu** | Les cinq menus A–E ont un prix fixe unique (15,80 €) : grille des lettres sur l'accueil. |
| O2 Héros photo à fond perdu | écarté | 01 fait 1000 px : un fond perdu à 1440 serait flou ; disque à la place. |
| O3 Photo pleine largeur | écarté | Aucune photo assez large ni de salle. |
| O4 Bandeau de chiffres | écarté | Pas 3 chiffres réels distincts et parlants (note, prix d'appel déjà ailleurs). |
| O8 Horaires en image | écarté | Six jours identiques : une phrase suffit (R15). |
| O9 Contraste d'échelle des titres | écarté | L'échelle est déjà portée par O1 ; garder un effet > 100 px par page. |
| O10 Pages intérieures côte à côte | écarté | Pas de photo du lieu ; l'esprit s'ouvre sur le disque-bol. |
| O11 Une section par espace | écarté | Aucune photo de salle, terrasse ou façade. |

## Décisions de la révision 1 (31/12/2026)
- Menus A à E au téléphone : liste verticale (le défilement horizontal coupait les libellés et n'était pas accessible au clavier).
- Le bol : le disque central porte la photo de ramen du restaurant (le disque vide ressemblait à une image manquante).
- Accueil : titre sans chevauchement du bol ; deux colonnes jusqu'à 900 px.
- Infos : plan stylisé et coordonnées retirés (n'aidaient pas à venir).
