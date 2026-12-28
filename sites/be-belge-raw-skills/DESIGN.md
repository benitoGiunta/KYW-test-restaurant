---
name: Be Belge… et d'ailleurs · la plaque et la tôle
colors:
  primary: "#4a2545"
  acier: "#2f3133"
  acier-clair: "#55585b"
  creme: "#f3ece0"
  pierre: "#d8cbb4"
  encre: "#1f1b1a"
  violet: "#4a2545"
  violet-clair: "#b98bb5"
  laiton: "#c9a46a"
typography:
  affiche:
    fontFamily: Fraunces
    fontWeight: 600
    fontStyle: italic
  lecture:
    fontFamily: Jost
    fontWeight: 400
rounded:
  plaque: 3px
  trou: 999px
spacing:
  base: 8px
  section: 120px
---

# DESIGN.md · Be Belge… et d'ailleurs (variante raw-skills)

## Implementation principles
1. L'enseigne de `07-enseigne.jpg` est le système : une **plaque** d'acier vissée sur une **tôle perforée**. Tout titre de page est une plaque ; toute bande sombre est une tôle.
2. La photo montre le lieu (aucune photo de plat n'existe : R7, système typographique pour les plats).
3. Statique d'abord : tout le contenu est lisible sans JS ; le mouvement viendra en phase 2 et sera coupé sous `prefers-reduced-motion`.
4. Chaque fait vient de `data/restaurants/be-belge/donnees.json`, centralisé dans `src/data.ts`.

## Palette du lieu (R9)
| Jeton | Valeur | Origine (fichier) |
|---|---|---|
| acier | #2f3133 | plaque de l'enseigne, `07-enseigne.jpg` |
| acier-clair | #55585b | reflets brossés de la plaque, `07` |
| creme | #f3ece0 | lettres du logo version claire, `11-logo-pictogramme.png` |
| pierre | #d8cbb4 | mur de pierre, `01-salle-cheminee.webp` |
| violet (accent unique, CTA) | #4a2545 | points et fond du logo, `11` |
| laiton | #c9a46a | script doré « be Belge », `07` (filets de vis, jamais du texte courant) |
Trois fonds de section : crème, pierre, acier (tôle). Un accent : violet. Matière : tôle perforée (trous en quinconce, CSS radial-gradient) et brossé de la plaque (dégradé linéaire).
Contrastes : encre/crème 15,9:1 ; crème/acier 11,6:1 ; crème/violet 11,2:1 ; violet/crème (liens) 11,2:1.

## Deux voix typographiques (R8)
- **Affiche** : Fraunces 600 italique. Justification : le « be Belge » de l'enseigne et du logo est un script penché ; une capitale italique à empattements doux en garde l'inclinaison sans pastiche de script illisible.
- **Lecture** : Jost 400/500. Justification : géométrique à « o » parfaitement ronds, comme les trous de la tôle ; contraste net avec l'italique.
- Échelle (5 niveaux) : 15–17 px corps, 20 px chapeau, 28–34 px h3, 44–64 px h2, h1 88–132 px (≥ 88 px à 1440). Un seul effet > 100 px par page. Prix jamais plus grands que le nom du plat.
- Polices woff2 sous-ensemble latin auto-hébergées, préchargées : 23,4 + 9,0 + 10,1 = 42,5 Ko.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Plaque** | cartouche acier brossé, 4 vis laiton aux coins (pseudo-éléments), porte h1, tarifs, téléphone | toutes (h1 de chaque page, tarifs accueil, ardoise carte, téléphone infos, CTA de fin) |
| **Tôle** | champ de trous ronds en quinconce (`radial-gradient`), fond des bandes sombres ; fenêtres découpées pour les photos | accueil (scène, bande dehors), carte (sous l'ardoise), maison (ouverture), infos (tableau des heures) |
| **Suite** | points de conduite ronds « … » (repris de « … et d'ailleurs ») entre plat et prix, et séparateur de section | carte, accueil (menu), maison (citation), infos (heures) |
| **Vis** | repère rond laiton numéroté pour étiquettes et listes | maison (espaces), infos (accès), accueil (groupes) |

## Direction photo (R5, R6, R7)
Classement qualité (inventaire par script hors dépôt : toutes en 2000 × 1500 sauf `10` 1651 × 2560 après recadrage de la bande blanche) :
| Rang | Photo | Sujet | Point focal | Emplacement |
|---|---|---|---|---|
| 1 | 01-salle-cheminee | salle, pierre, cheminée | centre gauche (tables) | héros accueil (scène, ≤ 1320 px) |
| 2 | 03-salle-tableaux | table dressée, triptyque | gauche | héros carte |
| 3 | 07-enseigne | l'objet directeur | centre | héros maison, entière |
| 4 | 02-facade-jardin | jardin et bâtiment | horizon | héros infos |
| 5 | 06-terrasse | terrasse ombragée | bas gauche | accueil, bande dehors |
| 6 | 05-brasero-terrasse | foyer à feu | bas | accueil, bande dehors |
| 7 | 04-salle-banquette | banquette | centre | maison, espaces |
| 8 | 10-salle-profondeur | salle en profondeur (verticale) | centre | maison, espaces |
| 9 | 08-bar-buffet | buffet, bouteilles | centre | maison, espaces (petit) |
| 10 | 09-applique-murale | luminaire | centre | écartée : objet décoratif sans lien avec la cuisine ni l'enseigne |
Logos `11`, `12` : en-tête (logo long crème sur acier), icônes. Ratios : 4:3 (paysage), 3:4 (portrait), 16:9 (bandes). Un héros par page, jamais deux fois le même. Traitement commun : légère désaturation chaude (`filter: saturate(.92) contrast(1.03)`), pas de filet autour. Affichage maximal = 2000 / 1,5 = 1333 px : aucune photo ne dépasse 1320 px de large. Plats : aucune photo → **stratégie R7 « système typographique fort »** (noms en Fraunces italique sur plaque, points de suite).

## Do's and Don'ts (R1 à R20)
- **R1** Do : plaque, tôle, suite, vis sur chaque page. Don't : une enseigne générique transposable.
- **R2** Don't : héros moitié/moitié → liste à filets → photo/texte → numéro géant → pied en colonnes. Do : une scène pleine page sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md).
- **R3** Do : premier écran plein, h1 en plaque chevauchant la photo. Don't : vide > 200 px.
- **R4** Do : h1 « Cuisine belge et d'ailleurs, à Wépion » ≥ 88 px. Don't : copier le logo en h1.
- **R5** Do : table ci-dessus, srcset jusqu'à 2000 px. Don't : filet autour d'une photo, même héros sur deux pages.
- **R6** Do : la salle en couleur au premier écran.
- **R7** Do : système typographique pour les plats. Don't : icône SVG primitive agrandie.
- **R8** Do : Fraunces italique + Jost, corps ≥ 15 px, un seul effet > 100 px par page.
- **R9** Do : 3 fonds (crème, pierre, tôle) + 1 accent violet, matière perforée. Don't : filet systématique entre sections.
- **R10** Do (fait en phase 2) : entrée = photo qui se pose (scale 1,07 → 1), plaque du h1 qui monte (32 px), puis ses 4 vis qui se serrent (rotation −220°, décalées de 80 ms) ; révélation = la lumière balaie une fois les trous de chaque tôle à son entrée (masque en dégradé, 1,5 s) ; signature = la lampe derrière la tôle (le pointeur allume les trous dans un rayon de 150 px, pointeur fin seulement) ; transition de page = `@view-transition` avec la plaque du h1 en élément partagé (`titre-page`, 560 ms, ancien contenu effacé en 180 ms avant l'arrivée du nouveau : jamais deux titres superposés) ; survols à 2 propriétés au moins sur tous les liens (forme + couleur, flèche ↗ qui se décale, vis d'un quart de tour sur les plaques d'appel). Tout est coupé sous `prefers-reduced-motion`, aucune boucle. Don't : `scale(0)`, `ease-in`, `transition: all`, contenu caché avant animation.
- **R11** Do : carte < 15 lignes → une seule ardoise, 3 niveaux, rubriques insécables, sans sous-navigation.
- **R12** Do : 57 €, 72 €, 28 €, 35 €, +7 €, +4 € sur la ligne de leur plat.
- **R13** Do : l'accueil nomme 3 plats et les 2 menus.
- **R14** Do : menu daté du 13/08 au 06/09/2026 → deux états selon la date de build (en cours / « dernier menu publié »). Pas de pastille « aujourd'hui ». Don't : « à confirmer », « source ».
- **R15** Do : horaires complets seulement sur Infos (tableau, jours différents), une ligne dans le pied ; format 12 h–13 h 30, 57 €.
- **R16** Do : CTA plein violet « Réserver » (Zenchef), téléphone en très grand une seule fois (Infos), en-tête sticky au logo réel, liens externes signalés (↗), pied restaurant complet en `<section>`.
- **R17** Do : héros mobile composé (object-position explicite), logo + image + CTA dans 390 × 844.
- **R18** Do : h1 des pages intérieures dans les 500 premiers px.
- **R19** Do : og 1200 × 630 composé, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque ; `verifier-livraison.mjs` après build.
- **R20** (phase 3) : relecture visuelle composant par composant à 1440 et 390.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est long (« Be Belge… et d'ailleurs ») et déjà porté par le logo ; le h1 dit « quoi + où » |
| O2 Héros photo à fond perdu | **retenu (adapté)** | `01` 2000 px est la meilleure photo ; encastrée dans la tôle à ≤ 1320 px pour tenir R5 |
| O3 Photo pleine largeur à mi-accueil | écarté | 2000 px ne tient pas 100 vw à 1440 en DPR 2 (R5) |
| O4 Bandeau de chiffres réels | écarté | pas 3 chiffres réels hors prix (aucune note publique dans donnees.json) |
| O5 Note et distinctions | écarté | avis Google/Tripadvisor `null` |
| O6 Grille complète des tarifs | **retenu** | 2 menus à prix fixes (57 €, 72 €) + accords vins : plaques tarif sur l'accueil |
| O7 Plats signatures en affiche | **retenu** | 4 spécialités dans donnees.json, en Fraunces sur l'ardoise |
| O8 Horaires en image | **retenu** | horaires irréguliers (midi/soir selon le jour) : grille perforée jours × services, sans statut calculé |
| O9 Contraste d'échelle des titres | écarté | l'échelle extrême est réservée au h1 en plaque (une fois par page) |
| O10 Pages intérieures côte à côte | écarté | chaque page intérieure a son ouverture propre (R2) |
| O11 Une section par espace | **retenu** | salle, cheminée, terrasse, bar photographiés : page Maison |
| O12 Index de carte enrichi | écarté | carte courte (R11) |

## Révision 1 (28/12/2026)
Ces points priment sur le texte plus haut.
- En-tête mobile (760 px et moins) : la rangée de navigation passe au-dessus et défile (`top: -48px`), seule la rangée logo + Réserver reste collée (59 px). L'ordre visuel diffère alors de l'ordre DOM (logo puis navigation).
- H1 de l'accueil : `clamp(3rem, 5.2vw, 4.75rem)`, deux lignes sur bureau, pour laisser voir la salle et le miroir soleil.
- Titres informatifs (« La maison, à Wépion », « Venir à Wépion », « Heures d'ouverture ») : la métaphore de la tôle reste dans le visuel.
- Bloc « signatures » de la carte retiré (non sourcé).
