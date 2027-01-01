---
name: Le Félicien · raw-skills
colors:
  primary: "#2E5735"
  papier: "#F6F1E6"
  papier-lavis: "#E2EAD9"
  encre: "#1F3A27"
  vert: "#2E5735"
  cognac: "#8E4320"
  texte-doux: "#4A5A4C"
typography:
  affiche:
    fontFamily: Libre Caslon Display
    fontWeight: 400
  lecture:
    fontFamily: Space Mono
    fontWeight: 400
rounded:
  none: 0px
  oeillet: 999px
spacing:
  xs: 8px
  s: 16px
  m: 32px
  l: 64px
  xl: 128px
---

# DESIGN · Le Félicien (raw-skills)

Concept : **le site s'ouvre comme la carte d'automne 2026 du Félicien** (`photos/04-illustration-couverture-carte.jpg`).

## Implementation principles
- **Typographie** : voix d'affiche Libre Caslon Display (serif à contraste, parente de l'italique « Édition du 2 novembre 2026 » et du dessin du logo script) ; voix de lecture Space Mono (les capitales espacées « SUARLÉE · NAMUR », « LEFELICIEN.BE » et le mot « brasserie » du logo sont en machine à écrire). Le logo réel reste la seule écriture script. Échelle 5 niveaux : 15–16 / 20 / 32 / 56 / 96–150 px.
- **Couleur** : papier clair de la couverture, encre verte du logo (`06-logo-inverse.png`, #2E5735 mesuré), lavis vert clair du croquis, un seul accent cognac pris aux fauteuils de `07-salle-bar-table-ronde.jpg`.
- **Espacement** : marges de couverture (le cadre est en retrait de 16 à 32 px du bord), grilles à 12 colonnes, respiration généreuse entre rubriques.
- **Images** : photos chaudes de la salle et des plats, jamais de filet autour ; le croquis sert de matière (recadrages) et d'objet entier sur infos.
- **Hiérarchie** : h1 en Caslon ≥ 96 px à 1440 ; prix toujours en mono, plus petits que le nom du plat.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| papier | #F6F1E6 | papier de la couverture (04), réchauffé |
| papier-lavis | #E2EAD9 | lavis vert du croquis (04) |
| encre | #1F3A27 | trait du croquis / logo (05) assombri pour AA |
| vert | #2E5735 | fond du logo inverse (06), mesuré |
| cognac | #8E4320 | fauteuils cuir (07), assombri pour AA sur papier et texte blanc |
Fonds de section : papier, vert, lavis (3 au plus). Accent : cognac (CTA, prix vedettes).
Matière : grain de papier (bruit SVG très léger) et croquis à l'encre (recadrages de 04).

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Cadre-couverture** | double cadre (filet extérieur 1 px, filet intérieur 1 px en retrait) avec un œillet (petit cercle) à chaque coin, repris de la couverture | accueil (scène), carte (ouverture), maison (ouverture), infos (plan), 404 |
| **Bandeau espacé** | capitales Space Mono espacées 0,3 em, encadrées de deux filets courts (« — SUARLÉE · NAMUR — ») | toutes les pages, en surtitre de section |
| **Double filet** | filet épais 3 px + filet fin 1 px, comme sous « brasserie » | séparateurs de rubriques carte, ardoise, pied, accueil |
| **Croquis** | recadrage du dessin 04 (salle, frise de feuilles) en matière, mélangé au papier | accueil (bloc vert), carte (ouverture), infos (objet entier), 404 |
| **Mention d'édition** | petite ligne en Caslon « Carte d'automne · 2026 » façon « Édition du… » | carte, pied |

## Direction photo (R5, R6, R7)
Classement : 07 (5, 2560) > 08 (5, 1333) > 09 (4, 2560×711) > 10 (4, 2560×711) > 12 (4, 2400) > 04 (illustration 3) > 11 (3, Noël) > 01 (2, 2020).
| Photo | Emplacement | Affichage max (source/1,5) | Ratio / position |
|---|---|---|---|
| 07 salle-bar | héros accueil (plus grand emplacement) | 1706 px | plein écran, object-position 55 % 60 % ; mobile 60 % 50 % |
| 09 panorama | bandeau accueil + ouverture maison | 1706 px | 32:9 (natif 3,6:1) ; mobile 4:3 centré horloge 20 % 50 % |
| 08 tartare | accueil (vignette classiques) + signature carte | 888 px | 4:3, 60 % 60 % |
| 10 jambonneau | signature carte | 1706 px (affiché ≤ 900) | 16:9 recadré, 45 % 50 % |
| 12 table salle | premier étage (maison) | 1600 px (affiché ≤ 720) | 4:3, 50 % 60 % |
| 04 couverture | infos (entière), croquis (recadrages) | 1066 px | natif 0,71 |
Écartées : 01 (photo de 2020, retirée du site actuel) ; 11 (décor de Noël vu de dessus, redondant avec 12 et saisonnier).
Ratios fixés : plein écran (héros), 32:9 (bandeaux), 4:3 (plats et étage). Un héros par page, jamais le même : accueil 07, carte illustration (croquis), maison 09, infos 04 entier.
Traitement commun : aucune retouche lourde ; léger voile chaud sous le texte seulement dans la scène d'accueil.

## Do's and Don'ts (R1 à R22)
- R1 Do : Cadre-couverture, Bandeau espacé, Double filet, Croquis, Mention d'édition sur chaque page. Don't : un site qui resterait valable pour une autre brasserie.
- R2 Don't : la charpente « nom géant / moitié photo → filets → photo/texte → numéro géant → pied ». Do : une ouverture propre par page, une scène pleine page sur l'accueil, au plus 2 sections photo/texte par page.
- R3 Do : premier écran plein à 1440×900, titre posé sur la photo dans le cadre.
- R4 Do : h1 « Une brasserie pour tous, à Suarlée », le plus gros du premier écran, ≥ 88 px.
- R5 Do : table photo ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo.
- R6 Do : la salle 07 en couleur au premier écran.
- R7 : sans objet (photos disponibles) ; le croquis n'est jamais une icône agrandie.
- R8 Do : Caslon + Space Mono, corps ≥ 15 px, un seul effet > 100 px par page.
- R9 Do : papier / vert / lavis, accent cognac, grain papier, changements de section dessinés (cadre, chevauchement).
- R10 (fait en phase 2, `src/styles/mouvement.css`) : entrée (photo qui se pose, filets du Bandeau qui s'étirent, h1 qui monte, cascade 80 ms) ; révélation : le Cadre-couverture se trace à l'entrée dans l'écran (filet extérieur depuis le coin haut gauche, intérieur depuis le bas droit, puis œillets) ; signature « le cadre suit la lecture » (index de la carte : la rubrique lue reçoit le double filet, œillet cognac) ; transition de page entre documents (`@view-transition`, h1 `view-transition-name: titre`, 600 ms, ancien titre effacé avant l'apparition du nouveau, en-tête fixe) ; survols à 2 propriétés sur 102/102 liens ; tout coupé sous reduced-motion (classe `html.motion` absente, `@view-transition { navigation: none }`).
- R11 Do : carte de 68 lignes → familles repliables, index collant (mobile compris), sélection illustrée en tête, grille régulière, rubriques insécables.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : 5 plats nommés avec prix sur l'accueil.
- R14 Don't : statut « ouvert maintenant », suggestions présentées comme la semaine en cours, offres de fêtes 2026, notes d'avis d'avant la faillite.
- R15 Do : horaires complets seulement sur infos, une ligne dans le pied ; frise à 3 dates réelles ; format fr-BE (12 h, 21 h 30, 3,50 €).
- R16 Do : bouton plein cognac « Réserver une table » (Tablebooker) ; numéro géant une seule fois (infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; plan stylisé sur infos ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé (object-position explicite), logo + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 propre, polices woff2 ≤ 60 Ko préchargées.
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : glyphes Unicode d'icônes ; flèches en SVG inline (composant Fleche).
- R22 Do : aspect-ratio + object-position explicites, aucun débordement, pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom vit dans le logo script réel ; le recomposer en grotesque trahirait la couverture |
| O2 Héros photo à fond perdu | **retenu** | 07 fait 2560 px, meilleure photo, placée dans le Cadre-couverture |
| O3 Photo pleine largeur | **retenu** | panorama 09 (2560×711), format bandeau natif |
| O4 Bandeau de chiffres | écarté | les chiffres sûrs (25 €, 27 €) sont des offres déjà développées ailleurs ; couverts non confirmés |
| O5 Note en clair | écarté | aucune note publique affichable (cumul d'avant la faillite) |
| O6 Grille des tarifs | écarté | deux formules seulement, traitées en ardoise sur la carte |
| O7 Plats signatures en affiche | **retenu** | croquettes, boulets, vol-au-vent, Féliburger, os à moelle : spécialités réelles avec prix |
| O8 Horaires en image | **retenu** | soir différent vendredi-samedi ; grille sans statut calculé (R14) |
| O9 Contraste d'échelle | écarté | l'échelle forte est réservée au h1 et à la liste d'affiche |
| O10 Côte à côte | écarté comme outil général ; utilisé une fois sur infos avec l'objet 04 |
| O11 Une section par espace | écarté | un seul espace photographié (salle) ; premier étage sans photo propre |
| O12 Index de carte enrichi | **retenu** | 68 lignes en 14 familles ; marqueur = œillet du cadre |

## Révision 1 (revue passe 1)
Ces points priment sur les sections ci-dessus.
- Surtitre (Bandeau espacé) : réservé à l'ouverture de page (et « Par téléphone », qui tient lieu de titre).
- Croquis : accueil (dessin seul, `04-dessin-salle.jpg`), ouverture de la carte (couverture entière), 404. Retiré d'infos ; faux plan supprimé, deux liens d'itinéraire.
- Photos : recadrages dédiés (salle en portrait sous 640 px, panorama et jambonneau en 4:3). Panorama réservé à « La maison » ; bandeau de l'accueil = table des fêtes (11) ; tartare à l'accueil seulement.
- Carte : entrées et plats ouverts au chargement, sans compteur de lignes. Voile de la scène d'accueil renforcé.
