---
version: alpha
name: Pizzeria Doria — la banque de Malonne
description: Site vitrine de la Pizzeria Doria, pizzeria-trattoria installée dans une ancienne banque restaurée à Malonne (Namur). Direction tirée de la salle des coffres (acier, noir des chaises) et du mur orangé du cadre de bouchons.
colors:
  primary: "#0f1114"
  on-primary: "#ffffff"
  canvas: "#e7e7e4"
  surface: "#f3f3f1"
  ink: "#0f1114"
  muted: "#4f5256"
  wall: "#9a4a2b"
  on-wall: "#ffffff"
  steel: "#b9b7b1"
  state-open: "#0b6b3a"
  flag-green: "#00a55a"
  flag-red: "#cd1437"
typography:
  display:
    fontFamily: Archivo
    fontSize: 104px
    fontWeight: 760
    lineHeight: 0.92
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  h1:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 740
    lineHeight: 1
    letterSpacing: -0.015em
    fontVariation: "'wdth' 118"
  h2:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.01em
    fontVariation: "'wdth' 112"
  h3:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 650
    lineHeight: 1.2
    fontVariation: "'wdth' 105"
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: Archivo
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.22em
    fontVariation: "'wdth' 125"
  price:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  sm: 2px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 128px
  section-sm: 96px
  gutter: 24px
  page-margin: 56px
motion:
  quick:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  enter:
    duration: 420ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.price}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
  button-primary-hover:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.on-primary}"
  band-wall:
    backgroundColor: "{colors.wall}"
    textColor: "{colors.on-wall}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  menu-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  secondary-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
  band-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
  hairline:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.ink}"
  status-open:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.state-open}"
  flag-hairline-green:
    backgroundColor: "{colors.flag-green}"
    textColor: "{colors.ink}"
  flag-hairline-red:
    backgroundColor: "{colors.flag-red}"
    textColor: "{colors.on-primary}"
---

## Overview

Une pizzeria de quartier dans une banque. Le site parle comme le lieu : l'acier brossé des casiers de la salle des coffres, le noir des chaises de bistrot et du logo, le mur orangé où est accroché le cadre de bouchons. Pas de fond crème ni de serif « restaurant chic » : le lieu est métallique et chaleureux, pas littéraire.

**Objet directeur : la salle des coffres** (`src/assets/01-salle-des-coffres.jpg`) — ses parois de casiers rectangulaires réguliers donnent la grille stricte du site (colonnes égales, gouttières constantes, rangées alignées comme des portes de coffre), sans numéros ni poignées dessinées. Second objet : le **mur orangé du cadre de bouchons** (`04-decor-bouchons.jpg`), qui donne la seule couleur de surface chaude. Troisième : le **logo réel** (`logo-doria.png`, blanc), dont les filets vert-blanc-rouge entre les capitales de PIZZERIA fournissent le seul ornement du site.

Référence verrouillée (Refero, sans MCP, références embarquées + brief) :
- Primaire : direction « signalétique de banque » — capitales larges gravées, grille de casiers, palette acier + noir. Préserver : fond acier clair, une seule famille large (Archivo, axe de largeur), action noire, grille régulière, photos franches sans voile.
- Emprunt unique : la bande de couleur pleine (mur orangé) comme rupture de rythme, une fois par page au plus.
- Rejeté : crème + serif + italique coloré, cartes à ombre, rangées de 3, chiffres-clés, voiles sombres, mosaïques.

## Colors

- **canvas `#e7e7e4`** : acier pâle des casiers, fond par défaut. **surface `#f3f3f1`** : feuille de la carte.
- **ink `#0f1114`** : texte, et l'unique fond sombre du site (noir du logo et des chaises). Jamais deux bandes sombres consécutives.
- **primary `#0f1114`** : rôle action uniquement (bouton plein « Appeler »). Un seul bouton plein par écran.
- **wall `#9a4a2b`** : mur orangé de la photo 04, échantillonné puis assombri pour porter du blanc à 6,2:1. Rôle : surface de bande, jamais texte ni ornement.
- **muted `#4f5256`** : texte secondaire (6,3:1 sur canvas).
- **state-open `#0b6b3a`** : rôle état (« ouvert ce soir »), texte uniquement.
- **flag-green / flag-red** : uniquement les filets tricolores repris du logo, jamais en texte ni en fond.

## Typography

Une seule famille, **Archivo** variable (Google Fonts, auto-hébergée, sous-ensemble latin 90 Ko), jouée sur l'axe de largeur : larges (wdth 112–125) pour les titres, à la manière des plaques gravées de banque et des capitales espacées du logo ; normale (wdth 100) pour le corps. Contraste de largeur et de graisse plutôt qu'un appariement serif/sans.

- Corps 17 px / 1,55, mesure ≤ 65 ch. Descriptions de plats 15 px minimum.
- Échelle : corps 17 → H3 24 (×1,41) → H2 44 (×2,6) → H1 72 → display 104 (accueil seulement). Un seul niveau très gros par écran.
- Chiffres tabulaires (`tnum`) et `white-space: nowrap` sur prix et horaires.
- Capitales espacées (label) : libellés de moins de 4 mots, 2 blocs au plus par page.
- Aucun italique de mise en valeur.

## Layout

Grille de 12 colonnes, marge de page 56 px (20 px mobile), gouttière 24 px, contenu max 1328 px. Marges verticales de section 96 à 128 px. Formes de section par page : héros pleine largeur (mur orangé prolongé à gauche, photo 62 % à droite, bord à bord), bloc asymétrique 5/7, bloc purement typographique, bande murale orangée, CTA final.

Vides voulus : (1) dans le bloc typographique de l'accueil, la colonne gauche (3/12) ne porte qu'un libellé court, comme la plaque d'un casier ; (2) dans le bloc « salle des coffres » de l'accueil, le texte est calé sur la ligne de base du bas de la photo (alignement `end`), le vide au-dessus du texte est voulu ; (3) sur la page infos, la colonne des coordonnées est plus courte que le tableau des horaires.

Photos : traitement commun `saturate(0.92) contrast(1.04)` (unifie les plats sur inox et les intérieurs à lumière chaude). Ratios fixes : **4:5** (héros, portraits du lieu) et **4:3** (plats). Recadrage par `object-position` sur le sujet.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats (canvas, surface, ink, wall) et des filets acier de 1 px entre les lignes de la carte, comme les jointures des casiers.

## Shapes

Angles droits (2 px sur les boutons). Aucune pastille, aucun cadre décoratif.

## Motion & Micro-interaction

Mouvement minimal (Emil Kowalski) : pas d'animation d'entrée au défilement — tout le contenu est rendu visible d'emblée. Seuls les retours d'interaction bougent : boutons `:active` scale(0.97) en 160 ms, soulignement des liens qui glisse en 160 ms, transitions de couleur. `ease-out` personnalisé `cubic-bezier(0.23, 1, 0.32, 1)`. `prefers-reduced-motion: reduce` coupe toute transformation. Survols limités à `@media (hover: hover)`.

## Voice & Content Strategy

Français simple, vouvoiement, phrases courtes. Uniquement les faits de `donnees.json`. Ce qui manque est omis. Aucune saison ni suggestion datée (les suggestions de novembre sont périmées au 23/12/2026). Réserver = téléphone, le vrai numéro ; commander à emporter = lien pizzy.be.

## Components

- `button-primary` : noir plein, texte blanc, « Appeler le 081 44 44 08 » (`tel:+3281444408`).
- Lien texte : souligné 1 px, épaissi au survol.
- Ligne de carte : nom (600) + prix tabulaire calé à droite, description 15 px muted dessous, filet acier.
- Sommaire collant de la carte : rangée d'ancres défilante sur mobile, premier onglet entier, dégradé d'indice à droite.
- Filet tricolore : trois traits de 1 × 14 px vert, blanc, rouge, repris du logo, uniquement à côté du nom de la page en tête.

## Do's and Don'ts

Les 25 règles D1 (`rd/design-lot2/regles-d1.md`), recopiées et appliquées :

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

Propres à Doria :
- Do : le logo blanc réel uniquement sur fond ink ou wall. Don't : le recolorer ou le poser sur l'acier clair.
- Don't : aucune des 4 photos `*-stock-*` ; aucune suggestion de novembre ; aucune note d'agrégateur.
