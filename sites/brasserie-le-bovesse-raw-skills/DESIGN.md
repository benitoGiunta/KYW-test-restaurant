---
version: alpha
name: Brasserie Le Bovesse · Le plateau du garçon
description: Système tiré de l'enseigne de la brasserie (plaque noire bombée, garçon de café au plateau levé, courbe blanche sous le nom).
colors:
  encre: "#141210"
  nappe: "#f5f0e6"
  rose: "#f0e2de"
  ambre: "#d9912f"
  bord: "#2b2621"
  texte: "#1d1a17"
  gris: "#574f47"
typography:
  affiche:
    fontFamily: Zodiak
    fontSize: 116px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.01em
  page:
    fontFamily: Zodiak
    fontSize: 80px
    fontWeight: 700
    lineHeight: 1
  section:
    fontFamily: Zodiak
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
  rubrique:
    fontFamily: Zodiak
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
  lecture:
    fontFamily: Switzer
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Switzer
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  sm: 10px
  md: 20px
  full: 9999px
spacing:
  marge: 80px
  section: 64px
  bloc: 24px
components:
  bouton-plein:
    backgroundColor: "{colors.ambre}"
    textColor: "{colors.encre}"
    rounded: "{rounded.full}"
  cartouche:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.nappe}"
    rounded: "{rounded.md}"
  vedette:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.texte}"
    rounded: "{rounded.md}"
---

# Brasserie Le Bovesse · raw-skills

## Overview

Concept en une phrase (R1) : **sur l'enseigne du Bovesse, un garçon de café lève son plateau au-dessus d'une plaque noire bombée et d'une courbe blanche ; le site sert sa brasserie de la même façon.** Objet directeur : le logo réel (`photos/00-logo.png`), confirmé par la photo `07-serveur-plateau.jpg` (un serveur au plateau levé en terrasse, le même geste).

Implementation principles :
- Typographie : une voix d'affiche à empattements gras (Zodiak 700), parente des capitales romaines de l'enseigne ; une voix de lecture grotesque neutre (Switzer 400/600). Jamais deux sans-serif.
- Couleur : noir de plaque et blanc de nappe, un seul accent ambre (les bières du plateau), un rose pâle (l'arbre fleuri de la véranda) pour le troisième fond.
- Espacement : marges généreuses (5 vw, 80 px maxi), sections de 64 px, rythme serré dans la carte.
- Imagerie : les assiettes sont servies dans le composant Plateau (vues de dessus, rondes) ; les espaces (salle, véranda, terrasse) en rectangles aux coins bombés ; un héros par page.
- Hiérarchie : un titre d'affiche par page dans une Cartouche ; une seule action principale (Réserver, ambre) par écran.

## Colors

| Jeton | Valeur | Source (R9) | Usage |
|---|---|---|---|
| encre | #141210 | plaque noire de `00-logo.png` | en-tête, scène d'accueil, cartouches, pied, bandeau terrasse |
| nappe | #f5f0e6 | lettrage blanc du logo, nappes blanches de `13`/`14` | fond clair principal |
| rose | #f0e2de | arbre fleuri de `04-veranda-arbre.jpg` | 3e fond (bandeau « garçon », vedette de la carte, accès) |
| ambre | #d9912f | bières blondes de `07-serveur-plateau.jpg` | seul accent : boutons pleins, bord de plateau, repères ; texte encre dessus (contraste 7,6:1) |
| bord | #2b2621 | métal sombre du plateau | bord du composant Plateau |

Fonds : 3 (encre, nappe, rose) + 1 accent. L'ambre n'est jamais une couleur de texte sur fond clair (contraste insuffisant) ; il l'est sur encre (7,1:1). Matière : grain photographique léger (SVG feTurbulence, 7 %) sur toutes les surfaces noires, comme le tirage d'une plaque peinte.

## Typography

- Voix d'affiche : **Zodiak 700** (woff2 21 Ko). Justification : l'enseigne est en capitales romaines grasses à empattements ; Zodiak en garde le contraste et la tenue à grand corps.
- Voix de lecture : **Switzer 400 et 600** (36 Ko). Grotesque sobre, lisible à 15–17 px.
- Total des polices : 56,7 Ko (≤ 60 Ko, R19), auto-hébergées, préchargées (Zodiak, Switzer 400).
- Échelle à 5 niveaux : affiche/page (h1) · section 48 px · rubrique 24 px · lecture 17 px · étiquette 15 px. Effet extrême (> 100 px) : le h1 de l'accueil, et le numéro de téléphone de la page infos (seul élément géant de cette page).

## Layout

Grille libre par page (pas de charpente commune, R2). Marges `clamp(1.25rem, 5vw, 5rem)`. Points de rupture : 64 rem (bureau / mobile), 30 rem (pied sur une colonne). Composition par chevauchement : la Cartouche mord sur le Plateau ou sur la photo (scène d'accueil, garçon, véranda, têtes de pages intérieures).

## Shapes

- Plaque bombée : `border-radius: 50% 50% 1.25rem 1.25rem / 3rem 3rem 1.25rem 1.25rem` (le haut de l'enseigne).
- Cercle du plateau, bord de 6–14 px en métal sombre et liseré ambre.
- Photos d'espaces : un côté bombé (ellipse à 14 %) tourné vers le texte.

## Components

Composants nommés du système de l'objet (R1) :

| Composant | Tiré de | Forme | Pages |
|---|---|---|---|
| **Cartouche** (`Cartouche.astro`) | la plaque noire bombée de l'enseigne | bloc noir granuleux à haut bombé qui porte le h1 et les titres forts ; variantes : ardoise des horaires, vedette de la carte, jetons « fait maison » | accueil, carte, maison, infos, 404 |
| **Plateau** (`Plateau.astro`) | le plateau rond du garçon | masque circulaire + bord métal + liseré ambre ; les assiettes y sont servies vues de dessus ; le « plateau garni » de la carte tient 4 assiettes sur un grand ovale | accueil (héros, rail), carte (service), maison (fait maison) ; infos : le repère 4F du plan |
| **Virgule** (`Virgule.astro`) | la courbe blanche sous « Le Bovesse » | changement de section dessiné : la zone sous la courbe prend le fond suivant, un trait effilé ambre, encre ou nappe la souligne | toutes les pages (au moins une fois, et au-dessus du pied) |
| **Rail** (CSS `.rail`) | le bras levé et le plateau incliné | lignes d'assiettes en pastilles décalées de 4 % en 4 %, comme posées sur un plateau penché | accueil |

## Direction photo (R5, R6, R7)

Inventaire par script (PIL, hors dépôt) : 14 photos 1920 × 1080, logo 379 × 195, affiche de Noël (texte seulement). Affichage maximal = 1920 / 1,5 = 1280 px CSS (srcset jusqu'à 1280 px, AVIF + WebP).

Classement et table photo → emplacement :

| Rang | Photo | Qualité | Emplacement | Ratio |
|---|---|---|---|---|
| 1 | 13-plat-grillades | 5 | **héros accueil** (Plateau, ≤ 640 px) ; og.png ; carte (service) | 1:1 |
| 2 | 14-plat-escalope-champignons | 5 | accueil (Plateau du rail) ; carte (service) | 1:1 |
| 3 | 12-plat-americain | 5 | carte (service) | 1:1 |
| 4 | 10-plat-salade-grecque | 5 | carte (service) | 1:1 |
| 5 | 11-plat-salade-penne | 5 | maison (Plateau « ce qui se prépare ici ») | 1:1 |
| 6 | 07-serveur-plateau | 4 | accueil, bandeau « garçon » (le geste de l'enseigne) | 4:3 |
| 7 | 04-veranda-arbre | 3 | **héros maison** | 4:3 |
| 8 | 05-terrasse-facade | 3 | **héros infos** | 16:10 |
| 9 | 02-veranda-convives | 3 | maison, véranda | 16:9 |
| 10 | 09-terrasse-vue-large | 3 | maison, bande terrasse (≤ 1280 px) | 21:9 |
| 11 | 01-salle-comptoir | 3 | maison, salle | 3:2 |
| – | 03-veranda-service | 3 | écartée : doublon de 02/04, visages au premier plan | – |
| – | 06-terrasse-bieres | 3 | écartée : doublon de 05 et 09 | – |
| – | 08-terrasse-marche | 2 | écartée : camionnette et rue au premier plan, qualité faible | – |
| – | 15-menu-noel | 1 | source de texte seulement (menu des fêtes affiché en décembre) | – |
| – | 00-logo | 2 | en-tête (détouré, ≤ 252 px), og.png | – |

Ratios du site : 1:1 (assiettes), 4:3 et 16:9 (espaces), 21:9 pour la seule bande terrasse. Un héros par page, jamais la même photo en héros sur deux pages. Traitement commun : photos d'ambiance (qualité 3, clients reconnaissables) gardées en format moyen, recadrées serré, grain des surfaces noires autour ; les assiettes (qualité 5) seules vont en grand. R7 sans objet : les photos de plats existent.

## Do's and Don'ts

| n° | Do / Don't appliqué au Bovesse |
|---|---|
| R1 | Do : Cartouche, Plateau, Virgule sur chaque page ; le concept tient en une phrase tirée de l'enseigne. Don't : aucun motif qui servirait à une autre brasserie. |
| R2 | Do : ouverture propre à chaque page (scène, plateau garni, côte à côte bombé, cartouche sur façade) et une forme exclusive par page (rail, plateau garni, jetons, ardoise + plan). Don't : la séquence héros/moitié-moitié → liste à filets → photo/texte → numéro géant → pied. |
| R3 | Do : scène d'accueil pleine hauteur, titre et plateau qui se chevauchent. Don't : colonne vide > 200 px. |
| R4 | Do : h1 « Brasserie et terrasse à Jambes, dès 9 h », 7,2 vw (≈ 104 px à 1440). Don't : recopier le logo en titre. |
| R5 | Do : meilleure photo (13) au plus grand emplacement, srcset jusqu'à 1280. Don't : filet autour d'une photo, même héros sur deux pages. |
| R6 | Do : le premier écran montre une assiette grillée en couleur. |
| R7 | Sans objet (photos de plats disponibles) ; aucun picto agrandi. |
| R8 | Do : Zodiak / Switzer, contenu ≥ 15 px, 5 niveaux, prix jamais plus grands que le nom. |
| R9 | Do : 3 fonds alternés (encre → nappe → rose → nappe → encre sur l'accueil), accent ambre unique, grain sur les noirs, changements dessinés par la Virgule. |
| R10 | Entrée (accueil) : la Cartouche se lève (lead, 700 ms), l'assiette est posée sur le Plateau (rotation −12° → 0, sans fondu pour le LCP), chapeau et actions suivent. Révélation unique : chaque Plateau est posé (rotation −14°, 800 ms), les lignes du Rail glissent sur le plateau penché (décalages non uniformes 0/60/110/150/180 ms), le trait de la Virgule se trace. Signature : le Plateau s'équilibre sous le pointeur (rotateX/Y ±4,5°, pointeur fin seulement). Transition de page : la Cartouche du h1 est l'élément partagé `plaque` (560 ms, ease-in-out fort). Survols : 2 propriétés au moins (forme + couleur ou décalage) sur tous les liens. Tout coupé sous reduced motion ; aucune boucle. |
| R11 | Do : 108 lignes → familles repliables, index collant (aussi en mobile), sélection illustrée en tête (plateau garni), suggestion du mois en vedette ; rubriques insécables ; « Prix sur place » inutile (tous les prix sont connus). |
| R12 | Do : chaque prix de donnees.json sur la ligne de son plat (carte générée depuis donnees.json). |
| R13 | Do : accueil = 5 assiettes nommées avec prix (rail). |
| R14 | Do : menu des fêtes affiché seulement si le build a lieu en décembre ; pas de statut « ouvert » ; horaires du site officiel seulement. Don't : « à confirmer » visible. |
| R15 | Do : horaires en tableau (vendredi et samedi diffèrent) sur infos seulement, une ligne dans le pied ; fait maison et viande belge développés sur la page maison seulement ; format fr-BE. |
| R16 | Do : Réserver (Zenchef) en bouton plein ambre ; numéro en très grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; plan stylisé ; Instagram mis en avant ; pied complet au-dessus du pied KYW. |
| R17 | Do : héros mobile composé à part (cartouche, plateau décalé, CTA dans 844 px) ; barres d'onglets avec fondu d'indice ; carrousel du plateau garni en mobile. |
| R18 | Do : h1 des pages intérieures dans les 500 premiers pixels. |
| R19 | Do : `verifier-livraison.mjs` après chaque build (og 1200×630, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko, pas de JPEG servi). |
| R20 | Phase 3 : relecture visuelle composant par composant. |
| R21 | Do : une seule source d'icônes, `Fleche.astro` (SVG au trait). Don't : ↗ → ✓ ☎ en texte ou en CSS. |
| R22 | Do : `aspect-ratio` + `object-position` explicites sur chaque recadrage ; débordements traités sur les conteneurs (nav, index, carrousel). Don't : `overflow-x: hidden` sur html/body, largeur calculée en JS. |

## Outils raw-skills

| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est long (« Brasserie Le Bovesse ») et le logo le porte déjà ; h1 en phrase « quoi + où ». |
| O2 Héros photo à fond perdu | écarté | aucune façade nette ; le héros est une assiette dans le Plateau, pas une photo plein cadre. |
| O3 Photo pleine largeur | **retenu** (page maison) | la bande terrasse (09) montre l'ampleur du lieu ; limitée à 1280 px (source / 1,5). |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels et sourcés (aucune note, aucune année). |
| O5 Note et distinctions | écarté | aucune note ni distinction dans donnees.json. |
| O6 Grille des tarifs | écarté | pas de formules à prix fixe hors menu des fêtes saisonnier. |
| O7 Plats signatures en affiche | **retenu** (accueil) | la maison a des spécialités nommées avec prix (mix grill, escalope maison, hamburger d'agneau, moules Jumbo) : le rail. |
| O8 Horaires en image | **retenu** (infos) | les horaires diffèrent le vendredi et le samedi : ardoise en tableau, sans statut calculé (R14). |
| O9 Contraste d'échelle des titres | écarté | l'échelle extrême est réservée au h1 et au numéro. |
| O10 Pages intérieures en côte à côte | **retenu** (maison, infos) | bonnes photos d'espaces, cartouche qui mord sur la photo. |
| O11 Une section par espace | **retenu**, adapté (maison) | salle, véranda, terrasse photographiées ; chaque espace a une forme différente pour ne pas enchaîner deux photo/texte. |
| O12 Index de carte enrichi | écarté pour l'instant | l'index collant simple suffit ; le marqueur Plateau sur la rubrique ouverte tient lieu de repère. |

Socle D : DESIGN.md linté par `npx @google/design.md lint` puis exporté en variables CSS (`css-vars`) ; Refero, web-typography et les skills d'Emil Kowalski non téléchargés en phase 1 (voir ETAT.md).

## Mouvement (phase 2)

Socle D : skills d'Emil Kowalski (`emilkowalski/skills` @ 3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/`. Appliqué : courbes `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1) ; jamais `transition: all` ; pression `scale: .97` à 160 ms sur les boutons ; une seule entrée par conteneur (choreograph : plaque = lead, assiette = support, chapeau/actions = suite courte) ; décalages non uniformes ; propriétés de transform individuelles (`rotate`, `scale`, `translate`) pour la révélation, `transform` réservé à l'équilibre du plateau, pour qu'elles ne se contrarient pas ; l'assiette de tête ne fond pas (pas de retard de LCP, fix-layout-shift). Fichier : `src/styles/mouvement.css` ; scripts en fin de `Base.astro`.


## Révision 1
- Photos 01, 02, 04, 05, 09 : visages floutés à la source (dossier § Photos).
- Sous 64 rem : navigation à libellés courts sans défilement ; assiettes de la carte en grille 2 × 2 (au lieu du rail défilant).
