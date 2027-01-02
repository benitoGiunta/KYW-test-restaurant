---
name: Le Ponti 2 · Les trois arches
colors:
  primary: "#7b1e2c"
  creme: "#fcf8ee"
  pierre: "#f1e7d4"
  bordeaux: "#5b1520"
  bordeaux-vif: "#7b1e2c"
  or: "#b08a3e"
  or-clair: "#d2a857"
  nuit: "#160c06"
  encre: "#2a1a14"
  encre-douce: "#5a4638"
typography:
  affiche:
    fontFamily: Cormorant Garamond
    fontWeight: 600
  lecture:
    fontFamily: Figtree
    fontWeight: 400
rounded:
  arche: 999px
spacing:
  gouttiere: clamp(1.25rem, 5vw, 5rem)
---

# DESIGN.md · Le Ponti 2 (raw-skills)

## Implementation principles
- Concept : « Le Ponti 2 porte un pont à trois arches dans son nom et son logo ; le site se traverse en travées. »
- L'objet (pont à trois arches du logo, `photos/07-logo-fond-creme.png`) est un **système de composants**, pas une illustration.
- Typographie : Cormorant Garamond (affiche, parente du serif du logo) × Figtree (lecture, sans humaniste). Échelle 5 niveaux : 15 / 19 / 28 / 52 / clamp(88 → 200) px.
- Couleur : fond crème du logo, bordeaux du logo en bandeau et encre d'accent, or du tracé des arches en matière (trait, filets), nuit de la façade en bandeau sombre.
- Espacement : gouttière clamp(1,25 rem, 5 vw, 5 rem) ; sections de 6 à 10 rem ; travées sur grille de 12 colonnes.
- Images : fenêtres en arche, traitement commun (légère chaleur, contraste +4 %), jamais de filet.
- Hiérarchie : un h1 par page, dominant ; titres de section en phrases propres au lieu.

## Palette du lieu (R9)
| Jeton | Valeur | Source |
|---|---|---|
| creme (fond principal) | #fcf8ee | fond du logo, `07-logo-fond-creme.png` |
| pierre (fond d'élément : lignes d'horaires, filtre de carte ; jamais fond de section) | #f1e7d4 | briques claires éclairées, `01-facade-nuit.webp` |
| bordeaux (bandeau, encre d'accent) | #5b1520 | lettres du logo, `06-logo.png` |
| bordeaux-vif (**accent unique**, boutons pleins) | #7b1e2c | bordeaux du logo éclairci pour le bouton (blanc dessus 10,2:1) |
| or / or-clair (matière : traits, arches) | #b08a3e / #d2a857 | tracé du pont, `07-logo-fond-creme.png` |
| nuit (bandeau sombre) | #160c06 | ombres de façade, `01-facade-nuit.webp` |
Fonds de section : crème, bordeaux, nuit (3 au plus). Matière : grain léger (SVG turbulence) sur les bandeaux sombres + trait or des arches.
Contrastes : encre #2a1a14 / crème 15,6:1 ; crème / bordeaux 13,6:1 ; or-clair / nuit 8,9:1 ; or #b08a3e seulement décoratif ou ≥ 24 px gras sur crème (3,1:1) — jamais pour du texte courant.

## Deux voix (R8)
- Affiche : **Cormorant Garamond** 500–700 (woff2 variable, 25 Ko), parente du serif « Le Ponti 2 » du logo et des capitales « RISTORANTE ITALIANO » (capitales espacées 0,2 em).
- Lecture : **Figtree** 400–700 (woff2 variable, 20 Ko). Total polices 45 Ko ≤ 60 Ko.
- Aucun texte sous 15 px ; prix en Figtree chiffres tabulaires, jamais plus grands que le nom du plat.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Arche** (`Arche.astro`) | Fenêtre d'image ou de texte à sommet en plein cintre surbaissé, comme les arches du logo ; tracé or optionnel. | accueil (héros), carte (sélection), maison (façade), infos (photo de façade, accès), 404 |
| **Tablier** (`Tablier.astro`) | Séparateur de section : ligne or + trois arches en creux qui découpent le haut de la section suivante (masque SVG). | toutes les pages |
| **Travée** (`Travee`, index de carte) | Numérotation I · II · III des trois travées de la carte (Antipasti et primi / Pizze, escalopes, viandes / Dolci et bar) ; repère en forme de pile du pont. | carte (index collant), accueil (aperçu), infos (jours × services) |
| **Clé** (`.cle`) | Petite clé de voûte or qui marque le prix vedette et l'élément actif de navigation. | toutes les pages (nav active), carte, accueil |

## Direction photo (skill design-imagery-photography, R5 à R7)
Inventaire (script PIL hors dépôt) :
| Rang | Fichier | Dimensions | Sujet / point focal | Qualité | Emplacement | Affichage max (÷1,5) |
|---|---|---|---|---|---|---|
| 1 | 05-trio-pates.png | 1448×1086 | pâtes sur assiettes turquoise, focal bas-gauche (40 % 65 %) | 5 | **héros accueil**, grande arche | 965 px |
| 2 | 01-facade-nuit.webp | 1920×2560 | façade et enseigne, focal haut (50 % 30 %) | 4 | **héros maison**, arche portrait | 1280 px |
| 3 | 04-pizza-maison.png | 1448×1086 | pizza roquette, focal centre (55 % 45 %) | 4 | **héros carte**, arche | 965 px |
| 4 | 02-escalopes.png | 1448×1086 | escalope gratinée, focal (60 % 60 %) | 4 | sélection carte + accueil (non héros) | 965 px |
| — | 03-banniere-facade-texte.png | 1940×811 | visuel composé, texte incrusté | 2 | **écartée** (texte et logo incrustés) | — |
| — | cartes/*.png | ~1024×1536 | planches de carte illustrées | 2 | **écartées** (lecture seulement, doublon de la carte HTML) | — |
| — | 06-logo.png | 465×151 | logo basse définition | 3 | écarté au profit de 07 | — |
Ratios : arche portrait 4:5, arche large 5:4, bandeau 16:9 (aucun pour l'instant). Un héros par page, aucune photo en héros deux fois. Infos : pas de photo en héros (système typographique) ; section accès illustrée par la photo réelle de la façade en arche (le plan dessiné à la main a été retiré en révision : tracé inventé).

## Do's and Don'ts (R1 à R22)
- R1 Do : Arche, Tablier, Travée, Clé sur chaque page ; logo (pont entier) dans l'en-tête. Don't : un décor qui resterait valable pour une autre trattoria.
- R2 Do : ouverture propre à chaque page, scène pleine page « trois arches » à l'accueil, une forme exclusive par page. Don't : héros nom + moitié photo → liste à filets → bloc photo/texte → numéro géant.
- R3 Do : premier écran rempli à 1440×900 (arches + titre en surimpression). Don't : colonne vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, élément le plus gros, « quoi + où ».
- R5 Do : photos classées ci-dessus, max = source / 1,5, srcset, traitement commun. Don't : filet autour d'une photo, même photo en héros deux fois.
- R6 Do : accueil ouvre sur les pâtes (meilleure photo, produit).
- R7 Do : héros des infos sans photo, typographie ; aucun plan dessiné à la main. Don't : icône en formes primitives agrandie.
- R8 Do : Cormorant × Figtree, ≥ 15 px, 5 niveaux, un seul effet > 100 px par page.
- R9 Do : crème / bordeaux / nuit, accent bordeaux-vif, matière or + grain ; ≥ 2 changements de fond à l'accueil.
- R10 Do (phase 2) : entrée, révélation des arches, interaction signature (les arches s'ouvrent au survol), view-transition sur le titre ; tout coupé sous reduced motion.
- R11 Do : carte > 60 lignes → rubriques repliables `<details>`, sélection illustrée en tête, index collant (mobile compris), < 6 000 px mobile à l'ouverture ; filtre en phase 2. Don't : column-count sur la carte.
- R12 Do : chaque prix de donnees.json sur sa ligne.
- R13 Do : accueil nomme ≥ 3 plats avec prix (Pizza Maison, Escalope Le Ponti, Tagliatelles crevettes d'Argentine, Menu 3 services).
- R14 Don't : note Google, histoire, année, capacité, parking (inconnus) ; aucun statut « ouvert ».
- R15 Do : horaires en phrase (mêmes heures du mardi au dimanche) ; tableau jours × services seulement sur infos ; pied en une ligne ; fr-BE (11 h 30).
- R16 Do : CTA plein « Réserver une table » (Barestho), numéro en très grand une seule fois (infos) ; en-tête sticky avec logo réel ; liens externes signalés ; Facebook mis en avant.
- R17 Do : héros mobile composé à part (arche centrale, CTA dans 844 px).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, woff2 préchargées ≤ 60 Ko ; `verifier-livraison.mjs`.
- R20 Do (phase 3) : relecture visuelle composant par composant à 1440 et 390.
- R21 Don't : glyphes ↗ → ✓ ☎ ; flèches en SVG (`Fleche.astro`).
- R22 Do : object-position explicite, aspect-ratio, pas d'overflow-x sur html/body.

## Outils raw-skills
Retenus (4) :
- O7 Plats signatures en affiche : 20 pizzas + escalopes nommées avec prix réels ; bande des signatures à l'accueil.
- O11 Une section par espace (adapté) : donnees.json cite 5 espaces de groupe (salle, véranda, pergola, terrasse couverte, jardin Magnolia) — liste typographique en travées sur la page maison, sans photo (aucune preuve visuelle).
- O12 Index de carte enrichi : 15 rubriques → 3 travées à repère de pile.
- O8 Horaires en image : grille jours × services en travées sur infos (lundi fermé en sombre), **sans** statut calculé (fermetures et jours fériés inconnus).
Écartés :
- O1 Nom en affiche bord à bord : le logo serif est fin, un nom bord à bord en grotesque trahirait l'objet.
- O2 Héros photo à fond perdu : la photo vit dans l'arche (R1).
- O3 Photo pleine largeur : photos 1448 px, trop justes en 100 vw (÷1,5 = 965 px).
- O4 Bandeau de chiffres : pas 3 chiffres réels sourcés (note Google non reprise).
- O5 Note et distinctions : aucune.
- O6 Grille de tarifs : un seul menu à prix fixe (40 €), traité en vedette de carte.
- O9 Contraste d'échelle des titres : réservé au h1, pour ne pas multiplier les effets > 100 px.
- O10 Pages intérieures côte à côte : remplacé par l'arche (maison).

## Mouvement (phase 2, Emil Kowalski : emil-design-eng, choreograph, improve-animations, fix-layout-shift)
Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (ce qui entre), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (ce qui se déplace). Seules `transform`, `opacity`, `clip-path`, `border-radius` et la hauteur mesurée des rubriques s'animent.

| Élément | Rôle | Départ | Durée | Mouvement |
|---|---|---|---|---|
| Arche photo de la scène (accueil) / arche de tête (carte, maison) | meneur | 0 ms | 700 ms (photo 1,1 s) | l'arche se lève depuis le tablier (`clip-path: inset(100% 0 0 0)` → 0) et la photo se pose (scale 1,08 → 1) |
| Arche titre, puis arche CTA | soutien | 120 ms, 240 ms | 600 ms | même levée, en vague |
| Double trait sous le h1 | décor | 360 ms | 600 ms | se trace depuis le centre (scaleX) |
| h1 | immobile | – | – | il ne bouge pas : il porte la transition de page (`view-transition-name: titre`) |

- **Révélation au défilement (objet)** : chaque Tablier trace son trait or (ligne puis cintres, `scaleX` 0 → 1, sans dasharray : incompatible avec `non-scaling-stroke`) et ses arches descendent (scaleY 0,4 → 1) ; les Arches, travées, piles du menu et espaces se lèvent (clip-path) en vague de 110 ms. IntersectionObserver sur le parent (Chromium ignore une cible coupée par son propre clip-path), une seule fois, rien de caché sans `.js.reveal-on`.
- **Interaction signature « l'arche s'ouvre »** : au survol (pointeur fin) d'une signature, d'une travée ou d'une photo, le cintre surbaissé passe en plein cintre et la clé de voûte or descend se poser au sommet.
- **Transition de page** : vues CSS entre documents, titre partagé 550 ms ; l'ancien titre (200 ms) et l'ancienne page (180 ms) s'effacent avant l'arrivée des nouveaux : aucune double exposition. En-tête nommé, donc fixe.
- **États** : en-tête « défilé » (ombre ; sur l'accueil, le bouton Réserver passe de contour à plein quand la scène et son bouton sont dépassés : un seul bouton plein par écran) ; presse `scale(.97)` ; index de carte qui suit la lecture (lien actif, défilement de l'index en mobile) ; filtre de carte avec état vide et bouton Effacer ; rubriques en hauteur mesurée (`interpolate-size`).
- **Ce qui ne bouge pas** : h1 (ancre de la transition), textes de carte et prix (lecture), pied KYW, index de carte (surface consultée souvent : pas de décalage), filtre (réponse immédiate).
- **Reduced motion** : aucune animation ni transition, pas de transition de page, pas d'état caché ; sans JS : contenu complet, filtre absent.
