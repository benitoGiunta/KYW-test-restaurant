---
version: alpha
name: Café Fleuri — D1
description: Café-brunch de la rue des Fossés Fleuris à Namur. Le nom du lieu et celui de sa rue portent l'identité ; aplats tirés des boissons maison, grotesque d'affiche, aucune photo.
colors:
  canvas: "#FFF9F7"
  ink: "#2B0A16"
  muted: "#6E3847"
  framboise: "#F6C6D0"
  peche: "#FFD2AA"
  action: "#A3123A"
  on-action: "#FFFFFF"
  nuit: "#3D0C20"
  on-nuit: "#FFE4EA"
  on-nuit-muted: "#F2B8C6"
  rule: "#E8C9CF"
typography:
  display:
    fontFamily: Familjen Grotesk
    fontSize: 13rem
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: -0.045em
  h1:
    fontFamily: Familjen Grotesk
    fontSize: 6.5rem
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.035em
  h2:
    fontFamily: Familjen Grotesk
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.025em
  h3:
    fontFamily: Familjen Grotesk
    fontSize: 1.625rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Familjen Grotesk
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  none: 0px
  plate: 10px
  pill: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2.5rem
  xl: 4rem
  section: 7.5rem
  gutter: 1.25rem
  measure: 38rem
motion:
  press:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 180ms
    timingFunction: ease
  page:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.pill}"
    padding: 18px 28px
    typography: "{typography.h3}"
  street-plate:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.on-nuit}"
    rounded: "{rounded.plate}"
    padding: 14px 22px
  band-framboise:
    backgroundColor: "{colors.framboise}"
    textColor: "{colors.ink}"
  band-peche:
    backgroundColor: "{colors.peche}"
    textColor: "{colors.ink}"
  band-nuit:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.on-nuit}"
---

## Overview

**Parti pris : « Fleuri, comme la rue. »** Le café porte presque le nom de sa rue (rue des Fossés Fleuris, n° 38). Sans photo ni logo connus, l'identité repose sur deux objets typographiques : le **nom composé en très grand** (grotesque d'affiche, sans pictogramme) et la **plaque de rue** (`street-plate`), un cartouche sombre aux coins arrondis qui porte « Rue des Fossés Fleuris 38 ». La plaque est une composition du nom de rue, pas une reproduction d'une plaque réelle : elle sert d'adresse unique de chaque page et d'objet directeur.

**Recherche (Refero, sans MCP)** : les outils Refero en ligne ne sont pas branchés dans cette session ; la recherche s'appuie sur les références embarquées de la skill (anti-ai-slop, color, typography) et sur des familles de références nommées de mémoire :
- *Primaire — affiche typographique suisse / signalétique urbaine* : nom en grotesque grasse à fond perdu, aplats saturés plats, aucun ornement, alignements francs. On garde : échelle du nom, aplats sans dégradé, rayon nul sauf la plaque.
- *Secondaire 1 — ardoises et cartes de cafés de quartier* : lecture nom + description en deux colonnes, sans prix ni pointillés (règle du brief : « Prix affichés sur place »).
- *Secondaire 2 — signalétique de rue (cartouche émaillé)* : seulement la forme du cartouche (coins arrondis, filet intérieur), jamais de faux blason ni de couleur municipale supposée.
- *Rejeté* : fond crème + serif d'affichage + mot en italique coloré (réflexe « restaurant chic »), cartes à ombre, numérotation 01/02, dark mode.

Reference lock : primaire = affiche typographique ; préserver nom géant, aplats plats, grotesque, contraste fort, une seule couleur d'action ; emprunter la plaque (forme seule) et la carte en deux colonnes.

| Décision | Origine | Rôle | Pourquoi |
|---|---|---|---|
| Nom en Familjen Grotesk 700, jusqu'à 13rem | Affiche typographique | Héros typographique, substitut de photo | Règles 3 et 14 : le premier mot lisible est le nom |
| Plaque « Rue des Fossés Fleuris 38 » | Signalétique de rue + fait (adresse) | Adresse, une fois par page, en tête | Objet du lieu, règle 5 et 7 |
| Aplat framboise | Limonade maison à la framboise | Fond du héros d'accueil et des en-têtes | Couleur d'un produit maison attesté |
| Aplat pêche | Thé glacé maison (à la pêche, dossier) | Bande « le mardi » et « fait maison » | Couleur d'un produit maison attesté |
| Nuit (framboise très sombre) | Dérivée de l'aplat framboise | Seul fond sombre du site | Règle 17 : une seule couleur sombre |
| Action framboise #A3123A | Une seule couleur d'action | Bouton d'appel, liens | Règle 2 : un accent par rôle |

## Colors

- `canvas` #FFF9F7 : fond courant, blanc à peine rosé (pas un crème jaune).
- `ink` #2B0A16 (17,4:1 sur canvas) : texte. `muted` #6E3847 (8,7:1 sur canvas, 6,0:1 sur framboise) : texte secondaire.
- `framboise` #F6C6D0 : aplat du héros et des en-têtes de page. `peche` #FFD2AA : aplat des bandes « maison ». Jamais en texte.
- `action` #A3123A : **uniquement** l'action (bouton d'appel, liens soulignés, focus). Blanc dessus 7,8:1.
- `nuit` #3D0C20 : seul fond sombre (plaque de rue et une bande par page au plus), `on-nuit` 13,8:1.
Les tokens sont exportés par `npx @google/design.md export --format css-tailwind` puis convertis en variables `:root` (`src/styles/tokens.css`).

## Typography

Système (skill web-typography) : deux familles à contraste de rôle.
- **Familjen Grotesk** (variable 400–700, 19 Ko) : « type for a moment » — nom, titres, libellés. Grotesque aux formes un peu tendres (g, a) qui évite la froideur d'un Helvetica et l'autopilote serif.
- **Atkinson Hyperlegible Next** (variable, 34 Ko) : « type to live with » — corps, descriptions de plats ; grande hauteur d'x, formes distinctes, lisible à 15–18 px.
- Corps 1.125rem (18 px), ligne 1,6, mesure ≤ 38rem (~65 car.). Petit texte jamais sous 0.9375rem (15 px).
- Échelle : corps 18 → H3 26 px (1,44×) → H2 clamp 36–56 px (≥ 2×) → H1 pages clamp 52–104 px → nom d'accueil clamp jusqu'à 208 px. Tailles en `rem` + `clamp()` (Modern Web Guidance : typography).
- `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Pas d'italique de mise en valeur (0 par page). Capitales espacées : seulement `label`, ≤ 2 par page, < 4 mots.
- Chargement : woff2 auto-hébergés, `font-display: swap`, préchargement de la grotesque, polices de repli ajustées (`size-adjust`) pour limiter le décalage.

## Layout

- Conteneur 1440 max, marges latérales `clamp(1.25rem, 4vw, 4.5rem)`, grille 12 colonnes à partir de 900 px.
- Sections : `padding-block: clamp(6rem, 4rem + 4vw, 9rem)` (96–144 px).
- Accueil : héros framboise pleine largeur (nom géant + plaque + appel) → section asymétrique 5/7 (brunch) → bande typographique pleine largeur nuit (« Fleuri, comme la rue ») → bande pêche (mardi) → presse (asymétrique inversée, texte seul) → appel final.
- Carte : en-tête framboise, sommaire collant à gauche (ancres + scrollspy CSS), rubriques en 2 colonnes à 1440, 1 colonne à 390.
- Vides intentionnels (règle 11) : (a) héros d'accueil, espace entre la plaque et le texte d'appel, respiration sous le nom géant ; (b) sections asymétriques titre à gauche / lecture à droite (accueil « Salé, sucré », « Fleuri, comme la rue », « Wonderful place! » ; esprit « histoire » et « presse ») : le vide sous un titre court est voulu, il garde le titre comme repère, les deux colonnes s'alignent sur le bas (`align-items: end`) ou sur la première ligne ; (c) en-tête des pages intérieures : titre à gauche, plaque à droite, alignés en bas.
- Nom d'accueil : `clamp(8rem, 1rem + 18.6vw, 18rem)` à partir de 900 px (≈ 84 % de la largeur utile à 1440), sur deux lignes `Café / Fleuri` à 31vw sous 900 px.
- Chiffres du texte courant (2020, 4,2, 223, 5000) composés en Familjen Grotesk (`.fig`, chiffres tabulaires) : le zéro barré d'Atkinson jurait dans les phrases.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (framboise, pêche, nuit) et du contraste d'échelle. Un seul filet `rule` sépare les plats de la carte.

## Shapes

Rayon nul partout, sauf la plaque de rue (10 px, filet intérieur 1,5 px `on-nuit-muted` à 5 px du bord — forme d'un cartouche de rue) et le bouton d'appel (pilule, pour qu'il reste le seul objet « pressable »).

## Motion & Micro-interaction

Skill Emil : animer peu, et seulement avec une raison.
- Bouton : `scale(0.97)` à l'appui, 140 ms ease-out fort (retour tactile).
- Liens : couleur/épaisseur du soulignement en 180 ms `ease`, survol limité à `(hover: hover) and (pointer: fine)`.
- Changement de page : `@view-transition { navigation: auto }` (fondu court 220 ms), seulement si `prefers-reduced-motion: no-preference`.
- Aucun contenu n'entre en `opacity: 0` : tout est visible sans JS ni animation (règle 19). Pas de défilement animé, pas de parallaxe.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement chaleureux, phrases courtes. Formules client pour l'inconnu : « Horaires et réservations par téléphone », « Prix affichés sur place ». Seule citation : « Wonderful place! ». Note Google dite dans une phrase (4,2 sur 5, 223 avis). Seule année : 2020. Jamais de terrasse, de pêche, de rue voisine nommées dans le texte (matière visuelle seulement).

## Components

- `street-plate` : cartouche nuit, nom de rue sur deux lignes + « 38 » ; c'est l'adresse unique de la page.
- `button-primary` : « Appeler pour réserver » (tel:+3281658915), un seul par écran.
- `band-*` : bandes pleine largeur d'aplat.
- Carte : `dl`-like liste (h3 + p) en 2 colonnes, sommaire `nav` collant.
- En-tête : nom composé en texte (pas de logo) + 3 liens, `aria-current="page"`.

## Do's and Don'ts

Règles D1 recopiées (rd/design-lot2/regles-d1.md), à tenir sur chaque page :

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA.
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ».
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel.
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales (et capitales condensées) réservées aux libellés de moins de 4 mots. Titres en casse normale.
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs (« aujourd'hui… » ou pied de page). Pas de doublon pied de page / section contact. Les infos clés (adresse, téléphone) apparaissent une fois au-dessus de la ligne de flottaison de la page infos.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (réserver ou appeler, avec le vrai numéro ou le vrai lien) est unique par écran. Chaque page se termine par ce CTA avant le pied de page.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Un débordement n'est permis que s'il est franc et voulu (> 30 % hors cadre). Navigation mobile et onglets jamais tronqués : menu replié, ou onglets défilants avec un indice visible, le premier onglet entier.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques. Pas de rangée de chiffres-clés ni de note en grand (« 4,2/5 »), pas de bloc de 3 avis. Une distinction ou une note se dit dans une phrase ou un sceau, et seulement si `donnees.json` la contient.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, et aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite dans le DESIGN.md. Les quinconces s'alignent sur une ligne de base commune.
12. **Une page carte faite pour lire.** Ordre : entrées → plats → desserts → boissons (ou l'ordre de `donnees.json`). Elle occupe la largeur : 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440.
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure (pas de pizza sous « desserts »).
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images ni d'une photo qui « n'est pas du restaurant » en héros ou en carte. S'il manque une photo, on utilise un substitut graphique fort tiré du lieu (typogramme du nom, motif de l'enseigne, matière), jamais une icône SVG générique ni une page purement textuelle.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet (`object-position` ou recadrage réel), sans bandeau mince ni sujet flou ou coupé. Un traitement commun (balance, légère désaturation ou grain) est noté dans le DESIGN.md et appliqué partout. On utilise 2 ou 3 ratios fixes, pas un ratio par image.
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site, jamais deux sections sombres consécutives.
18. **Le vrai logo, à la bonne taille.** On utilise le logo réel s'il est dans le dossier (`photos/`, `site-actuel/`), à une taille lisible, sans pavé de fond. Pas de mot-symbole improvisé qui se fait passer pour un logo. Sans logo, le nom est composé dans la typo du site, sans faux pictogramme.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios issus de la règle 15.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (viser ≥ 1,5 × la taille affichée pour la netteté). Sinon, on réduit le cadre ou on change de photo.
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte. Il ne recopie pas la carte.
24. **Chiffres propres.** Chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json`.

**Interprétation sans photo (règles 3, 13, 14, 15, 20, 21)** : le dossier n'a aucune photo ni logo. Le « héros = le lieu, nommé » (3) devient le nom du café composé en très grand sur l'aplat framboise, avec la plaque de rue : il occupe toute la largeur (fond perdu) à 1440 et tient avec la plaque dans le premier écran à 390. Les règles 13, 15, 20, 21 portent sur des photos : aucune `img` de contenu (seul le logo KYW du pied de page, réduit, est une image) ; elles sont tenues par absence d'objet, et contrôlées sur ce logo pour la règle 21. La règle 14 est tenue par les substituts : chaque page porte le nom en typogramme et la plaque de rue, jamais d'icône générique.

**Ornements autorisés (règle 5)** : la plaque de rue (et son filet intérieur) — objet : plaque de la rue des Fossés Fleuris ; les aplats framboise et pêche — objets : limonade maison à la framboise, thé glacé maison à la pêche ; le filet entre plats — objet : la carte imprimée. Rien d'autre.

Do : un seul bouton plein par écran ; adresse et téléphone ≤ 2 fois par page ; un appel téléphonique en fin de chaque page.
Don't : chiffre en corps d'affichage, rangée de 3 cartes, italique coloré, capitales en titres, horaires inventés, prix.
