---
name: Novobel raw-skills
colors:
  platre: "#F2F0EB"
  anthracite: "#262626"
  beton: "#DAD7D0"
  gris-logo: "#4D4D4D"
  jaune: "#E6DA09"
  encre: "#1F1F1F"
  encre-douce: "#4A4A4A"
  clair-sur-sombre: "#ECE9E2"
typography:
  affiche:
    fontFamily: Libre Baskerville
    fontSize: 104px
    fontWeight: "700"
    lineHeight: 1.02
    letterSpacing: -0.02em
  titre:
    fontFamily: Libre Baskerville
    fontSize: 48px
    fontWeight: "700"
    lineHeight: 1.1
  sous-titre:
    fontFamily: Libre Baskerville
    fontSize: 28px
    fontWeight: "700"
    lineHeight: 1.2
  texte:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.6
  etiquette:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: "600"
    letterSpacing: 0.08em
rounded:
  none: 0px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
---

# Novobel · système « Le profil »

## Overview
Concept : *Novobel signe d'une équerre extrudée traversée d'une marche jaune : le site se construit avec ces deux pièces, du plan au volume.* Objet directeur : symbole du logo (`data/restaurants/novobel/photos/02-site.png`). Voir DIRECTION.md.

## Implementation principles
1. Chaque écran montre au moins une pièce du profil (Équerre, Marche, Trame, Plaque).
2. Angles coupés à 45°, jamais d'arrondi (`rounded.none`).
3. Le jaune est une surface ou un trait, jamais un texte sur fond clair.
4. Les faits viennent de `src/data/site.ts`, lui-même tiré de `donnees.json` (+ hypothèse services/projets notée dans DIRECTION.md).
5. Tout le contenu reste visible sans JS ; aucune animation dans la phase 1.

## Colors
Palette tirée du lieu (R9) :
- `jaune` #E6DA09 : trait en marche du logo, mesuré sur `photos/02-site.png`. Accent unique (CTA, Marche, bandeau d'appel).
- `gris-logo` #4D4D4D : face de l'équerre, `photos/02-site.png`. Arêtes et ombres de la Plaque.
- `anthracite` #262626 : face sombre de l'équerre extrudée (`02-site.png`) et façades noires de la cuisine (`08-site.jpg`). Fond sombre.
- `platre` #F2F0EB : murs blancs rénovés de `09-site.jpg`. Fond clair principal.
- `beton` #DAD7D0 : dalle et cloisons de `01-site.jpg`. Troisième fond.
Contrastes : encre #1F1F1F / plâtre 15,6:1 ; clair #ECE9E2 / anthracite 13,4:1 ; anthracite / jaune 11:1 ; encre-douce #4A4A4A / béton 6,4:1.

## Typography
Deux voix (R8), justifiées par le logo : **Libre Baskerville 700** (affiche, écho des capitales serif « NOVOBEL ») et **Figtree 400–700** (lecture, écho du sans fin « Construction & Rénovation »). Échelle à 5 niveaux (affiche, titre, sous-titre, texte, étiquette). Corps minimal 15 px. Un seul effet > 100 px par page. Polices woff2 auto-hébergées, latin, 40 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Équerre** (masque d'image) | `clip-path` à pan coupé à 45° en haut à gauche et en bas à droite, comme les arêtes de l'équerre du logo | accueil, métier, projets, maison |
| **Marche** (séparateur et repère) | trait jaune SVG en escalier (3 contremarches), sous les titres, entre sections, en escalier des services | toutes |
| **Trame isométrique** (matière) | réseau de lignes à 30°/150° gris très clair (`repeating-linear-gradient`), plan isométrique de l'équerre | accueil, projets, contact, 404 |
| **Plaque** (fond de titre) | bloc anthracite avec une arête extrudée gris-logo (pseudo-élément biais 45°) | toutes (titre de tête) |
| **Coupe** (changement de section) | bord de section coupé à 45° par `clip-path`, en remplacement des filets | accueil, métier, maison |

## Do's and Don'ts (R1 à R22)
- R1 Do : 5 composants nommés ci-dessus, chacun sur plusieurs pages ; symbole du logo visible en entier (en-tête). Don't : décor générique de chantier (bandes jaune-noir).
- R2 Do : ouverture propre par page ; scène pleine page à l'accueil (photo 09 en Équerre + Plaque + Marche) ; forme exclusive : accueil « chantier en 3 temps », métier « escalier », projets « coupe d'immeuble », maison « trois faces », contact « cartouche de plan ». Don't : charpente héros/liste/photo-texte/numéro géant.
- Révision 1 (30/12/2026) : à l'accueil, la Plaque ne couvre plus le sujet de la photo. Sous 64 rem elle passe sous la photo (chevauchement de 2 rem) ; dès 64 rem, photo en colonnes 1 à 9 et Plaque en colonnes 7 à 12, titre `clamp(2.75rem, 5vw, 5rem)` (remplace le h1 à 104-120 px sur cette page). Vues de stock légendées « Photo d’illustration ».
- R3 Do : héros plein écran, titre posé sur la photo. Don't : vide > 200 px.
- R4 Do : h1 accueil « Construction et rénovation à Namur », ≥ 88 px à 1440.
- R5 Do : table photo ci-dessous ; affichage ≤ largeur / 1,5. Don't : filet autour d'une photo, même photo en héros deux fois.
- R6 Do : héros = intérieur rénové (09). Don't : photo d'ouvrier de stock en grand.
- R7 Do : projets sans photo propre → système typographique fort (coupe d'immeuble), aucun picto agrandi.
- R8 Do : deux voix, 5 niveaux, corps ≥ 15 px. Don't : prix plus grand que le nom (aucun prix ici).
- R9 Do : fonds plâtre/anthracite/béton, accent jaune ; matière = Trame ; coupes à 45°.
- R10 Do (phase 2, `src/styles/mouvement.css`) : entrée (la Plaque se construit de gauche à droite, la Marche se trace) ; révélation au défilement (Équerre qui grandit depuis l'arête, Marche tracée, lignes qui avancent d'une marche, escalier du métier qui se construit, faces du volume qui s'assemblent) ; signature « l'arête suit le regard » (extrusion de la Plaque opposée au pointeur) + « l'escalier monte » au survol ; transition de page native (`@view-transition`) avec la Plaque partagée, 550 ms. Survols : 2 propriétés au moins dont une de forme sur tous les liens. Don't : boucle infinie, `ease-in`, `transition: all` ; tout coupé sous `prefers-reduced-motion`.
- R11 Do : métier = 4 lignes (< 15) → une seule composition, sans sous-navigation.
- R12 Sans objet : aucun prix connu ; aucune formule de prix affichée.
- R13 Do (transposé) : l'accueil nomme les 4 services réels et les 4 projets.
- R14 Do : rien sur les horaires (inconnus), ni « 25 ans » ni « 2019 » (contradictoires). Don't : « à confirmer », « source ».
- R15 Do : chaque fait développé une fois ; coordonnées complètes sur contact, une ligne dans le pied.
- R16 Do : CTA plein jaune « Appeler » / « Écrire » ; numéro en très grand une seule fois (contact) ; en-tête sticky dès 48 rem (non collant sur mobile) avec le logo réel ; Facebook signalé externe.
- R17 Do : héros mobile composé à part (`object-position` 60 % 50 %), CTA dans le premier écran.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` (og, icônes, canonical, JSON-LD GeneralContractor, 404, polices ≤ 60 Ko).
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Do : flèches en SVG inline (composant `Fleche`), jamais de glyphe Unicode.
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; pas de `overflow-x` sur html/body.

## Direction photo (design-imagery-photography, R5 à R7)
Traitement commun : légère désaturation (`filter: saturate(.9) contrast(1.03)`), masque Équerre. Ratios : 16:9 (héros), 4:5 (portrait), 3:2 (bandeau).
| Rang | Photo | Taille | Sujet | Point focal | Emplacement | Affichage max |
|---|---|---|---|---|---|---|
| 1 | 09 | 2048×1365 | coin repas rénové | table, 55 % 60 % | héros accueil (16:9, plein écran) | 1365 px |
| 2 | 14 | 2400×1602 | peinture sous combles | personne, 40 % 45 % | héros métier (3:2) | 1600 px |
| 3 | 01 | 1920×1080 | équipe sur plateau en chantier | groupe, 50 % 70 % | tête projets (16:9) | 1280 px |
| 4 | 05 | 2400×1602 | mesure d'une dalle | mains, 45 % 55 % | tête maison (4:5) | 1600 px |
| 5 | 03 | 2400×1600 | ouvrier sur ferraillage | ouvrier, 40 % 40 % | accueil, « gros œuvre » (4:5) | 1600 px |
| 6 | 08 | 736×552 | cuisine rénovée | îlot, 50 % 60 % | accueil, « finitions » (4:5 petit) | 490 px |
| 7 | 12 | 2400×1600 | ceinture à outils | gant, 40 % 50 % | métier, « installations » (3:2) | 1600 px |
Écartées : 02 (logo, sert d'objet), 04 et 06 (stock redondant), 07 (200 px vide), 10 et 11 (filigrane d'un tiers), 13 (voilier hors sujet).

## Outils raw-skills
Retenus (4) :
- O1 Nom en affiche, adapté : h1 serif 104–120 px sur la Plaque ; le nom du logo est une serif grasse.
- O2 Héros photo à fond perdu : 09 est assez large (2048 px pour ~1365 affichés).
- O9 Contraste d'échelle des titres : direction de plan, titres serif ≥ 3× le corps sur métier et projets.
- O7 Plats signatures en affiche, transposé : les 4 services en grand corps dans l'escalier.
Écartés :
- O3 : aucune photo de lieu spectaculaire en plus de 09 (déjà héros).
- O4 : aucun chiffre réel sûr (25 ans contredit par la BCE).
- O5 : aucune note ni distinction.
- O6 : aucun tarif.
- O8 : aucun horaire connu.
- O10 : pas de photo propre à la maison assez bonne pour un côte à côte de tête (05 est du stock, gardé en Équerre).
- O11 : pas plusieurs espaces photographiés.
- O12 : carte courte (4 services).

## Mouvement (phase 2, emil-design-eng + choreograph)
Courbes : `--ease-out` cubic-bezier(0.23, 1, 0.32, 1) pour ce qui entre, `--ease-in-out` cubic-bezier(0.77, 0, 0.175, 1) pour ce qui se déplace (Marche, groupe de transition). Survols 180 ms, appui 120 ms (`scale: .97`).

| Élément | Rôle | Départ | Durée | Mouvement | Relation |
|---|---|---|---|---|---|
| Photo de tête | décor | 0 | 1200 ms | `scale` 1,06 → 1 | ensemble avec la Plaque |
| Plaque | meneur | 120 ms | 700 ms | montée 1,5 rem + clip de 28 % à 100 % | — |
| Étiquette | appui | 260 ms | 450 ms | fondu + 14 px | chevauche la Plaque |
| h1 | appui | 320 ms | 600 ms | fondu + 14 px | chevauche l'étiquette |
| Marche | accent | 560 ms | 520 ms | tracé (clip inset) | atterrit avec le h1 |
| Chapeau, actions | appui | 640 / 720 ms | 450 ms | fondu + 14 px | décalages décroissants |

Ne bougent pas : en-tête (nom de transition propre, figé pendant la transition de page), pied, texte courant. Après une transition de page (`pagereveal` avec `viewTransition`, classe `html.vt`), l'entrée ne rejoue pas : la Plaque arrive par la transition.
Transition de page : dalle partagée 550 ms ; ancien texte sorti en 160 ms, nouveau entré à 250 ms ; fond de page en fondu sortie 180 ms puis entrée 360 ms. Reduced motion : `@view-transition { navigation: none }`, aucune classe `motion`, donc aucun état caché.
