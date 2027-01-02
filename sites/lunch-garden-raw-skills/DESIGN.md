---
name: Lunch Garden Jambes · le liseré vert
colors:
  marli: "#123B33"
  primary: "#123B33"
  lisere: "#1F5A48"
  sauge: "#C9DFBD"
  faience: "#F6F2EA"
  bois: "#E4D6BF"
  tomate: "#B23A1E"
  encre: "#15201C"
typography:
  affiche:
    fontFamily: Zodiak
    fontWeight: 700
    fontSize: 104px
    lineHeight: 0.92
  titre:
    fontFamily: Zodiak
    fontWeight: 700
    fontSize: 48px
    lineHeight: 1
  lecture:
    fontFamily: Switzer
    fontWeight: 400
    fontSize: 17px
    lineHeight: 1.55
  etiquette:
    fontFamily: Switzer
    fontWeight: 600
    fontSize: 15px
    letterSpacing: 0.06em
rounded:
  plein: 9999px
  doux: 14px
spacing:
  s: 8px
  m: 24px
  l: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.tomate}"
    textColor: "{colors.faience}"
    rounded: "{rounded.plein}"
  etiquette-marli:
    backgroundColor: "{colors.marli}"
    textColor: "{colors.faience}"
    rounded: "{rounded.plein}"
---

# DESIGN.md · Lunch Garden (Jambes) · variante raw-skills

## Overview
Concept (R1) : « Chez Lunch Garden, tout le monde mange dans la même assiette cerclée de vert : le site est servi dedans. » Objet directeur : l'assiette blanche à double liseré vert (`photos/29-plat-salade.jpg`).

## Implementation principles
- **Typographie** : Zodiak 700 (serif d'affiche à fort contraste, écho des titres serif condensés du site actuel) pour h1 et titres ; Switzer 400/600 pour la lecture et les étiquettes (écho de la linéale arrondie du logo). Échelle à 5 niveaux : 15 / 17 / 24 / 48 / 104+ px.
- **Couleur** : fond faïence (blanc de l'assiette), bandeaux sauge (mur des photos de plats), vert marli pour l'en-tête et un bandeau sombre, accent tomate pour l'unique action principale.
- **Espacement** : sections de 96 à 128 px en bureau, 56 à 72 px en mobile ; contenu 1240 px max.
- **Images** : plats en disque-masque (composant Marli), ambiance en rectangle 3:2 ou 4:5 ; jamais de filet autour d'une photo (l'anneau est un composant séparé, décalé de la photo).
- **Hiérarchie** : un seul effet d'échelle > 100 px par page, un seul bouton tomate par écran.

## Palette du lieu (R9)
| Jeton | Valeur | Fichier d'origine |
|---|---|---|
| marli (fond sombre, en-tête) | #123B33 | `02-salle-restaurant-animee.jpg` (plafond #1e3833) et logo du site actuel |
| liseré (anneaux, filets) | #1F5A48 | double filet des assiettes, `29-plat-salade.jpg` |
| sauge (bandeau clair) | #C9DFBD | mur derrière les plats, `29-plat-salade.jpg` (#b9d8ae) |
| faïence (fond principal) | #F6F2EA | blanc de l'assiette, crème du logo (#faf5f0) |
| bois (fond secondaire) | #E4D6BF | table en bois blond, `02-…` (#c3b59f) éclairci |
| tomate (accent unique) | #B23A1E | sauce tomate, `37-plat-boulettes-sauce-tomate-frites.jpg` |
Contrastes : faïence sur tomate 5,6:1 ; encre sur sauge 12:1 ; faïence sur marli 11:1.
Matière : grain léger (bruit SVG) sur les bandeaux bois, rappel du plateau de table.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Marli** | photo en disque, entourée d'un double anneau vert (3 px + 1 px) décalé de 14 px, sans toucher la photo | accueil (scène), carte (signatures), maison (table des valeurs), 404 (assiette vide) |
| **Liseré** | séparateur de section en arc : deux filets verts concentriques (épais + fin) qui dessinent un segment du bord de l'assiette | bas de chaque ouverture de page et changement de fond |
| **Étiquette de marli** | pastille vert marli posée sur un anneau, comme le logo imprimé sur le bord de l'assiette ; porte heure, rubrique ou jour | carte (heures des rubriques), accueil (rendez-vous), maison (dates) |
| **Cadran** | l'anneau découpé en graduations horaires de 8 h 30 à 21 h 30 | carte (arc de la journée), infos (horaires) |

## Direction photo (R5, R6, R7)
Ratios : disque 1:1 (plats), 3:2 (ambiance), 4:5 (portrait). Traitement commun : aucun filtre lourd, léger réchauffement CSS absent ; photos pro homogènes. Un héros par page.
| Rang | Photo | Qualité | Emplacement |
|---|---|---|---|
| 1 | 10-table-ronde-groupe-vue-dessus-a | excellente, sujet circulaire | héros accueil (Marli géant, ≤ 800 px) |
| 2 | 37-plat-boulettes-sauce-tomate-frites | excellente, assiette entière | carte : vedette classiques + accueil assiettes |
| 3 | 02-salle-restaurant-animee | très bonne, lieu | héros maison |
| 4 | 27-plat-scampi-diabolique | très bonne | carte : Mardi Choc |
| 5 | 21-famille-table-fenetre | bonne | héros infos |
| 6 | 36-plat-moules-frites, 30-plat-pasta-truffe, 28-plat-steak-frites, 29-plat-salade, 34-plat-vol-au-vent | bonnes | Marli moyens (accueil, carte) |
| 7 | 16-equipe-cuisine-ouverte-wok, 12-equipe-buffet-dessert, 24-enfants-jouent-duplo, 18-enfants-menu-kids, 35-enfant-pannenkoek | bonnes | maison et accueil, formats moyens |
| écartées | 04, 05, 26, 38, 39 (visuels promotionnels, concours passés, jouets), 06, 08, 09, 11, 14, 15 (doublons de sujet), 17, 19, 20, 22, 23, 25, 31, 32, 33 (redondantes), 01 (portrait serré), 03, 07, 13 (gardées en réserve) | | |
Affichage maximal : largeur source 1800 / 1,5 = 1200 px CSS (srcset jusqu'à 1800). R7 sans objet (photos nombreuses).

## Do's and Don'ts (R1 à R22)
- R1 Do : Marli, Liseré, Étiquette de marli, Cadran sur chaque page. Don't : cercle décoratif sans lien avec l'assiette.
- R2 Don't : charpente commune ; Do : scène pleine page d'assiette sur l'accueil, forme exclusive par page (voir PLAN-SECTIONS.md).
- R3 Do : premier écran plein, titre qui chevauche le Marli.
- R4 Do : h1 ≥ 88 px à 1440, 4 à 8 mots.
- R5 Do : meilleure photo au plus grand emplacement, srcset ; Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : table garnie en couleur sur l'accueil.
- R7 Don't : pictos agrandis en héros.
- R8 Do : Zodiak + Switzer, rien sous 15 px, prix jamais plus grand que le nom du plat.
- R9 Do : 3 fonds (faïence, sauge, marli) + bois en matière, 1 accent tomate.
- R10 Do (fait en phase 2) : entrée « l'assiette est servie » (clip-path du disque, puis h1, lieu, bouton, étiquette posée avec la fin du liseré) ; révélation : le double liseré de chaque Marli se trace (`--trace` conique), les Liserés et le rail des rendez-vous se dessinent ; signatures : la table ronde tourne sous le pointeur (accueil), la pastille tomate longe le bord de l'assiette jusqu'au moment survolé ou lu (carte) ; view-transition du h1 (`titre-page`, 560 ms, sortie 160 ms puis entrée à 220 ms, sans superposition) ; easings Emil `--ease-out` / `--ease-in-out` ; tout coupé en reduced-motion (pas de `html.motion`, pas de `@view-transition`).
- R11 Do : carte de ~30 lignes → grille régulière, navigation collante qui suit la lecture, 3 niveaux, rubriques insécables.
- R12 Do : tous les prix connus sur leur ligne (hors petit-déjeuner à volonté, non proposé à Jambes).
- R13 Do : au moins 3 plats nommés sur l'accueil.
- R14 Don't : statut « ouvert » calculé, suggestion expirée affichée, note non sûre.
- R15 Do : horaires en une phrase (jours identiques) ; jours de fête : renvoi vers le téléphone, jamais de dates sans année (révision 1).
- R16 Do : un bouton tomate par écran, numéro en très grand une seule fois (infos), en-tête sticky avec logo réel.
- R17 Do : héros mobile composé à part (object-position explicite).
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404, polices ≤ 60 Ko, AVIF/WebP (verifier-livraison.mjs).
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Don't : flèche ou symbole Unicode ; Do : composant `Fleche.astro` SVG.
- R22 Do : aspect-ratio + object-position sur chaque recadrage, aucun débordement.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est dans le logo ; le h1 dit « quoi + où » |
| O2 Héros photo à fond perdu | écarté | le héros est un disque (Marli), pas un fond perdu |
| O3 Photo pleine largeur | **retenu** | la salle animée (02) mérite une pleine largeur sur maison |
| O4 Bandeau de chiffres | écarté | chiffres réels rares (1966, 1993, ~42) : traités en texte sur maison |
| O5 Note en clair | écarté | note Tripadvisor non sûre, Google inconnue |
| O6 Grille des tarifs | **retenu** | les rendez-vous (Mardi Choc, Kids Menu…) sont les seuls prix connus |
| O7 Plats signatures | **retenu** | assiettes photographiées des classiques belges |
| O8 Horaires en image | **retenu** | cadran 8 h 30 – 21 h 30, sans statut calculé |
| O9 Contraste d'échelle | écarté | un seul effet d'échelle par page suffit |
| O10 Intérieur côte à côte | écarté | ouvertures intérieures propres à chaque page |
| O11 Une section par espace | écarté | aucune photo du restaurant de Jambes |
| O12 Index de carte enrichi | **retenu** | index collant des rubriques marqué par l'étiquette de marli |

## Révision 1
- Pastille mobile de l'arc supprimée (point parasite) : le moment lu passe au tomate sur le tracé (`.courant`).
- Plan stylisé et coordonnées GPS retirés des infos (géométrie non sourcée) : adresse et bouton Itinéraire suffisent.
- Navigation : libellé « Infos » ; en mobile, sur la carte, en-tête compact au défilement (logo et « Appeler »).
- Aucun contenu daté (suggestion, jours de fête) : le site est statique.
