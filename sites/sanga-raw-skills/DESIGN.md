---
version: alpha
name: Sanga · le bol à damier
description: Système graphique tiré du bol à damier bleu cobalt de Sanga (photos/01-udon-tempura.jpg).
colors:
  primary: "#1F2B5C"
  secondary: "#F3EFE6"
  tertiary: "#D08A3C"
  neutral: "#1A1512"
  on-primary: "#F3EFE6"
  on-secondary: "#1A1512"
  on-tertiary: "#1A1512"
typography:
  display:
    fontFamily: Zen Old Mincho
    fontSize: 7.5rem
    fontWeight: 900
    lineHeight: 0.95
  headline:
    fontFamily: Zen Old Mincho
    fontSize: 3rem
    fontWeight: 900
    lineHeight: 1.05
  body:
    fontFamily: Zen Kaku Gothic New
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Zen Kaku Gothic New
    fontSize: 0.9375rem
    fontWeight: 700
    letterSpacing: 0.12em
rounded:
  none: 0px
  bol: 9999px
spacing:
  case: 88px
  gouttiere: 24px
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.none}"
  damier:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  case-carte:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  bandeau-soja:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-primary}"
---

# Sanga · DESIGN.md (raw-skills)

## Overview
Concept en une phrase : **« Chez Sanga, tout se sert dans le bol à damier bleu. »** Le motif ichimatsu du bol (cases cobalt et porcelaine) devient la grille, les transitions et les cadres du site. Le bol se voit en entier, vu de dessus, comme un cercle de photo ceint d'un anneau de damier.

## Implementation principles
1. Une case = une unité. Les cartes de plats, les horaires et les familles de nouilles sont posés dans des cases carrées ou rectangulaires alignées sur une trame de 88 px (`--case`).
2. Le damier est rare : une bande par changement de fond, jamais en fond de texte.
3. Le bol (cercle + anneau de damier) porte une seule photo par page, jamais deux fois la même photo en héros.
4. Cobalt profond pour les scènes, porcelaine pour la lecture, sauce soja pour l'ancrage ; le bouillon (ambre) est le seul accent : boutons principaux et prix.
5. Titres en mincho très gras (voix des caractères 山河 du logo), texte en gothique fine (voix du « sanga » vertical du logo).
6. Tout le contenu est visible sans JS : les états cachés n'existent que sous `html.motion` (posé par un script en tête si `prefers-reduced-motion: no-preference`).

## Colors (R9, tirées des photos)
| Rôle | Valeur | Fichier d'origine |
|---|---|---|
| Cobalt (fond de scène, damier) | `#1F2B5C` | `01-udon-tempura.jpg`, case bleue du bol (relevé #233269, assombri) |
| Porcelaine (fond de lecture) | `#F3EFE6` | `05-ramen-vue-dessus.jpg`, nappe et intérieur du bol |
| Sauce soja (fond d'ancrage, texte) | `#1A1512` | `04-teriyaki-don.jpg`, plateau laqué |
| Bouillon (accent unique) | `#D08A3C` | `03-gyoza.jpg`, croûte des gyoza (#b7703e éclairci) |
Contrastes : soja sur porcelaine 16,4:1 ; porcelaine sur cobalt 12,3:1 ; bouillon sur cobalt 4,9:1 ; soja sur bouillon 6,6:1. Matière : grain léger (SVG feTurbulence) sur les fonds cobalt, rappel de l'émail.

## Typography (R8, web-typography)
- Voix d'affiche : **Zen Old Mincho 900**, justifiée par les caractères 山河 tracés au pinceau sur le bol du logo.
- Voix de lecture : **Zen Kaku Gothic New 400/700**, justifiée par le « sanga » vertical fin du logo.
- Échelle à 5 niveaux : 120 px (h1, une fois par page), 48 px (h2), 28 px (h3 / nom de plat vedette), 17 px (texte), 15 px (étiquettes). Aucun texte de contenu sous 15 px. Prix toujours au corps du nom du plat ou plus petit.
- Fichiers : sous-ensemble latin woff2 (fontsource), 3 fichiers, 34 Ko, préchargés.

## Components (R1 : le système de l'objet)
| Composant | Forme | Pages |
|---|---|---|
| **Damier** (`Damier.astro`) | Bande de cases cobalt / porcelaine (conic-gradient), 2 rangs, aux changements de fond. | accueil, carte, esprit, infos, 404 |
| **Bol** (`Bol.astro`) | Photo recadrée en cercle, anneau de damier autour (le bord du bol vu de dessus). | accueil (héros 02), carte (vedette 02), esprit (héros 03), 404 |
| **Case** | Bloc carré de la trame, fond porcelaine ou cobalt alterné en damier ; loge un plat, une famille, un jour. | accueil (trois bouillons), carte (toutes les rubriques), esprit (familles), infos (horaires) |
| **Colonne** | Étiquette verticale (writing-mode vertical-rl), comme « sanga » dans le logo, sans numéro (révision 1 : la suite n'avait pas de sens page par page). | toutes les pages |

## Photos (design-imagery-photography, R5 à R7)
Classement (qualité, largeur) : 05 (4, 1980 px) > 03 (4, 1024) > 04 (4, 1024) > 02 (3, 720) > 01 (3, 720) > 06 (3, 600).
Ratios du site : 1:1 (bol, cercle), 4:5 (photo de case verticale), 16:9 (bande). Traitement commun : léger réchauffement et contraste (filtre CSS `saturate(1.05) contrast(1.04)`), aucun filet autour.
| Photo | Emplacement | Affichage max (largeur / 1,5) |
|---|---|---|
| 05 ramen vue de dessus | Héros accueil (Bol, plein écran) | 1320 px |
| 02 ramen chashu gyoza | Vedette carte (Bol), Chashu ramen | 480 px |
| 03 gyoza | Héros esprit (Bol) | 682 px |
| 04 teriyaki-don | Accueil section donburi, carte signature Teriyaki-don | 682 px |
| 01 udon tempura (l'objet) | Accueil section udon, carte signature Udon tempura scampi | 480 px |
| 06 edamame | Carte, signature Edamame (petite case) | 400 px |
| 07 logo | En-tête (logo réel), favicon redessiné en case | 155 px |
Aucune photo écartée. Pas de photo de salle : la page infos s'appuie sur un plan stylisé et le numéro (stratégie R7 : système typographique fort).

## Do's and Don'ts (R1 à R22)
- R1 Do : damier, bol, case, colonne sur chaque page. Don't : un décor qui resterait valable pour un autre restaurant.
- R2 Don't : la charpente héros/moitié-moitié/liste à filets/bande numéro/pied. Do : une scène pleine page (le bol) sur l'accueil, une forme exclusive par page (voir PLAN-SECTIONS.md), au plus 2 sections photo/texte par page, jamais de suite.
- R3 Do : premier écran plein à 1440×900, titre en surimpression sur le bol.
- R4 Do : h1 ≥ 88 px, phrase quoi + où (« Ramen rue Saint-Loup, Namur »).
- R5 Do : meilleures photos au plus grand, srcset jusqu'à la largeur native, aucune photo en héros sur deux pages, jamais de filet.
- R6 Do : héros accueil = deux bols de ramen (05), en couleur.
- R7 Don't : icône SVG primitive agrandie. Au plus 6 pictos.
- R8 Do : deux voix (mincho 900 / gothique), un seul effet > 100 px par page, prix jamais plus grand que le nom.
- R9 Do : 3 fonds (porcelaine, cobalt, soja) et 1 accent (bouillon), alternance ≥ 2 fois sur l'accueil, grain sur cobalt, transitions par la bande Damier.
- R10 Do : entrée (le bol tourne en place, la photo s'ouvre dans l'anneau, puis le titre), révélation au défilement (damier posé case par case, anneau des bols qui tourne), interaction signature (les trois bouillons : la case devient bol), view-transition du h1 (560 ms), survols à 2 propriétés. Don't : boucle infinie, `ease-in`, `transition: all`, animation sous reduced motion.
- R11 Do : carte de 33 lignes = grille régulière de cases + navigation collante ; 3 niveaux (vedette Chashu ramen, signatures avec photo, reste) ; rubriques insécables.
- R12 Do : les 33 prix sur la ligne de leur plat.
- R13 Do : l'accueil nomme au moins 3 plats avec prix.
- R14 Don't : statut ouvert/fermé, terrasse, capacité, date d'ouverture (inconnus).
- R15 Do : horaires en tableau sur infos seulement (les jours diffèrent : lundi fermé), une ligne dans le pied ; format fr-BE (12 h – 14 h, 15,80 €).
- R16 Do : action principale « Commander en ligne » (bouton bouillon plein), numéro géant une seule fois (page infos), en-tête sticky avec logo réel, liens externes signalés, plan stylisé sur infos, pied restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé à part (object-position explicite), marque + bol + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og complet 1200×630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko préchargées (contrôle `verifier-livraison.mjs`).
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Don't : glyphes Unicode d'icônes ; flèche et lien externe en SVG inline (`Fleche.astro`).
- R22 Do : aspect-ratio + object-position sur chaque image recadrée, aucun overflow-x masqué sur html/body, pas de largeur calculée en JS.

## Outils raw-skills
Retenus (4) :
- **O2 Héros photo à fond perdu** : la 05 est la seule photo assez large (1980 px) ; elle remplit le bol du héros.
- **O5 Note et distinctions en clair** : note Google 4,6 sur 892 avis dans donnees.json, en étiquette dans le premier écran.
- **O7 Plats signatures en affiche** : 3 ramen réels avec prix, posés dans les trois cases des bouillons sur l'accueil.
- **O8 Horaires en image** : jours × services en cases de damier (lundi fermé en sombre), sans statut calculé (R14).
Écartés :
- O1 Nom en affiche : « Sanga » seul ne dit pas quoi ni où ; le h1 est une phrase.
- O3 Photo pleine largeur à mi-accueil : aucune photo hors 05 ne supporte 100 vw (1024 px max).
- O4 Bandeau de chiffres réels : seulement deux chiffres sûrs (note Google, fourchette de prix), pas 3 ou 4.
- O6 Grille des tarifs : pas de formule ni de menu (menus vides).
- O9 Contraste d'échelle des titres : déjà porté par le h1 ; un second effet > 100 px violerait R8.
- O10 Côte à côte : retenu seulement comme forme de l'esprit via le Bol, pas comme outil.
- O11 Une section par espace : aucun espace photographié.
- O12 Index de carte enrichi : 6 rubriques courtes, une navigation collante suffit.

## Motion (phase 2, Emil Kowalski : emil-design-eng, choreograph, improve-animations, fix-layout-shift)
Jetons : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées, UI), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (morph du titre). Propriétés animées : transform, opacity, clip-path, border-radius seulement. Aucun `ease-in`, aucune boucle.
| Mouvement | Objet | Réglage |
|---|---|---|
| Entrée (accueil) | Le bol | anneau `rotate(-60deg) scale(.94)` → repos, 1 s ; photo `clip-path: circle(30%)` → 50 %, 1 s (pas d'opacité : le LCP reste peint) ; puis étiquette 10 px, h1 28 px, texte et actions 16 px, note en fondu (décalages 250 → 700 ms, traitements variés : le titre voyage le plus). |
| Révélation au défilement | Damier et bols | bandes : `clip-path` du `::before` en `steps(16)` (les cases se posent une à une), 720 ms ; bols hors héros : anneau −90° → 0 et photo 34 % → 50 %, 1 s. Une seule fois (IntersectionObserver). |
| Interaction signature | Les trois bouillons | bouton `aria-pressed` ; survol/focus : la case devient bol (`border-radius: 50%` + `scale(.96)`) ; choix : bol ambre cerclé de cobalt, phrase `aria-live` sous les cases. |
| Transition de page | Le h1 | `@view-transition { navigation: auto }` (CSS, sans JS), `view-transition-name: titre` ; groupe 560 ms ease-in-out ; ancien titre sorti en 180 ms, nouveau entré à 260 ms : jamais deux titres lisibles superposés. En-tête nommé à part (stable). |
| Survols | Tous les liens | nav et index de carte : fond + rayon + couleur ; boutons : rayon + fond + `scale(.97)` à l'appui ; liens texte : décalage + épaisseur du soulignement ; logo : rotation + saturation ; numéro : interlettrage + couleur ; pied : couleur + décalage. Pied KYW intact. |
| CTA unique par écran (R16) | En-tête | « Commander » de l'en-tête s'efface (opacité + translation, 160 ms) tant qu'un bouton principal de la page est visible ; en mobile, l'en-tête collant porte le CTA de commande. |
Reduced motion : pas de classe `motion`, `@view-transition` hors media `no-preference`, et règle globale `animation/transition: none`.

## Révision 1
- Héros accueil : photo 02 (cuisine du lieu) au lieu de la 05 (aspect banque d'images, nappe blanche, bols coupés) ; le bol est borné à la hauteur utile. La 02 sert aussi à la vedette Chashu de la carte : entorse assumée à « une photo en héros par page » (R5, R6).
- Colonnes sans numéros. Sur mobile, l'en-tête de la carte n'est plus collant : seule la barre des rubriques le reste.
- Infos : bloc Livraison et paiement (dossier § Pratique).
