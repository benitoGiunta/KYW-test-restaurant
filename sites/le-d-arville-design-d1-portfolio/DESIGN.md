---
version: alpha
name: Le D'Arville — brique, voile et bassin
description: Site vitrine du restaurant gastronomique Le D'Arville (ferme du 19e siècle, Wierde). Harnais D1.
colors:
  primary: "#1F1A17"
  ink-soft: "#4F4741"
  canvas: "#F4F4F1"
  bassin: "#DFE5DC"
  brique: "#7B3426"
  on-brique: "#F4F4F1"
  voile: "#C43D1C"
  on-voile: "#FFFFFF"
typography:
  display-xl:
    fontFamily: Marcellus
    fontSize: 5.5rem
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -0.01em
  h2:
    fontFamily: Marcellus
    fontSize: 2.75rem
    fontWeight: 400
    lineHeight: 1.1
  h3:
    fontFamily: Source Sans 3
    fontSize: 1.625rem
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: Source Sans 3
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  price:
    fontFamily: Source Sans 3
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
  label-caps:
    fontFamily: Source Sans 3
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.14em
rounded:
  none: 0px
  sm: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 128px
  section-mobile: 80px
  gutter: 24px
motion:
  press:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  state-change:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  surface-enter:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.voile}"
    textColor: "{colors.on-voile}"
    rounded: "{rounded.sm}"
    padding: 14px 22px
    typography: "{typography.price}"
  plaque:
    backgroundColor: "{colors.brique}"
    textColor: "{colors.on-brique}"
    rounded: "{rounded.none}"
    padding: 40px
  band-brique:
    backgroundColor: "{colors.brique}"
    textColor: "{colors.on-brique}"
  band-bassin:
    backgroundColor: "{colors.bassin}"
    textColor: "{colors.primary}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
  text-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
---

## Overview

Une ferme en briques du 19e siècle, une voile d'ombrage rouge-orangé tendue sur la terrasse, un bassin planté devant la salle : le site se construit avec ces trois matières, vues sur les photos du dossier, et non avec le réflexe « restaurant chic ». Pas de fond crème : le fond est le blanc froid de la toile et des galets (`11-terrasse-toile-blanche.jpg`, `05-terrasse-voile-rouge.jpg`).

**Objet directeur : l'enseigne murale** (`16-chef-facade.jpg`) : un panneau posé sur le mur de briques, le nom « Le D'Arville » en capitales et bas-de-casse à empattements triangulaires, « RESTAURANT » en capitales espacées dessous. Le site en tire la *plaque* : un panneau couleur brique qui porte le nom, posé sur la photo du héros comme l'enseigne est posée sur le mur. C'est le seul ornement du site.

Ton : sobre, chaleureux, précis. On parle de faits (homard du vivier, lièvre en deux préparations, chariot de fromages), jamais d'adjectifs creux.

Registre de décisions (méthode Refero, sans MCP : références embarquées + photos du lieu + règles D1) :

| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Plaque brique portant le nom sur la photo | Enseigne réelle (`16-chef-facade.jpg`) | Unique ornement, porte le nom | Texte jamais posé à nu sur la photo : contraste garanti, ornement rattaché à un objet |
| Accent voile `#C43D1C` réservé à l'action | Voile d'ombrage (`05`, `08`) ; anti-slop « token role drift » | Bouton de réservation, focus | Un accent par rôle, jamais décoratif |
| Brique comme seule couleur sombre | Murs (`07`, `09`, `12`) | Plaque, une bande par page au plus | Règle 17 : une seule couleur sombre |
| Bassin `#DFE5DC` comme fond clair alterné | Étang (`09-batiment-etang.jpg`) | Bandes claires de rythme | Alternance sans deuxième sombre |
| Marcellus (affichage) | Lettres à empattements triangulaires de l'enseigne | Titres H1/H2 uniquement | Justifie un serif sans tomber dans le serif « éditorial » ; jamais d'italique |
| Source Sans 3 (corps, prix) | « RESTAURANT » en linéale de l'enseigne ; web-typography (workhorse, chiffres tabulaires) | Corps, H3, prix, libellés | Lisible à 18 px, `tnum` pour prix et horaires |
| Héros photo pleine largeur 21:9 | Règle D1 n°3 ; anti-slop « left text + right image » | Le lieu d'abord | Pas de 50/50 |

## Colors

- **Primary (#1F1A17)** : encre brun-noir des poutres et du fer ; titres et texte.
- **Ink-soft (#4F4741)** : texte secondaire (descriptions de plats), 8:1 sur le fond.
- **Canvas (#F4F4F1)** : blanc froid de la toile tendue et des galets. Pas crème.
- **Bassin (#DFE5DC)** : vert pâle de l'eau du bassin ; fond des bandes claires alternées.
- **Brique (#7B3426)** : mur de la ferme ; seule couleur sombre de fond (plaque, une bande).
- **Voile (#C43D1C)** : la voile d'ombrage rouge-orangé ; exclusivement l'action (bouton Réserver, anneau de focus).

## Typography

Deux familles, rôles fixes. Marcellus (Google Fonts, auto-hébergée, `font-display: swap`) pour H1 et H2 seulement, en casse normale, jamais en italique. Source Sans 3 (variable 400–700) pour tout le reste ; H3 en 600. Échelle : corps 18 px (17 px mobile), H3 26 px (rapport 1,44), H2 44 px (2,44), H1 jusqu'à 88 px. Un seul niveau très gros par écran (le H1 du héros). Prix et heures : `font-variant-numeric: tabular-nums`, `white-space: nowrap`. Mesure : 60–68 ch pour la prose. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

## Layout

Grille de 12 colonnes, gouttière 24 px, marge latérale `clamp(20px, 5vw, 72px)`, largeur utile max 1296 px. Sections : 128 px de marge verticale à 1440 (80 px à 390). Ratios photo fixes : **21:9** (héros et bandeaux), **3:2** (paysage), **4:5** (portrait). Intentions de vide : les sections typographiques (accueil, maison) posent la grande phrase sur 10 colonnes et la suite en quinconce sur les colonnes 4 à 10, alignée sur la même grille ; la colonne de gauche reste vide (25 %) pour marquer le décalage. Le CTA de fin aligne son titre sur la base du bouton. Section du chef (maison) : le texte est centré verticalement face au portrait 4:5, les vides au-dessus et au-dessous du texte sont voulus (le portrait porte la section). Sous 900 px, le bandeau 21:9 passe en 3:2 (pas de bandeau mince). Aucune autre colonne vide.

## Elevation & Depth

Aucune ombre, aucune carte. La profondeur vient de la plaque posée sur la photo (chevauchement franc, voulu, > 30 % hors du cadre photo).

## Shapes

Angles vifs (0 px) partout, 2 px sur le bouton. Pas de filet décoratif ; un filet fin `ink-soft` 1 px ne sépare que les lignes de la carte (lecture nom–prix).

## Motion & Micro-interaction

Mouvement discret (Emil Kowalski) : presse du bouton `scale(0.97)` en 160 ms ease-out ; changements de couleur des liens en 200 ms ; ouverture du menu mobile (popover) en 220 ms opacité + translation 8 px via `@starting-style`. Rien en `opacity: 0` au chargement, aucune animation au défilement. `prefers-reduced-motion: reduce` : toutes les transitions passent à 0 ms.

## Voice & Content Strategy

Faits issus de `donnees.json` uniquement. Ce qui manque se dit en formule client : « Prix affichés sur place », « Heures de service au téléphone ». Aucune note de méthode. Pas de date de validité de menu (la carte suit la saison : « la carte du moment vous est confirmée à la réservation »).

## Components

- **Plaque** : panneau brique, nom en Marcellus, « Restaurant gastronomique · Wierde » en dessous.
- **En-tête** : nom composé en Marcellus (pas de logo vectoriel dans le dossier : pas de faux pictogramme), navigation (popover sous 900 px), lien « Réserver » en bouton voile.
- **Ligne de carte** : nom (600) + description (ink-soft) à gauche, prix aligné à droite, tabulaire.
- **CTA de fin** : une phrase, un bouton voile, le téléphone en lien texte.

## Do's and Don'ts

Règles D1 recopiées (harnais D1, à tenir sur chaque page) :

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

Propres au site :

- Do : traitement photo commun — `filter: saturate(0.88) contrast(1.02)` sur toutes les photos (les originaux de 2018 sont très saturés, style HDR).
- Do : le logo réel n'existe pas en fichier exploitable (seule l'enseigne photographiée) : le nom est composé en Marcellus, sans pictogramme ni reprise du « D » orange.
- Don't : pas d'italique du tout dans les titres ; pas d'accent voile hors action.
- Don't : pas de deuxième bande brique sur une même page, pas de bande brique contiguë à la plaque.
