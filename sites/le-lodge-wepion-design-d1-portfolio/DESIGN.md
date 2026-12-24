---
version: alpha
name: Le Lodge Wépion — chaux, châssis et Meuse
description: Système visuel du site vitrine du Lodge (brasserie, restaurant et tea-room au bord de la Meuse). Tiré de la façade blanche à grande fenêtre cintrée, des châssis anthracite et de l'eau verte de la Meuse.
colors:
  primary: "#1F2427"
  on-primary: "#F5F6F4"
  secondary: "#4C575B"
  tertiary: "#2F5246"
  on-tertiary: "#FFFFFF"
  neutral: "#F5F6F4"
  surface: "#F5F6F4"
  on-surface: "#1F2427"
  surface-berge: "#E4E9E5"
  line: "#C9D0CD"
  brume: "#B9C4BF"
typography:
  display:
    fontFamily: Archivo
    fontSize: 5.5rem
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: -0.02em
    fontVariation: "'wdth' 82"
  headline-lg:
    fontFamily: Archivo
    fontSize: 3.25rem
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: -0.015em
    fontVariation: "'wdth' 85"
  headline-md:
    fontFamily: Archivo
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.2
  body-lg:
    fontFamily: Archivo
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: Archivo
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.06em
  price:
    fontFamily: Archivo
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  sm: 2px
  arch: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 120px
  section-sm: 96px
  gutter: 24px
  max: 1320px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: ease
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page-transition:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  text-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
  band-berge:
    backgroundColor: "{colors.surface-berge}"
    textColor: "{colors.primary}"
  band-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  band-dark-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.brume}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px 28px
  button-primary-on-dark:
    backgroundColor: "{colors.on-primary}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 16px 28px
  rule:
    backgroundColor: "{colors.line}"
    textColor: "{colors.primary}"
    height: 1px
  menu-price:
    textColor: "{colors.primary}"
    typography: "{typography.price}"
  photo-arch:
    rounded: "{rounded.arch}"
---

## Overview

**Brief (Refero).** Site vitrine de 4 pages pour Le Lodge Wépion, brasserie familiale, restaurant et tea-room au bord de la Meuse, à des clients namurois et des promeneurs. Objectif : comprendre en un écran où retrouver la maison aujourd'hui (la maison de Wépion est fermée depuis l'incendie du 21 mai 2026, l'équipe reçoit au Wine & More à Erpent), puis lire la carte et réserver. Ton : clair, franc, chaleureux sans être « chic ». Risque principal : un site qui ferait croire que Wépion est ouvert. Idée à retenir : **la fenêtre cintrée** de la façade.

**Recherche.** Pas de MCP Refero dans cet environnement : recherche menée avec les références embarquées de la skill (anti-ai-slop, typography, color, craft-details) et la matière visuelle du dossier (13 photos, logo, captures du site actuel). Trois angles comparés : (1) architecture blanche et châssis noirs, image d'abord (façade `01-facade-jour.jpg`, salle `10-salle-voutee.jpg`) ; (2) brasserie de bord d'eau, photos de salle et de terrasse (`05-salle-vue-meuse.jpg`, `03-terrasse-meuse.jpg`) ; (3) carte de brasserie dense, à lire (carte de `donnees.json`, 14 rubriques). Direction dominante : (1). (2) prête les grandes photos pleine largeur ; (3) prête la carte en deux colonnes nom-prix.

**Verrou de référence.**
- Direction dominante : architecture de bord de Meuse — mur chaulé blanc, châssis anthracite, une grande baie cintrée ouverte sur l'eau verte.
- À préserver : fond blanc froid (pas crème), texte anthracite, photos réelles en grand, un seul vert d'eau réservé à l'action, la forme cintrée comme unique ornement.
- Emprunts : photos pleine largeur de salle (angle 2) ; carte nom-prix en deux colonnes et sommaire collant (angle 3).
- Rôles : vert Meuse = action seulement (bouton, lien de réservation). Anthracite = texte et l'unique fond sombre (bloc de réservation final). Cintre = cadre d'une seule photo par page au plus.
- Médias : photos du dossier uniquement, traitement commun, ratios 16:9, 3:2, 4:5.
- Rejeté : crème + serif d'affichage + mot en italique coloré ; cartes à ombre ; rangées de 3 ; numérotation 01/02 ; terracotta décoratif.

**Objet directeur : la fenêtre cintrée** de la façade et de la salle (`01-facade-jour.jpg`, `10-salle-voutee.jpg`). Elle donne le seul ornement du site : le haut en plein cintre d'un cadre photo (rayon 999px sur les deux coins supérieurs), et le soulignement arrondi de l'onglet actif du sommaire de la carte.

**Registre des décisions.**

| Décision | Source | Rôle à préserver | Pourquoi |
|---|---|---|---|
| Fond `#F5F6F4` blanc froid | façade blanche, `01-facade-jour.jpg`, `02-salle-claire.jpg` | surface | les murs du Lodge sont blancs, pas crème |
| Texte et fond sombre `#1F2427` | châssis, store et sol, `03`, `10` | texte, bloc final | une seule couleur sombre sur le site |
| Action `#2F5246` | eau de la Meuse, `05-salle-vue-meuse.jpg` | action seulement | un accent par rôle, contraste 8,7:1 |
| Archivo, largeur 82 à 100 | craft typography (grotesque robuste, une famille variable) | tout le texte | contraste franc avec le logo incisé, un seul fichier de 90 Ko |
| Logo réel recoloré | `00-logo-blanc.svg` | marque | règle 18, aucun mot-symbole improvisé |
| Cadre cintré | fenêtre cintrée | ornement unique | règle 5 : l'ornement vient d'un objet réel |
| Carte 2 colonnes + sommaire collant | règle 12, craft-details | lecture | 14 rubriques, ~90 lignes |

## Colors

- **Primary / anthracite (#1F2427)** : texte courant, titres, et unique fond sombre (bloc « Réserver » de fin de page). Tiré des châssis et du store de la terrasse.
- **Secondary / ardoise (#4C575B)** : texte secondaire, descriptions de plats. 6,9:1 sur la chaux, 6,1:1 sur la berge.
- **Tertiary / vert Meuse (#2F5246)** : action uniquement (bouton plein, lien de réservation, focus). Jamais décoratif.
- **Neutral / chaux (#F5F6F4)** : fond général.
- **Surface berge (#E4E9E5)** : fond coloré clair d'une section sur deux au plus, pour le rythme.
- **Line (#C9D0CD)** : filets de séparation de la carte et des tableaux uniquement.
- **Brume (#B9C4BF)** : texte secondaire sur fond anthracite (8,7:1).

## Typography

Une seule famille, **Archivo** variable (axes `wdth` 62–125, `wght` 100–900), auto-hébergée (`public/fonts/archivo-latin.woff2`, 90 Ko), `font-display: swap`, préchargée. Les titres se resserrent (`wdth` 82–85) pour faire écho aux capitales hautes du logo sans l'imiter ; le corps reste en largeur normale.

Échelle (corps 17px) : H3 24px (×1,41), H2 36px mobile → 52px desktop (×2,1 à ×3), H1 44px → 88px. Un seul niveau très gros par écran (le H1 du héros). Mesure du texte courant : 62ch max. Interligne 1,6 pour le corps, 1,05 pour les titres. Capitales espacées réservées aux libellés de moins de 4 mots, deux par page au plus. Aucun italique de mise en valeur, sauf la citation de l'accueil (une par page au plus). Prix et heures : chiffres tabulaires, `white-space: nowrap`.

## Layout

Grille de 12 colonnes, largeur utile 1320px, gouttière 24px, marges latérales `clamp(20px, 5vw, 64px)`. Marges verticales des sections : 96 à 160px (`spacing.section-sm` à `spacing.section`), réduites à 64–80px à 390px. Héros : photo pleine largeur 16:9 sur l'accueil ; photo de 7 à 8 colonnes sur 12 (≥ 60 %) sur les autres pages, texte dans les colonnes restantes. Vides intentionnels : la colonne du sommaire collant de la carte (desktop) ; la marge à droite des paragraphes limités à 62ch (mesure de lecture) ; sur « La maison », le paragraphe-manifeste décalé à droite (34ch, aligné sur la colonne de la photo du héros) qui laisse la colonne gauche vide pour se lire comme une légende de la salle ; la colonne gauche sous les titres de section « Dans la presse » et « Nous écrire » (titre en manchette, liste à droite). Les héros intérieurs courent jusqu'au bord droit de la fenêtre (photo ≥ 60 %).

## Elevation & Depth

Aucune ombre. La profondeur vient des photos et des aplats (chaux, berge, anthracite). Filets de 1px `line` seulement dans la carte et le tableau des horaires.

## Shapes

Angles droits partout (rayon 0), boutons à rayon 2px. Une seule forme signature : le **plein cintre** (coins supérieurs à 999px) sur une photo par page au plus, tiré de la fenêtre cintrée.

## Motion & Micro-interaction

Peu de mouvement, tout le contenu est rendu sans JS ni animation. (1) Changement d'état des liens et boutons : couleur en 160ms `ease`. (2) Pression des boutons : `scale(0.97)` en 120ms, courbe `cubic-bezier(0.23, 1, 0.32, 1)`. (3) Ouverture du menu mobile (popover natif) : opacité + translation de 6px en 200ms via `@starting-style`. (4) Transition entre pages : fondu natif `@view-transition` de 220ms. Tout est coupé sous `prefers-reduced-motion: reduce` (fondu conservé pour le menu, sans translation). Survols limités à `(hover: hover) and (pointer: fine)`. Pas de révélation au défilement, pas de parallaxe.

## Voice & Content Strategy

Vouvoiement, phrases courtes, faits de `donnees.json` uniquement. On dit d'abord où retrouver la maison aujourd'hui. Pas de date de réouverture (non fixée) : « le retour à Wépion se prépare ». Ce qui manque est omis ou dit en formule client (« Horaires et réservations par téléphone »). Aucune note de méthode.

## Components

- **Header** : logo réel (SVG recoloré en anthracite, ou blanc sur la photo de l'accueil), navigation à 4 liens + lien « Réserver ». Sous 900px : popover natif (fonctionne sans JS).
- **Bouton plein** (`button-primary`) : un par écran, vers Barestho ou le téléphone. Sur fond sombre : `button-primary-on-dark`.
- **Ligne de carte** (`menu-price`) : nom en gras, description en ardoise, prix aligné à droite en chiffres tabulaires.
- **Photo cintrée** (`photo-arch`) : une par page au plus.
- **Bloc final** (`band-dark`) : CTA de réservation, dernier bloc avant le pied de page KYW.

## Do's and Don'ts

Les 25 règles D1 (recopiées de `rd/design-lot2/regles-d1.md`), à tenir sur toutes les pages :

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA.
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ».
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel.
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales (et capitales condensées) réservées aux libellés de moins de 4 mots. Titres en casse normale.
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs. Pas de doublon pied de page / section contact. Les infos clés (adresse, téléphone) apparaissent une fois au-dessus de la ligne de flottaison de la page infos. Sur chaque page, adresse et téléphone apparaissent au plus 2 fois, pied de page compris.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (réserver ou appeler, avec le vrai numéro ou le vrai lien) est unique par écran. Chaque page se termine par ce CTA avant le pied de page.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Un débordement n'est permis que s'il est franc et voulu (> 30 % hors cadre). Navigation mobile et onglets jamais tronqués : menu replié, ou onglets défilants avec un indice visible, le premier onglet entier.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques. Pas de rangée de chiffres-clés ni de note en grand, pas de bloc de 3 avis. Une distinction ou une note se dit dans une phrase ou un sceau, et seulement si `donnees.json` la contient.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, et aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite dans le DESIGN.md. Les quinconces s'alignent sur une ligne de base commune.
12. **Une page carte faite pour lire.** Ordre de `donnees.json`. 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440. Prix alignés à droite.
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure.
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images. S'il manque une photo, substitut graphique fort tiré du lieu (typogramme du nom, motif de l'enseigne, matière), jamais une icône SVG générique ni une page purement textuelle.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet, sans bandeau mince ni sujet coupé. Traitement commun : `filter: saturate(0.9) contrast(1.03)` partout. Ratios fixes : 16:9, 3:2, 4:5.
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site (anthracite), jamais deux sections sombres consécutives.
18. **Le vrai logo, à la bonne taille.** Logo réel `00-logo-blanc.svg`, lisible, sans pavé de fond. Aucun pictogramme inventé à côté du nom.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios de la règle 15.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (`naturalWidth / (clientWidth × DPR)` ≥ 0,83).
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte, aucun bloc de plus de 6 lignes nom-prix.
24. **Chiffres propres.** `font-variant-numeric: tabular-nums` pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json` (incendie du 21 mai 2026). La rubrique « suggestions du moment » (asperges, printanière) est omise.
