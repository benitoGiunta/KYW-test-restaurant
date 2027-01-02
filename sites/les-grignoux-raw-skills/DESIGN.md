---
version: alpha
name: Brasserie Sauvenière · L'écran de la cour
colors:
  primary: "#80B539"
  secondary: "#4C6971"
  tertiary: "#4A6624"
  neutral: "#231F20"
  surface: "#F1EFE6"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 152px
    fontWeight: 800
    lineHeight: 0.95
  headline:
    fontFamily: Bricolage Grotesque
    fontSize: 60px
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: Literata
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Bricolage Grotesque
    fontSize: 15px
    fontWeight: 800
    lineHeight: 1.2
rounded:
  sm: 4px
  full: 999px
spacing:
  gutter: 64px
  section: 112px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.full}"
    padding: 16px
  ticket:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral}"
    padding: 40px
  ecran:
    backgroundColor: "{colors.neutral}"
    rounded: "{rounded.sm}"
    padding: 14px
---

# DESIGN · Brasserie Sauvenière (Les Grignoux) · raw-skills

## Overview
Concept : « La brasserie d'un cinéma : chaque page est une séance, la photo passe à l'écran, la carte se lit comme un générique. » Objet directeur : l'écran de cinéma en plein air de la cour (`photos/11-panorama-cour-plein-air.jpg`). Voix des titres : les lettres sautées du logo (`photos/03-logo-brasserie-sauveniere.png`).

## Implementation principles
- Typographie : voix d'affiche Bricolage Grotesque 800 condensée (75 à 100 %), comme les lettres grasses et irrégulières du logo ; voix de lecture Literata 400 (sérif de texte, contraste net). Échelle : 152 / 60 / 26 / 18 / 15 px.
- Couleur : ardoise et lime du logo, encre de la salle obscure, toile d'écran en clair. Un seul accent (lime), jamais en texte sur clair (vert texte #4A6624 à la place).
- Espacement : sections de 64 à 112 px, gouttière 20 à 64 px ; changements de section dessinés (bord biais du billet, faisceau), sans filet.
- Image : toute photo passe dans le composant Écran ; largeur max = source / 1,5 ; panoramas en format scope.
- Hiérarchie : un titre Lettres sautées par page, un CTA lime par écran, un Ticket en fin de page.

## Colors (R9)
| Rôle | Valeur | Source |
|---|---|---|
| Accent lime | #80B539 | logo 03 (« SauVeNièRe ») |
| Fond ardoise | #4C6971 | fond du logo 03 ; bandeaux billet, bar, contact, fin |
| Fond encre | #231F20 | noir du logo 03 ; salle obscure (héros, comptoir, cartons) |
| Fond toile | #F1EFE6 | toile de l'écran, murs blancs de la façade 07 |
| Vert texte | #4A6624 | vert foncé du logo (#628530) assombri pour AA sur toile |
Trois fonds de section, un accent. Matière : faisceau de projecteur (dégradé en trapèze) et caches noirs de l'écran. Contrastes : toile sur ardoise ≈ 5,2:1 ; encre sur lime ≈ 7:1 ; vert texte sur toile ≈ 5,6:1.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| Écran | photo dans des caches noirs, halo lime, faisceau en trapèze au-dessus (`Ecran.astro`) | accueil (08, 09), la maison (01, 11), infos (07), 404 (10) |
| Générique | lignes centrées sur un axe : nom à gauche fer à droite, prix à droite fer à gauche (`Generique.astro`) | accueil, carte |
| Ticket | billet à encoches et talon lime (`Ticket.astro`) | toutes les pages (fin de page), carte (formules), accueil (CinéMiam) |
| Lettres sautées | lettres du h1 décalées comme le logo (`Lettres.astro`) | toutes les pages |
| Faisceau | trapèze de lumière qui descend sur l'écran (séparateur de tête) | accueil, la maison, infos |
Carte : Lettres sautées, Générique, Ticket et index lumineux (lime) ; pas de photo de plat disponible (R7 : système typographique fort).

## Photos (R5, R6, R7)
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 08-salon-escalier (1200 × 797) | 5 | héros accueil, 16:9 | 800 px |
| 2 | 07-facade-terrasse-soir (1181 × 1417) | 4 | héros infos, 4:5 | 480 px |
| 3 | 01-salle-brasserie (1200 × 675) | 4 | héros la maison, 4:3 | 800 px |
| 4 | 11-panorama-cour (1200 × 260) | 4 | la maison, écran scope (objet entier) | 800 px |
| 5 | 09-panorama-bar | 4 | accueil, écran scope | 800 px |
| 6 | 10-panorama-mezzanine | 4 | 404, écran scope | 800 px |
| 7 | 06-label | 2 | pastille la maison, 238 px | 238 px |
Écartées : 02 (Caféo, Namur : autre lieu), 04 et 05 (logos d'autres établissements). 03 sert de logo d'en-tête. Ratios : 16:9, 4:3/4:5, scope 4,6:1. Un héros par page, jamais deux fois la même photo en héros. Traitement commun : caches noirs de l'Écran. Aucune photo de plat : la carte est typographique (R7, système typographique fort), aucun picto.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : 5 composants nommés ci-dessus sur chaque page. Don't : décor interchangeable.
- R2 Do : ouverture propre par page, scène pleine page à l'accueil, forme exclusive par page (PLAN-SECTIONS). Don't : héros moitié/moitié + liste à filets + bande numéro géant.
- R3 Do : titre qui chevauche l'écran, premier écran rempli. Don't : colonne vide de plus de 200 px.
- R4 Do : h1 ≥ 88 px à 1440 (152 px accueil). Don't : h1 copie du logo (texte HTML, pas image).
- R5 Do : meilleure photo au plus grand, max source / 1,5, srcset natif. Don't : filet autour d'une photo.
- R6 Do : héros accueil = salle signature (08). Don't : photo floue en grand.
- R7 Do : carte en système typographique fort. Don't : icône en formes primitives agrandie.
- R8 Do : Bricolage 800 + Literata, corps ≥ 15 px, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds (encre, ardoise, toile), 1 accent lime, matière faisceau. Don't : filet systématique entre sections.
- R10 Do : entrée « la salle s'éteint » (voile, lampe, lettres sautées), rideaux des écrans scope au défilement (`view()`), faisceau qui suit le pointeur (signature), h1 partagé en `view-transition-name: titre` (560 ms, sans superposition). Survols : forme + couleur sur tous les liens. Courbes : ease-out fort (0.23, 1, 0.32, 1) et in-out fort (0.77, 0, 0.175, 1), issues d'emil-design-eng. Don't : mouvement sans repli reduced-motion, boucle infinie, transition `all`.
- R11 Do : carte de 41 lignes en grille régulière, index collant, 3 niveaux (formules, signatures, reste), rubriques insécables. Don't : column-count sur la carte.
- R12 Do : 41 prix sur 41. R13 Do : 3 plats nommés sur l'accueil.
- R14 Do : avis hors saison si build entre janvier et mars ; horaires du JSON-LD bornés par validFrom/validThrough à la saison (revue 1, F2 n° 8) ; pas de plan dessiné sans source (F2 n° 6). Don't : statut « ouvert ».
- R15 Do : CinéMiam développé sur l'accueil seulement, horaires complets sur Infos, pied en une ligne ; frise de 4 dates réelles. Don't : répéter un fait développé.
- R16 Do : CTA lime plein « Venir sans réserver » (pas de réservation), numéro en très grand une seule fois (Infos), en-tête sticky avec logo réel, pied restaurant complet. Don't : deux CTA principaux dans un écran.
- R17 Do : héros mobile composé (marque, image, CTA visibles à 390 × 844). R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og 1200 × 630 composées, favicon, canonical, JSON-LD, 404 de marque, polices 59,3 Ko. R20 Do (phase 3) : relecture composant par composant.
- R21 Do : icônes SVG d'un seul composant (`Fleche.astro`). Don't : glyphes Unicode d'icône.
- R22 Do : object-position explicite, grilles en minmax(0, 1fr), overflow traité sur `main`, jamais sur html/body.

## Outils raw-skills
Retenus :
- O7 Plats signatures en affiche : boulets (liégeois, végétarien) et La Grignoux dorée en Générique grand sur l'accueil.
- O6 (adapté) Grille des tarifs : les 2 formules (15 € et 30 €) en Tickets, prix en chiffres d'affiche.
- O10 Pages intérieures en côte à côte : La maison, avec la photo 01.
- O8 Horaires en image (sans statut) : tableau bar/cuisine, les jours diffèrent.
- O12 Index de carte enrichi (réduit) : index collant lime, 7 rubriques.
Écartés :
- O1 Nom en affiche bord à bord : remplacé par les Lettres sautées (le logo fait déjà le geste).
- O2 Héros à fond perdu : sources de 1200 px, interdit par R5 à 1440.
- O3 Photo pleine largeur : même raison ; les panoramas passent en écran scope.
- O4 Bandeau de chiffres : pas 3 chiffres réels sûrs (avis tiers non repris).
- O5 Note et distinctions : aucune note publique dans donnees.json.
- O9 Contraste d'échelle des titres : un seul effet > 100 px par page (R8), réservé au h1.
- O11 Une section par espace : espaces photographiés trop partiels (pas de terrasse de jour).
