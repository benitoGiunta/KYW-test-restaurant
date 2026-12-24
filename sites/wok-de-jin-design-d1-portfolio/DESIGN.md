---
version: alpha
name: Wok de Jin — salle rouge et noire
description: Site vitrine du buffet asiatique à volonté Wok de Jin (Jambes, Namur). Direction « salle rouge et noire sous lumière de buffet » tirée des photos du lieu.
colors:
  canvas: "#F5F5F3"
  surface: "#FFFFFF"
  ink: "#15120F"
  ink-soft: "#55504A"
  on-ink: "#F5F5F3"
  on-ink-soft: "#C9C4BC"
  primary: "#B0080C"
  primary-hover: "#8E0609"
  on-primary: "#FFFFFF"
  line: "#D9D6D0"
typography:
  display:
    fontFamily: Archivo
    fontSize: 7.5rem
    fontWeight: 820
    lineHeight: 0.9
    letterSpacing: -0.035em
    fontVariation: "'wdth' 118"
  h2:
    fontFamily: Archivo
    fontSize: 3.25rem
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: -0.025em
    fontVariation: "'wdth' 110"
  h3:
    fontFamily: Archivo
    fontSize: 1.5rem
    fontWeight: 680
    lineHeight: 1.2
    letterSpacing: -0.01em
    fontVariation: "'wdth' 100"
  body:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  lead:
    fontFamily: Archivo
    fontSize: 1.3125rem
    fontWeight: 420
    lineHeight: 1.45
    fontVariation: "'wdth' 100"
  label:
    fontFamily: Archivo
    fontSize: 0.9375rem
    fontWeight: 640
    lineHeight: 1.2
    letterSpacing: 0.06em
    fontVariation: "'wdth' 78"
  price:
    fontFamily: Archivo
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
rounded:
  none: 0px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 128px
  section-tight: 96px
  gutter: 24px
  page: 40px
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-on-action:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: 16px
  band-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  band-dark-soft:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink-soft}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
  divider:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
  page-soft:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
---

## Overview

**Salle rouge et noire sous lumière de buffet.** Le site reprend ce que montrent les photos du restaurant : un sol clair et brillant, un plafond noir, des housses de chaises rouge vif, des tables rondes, et des bacs de buffet très éclairés. Pas de « restaurant chic » crème et serif : Wok de Jin est un grand buffet familial, généreux et lumineux. Le site est donc clair, net, photographique, avec une grande typo sans empattement large et lourde, proche d'une enseigne.

**Objet directeur** : les housses de chaises rouges et le plafond noir de la salle (`photos/12-salle-tables-rouges.jpg`, `photos/13-salle-large.jpg`). Le rouge des housses devient la couleur de l'action (appeler, réserver) ; le noir du plafond devient l'unique fond sombre (le panneau du héros et le pied de page).

**Référence (Refero, sans MCP, références embarquées)** : direction « image-led, high-contrast, utilitaire » plutôt que « calm editorial ». Ce que l'on garde : photos dominantes à bord perdu, une seule couleur d'action, une typo d'affichage large et lourde, des listes nom-prix nettes. Ce que l'on rejette : fond crème, serif d'affichage, mot en italique coloré, cartes à ombre, rangées de 3 cartes, chiffres-clés.

## Colors

- **canvas (#F5F5F3)** : le sol carrelé clair de la salle. Fond de toutes les pages. Neutre, pas crème.
- **surface (#FFFFFF)** : fond des listes de prix et du bouton posé sur le rouge.
- **ink (#15120F)** : le plafond noir laqué. Texte principal ; seule couleur de fond sombre du site (panneau du héros d'accueil, pied de page). Jamais deux bandes sombres qui se touchent.
- **ink-soft (#55504A)** : texte secondaire (AA sur canvas, 7,4:1).
- **primary (#B0080C)** : le rouge des housses de chaises, mesuré sur la photo 12 (#BD070B, assombri pour passer AA avec le blanc). Réservé à l'action : boutons « Appeler », bande d'appel de fin de page, liens actifs. Jamais décoratif.
- **line (#D9D6D0)** : filets de séparation des listes de prix uniquement (le marbre des tables).

## Typography

Une seule famille variable, **Archivo** (Google Fonts, auto-hébergée, woff2 latin 90 Ko), axes `wght` 100–900 et `wdth` 62–125. Le contraste vient de la largeur, pas d'une seconde police : titres larges et lourds (wdth 110–118, comme une enseigne de buffet), corps normal (wdth 100), libellés étroits (wdth 78) en capitales, moins de 4 mots, au plus 2 par page.

Échelle (web-typography) : corps 17 px (1,0625rem), interligne 1,6, mesure 62ch ; H3 24 px (×1,41) ; H2 clamp 36–52 px (×2,1 à ×3) ; display clamp 56–120 px, un seul par page (le H1). Titres en casse normale, `text-wrap: balance`. Prix et horaires en `tabular-nums`, `white-space: nowrap`. Pas d'italique de mise en valeur.

## Layout

Grille de 12 colonnes, marge de page 40 px (20 px mobile), gouttière 24 px. Sections de 96 à 128 px de marge verticale. Trois ratios photo seulement : **4/3** (paysage), **4/5** (portrait), **21/9** (bande à bord perdu). Les photos du lieu sont dominantes : héros d'accueil 62 % de la largeur à bord perdu à droite, bandes 21/9 pleine largeur.

Vides voulus : la colonne de gauche des sections asymétriques peut porter seulement un titre (rattaché au contenu à droite), jamais plus de 25 % de vide.

Photos : traitement commun léger `saturate(0.94) contrast(1.03)` sur toutes les photos, pour unifier des prises de vue de sources différentes sans trahir le rouge des chaises. Recadrage par `object-position` sur le sujet.

## Elevation & Depth

Aucune ombre. La profondeur vient des photos et du contraste canvas / ink. Pas de cartes.

## Shapes

Angles droits pour les photos et les blocs. Seule forme ronde : le logo réel (cercle noir au dragon blanc) et les boutons en pilule (la forme des tables rondes et du logo).

## Motion & Micro-interaction

Peu de mouvement (Emil Kowalski : une animation doit avoir un but). Pression des boutons `scale(0.97)` en 140 ms ease-out fort ; changement de couleur au survol en 180 ms, survol limité à `(hover: hover) and (pointer: fine)`. Transition de page croisée (`@view-transition`) seulement si `prefers-reduced-motion: no-preference`. Aucun contenu caché au départ : rien n'apparaît au défilement.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple. Phrases courtes, concrètes, tirées de `donnees.json` uniquement : ce qui manque est omis. Aucune note de méthode visible. Une seule mention en bas de page, portée par le pied de page KYW : « Maquette KYW, certaines données sont illustratives. »

## Components

- **Bouton principal** : pilule rouge primary, texte blanc, un seul bouton plein par écran.
- **Bande d'appel** : fond rouge primary pleine largeur avec le numéro réel et un bouton blanc ; dernier bloc de chaque page avant le pied de page.
- **Liste nom-prix** : nom à gauche, prix à droite en chiffres tabulaires, filet `line` entre les lignes ; 2 colonnes à 1440.
- **Sommaire collant** (carte) : onglets d'ancres sous l'en-tête, défilants sur mobile avec le premier entièrement visible.
- **Logo** : fichier réel `16-logo.png`, 64 px dans l'en-tête, sans pavé de fond.

## Do's and Don'ts

Les 25 règles D1 (`rd/design-lot2/regles-d1.md`), recopiées et appliquées :

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA.
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ».
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel. (Ici : filets des listes de prix = veine du marbre des tables ; pilules = tables rondes et logo rond.)
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales (et capitales condensées) réservées aux libellés de moins de 4 mots. Titres en casse normale.
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs (« aujourd'hui… » ou pied de page). Pas de doublon pied de page / section contact. Les infos clés (adresse, téléphone) apparaissent une fois au-dessus de la ligne de flottaison de la page infos.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (réserver ou appeler, avec le vrai numéro ou le vrai lien) est unique par écran. Chaque page se termine par ce CTA avant le pied de page.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Un débordement n'est permis que s'il est franc et voulu (> 30 % hors cadre). Navigation mobile et onglets jamais tronqués : menu replié, ou onglets défilants avec un indice visible, le premier onglet entier.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques. Pas de rangée de chiffres-clés ni de note en grand (« 4,2/5 »), pas de bloc de 3 avis. Une distinction ou une note se dit dans une phrase ou un sceau, et seulement si `donnees.json` la contient.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, et aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite dans le DESIGN.md. Les quinconces s'alignent sur une ligne de base commune.
12. **Une page carte faite pour lire.** Ordre : entrées → plats → desserts → boissons (ou l'ordre de `donnees.json`). Elle occupe la largeur : 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440.
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure.
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images ni d'une photo qui « n'est pas du restaurant » en héros ou en carte. S'il manque une photo, on utilise un substitut graphique fort tiré du lieu (typogramme du nom, motif de l'enseigne, matière), jamais une icône SVG générique ni une page purement textuelle.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet (`object-position` ou recadrage réel), sans bandeau mince ni sujet flou ou coupé. Un traitement commun (balance, légère désaturation ou grain) est noté dans le DESIGN.md et appliqué partout. On utilise 2 ou 3 ratios fixes, pas un ratio par image. (Ici : 4/3, 4/5, 21/9 ; `saturate(0.94) contrast(1.03)`.)
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site, jamais deux sections sombres consécutives.
18. **Le vrai logo, à la bonne taille.** On utilise le logo réel s'il est dans le dossier, à une taille lisible, sans pavé de fond. Pas de mot-symbole improvisé qui se fait passer pour un logo. Sans logo, le nom est composé dans la typo du site, sans faux pictogramme.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios issus de la règle 15.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (viser ≥ 1,5 × la taille affichée pour la netteté). Sinon, on réduit le cadre ou on change de photo.
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte. Il ne recopie pas la carte.
24. **Chiffres propres.** Chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json`.
