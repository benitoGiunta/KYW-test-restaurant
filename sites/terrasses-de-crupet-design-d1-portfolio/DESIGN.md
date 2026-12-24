---
version: alpha
name: Les Terrasses de Crupet — D1
description: Brasserie familiale de village. Pierre claire, banquette vert pétrole, cuivre du médaillon. Grotesque géométrique, photos du lieu en grand.
colors:
  primary: "#9A4A20"
  on-primary: "#FFFFFF"
  primary-pressed: "#7E3B18"
  background: "#EDEFEB"
  on-background: "#1B2624"
  surface: "#FFFFFF"
  surface-tint: "#DCE3DF"
  muted: "#55605C"
  line: "#C4CCC8"
  petrol: "#1E3F3D"
  on-petrol: "#EEF2EF"
  on-petrol-muted: "#C9D3CE"
  focus: "#9A4A20"
typography:
  display:
    fontFamily: Jost
    fontSize: 76px
    fontWeight: "400"
    lineHeight: 1
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Jost
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.08
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Jost
    fontSize: 26px
    fontWeight: "500"
    lineHeight: 1.2
  statement:
    fontFamily: Jost
    fontSize: 40px
    fontWeight: "300"
    lineHeight: 1.22
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Figtree
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.6
  body:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: "400"
    lineHeight: 1.6
  label:
    fontFamily: Figtree
    fontSize: 15px
    fontWeight: "600"
    lineHeight: 1.3
    letterSpacing: 0.01em
  price:
    fontFamily: Figtree
    fontSize: 17px
    fontWeight: "600"
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  sm: 4px
  pill: 999px
  round: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 72px
  section: 128px
  section-mobile: 72px
  gutter: 24px
  margin: 48px
  margin-mobile: 20px
  measure: 66ch
motion:
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hero-reveal:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
  page-muted-text:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
  band-tint:
    backgroundColor: "{colors.surface-tint}"
    textColor: "{colors.on-background}"
  band-petrol:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.on-petrol}"
  band-petrol-muted:
    backgroundColor: "{colors.petrol}"
    textColor: "{colors.on-petrol-muted}"
  menu-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-background}"
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.on-background}"
  focus-ring:
    backgroundColor: "{colors.background}"
    textColor: "{colors.focus}"
---

# Les Terrasses de Crupet — système D1

## Overview

Une brasserie familiale au cœur d'un village : le site doit sentir la **salle réelle** (banquettes vert pétrole, carrelage hexagonal vert du bar, fauteuils cuivre, pierre grise de la façade, chêne clair des tables) et non le gabarit « restaurant chic ». Parti pris : **photos du lieu en grand, typographie géométrique sobre, une seule couleur sombre (le pétrole), un seul accent (le cuivre, réservé à l'action)**.

Brief condensé (Refero, sans MCP : références = matière visuelle du dossier + bibliothèque de craft embarquée).
Designing un site vitrine pour les clients d'une brasserie de village (familles, excursionnistes de la vallée du Bocq) on web.
Goal : lire la carte, savoir quand c'est ouvert, réserver. Tone : convivial, généreux, net. Main risk : retomber dans crème + serif + italique. Must remember : le vert pétrole de la banquette et le cuivre du médaillon « T ». Path : direct build.

Reference lock.
- Primary direction : l'identité réelle du lieu (logo `photos/00-logo.png` : médaillon cuivre, capitales géométriques fines ; intérieur `photos/06`, `photos/10`, `photos/11`).
- Preserve : fond pierre claire froide (pas crème), pétrole comme unique fond sombre, cuivre uniquement pour l'action, grotesque géométrique en casse normale, photos dominantes.
- Borrow only : la logique « colonne de texte étroite + photo qui déborde au bord » des sites d'hôtellerie éditoriaux ; le sommaire collant des cartes de brasserie en ligne.
- Role rules : cuivre = bouton principal, liens actifs, focus. Pétrole = une bande pleine largeur par page au plus et le pied de page.
- Media strategy : photos réelles du dossier, 3 ratios (3:2, 4:5, 1:1 rond), traitement commun.
- Reject : fond crème, serif d'affichage, mot en italique coloré, cartes à ombre, numérotation 01/02, rangées de 3, chiffres-clés.

Objets réels qui justifient les ornements (règle 5) :
- **Miroirs ronds** de la salle (`photos/11-salle-miroirs-ronds.jpg`, `photos/06-salle-banquette-miroirs.jpg`) → l'unique cadre rond (ratio 1:1, `border-radius: 50%`) appliqué à une seule photo par page au plus.
- **Médaillon cuivre « T »** du logo (`photos/00-logo.png`) → le logo lui-même, affiché tel quel ; aucun autre pictogramme.
- **Lignes de la carte imprimée** (`photos/22-carte-menu-sur-table.jpg`) → les filets fins `line` entre les lignes des listes à lire comme une carte : lignes nom-prix (carte, classiques de l'accueil), tableau des horaires et liste de contact de la page infos. Nulle part ailleurs (pas de cadres, pas d'ombres).

## Colors

- **background `#EDEFEB` (pierre claire)** : murs blancs et pierre grise de la façade (`photos/01`), légèrement verdis par la salle. Froid, jamais crème.
- **on-background `#1B2624`** : encre vert-noir (9,99:1 et plus sur le fond).
- **petrol `#1E3F3D`** : banquettes et carrelage du bar (`photos/10`, `photos/06`). Seule couleur sombre de fond du site ; jamais deux sections sombres consécutives.
- **primary `#9A4A20` (cuivre)** : médaillon du logo et fauteuils (`photos/09`). Rôle unique : action (bouton Réserver, lien actif du sommaire, anneau de focus). Blanc sur cuivre : 6,2:1.
- **surface-tint `#DCE3DF`** : bande claire alternée (vert de gris), pour rythmer sans foncer.
- **muted `#55605C`** : texte secondaire, 5,7:1 sur le fond.
- **line `#C4CCC8`** : filets de la carte uniquement.

## Typography

Système (web-typography) : deux familles, rôles séparés.
- **Jost** (géométrique, proche des capitales fines du logo) pour le *type for a moment* : H1, H2, H3, énoncés. Toujours en **casse normale** ; poids 300 à 500.
- **Figtree** (grotesque humaniste, grand œil, chiffres tabulaires) pour le *type to live with* : corps 17 px (19 px en chapô), libellés 15 px, prix en `tabular-nums`.
- Échelle : corps 17 → H3 26 (×1,53) → H2 48 (×2,8) → H1 76 (×4,5). Un seul niveau très gros par écran (le H1 du héros) ; les énoncés typographiques (`statement`, 40 px poids 300) restent sous le H2 en taille.
- Mesure : 66ch max pour la prose ; `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.
- Chargement : woff2 latin auto-hébergés, `font-display: swap`, préchargement des deux fichiers, repli `system-ui` aux métriques proches (`size-adjust`).
- Score web-typography visé : 10/10 (corps ≥ 16 px, mesure < 75ch, interlignage 1,6, contraste de niveaux, < 50 Ko de polices, replis, zoom 200 %).

## Layout

- Grille de 12 colonnes, marge 48 px (20 px mobile), gouttière 24 px, largeur max 1344 px de contenu.
- Sections : 128 px de marge verticale à 1440 (72 px à 390), dans la fourchette 96-160.
- **Vides voulus (règle 11)** : dans le héros, la colonne de texte (≈ 34 %) laisse un vide sous le bloc nom pour faire respirer la photo ; l'énoncé typographique de l'accueil est aligné sur 9 colonnes et laisse 3 colonnes libres à droite, intention notée ici. Sur la carte, la rubrique Cocktails pose son titre sur la ligne de base de sa photo : le vide au-dessus du titre (colonne gauche) est voulu.
- Formes de section par contenu (règle 1) : héros asymétrique (texte 4 col. / photo 8 col. à fond perdu à droite), énoncé typographique pleine mesure, liste de plats + photo 4:5, bande pétrole pleine largeur, composition photo 3:2 + rond 1:1, bloc CTA.
- Ratios photo autorisés (règle 15) : **3:2**, **4:5**, **1:1** (rond). Aucun autre.

## Elevation & Depth

Aucune ombre portée, aucune carte. La profondeur vient des photos et de l'alternance pierre / vert de gris / pétrole. Le panneau du menu mobile est le seul élément surélevé (bordure `line`, pas d'ombre).

## Shapes

Angles droits pour les photos (sauf le rond des miroirs), rayon 4 px pour le bouton principal et le menu. Pas de pilule.

## Motion & Micro-interaction

Harnais Emil : on n'anime que ce qui aide. Courbe `cubic-bezier(0.23, 1, 0.32, 1)` partout ; aucune `ease-in`.
- Bouton principal : `scale(0.97)` à l'appui (140 ms).
- Liens : soulignement qui change d'épaisseur et de couleur (180 ms), survol limité à `(hover: hover) and (pointer: fine)`.
- Menu mobile (popover natif) : entrée opacité + translation 8 px via `@starting-style` (220 ms), sortie 150 ms.
- Héros : la photo se découvre par `clip-path: inset()` (900 ms, une fois, CSS pur). Le contenu n'est jamais en `opacity: 0` ; sans JS ou en impression, la photo est entière.
- Sommaire de la carte : lien actif en cuivre (scrollspy JS, amélioration progressive).
- Transitions entre pages : `@view-transition` en fondu court.
- `prefers-reduced-motion: reduce` : plus de clip-path ni de translation, fondus seulement ou rien.

## Voice & Content Strategy

Vouvoiement, phrases courtes, faits tirés de `donnees.json` uniquement. Aucune trace de méthode. Ce qui manque est omis. Pas d'année ni de saison en dur. Prix écrits comme sur la carte (« 24 € »). Heures « 12 h – 14 h ».

## Components

- **Bouton principal** (`button-primary`) : cuivre plein, texte blanc 15 px gras, une seule occurrence par écran.
- **Lien d'action secondaire** : texte souligné, couleur encre ; jamais un second bouton contour.
- **Ligne de carte** : nom (+ description en `muted`) à gauche, prix aligné à droite, `tabular-nums`, `nowrap`, filet `line` dessous.
- **En-tête** : logo réel (`00-logo.png`) à 104 px (76 px mobile), 4 liens, lien « Réserver » ; non collant. Mobile : menu en popover natif (fonctionne sans JS).
- **Pied de page site** : bande pétrole, nom composé en Jost (pas de logo sur fond sombre), adresse, téléphone, courriel, horaires en une ligne, réseaux. Puis pied de page KYW.

## Do's and Don'ts

Les 25 règles D1, recopiées telles quelles (contrôle après le premier build) :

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

Traitement photo commun (règle 15) : `filter: saturate(0.9) contrast(1.03)` sur toutes les photos, recadrage par `object-position` par photo.
Conséquence de la règle 21 : les portraits du dossier font 675 à 800 px de large, donc jamais affichés à plus de 560 px de large à 1440 ; les paysages (1200 px) jamais au-delà de 960 px sauf fond perdu.
Les menus de fêtes à emporter de `donnees.json` sont datés sans année : omis (règle 25).
