---
version: alpha
name: Escale en Vue (D1)
description: >-
  Site vitrine de la guinguette-terrasse saisonnière Escale en Vue !, à Dave (Namur).
  Direction « l'affiche sur le mur de pierre » : papier blanc, trait vert olive du dessin
  de l'enseigne, grotesque artisanale, un seul rouge (celui du parasol) réservé à l'action.
colors:
  paper: "#FCFCFA"
  stone: "#ECEAE3"
  sage: "#E9EDDF"
  ink: "#1F2616"
  muted: "#4D5544"
  olive: "#687C42"
  olive-text: "#4A5C26"
  night: "#24301A"
  on-night: "#F3F5EC"
  on-night-muted: "#C9D1B8"
  action: "#B23A17"
  on-action: "#FFFFFF"
  rule: "#C9CCBE"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 88px
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: -0.03em
  headline:
    fontFamily: Bricolage Grotesque
    fontSize: 44px
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: -0.02em
  title:
    fontFamily: Bricolage Grotesque
    fontSize: 25px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
  statement:
    fontFamily: Bricolage Grotesque
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.015em
  body:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  figures:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  sm: 4px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 128px
  section-sm: 96px
  gutter: 32px
  margin: 48px
  max: 1280px
motion:
  press:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 180ms
    delay: 0ms
    timingFunction: ease
  page:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.pill}"
    padding: 16px
    typography: "{typography.figures}"
  button-primary-hover:
    backgroundColor: "#9A3113"
  link:
    textColor: "{colors.olive-text}"
  band-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
  band-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
  band-sage:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
---

# Escale en Vue ! — DESIGN.md (variante D1)

## Overview

**Objet directeur : l'affiche blanche accrochée au mur de pierre de la terrasse**
(`photos/05-terrasse-mur-pierre.jpg`). Le nom y est tracé à la main en vert olive, au-dessus
d'un dessin au trait (arbre, enfants, maison) inscrit dans une arche. Le logo du dossier
(`photos/12-logo.png`) est ce même dessin. Le site reprend l'affiche : fond blanc papier,
trait olive, et rien d'autre que les vraies photos de la terrasse face à la vallée.

Références (bibliothèque embarquée Refero, sans MCP) : lock sur une direction **image d'abord,
papier blanc, grotesque artisanale** plutôt que le réflexe « restaurant chic » (crème + serif +
italique). Le lieu est une guinguette familiale en gravier, chaises pliantes en acajou et
parasol rouge : la voix est simple, directe, chaleureuse.

- Préserver : canvas blanc, trait olive du logo, photo dominante, un seul rouge d'action.
- Emprunter : l'arche de l'affiche comme unique cadre de photo (une fois, sur l'accueil).
- Rejeter : crème, serif d'affichage, mot en italique coloré, cartes à ombre, numérotation 01/02,
  rangées de chiffres-clés, notes d'avis.

## Colors

- **paper** `#FCFCFA` : le blanc de l'affiche. Fond par défaut.
- **ink** `#1F2616` : texte courant (15,2:1 sur paper).
- **muted** `#4D5544` : texte secondaire (7,6:1 sur paper, 6,5:1 sur stone).
- **olive** `#687C42` : couleur relevée dans le trait du logo (moyenne des pixels opaques de
  `12-logo.png`). Réservée au logo et aux traits graphiques (non textuels, 4,5:1).
- **olive-text** `#4A5C26` : liens et libellés (7,2:1 sur paper).
- **stone** `#ECEAE3` : la pierre claire du mur (photo 05), bande de respiration.
- **sage** `#E9EDDF` : le feuillage clair, pied de page du site.
- **night** `#24301A` : la seule couleur sombre du site (l'ombre du feuillage). Une bande par page
  au plus, jamais deux sections sombres consécutives.
- **action** `#B23A17` : le rouge du parasol (photos 01, 02), assombri pour 6:1 avec du blanc.
  **Rôle unique : l'action principale (appeler / réserver)** et l'anneau de focus.

## Typography

- **Bricolage Grotesque** (variable, axe opsz) pour les titres : une grotesque aux encres
  légèrement « bricolées », qui répond au lettrage à la main de l'affiche sans imiter une
  écriture manuscrite. Titres en casse normale, `text-wrap: balance`.
- **Source Sans 3** pour le corps : workhorse lisible, chiffres tabulaires pour horaires.
- Échelle : corps 18 px (17 px mobile) ; H3 25 px (≥ 1,333 × corps) ; H2 44 px (≥ 2 × corps,
  36 px mobile) ; H1 88 px desktop / 52 px mobile : seul niveau très gros, une fois par écran.
- Libellés en capitales espacées : 14 px, moins de 4 mots, au plus 2 par page.
- Aucune italique de mise en valeur. Polices auto-hébergées (latin, ~115 Ko au total),
  `font-display: swap`, préchargement de la grotesque.

## Layout

- Grille 12 colonnes, max 1280 px, marge 48 px (20 px mobile), gouttière 32 px.
- Sections : 128 px de marge verticale (96 px sur les bandes plus courtes, 72 px mobile).
- Accueil : héros asymétrique (texte 4 colonnes, photo 8 colonnes = 65 %) ; une bande
  pleine largeur (night) ; une section purement typographique ; une section asymétrique.
- Vides voulus : la colonne de gauche de la section typographique de l'accueil est un retrait
  de 2 colonnes (≈ 17 %) qui aligne la phrase sur le texte du héros.
- Vide voulu : dans le CTA de fin de page, le titre reste à gauche et le bouton s'aligne à droite sur la même ligne de base (l'écart horizontal est l'intention : le bouton ferme la page côté lecture).
- Ratios photo fixes : **4:3** (paysage), **3:4** (portrait), **16:9** (panorama). Aucun autre.

## Elevation & Depth

Aucune ombre. La profondeur vient des photos et de l'alternance paper / stone / night.

## Shapes

Photos à angles droits. Seule exception : l'arche de l'affiche (photo 05), utilisée comme
cadre de la photo de l'affiche elle-même sur l'accueil. Boutons en pilule (unique bouton plein
par écran). Filets 1 px `rule` uniquement entre lignes de la carte et du tableau des horaires
(lignes de lecture, pas d'ornement).

## Motion & Micro-interaction

Mouvement minimal et utile. Transition de page croisée (view transitions entre documents,
220 ms, seulement si `prefers-reduced-motion: no-preference`). Bouton : `scale(0.97)` à
l'appui, 140 ms. Liens : soulignement dont la couleur change au survol (180 ms, survol
réservé aux pointeurs fins). Aucun contenu n'apparaît au défilement ; rien n'est masqué au
départ.

## Voice & Content Strategy

Français, phrases courtes, tutoiement exclu. Tous les faits viennent de `donnees.json`.
Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »).
La saison 2026 (19 juin – 6 septembre) est terminée à la date du site : on le dit simplement
et on renvoie vers Facebook et Instagram. Aucune note d'avis, aucune année inventée.

## Components

- **Bouton principal** : pilule rouge action, texte blanc, numéro réel `tel:+32493467971`.
- **Lien** : olive-text souligné 1 px, décalage 0,2 em.
- **Ligne de carte** : nom (title) à gauche, modalité (jours, réservation) alignée à droite en
  chiffres tabulaires, `white-space: nowrap`.
- **Tableau des horaires** : une seule fois, page Infos.
- **En-tête** : logo réel (dessin de l'affiche, 56 px) + nom composé en Bricolage.

## Do's and Don'ts

Les 25 règles D1 (texte « ce qu'on fait », puis contrôle). Elles priment sur toute autre décision.

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois. — *Contrôle :* écrire la liste « section → motif » de chaque page. Aucun motif ne revient 3 fois de suite. Sur la capture 1440, les 3 types sont présents.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif. — *Contrôle :* sur la capture, compter les italiques colorés (≤ 1 par page). Si crème + serif, la justification renvoie à une photo précise du dossier.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA. — *Contrôle :* capture 1440 : mesurer la largeur de la photo héros. Capture 390 × 844 : photo et nom visibles sans défiler. Contraste du titre sur photo ≥ 4,5:1.
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ». — *Contrôle :* DOM : recherche de « à confirmer|source|relevé|vérifi|inventé » : ne trouve que la mention du pied de page.
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel. — *Contrôle :* chaque ornement visible se rattache à un objet nommé dans ce DESIGN.md (ici : logo-dessin et arche de l'affiche, photo 05 ; filets de lecture de la carte et des horaires). Sinon, on le supprime.
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales réservées aux libellés de moins de 4 mots. Titres en casse normale. — *Contrôle :* compter les blocs en capitales espacées par page (≤ 2, hors navigation et pied de page).
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs. Pas de doublon pied de page / section contact. Adresse et téléphone une fois au-dessus de la ligne de flottaison de la page infos. — *Contrôle :* DOM : le tableau des horaires complet n'existe que sur une page. Sur chaque page, adresse et téléphone apparaissent au plus 2 fois, pied de page compris.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (appeler, avec le vrai numéro) est unique par écran. Chaque page se termine par ce CTA avant le pied de page. — *Contrôle :* écrans de 900 px : au plus 1 bouton plein par écran. Le dernier bloc avant le pied de page est le CTA.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Navigation mobile et onglets jamais tronqués (premier onglet entier). — *Contrôle :* DOM : `scrollWidth ≤ clientWidth` sur `html` et chaque section ; capture 390 sans chevauchement.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques, ni de chiffres-clés, ni de note en grand, ni de bloc de 3 avis. Une distinction se dit dans une phrase, seulement si `donnees.json` la contient. — *Contrôle :* aucune grille de 3 blocs de même gabarit ; aucun chiffre en corps d'affichage qui ne soit un prix ou une heure.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite ici (voir Layout). Quinconces alignés sur une ligne de base commune. — *Contrôle :* capture 1440 : rectangles vides > 300 px de large à côté d'un contenu = intention notée.
12. **Une page carte faite pour lire.** Ordre de `donnees.json`. 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440. — *Contrôle :* capture 1440 de la carte : 2 colonnes, sommaire visible au défilement, hauteur ≤ 6 000 px, valeurs alignées à droite.
13. **Une photo, une fois, au bon endroit.** Une photo au plus une fois par page, deux fois sur tout le site au maximum, jamais sur deux héros. Le sujet correspond à la section. — *Contrôle :* DOM : noms de fichier des `img` uniques par page ; revue des paires photo/libellé.
14. **Pas d'image étrangère au lieu.** Aucune photo de banque d'images. S'il manque une photo, substitut graphique tiré du lieu (logo-dessin, arche), jamais d'icône générique. — *Contrôle :* chaque photo vient de `data/restaurants/escale-en-vue/photos/` ; les pages sans photo portent le dessin du logo.
15. **Photos traitées comme un ensemble.** Recadrage sur le sujet (`object-position`), traitement commun : `filter: saturate(0.92) contrast(1.03)` sur toutes les photos. Ratios fixes : 4:3, 3:4, 16:9. — *Contrôle :* sujet entier à 390 et 1440 ; DOM : ratios rendus dans la liste.
16. **Une hiérarchie qui crie une seule fois.** Rapport ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres sous la taille du H2. — *Contrôle :* DOM : `getComputedStyle` des H1, H2, H3 et du corps ; un seul élément dominant par écran.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre (night), jamais deux sections sombres consécutives. — *Contrôle :* capture réduite à 10 % : pas deux bandes sombres qui se touchent.
18. **Le vrai logo, à la bonne taille.** Logo réel du dossier (`12-logo.png`), lisible, sans pavé de fond ; nom composé dans la typo du site, sans faux pictogramme. — *Contrôle :* comparer avec le fichier du dossier.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale dépendant de JS ou de `animation-timeline: view()`. — *Contrôle :* capture pleine page reduced-motion et sans JS : tout est visible.
20. **Galerie sur une grille commune.** Colonnes et écarts constants, ratios de la règle 15. — *Contrôle :* bords alignés, gouttières égales.
21. **Jamais d'image agrandie.** Pas au-delà de 1,2 × la résolution native. — *Contrôle :* DOM : `naturalWidth / (largeur rendue × DPR)` ≥ 0,83 (DPR 1 à 1440, DPR 3 à 390 pour les héros).
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions et légendes comprises). Contraste AA partout. — *Contrôle :* DOM : `p`, `li`, `figcaption` ≥ 15 px ; 0 erreur de contraste.
23. **L'accueil résume, la carte détaille.** 3 à 5 plats signature sur l'accueil avec lien vers la carte. — *Contrôle :* DOM : aucun bloc de plus de 6 lignes nom-prix sur l'accueil.
24. **Chiffres propres.** `font-variant-numeric: tabular-nums` pour horaires ; plages horaires en `white-space: nowrap`. — *Contrôle :* capture 390 : aucune heure coupée, colonnes alignées.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour (23/12/2026) ou les données. Pas d'année en dur, sauf fait daté (`saison` 2026). — *Contrôle :* relecture : chaque mention temporelle renvoie à un champ de `donnees.json`.
