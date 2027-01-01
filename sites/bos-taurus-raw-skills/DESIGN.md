---
name: Bos Taurus · le mur de cubes signé
colors:
  primary: "#9a4a1c"
  on-primary: "#fbf5ee"
  secondary: "#4e5e6a"
  on-secondary: "#f4ece2"
  background: "#f4ece2"
  on-background: "#231f20"
  surface: "#231f20"
  on-surface: "#f4ece2"
  accent-light: "#e39a5f"
  cube-light: "#d98a4e"
  cube-dark: "#8c4a24"
  cube-slate: "#5d6e7a"
typography:
  display:
    fontFamily: Cormorant
    fontSize: 112px
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: 0.04em
  headline:
    fontFamily: Cormorant
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1
  title:
    fontFamily: Cormorant
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: Work Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Work Sans
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    padding: 16px
  band-slate:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  scene-dark:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
---

# Bos Taurus · DESIGN.md (raw-skills)

## Overview
Le mur de mosaïque en cubes isométriques de la salle (`photos/16-vache-mur-signatures.jpg`, `photos/22-salle-cave.jpg`), que les clients couvrent de signatures, devient le système graphique. Le site est ce mur : chaque page y « inscrit » sa part. Voir `DIRECTION.md`.

## Implementation principles
- Typographie : Cormorant 600 en capitales espacées pour l'affiche (écho des capitales romaines brodées sur le tablier, `03-cote-presentee.jpg`) ; Work Sans (variable 400 à 600) pour la lecture. Contraste serif d'affiche / grotesque de lecture.
- Couleur : crème et anthracite alternent, ardoise en bandeau, un seul accent cuivre. Le motif de cubes porte les trois tons du mur.
- Espacement : rythme 8 px, sections de 64 à 128 px, gouttière `clamp(20px, 5vw, 72px)`.
- Image : photos encadrées par une forme tirée du cube (hexagone, losange) et jamais plus larges que 930 px (sources 1400 px, R5).
- Hiérarchie : un h1 d'affiche par page, une seule échelle extrême par page, prix en Work Sans 600, jamais plus grands que le nom du plat.

## Colors
Palette relevée sur les photos (R9) :
| Rôle | Valeur | Fichier |
|---|---|---|
| Fond clair « crème » | #f4ece2 | nappe et tablier sable, `03-cote-presentee.jpg` |
| Fond sombre « anthracite » | #231f20 | murs de la salle, `11-salle.jpg` |
| Bandeau « ardoise » | #4e5e6a | chaises velours et faces grises des cubes, `14-salle-vache.jpg`, `16` |
| Accent « cuivre » (boutons) | #9a4a1c | lambris et mosaïque, `22-salle-cave.jpg` |
| Cuivre clair (texte sur sombre) | #e39a5f | suspensions ambrées, `22-salle-cave.jpg` |
| Cubes : clair / sombre / ardoise | #d98a4e / #8c4a24 / #5d6e7a | mosaïque, `16`, `22` |
Matière : le motif de cubes (SVG `public/cubes.svg`, `cubes-sombre.svg`) et un grain léger sur la scène sombre.

## Typography
- Voix d'affiche : Cormorant 600, capitales, `letter-spacing: .04em` (h1 88 à 180 px, h2 40 à 64 px).
- Voix de lecture : Work Sans 400 / 600, 17 px, jamais sous 15 px.
- Échelle à 5 niveaux : 15 / 17 / 32 / 56 / affiche.
- Polices auto-hébergées, sous-ensemble latin (pyftsubset) : 52 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Mur** (`.mur`) | fond en motif de cubes isométriques aux trois tons du mur, en bande ou en scène | accueil (scène pleine page), carte (bandeau d'ouverture), maison (mur autour de la photo de l'objet), infos (bandeau du plan), 404 |
| **Carreau** (`.carreau`) | photo masquée en hexagone (silhouette d'un cube vu de face), `object-position` explicite | accueil, carte, maison, infos |
| **Arête** (`.arete`) | bord de section en zigzag de 120°, comme le bord supérieur d'une rangée de cubes : dessine les changements de fond | toutes les pages |
| **Inscription** (`.inscription`) | texte écrit sur le mur, tourné de −4° sur un carreau crème, comme les signatures | accueil, carte, maison, infos, 404 |
| **Cube-prix** (`.cube-prix`) | losange (face de cube) portant un prix vedette | accueil, carte |

## Photos (R5, R6, R7)
Inventaire par script (`photos/index.json` + mesure) : 28 photos, toutes 1400 × 840 ; affichage maximal 930 px. Ratios fixés : 1 / 1,155 (hexagone), 3 / 2 (photo simple), 5 / 3 (native). Traitement commun : aucun filtre (photos professionnelles), pas de filet.
| Rang | Photo | Qualité | Emplacement |
|---|---|---|---|
| 1 | 07-cote-tranchee-frites | 5 | héros accueil (plus grand emplacement, carreau 900 px) |
| 2 | 22-salle-cave | 5 | accueil, section salle |
| 3 | 24-pieces-boeuf-planche | 5 | héros carte |
| 4 | 05-croquettes-boeuf | 5 | carte, signature « croquettes » ; accueil, plats |
| 5 | 23-table-partage | 5 | carte, « à partager » |
| 6 | 15-filet-truffe | 5 | accueil, plats |
| 7 | 10-carpaccio-croquettes | 5 | carte, suggestions |
| 8 | 11-salle | 5 | héros maison |
| 9 | 14-salle-vache | 5 | maison, salle |
| 10 | 27-filet-tomates | 5 | carte, filet |
| 11 | 06-croquettes-tartare | 5 | maison, détail |
| 12 | 16-vache-mur-signatures | 4 | maison : l'objet directeur, visible en entier |
| 13 | 13-salle-fenetres | 4 | héros infos |
| 14 | 03-cote-presentee | 4 | carte, côte à l'os (vedette) |
| 15 | 21-viande-gantee | 4 | maison, geste |
| 16 | 09-pate-croute | 4 | réserve (non placée phase 1) |
Écartées : 04 (bords colorés), 18, 19, 28 (qualité 3) ; 12 et 17 (personnes non identifiées) ; 01, 02, 20, 25, 26, 29 (doublons de sujets mieux servis).
Un héros par page, jamais la même photo en héros sur deux pages. Stratégie R7 sans objet (photos nombreuses).

## Do's and Don'ts
Do (socle R1 à R22, `agents/variante-raw-skills/regles.md`) :
- R1 : le mur de cubes produit Mur, Carreau, Arête, Inscription, Cube-prix, présents sur chaque page.
- R2 : ouverture propre à chaque page ; scène pleine page sur l'accueil (Mur) ; une forme exclusive par page (voir PLAN-SECTIONS.md) ; au plus 2 sections photo/texte par page, jamais de suite.
- R3 : premier écran plein à 1440 × 900, titre et carreau en chevauchement.
- R4 : h1 ≥ 88 px à 1440, le plus gros du premier écran, « quoi + où ».
- R5 : meilleures photos en grand, ≤ 930 px affichés, srcset jusqu'à 1400.
- R6 : héros d'accueil = côte tranchée en couleur.
- R7 : sans objet, aucune icône primitive agrandie.
- R8 : deux voix (Cormorant / Work Sans), texte ≥ 15 px, AA, un seul effet > 100 px par page.
- R9 : 3 fonds (crème, anthracite, ardoise), 1 accent cuivre, motif de cubes comme matière, changements dessinés par l'Arête.
- R10 : entrée (Carreau qui se pose + Inscription qui se colle), révélation des Carreaux en cube qui s'ouvre, interaction « le mur se signe », transition MPA à élément partagé (#titre, carreau de tête, 560 ms) ; survols à 2 propriétés dont la forme ; tout coupé sous reduced motion (`src/styles/mouvement.css`, `src/scripts/mur.ts`).
- R11 : carte de 24 lignes : grille régulière, navigation collante, 3 niveaux (vedette, signatures avec photo, reste), rubriques insécables.
- R12 : chaque prix de donnees.json sur la ligne de son plat.
- R13 : l'accueil nomme au moins 3 plats avec prix.
- R14 : pas de note Google (à confirmer), pas de statut ouvert/fermé, pas de fait hors donnees.json.
- R15 : horaires en une phrase (mêmes heures chaque jour ouvert), un fait à un endroit, format fr-BE.
- R16 : bouton « Réserver » cuivre plein, en-tête sticky avec le nom en texte (pas de logo fichier), numéro en très grand une seule fois (infos), pied complet.
- R17 : héros mobile composé à part, marque + image + CTA dans 390 × 844.
- R18 : h1 des pages intérieures dans les 500 premiers px.
- R19 : og, favicons, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko : `verifier-livraison.mjs`.
- R20 : relecture visuelle en phase 3.
- R21 : flèches en SVG inline (composant `lib/fleche.ts`), aucun glyphe Unicode d'icône.
- R22 : `aspect-ratio` + `object-position` sur chaque carreau, aucun `overflow-x` sur html/body.
Don't :
- Pas de charpente commune (héros moitié-moitié → liste à filets → bloc photo/texte → numéro géant → pied en colonnes).
- Pas de motif de cubes derrière un texte courant, pas de filet autour des photos, pas de « à confirmer » visible.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | retenu | « BOS TAURUS » : deux mots courts en capitales, comme la broderie du tablier. |
| O2 Héros photo à fond perdu | écarté | sources 1400 px : un fond perdu à 1440 violerait R5 ; la photo passe dans un Carreau. |
| O3 Photo pleine largeur | écarté | même raison (largeur native). |
| O4 Bandeau de chiffres réels | écarté | pas de 3 chiffres sûrs (note Google à confirmer, pas d'année). |
| O5 Note et distinctions | écarté | note « à confirmer » dans donnees.json. |
| O6 Grille des tarifs | écarté | pas de formule ni de prix fixe. |
| O7 Plats signatures en affiche | retenu | carte courte aux pièces nommées par origine (Himmerland, Rubia Gallega, Kagoshima). |
| O8 Horaires en image | écarté | horaires réguliers : une phrase suffit (R15). |
| O9 Contraste d'échelle des titres | retenu | direction éditoriale en capitales serif. |
| O10 Pages intérieures côte à côte | retenu | page maison : h1 à gauche, Carreau à droite. |
| O11 Une section par espace | écarté | une seule salle photographiée sous plusieurs angles. |
| O12 Index de carte enrichi | retenu | 6 rubriques : index collant marqué d'un petit cube. |

## Révision 1 (revue raw-skills passe 1)
- Accueil, trio : un plat sans photo prouvée reçoit un carreau typographique plein (ardoise ou sombre, mot-clé et prix), jamais un emplacement vide.
- Mobile : la navigation passe au-dessus de la marque et défile ; marque et « Réserver » restent collants (environ 56 px).
- Carte : index horizontal et deux colonnes jusqu'à 64rem ; les trois suggestions sous un seul titre « Suggestions du moment » ; encart « Avant de commander ».
- Maison : provenances en 4 + 4 à partir de 64rem.
- Infos : plan à une seule rue, légendé « Plan schématique ».
