---
name: La Toque Noire · raw-skills
colors:
  noir: "#0E0D0C"
  creme: "#F6F2EA"
  papier: "#FFFFFF"
  vert: "#1E8B52"
  rouge: "#B3242A"
  encre-douce: "#4A4540"
typography:
  affiche:
    fontFamily: Bodoni Moda
    fontWeight: 600
  lecture:
    fontFamily: Karla
    fontWeight: 400
    fontSize: 18px
    lineHeight: 1.55
rounded:
  none: 0px
spacing:
  section: 128px
  gouttiere: 24px
components:
  bouton-principal:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.papier}"
    rounded: "{rounded.none}"
  plisse:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.creme}"
  lisere:
    textColor: "{colors.noir}"
---

# DESIGN.md · La Toque Noire Ristorante (raw-skills)

## Implementation principles
1. Le logo réel est le système : toque, paraphe, liseré, chacun devient un composant réutilisé sur chaque page (R1).
2. Aucune photo : la scène est typographique et vectorielle (R7, « système typographique fort »).
3. Une seule voix d'affiche (Bodoni Moda, didone italienne) et une voix de lecture (Karla), jamais deux sans-serif.
4. Crème pour lire, noir plissé pour les scènes ; le rouge du liseré est l'unique accent d'action.
5. Tout le contenu est lisible sans JS : familles de carte en `<details>`, ancres, liens `tel:`.

## Palette (R9) · source : `data/restaurants/la-toque-noire/photos/05-logo.png`
| Jeton | Valeur | Origine | Usage |
|---|---|---|---|
| noir | #0E0D0C | toque et script du logo | fond « plissé », texte |
| creme | #F6F2EA | fond blanc du logo, réchauffé | fond de lecture |
| papier | #FFFFFF | fond du logo | fond de la carte des vins (3e fond) |
| vert | #1E8B52 | filet gauche du liseré (pixel 30,139,82) | liseré seulement (ornement) |
| rouge | #B3242A | filet droit du liseré (189,40,44, assombri pour AA : 6,1:1 sur crème, texte blanc 6,6:1) | accent unique : boutons, prix vedette |
Fonds : 3 au plus (crème, noir, papier). Matière : les plis de la toque en bandes verticales dégradées sur le noir.

## Typographie (R8, web-typography)
- Affiche : **Bodoni Moda 600** (+ italique 600), auto-hébergée, sous-ensemble latin, 15 Ko + 17 Ko. Justification : le script du logo a des pleins et déliés très contrastés ; la didone italienne (Bodoni, Parme) les reprend en caractère de titrage.
- Lecture : **Karla** variable 400 à 700, 24 Ko. Justification : capitales ouvertes et espacées comme « RISTORANTE ».
- Total polices : 56 Ko (≤ 60 Ko, R19).
- Échelle (5 niveaux) : 15 px (méta), 18 px (corps), 28 px (h3), clamp(40–72 px) (h2), clamp(56–200 px) (h1, un seul effet > 100 px par page).
- Mesure 60 à 70 caractères, interligne 1,55 en lecture, 0,92 en affiche. Prix en Karla 700 chiffres tabulaires, jamais plus grands que le nom du plat.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Toque** (`Logo.astro`, variante `toque`) | Toque vectorisée du logo, en grand, coupée par le bord ou posée sur le titre | accueil (scène), maison (ouverture), infos (repère du plan), 404, en-tête |
| **Liseré** (`Lisere.astro`) | Mot en capitales espacées entre un filet vert et un filet rouge, comme « RISTORANTE » | sur-titre de chaque section, toutes pages, index de la carte |
| **Paraphe** (`Paraphe.astro`) | Croissant calligraphié du logo sous chaque h1, et découpe en courbe entre deux fonds | toutes pages |
| **Plissé** (classe `.plisse`) | Fond noir à plis verticaux de la toque (matière) | accueil (bande avis), carte (vedette), maison (ouverture), infos (téléphone) |
| **Logo entier** (`Logo.astro`, variante `complet`) | Logo vectorisé visible en entier | accueil, pied, 404 |

## Direction photo (R5, R6, R7)
| Fichier | Dimensions | Sujet | Qualité | Emplacement |
|---|---|---|---|---|
| 05-logo.png | 465 × 320 | logo | 3 | vectorisé (OpenCV, contours), donc net à toute taille : scène de l'accueil, en-tête, pied, og |
| 01-hero-takeaway-generique.jpg | 1600 × 360 | raviolis de banque d'images Takeaway | 1 | **écartée** : pas une photo du lieu (R6 : ne jamais montrer un plat qui n'est pas le sien) |
Stratégie R7 retenue : **système typographique fort** + logo vectorisé. Aucun picto. Ratios : sans objet (aucune photo) ; la toque garde le ratio du logo.

## Do's and Don'ts (R1 à R22)
- R1 Do : toque, liseré, paraphe, plissé sur chaque page. Don't : un décor valable pour un autre restaurant.
- R2 Don't : charpente commune. Chaque page a son ouverture (scène toque / index de carte / plissé noir / plan) et une forme exclusive.
- R3 Do : premier écran plein, titre et toque en surimpression.
- R4 Do : h1 ≥ 88 px à 1440, « La Toque Noire, ristorante à Temploux ».
- R5 Don't : photo étirée ; aucune photo utilisée, logo vectorisé.
- R6 Don't : photo de banque en héros (raviolis Takeaway écartés).
- R7 Do : système typographique ; Don't : pictos en formes primitives.
- R8 Do : Bodoni + Karla, ≥ 15 px, AA, 5 niveaux, un seul effet > 100 px par page.
- R9 Do : noir / crème / papier, accent rouge, plissé comme matière, transitions en paraphe.
- R10 Do (phase 2) : entrée, révélation liée à la toque, interaction signature, transition de page à élément partagé (le h1) ; tout coupé en reduced-motion.
- R11 Do : 66 lignes → familles repliables, filtre, sélection en tête, index collant ; rubriques insécables.
- R12 Do : tous les prix sur la ligne de leur plat.
- R13 Do : 7 plats réels nommés sur l'accueil avec prix.
- R14 Don't : statut « ouvert » calculé ; horaires du champ `horaires` seulement.
- R15 Do : horaires complets sur infos seulement, une ligne dans le pied ; format 12 h, 14,50 €.
- R16 Do : bouton rouge plein « Réserver par téléphone » ; numéro en très grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; liens externes signalés.
- R17 Do : héros mobile composé à part (toque au-dessus du titre, CTA dans le premier écran).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko (contrôle `verifier-livraison.mjs`).
- R20 Do (phase 3) : relecture composant par composant.
- R21 Don't : glyphes Unicode d'icône ; flèches en SVG (`Fleche.astro`).
- R22 Do : aucune largeur en JS, pas d'`overflow-x` sur html/body, la toque débordante est coupée par son conteneur.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | **retenu** | le nom est l'objet (« La Toque Noire ») ; h1 Bodoni en très grand sur l'accueil |
| O7 Plats signatures en affiche | **retenu** | 7 spécialités réelles dans donnees.json, toutes avec prix |
| O5 Note et distinctions en clair | **retenu** | Google 4,3 (297 avis) et Tripadvisor 4,1 (54 avis) avec 6 extraits réels |
| O8 Horaires en image | **retenu** | midi et soir en semaine, soir seul le samedi, dimanche fermé : grille jours × services, sans statut calculé |
| O12 Index de carte enrichi | **retenu** | 10 familles, marqueur = liseré |
| O2 Héros photo | écarté | aucune photo du lieu |
| O3 Photo pleine largeur | écarté | aucune photo |
| O4 Bandeau de chiffres | écarté | pas 3 chiffres réels hors notes (déjà en O5) |
| O6 Grille des tarifs | écarté | pas de formule ni prix fixe |
| O9 Contraste d'échelle des titres | écarté | déjà porté par O1 ; éviter deux effets géants par page |
| O10 Côte à côte | écarté | pas de photo |
| O11 Une section par espace | écarté | aucun espace photographié |

Révision 1 : les colonnes du pied ont un titre simple (sans liseré) ; le liseré reste aux sur-titres de section. Les assiettes et les bons ne sont plus numérotés.
