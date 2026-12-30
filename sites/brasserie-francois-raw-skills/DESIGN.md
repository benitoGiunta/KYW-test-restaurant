---
version: alpha
name: Brasserie François · sous-main noir et or
description: Le site est le sous-main de table de la brasserie, noir frappé de l'anneau doré BF.
colors:
  primary: "#14120E"
  secondary: "#F4EEE2"
  tertiary: "#2A1D14"
  accent: "#C9A24A"
  on-primary: "#F4EEE2"
  on-secondary: "#1C1915"
  muted-on-secondary: "#5A4E3F"
typography:
  display:
    fontFamily: Oswald
    fontSize: 7.5rem
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: -0.01em
  headline:
    fontFamily: Oswald
    fontSize: 3rem
    fontWeight: 400
    lineHeight: 1
  label:
    fontFamily: Oswald
    fontSize: 1rem
    fontWeight: 500
    letterSpacing: 0.14em
  body:
    fontFamily: Libre Caslon Text
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Libre Caslon Text
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  ring: 9999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: 1rem
  sous-main:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    padding: 2rem
  ruban:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
---

# Brasserie François · système « sous-main noir et or »

## Overview
Concept : *à la Brasserie François, chaque table porte un sous-main noir frappé de l'anneau doré BF ; le site est ce sous-main, où l'anneau cadre les assiettes et le ruban « Namur » signe chaque rubrique.* Objet directeur : le sous-main noir et or au monogramme BF (`data/restaurants/brasserie-francois/site-actuel/desktop-haut.png`, `photos/11-logo.png`).

### Implementation principles
1. L'objet fait le système : trois composants (Anneau, Ruban, Sous-main) présents sur chaque page ; aucun ornement qui n'en dérive.
2. Le noir est la table, le crème est l'assiette : lecture longue (carte, horaires) toujours sur crème.
3. Une seule action principale par écran : « Réserver une table », plein or, texte noir.
4. Tout le contenu est en HTML statique ; JS seulement en amélioration (phase 2).
5. Chemins par `import.meta.env.BASE_URL` ; images par `astro:assets` (AVIF/WebP, srcset jusqu'à la largeur native).

## Colors
Palette relevée sur les fichiers du lieu (R9) :
- **Noir sous-main** `#14120E` — fond du logo et du sous-main (`photos/11-logo.png`, `site-actuel/desktop-haut.png`).
- **Or anneau** `#C9A24A` — anneaux et ruban du logo (`photos/11-logo.png`). Accent unique : boutons, anneaux, ruban. Sur crème, l'or n'est jamais une couleur de texte (contraste insuffisant) ; le texte d'accent sur crème passe en brun `#5A4E3F`.
- **Crème assiette** `#F4EEE2` — assiettes et nappe (`photos/02-poisson-tomates.jpg`, `photos/08-dressage-saumon.jpg`).
- **Brun banquette** `#2A1D14` — cuir de la banquette (`photos/07-table-assiette-saumon.jpg`).
Trois fonds (noir, crème, brun) et un accent (or). Matière : grain fin (bruit SVG en `background-image`) sur les fonds sombres, comme le papier du sous-main.

## Typography
Deux voix (R8), tirées du logo :
- **Affiche — Oswald** (variable 400-600, condensée) : reprend « BRASSERIE FRANÇOIS » du logo, grotesque condensée de type DIN. Titres, ruban, prix, navigation.
- **Lecture — Libre Caslon Text** 400 : serif de tradition, celle des cartes de brasserie parisienne ; contraste net avec la condensée. Corps ≥ 17 px, jamais sous 15 px.
Échelle à 5 niveaux : display (clamp 3,5–7,5 rem, une fois par page), headline (3 rem), titre de famille (1,6 rem), corps (1,125 rem), petit (0,9375 rem). Un prix n'est jamais plus grand que le nom du plat. Polices woff2 auto-hébergées : oswald.woff2 (21 Ko) + caslon.woff2 (25 Ko) = 46 Ko.

## Layout
Conteneur 1240 px, gouttière `clamp(1.25rem, 4vw, 3rem)`. Ratios photo : 1:1 (anneau), 3:2 (photo de plat native), 5:2 (panoramas). Un seul héros par page.

## Components (système de l'objet, R1)
| Composant | Forme | Pages |
|---|---|---|
| **Anneau** (`Anneau.astro`) | Masque d'image circulaire entouré de deux cercles dorés décalés (fin + épais), comme les anneaux entrelacés du logo ; version sans image = repère (plan, pastille de plat). | accueil (héros moules, pastilles des plats), carte (signatures), étage (brunch), infos (repère BF sur le plan des abords, tracé d’après OpenStreetMap) |
| **Ruban** (`Ruban.astro`) | Bandeau or aux extrémités repliées en queue d'aronde (clip-path), texte Oswald capitales espacées, comme le ruban « NAMUR » ; sert d'étiquette de rubrique, d'index de carte et d'appel de fin. | toutes |
| **Sous-main** (`.sous-main`) | Panneau noir à double filet doré intérieur (1 px + 3 px), monogramme réduit en coin ; contient la carte vedette, les valeurs, le tarif du brunch, les horaires. | toutes |

## Photo → emplacement (R5, R6, R7)
Inventaire par script (dimensions, luminance moyenne) puis classement qualité (index.json + regard) :
| Photo | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 06-moules-casseroles | 1024×680 | 5 | Héros accueil, Anneau 460 px | 683 |
| 08-dressage-saumon | 1024×680 | 5 | Accueil « Fait ici », 600 px | 683 |
| 03-gambas | 1024×680 | 5 | Carte, signature crustacés, Anneau 300 px | 683 |
| 05-viande-boeuf | 1024×680 | 5 | Carte, coin du boucher, Anneau 300 px | 683 |
| 07-table-assiette-saumon | 1024×680 | 4 | Accueil « La salle », 560 px | 683 |
| 09-salle-receptions | 900×360 | 4 | Héros de l’étage, en grand sous le titre (1040 px au plus) | 900 |
| 10-terrasse | 900×360 | 4 | Héros infos, 600 px | 600 |
| 01-desserts-assiette | 1024×680 | 4 | Étage, brunch, Anneau 280 px | 683 |
| 04-cuisine-passe | 1024×680 | 4 | Carte, pied « fait maison », 520 px | 683 |
| 02-poisson-tomates | 1024×680 | 5 | Écartée : même sujet que 03 (poisson), garder un rond par famille | — |
| 12-banniere-brunch | 900×360 | 2 | Écartée : texte incrusté, qualité 2 | — |
| 11-logo | 360×288 | 5 | En-tête (logo réel), og.png, icônes | 360 |
Traitement commun : légère chaleur (`filter: saturate(1.02) sepia(.06) contrast(1.03)`), jamais de filet autour d'une photo (l'anneau est un cadre hors de l'image, décalé). Pas de stratégie R7 : photos de produit et de lieu disponibles.

## Do's and Don'ts (socle R1 à R22)
- R1 Do : Anneau, Ruban, Sous-main sur chaque page. Don't : un ornement étranger au sous-main.
- R2 Don't : la charpente commune ; Do : scène pleine page à l'accueil, une forme exclusive par page (index de carte, grille de tarifs, plan des abords à repère rond).
- R3 Do : premier écran plein, h1 et anneau en chevauchement.
- R4 Do : h1 ≥ 88 px à 1440, « Brasserie François, place Saint-Aubain ».
- R5 Do : table ci-dessus, affichage ≤ largeur source / 1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : moules en couleur au premier écran.
- R7 Sans objet (photos présentes) ; jamais de SVG primitif agrandi.
- R8 Do : Oswald + Caslon ; un effet > 100 px une fois par page ; texte ≥ 15 px ; prix ≤ nom.
- R9 Do : 3 fonds + or ; alternance noir/crème/brun ; grain ; transitions de section dessinées (bord en arc de l'anneau).
- R10 Phase 2 : entrée, révélation de l'anneau, interaction signature (l'anneau tourne d'un cran au survol), transition à élément partagé sur le h1 ; survols à 2 propriétés ; reduced-motion.
- R11 Do : carte > 60 lignes : familles repliables, index collant, sélection illustrée, 3 niveaux, rubriques insécables.
- R12 Do : tous les prix sur la ligne du plat.
- R13 Do : 5 plats nommés avec prix sur l'accueil.
- R14 Do : choucroutes et prix du brunch selon la date de build ; e-mail non confirmé omis ; menu du jour sans prix non affiché comme offre.
- R15 Do : chaque fait développé une fois ; horaires en tableau sur infos, une ligne au pied ; fr-BE (23 h 30, 34,00 €).
- R16 Do : « Réserver une table » plein or ; numéro géant une seule fois (infos) ; en-tête sticky avec le logo réel ; liens externes signalés ; pied complet au-dessus du pied KYW.
- R17 Do : héros mobile composé (anneau au-dessus, h1 sous, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` (og 1200×630, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko).
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Don't : aucun glyphe ↗ → ✓ ☎ ; flèches en SVG inline (`Fleche.astro`), « (nouvel onglet) » masqué.
- R22 Do : `aspect-ratio` + `object-position` explicites ; pas de `overflow-x` sur html/body ; pas de largeur en JS.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | Retenu (adapté) | Le logo est une condensée ; h1 en Oswald à l'échelle d'affiche, mais en chevauchement de l'anneau plutôt que bord à bord. |
| O2 Héros photo à fond perdu | Écarté | Photos de 1024 px max : un fond perdu à 1440 les étirerait (R5) ; l'anneau cadre la photo à sa taille juste. |
| O3 Photo pleine largeur | Écarté | Même raison ; les panoramas font 900 px. |
| O4 Bandeau de chiffres | Écarté | Pas 3 chiffres réels sûrs (notes « à confirmer », pas d'année). |
| O5 Note et distinctions | Écarté | Aucune note confirmée dans donnees.json. |
| O6 Grille complète des tarifs | Retenu | Brunch à trois tarifs réels (adulte, 12-16 ans, 6-11 ans) dans un Sous-main. |
| O7 Plats signatures en affiche | Retenu | Moules, huîtres, choucroute, filet pur : liste d'affiche à prix réels sur l'accueil. |
| O8 Horaires en image | Écarté | Horaires presque réguliers ; un tableau sobre suffit, pas de statut calculé (R14). |
| O9 Contraste d'échelle des titres | Écarté | La condensée d'affiche porte déjà l'échelle ; un seul effet > 100 px par page. |
| O10 Pages intérieures côte à côte | Retenu | Étage : h1 à gauche, salle classée à droite. |
| O11 Une section par espace | Écarté | Deux espaces photographiés seulement, en panoramas faibles. |
| O12 Index de carte enrichi | Retenu | 12 familles, 64 lignes : index en Rubans, collant. |
