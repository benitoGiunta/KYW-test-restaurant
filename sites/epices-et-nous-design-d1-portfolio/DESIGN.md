---
version: alpha
name: Épices & Nous — l'enseigne taupe et orange
description: Site vitrine d'un restaurant de couple à Erpent (Namur). Système tiré du logo réel (taupe #5C5548, orange #FD9F30, minuscules géométriques) et des murs gris clair de la salle.
colors:
  canvas: "#F5F4F1"
  stone: "#E6E3DD"
  ink: "#2A2621"
  ink-soft: "#5E574F"
  taupe: "#5C5548"
  on-taupe: "#FFFFFF"
  on-taupe-soft: "#E9E4DC"
  action: "#FD9F30"
  on-action: "#2A2621"
  action-text: "#9A5300"
  action-text-taupe: "#FFC27A"
typography:
  display:
    fontFamily: Jost
    fontSize: 112px
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: -0.035em
  h1:
    fontFamily: Jost
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.03em
  h2:
    fontFamily: Jost
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  h3:
    fontFamily: Jost
    fontSize: 25px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  lead:
    fontFamily: Jost
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.01em
  body:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  price:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
  label:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 4px
  pill: 999px
spacing:
  base: 8px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  section: 128px
  gutter: 32px
  margin: 48px
  measure: 66
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  press:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  page-change:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    rounded: "{rounded.pill}"
    padding: 16px
  link-action:
    textColor: "{colors.action-text}"
  band-taupe:
    backgroundColor: "{colors.taupe}"
    textColor: "{colors.on-taupe}"
  band-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
---

## Overview

Épices & Nous est une maison de couple : Denis Delvigne en cuisine, Sophie Delvigne en salle, à Erpent depuis 1999. Le site ne joue pas le « restaurant chic » (crème, serif, italique doré). Il reprend ce que le lieu montre réellement : le **logo** (minuscules géométriques, taupe et orange, `photos/25-logo-carre.png`, `27-logo-blanc-fond-brun.png`), le **totem d'enseigne** gris anthracite à lettres orange devant la façade (`13-facade.jpg`), les **murs gris clair et nappes blanches** de la salle (`05-salle-avant.jpg`, `12-salle-verriere.jpg`), l'**inox et l'ardoise** de la cuisine (`21-cuisine-pass.jpg`, `11-plat-biche-carottes.jpg`).

Objet directeur : le totem d'enseigne de la façade (`13-facade.jpg`). Il donne le héros (la maison nommée par son enseigne), la seule couleur sombre du site (le taupe du logo) et l'unique accent (l'orange des lettres), réservé à l'action « réserver ».

Références (Refero sans MCP : craft embarqué + artefacts du lieu) : 1) le logo réel pour la typo en minuscules et le couple taupe/orange ; 2) les photos de salle pour le fond gris pierre plutôt que crème ; 3) `references/anti-ai-slop.md` (tell n° 4, serif éditorial sur pilote automatique ; tell n° 2, cartes partout) ; 4) `references/typography.md` (règle d'une seule famille). Direction dominante : enseigne de maison, franche et chaleureuse, pas éditoriale.

## Colors

- **Canvas `#F5F4F1`** : gris pierre très clair, les murs de la salle. Fond par défaut. Ce n'est pas un crème : sa teinte est quasi neutre.
- **Stone `#E6E3DD`** : bande aérée secondaire (la façade enduite).
- **Ink `#2A2621`** (13,7:1 sur canvas) et **ink-soft `#5E574F`** (6,5:1) pour le texte.
- **Taupe `#5C5548`** : la couleur exacte du fond du logo. Seule couleur sombre de fond du site, utilisée pour la bande de réservation qui clôt chaque page. Texte blanc dessus (7,4:1).
- **Action `#FD9F30`** : l'orange du logo, uniquement en fond du bouton « Réserver une table » (texte ink 7,3:1). Liens d'action en `#9A5300` sur clair (5,3:1) et `#FFC27A` sur taupe (4,6:1). Aucun usage décoratif de l'orange.

## Typography

Une seule famille, **Jost** (400–600, auto-hébergée, latin + latin-ext), géométrique comme les lettres du logo. Titres en minuscules initiales normales (casse de phrase), jamais en capitales. Corps 18 px (17 px sous 600 px), interlignage 1,6, mesure 66 caractères. Échelle : corps 18 → H3 25 (×1,39) → H2 44 (×2,4) → H1 72 → display 112 (nom du restaurant, accueil seulement). Prix et heures en chiffres tabulaires (`tnum`, présent dans la fonte), `white-space: nowrap`. Repli : `font-size-adjust: from-font` sur le corps, repli système géométrique. Aucun italique de mise en valeur.

## Layout

Grille 12 colonnes, marge 48 px (20 px mobile), gouttière 32 px, contenu max 1344 px. Sections : marge verticale `clamp(64px, 8vw, 128px)` (≈ 115 px à 1440). Vides voulus : la colonne gauche de la section typographique de l'accueil (2 colonnes sur 12) aligne le texte sur le bord du nom du héros ; c'est la seule réserve.

Formes par page :
- Accueil : héros asymétrique (photo façade 8/12, nom 4/12) → phrase d'histoire purement typographique → plats signature asymétriques (grande photo + liste de 4) → bande photo pleine largeur (cuisine) → salle sur fond pierre → bande taupe de réservation.
- Carte : titre + sommaire collant en colonne gauche, rubriques en 2 colonnes nom-prix, une photo par rubrique au plus, menu 3 services, spécialités, bande taupe.
- La maison : titre + photo cuisine asymétrique → récit typographique → duo Denis / Sophie → presse en phrases → bande taupe.
- Infos : bloc adresse / téléphone au-dessus de la ligne, horaires (seule occurrence du tableau), façade détourée pleine largeur, accès, bande taupe.

## Elevation & Depth

Aucune ombre, aucune carte. La profondeur vient des photos et de l'alternance canvas / pierre / taupe.

## Shapes

Angles droits pour les photos. Seul le bouton d'action est une pilule (rappel des pastilles rondes du logo). Rayon 4 px pour l'anneau de focus.

## Motion & Micro-interaction

Mouvement minimal et utile (Emil Kowalski) : pression du bouton `scale(0.97)` en 120 ms, soulignement des liens en 160 ms ease-out, transition de page cross-document (`@view-transition`) en fondu 220 ms. Aucune apparition au défilement, aucun contenu masqué au départ. Tout est coupé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Vouvoiement, phrases courtes, faits de `donnees.json` uniquement. Ce qui manque est omis (boissons, avis, parking). Pas de date ni de saison qui ne vienne des données (« Depuis 1999 », « Vlan, 2025 »).

Traitement photo commun : `filter: saturate(0.92) contrast(1.03)`, recadrage par `object-position` sur le sujet. Ratios autorisés : **4:5** (portraits), **3:2** (paysages), **21:9** (bande pleine largeur). Le héros de l'accueil est en 3:2 à 1440 et en 4:5 à 390.

## Components

- **Bouton principal** : pilule orange, texte ink, un seul par écran, toujours « Réserver une table » vers le module de réservation réel.
- **Ligne de carte** : nom (500) + prix aligné à droite (tnum), description en ink-soft dessous, 15 px minimum.
- **Bande taupe** : clôture de chaque page, logo blanc et orange réel (`27-logo-blanc-fond-brun.png`, même fond que la bande, donc sans pavé visible), CTA.
- **Pied de site** : adresse, téléphone, résumé des horaires en une ligne (sauf page infos), puis pied KYW.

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

Propres au site :
- Do : l'orange ne sert qu'à réserver. Don't : orange en filet, en puce, en mot de titre.
- Do : nom en minuscules comme le logo. Don't : capitales espacées en sur-titre (zéro sur le site).
- Ornement autorisé : aucun hormis le logo réel et la pilule du bouton (pastilles du logo).
