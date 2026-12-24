---
version: alpha
name: Yayami Sushi — comptoir de la rue de Bruxelles
description: Site vitrine de Yayami Sushi (Namur). Blanc froid de comptoir, noir des photos produit, rouge du logo réservé à l'action, capitales larges du logo transposées en Archivo étendue.
colors:
  primary: "#D41920"
  riz: "#F2F3F1"
  riz-2: "#E4E6E3"
  encre: "#141414"
  encre-2: "#54575A"
  encre-3: "#4A4D50"
  noir: "#000000"
  blanc: "#FFFFFF"
  gris-nuit: "#A9ADB0"
  rouge-action: "#D41920"
  rouge-action-hover: "#B5121A"
typography:
  display:
    fontFamily: Archivo
    fontSize: 88px
    fontWeight: 620
    lineHeight: 0.98
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  h2:
    fontFamily: Archivo
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.015em
    fontVariation: "'wdth' 118"
  h3:
    fontFamily: Archivo
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.2
    fontVariation: "'wdth' 108"
  body:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  small:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
    fontVariation: "'wdth' 112"
  price:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 560
    lineHeight: 1.4
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 72px
  section: 128px
  gouttiere: 24px
  marge: 56px
motion:
  appui:
    duration: 160ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  survol:
    duration: 180ms
    timingFunction: ease
components:
  bouton-action:
    backgroundColor: "{colors.rouge-action}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.bouton}"
    padding: 16px
    typography: "{typography.label}"
  bouton-action-hover:
    backgroundColor: "{colors.rouge-action-hover}"
    textColor: "{colors.blanc}"
  bande-noire:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.blanc}"
  bande-riz:
    backgroundColor: "{colors.riz-2}"
    textColor: "{colors.encre}"
  page:
    backgroundColor: "{colors.riz}"
    textColor: "{colors.encre}"
  texte-secondaire:
    backgroundColor: "{colors.riz}"
    textColor: "{colors.encre-2}"
  texte-secondaire-bande:
    backgroundColor: "{colors.riz-2}"
    textColor: "{colors.encre-3}"
  texte-nuit:
    backgroundColor: "{colors.noir}"
    textColor: "{colors.gris-nuit}"
---

# Yayami Sushi — DESIGN.md (variante D1)

## Overview

Direction : **un comptoir à sushi net de la rue de Bruxelles, lu comme sa propre carte**. Le blanc froid du comptoir et des barquettes porte la lecture ; le noir n'apparaît que là où il existe vraiment, c'est-à-dire derrière les photos produit (fonds noirs purs des visuels 17 à 23) ; le rouge vient des deux traits rouges du logo YAYAMI et ne sert qu'à l'action « Commander ». Les capitales très larges du logo sont transposées dans les titres en Archivo étendue (axe `wdth` 118–125), en casse normale.

Références (méthode Refero sans MCP, références embarquées + matière du dossier) :
- Fondation : les fiches produit sur fond noir de la carte actuelle (photos 17–23) et le logo blanc et rouge `photos/logo.png` : contraste franc, objet seul, pas de décor.
- Emprunt 1 : la carte de comptoir japonaise (menu mural) : nom à gauche, prix aligné à droite en chiffres tabulaires, rubriques courtes ; c'est la forme de la page carte et du bloc « signatures ».
- Emprunt 2 : la barquette de livraison (photo 09) : le site parle d'emporter et de livraison autant que de sushi.
- Rejeté : fond crème + serif d'affichage + mot en italique, ardoise et fleurs de cerisier du site actuel (photo 24, image d'ambiance générique), cartes à ombre, numérotation décorative.

Objet directeur : le logo `photos/logo.png` (il est le H1 de l'accueil, posé sur la zone noire de la photo 19).

Pages : Accueil, Carte, Cuisine (esprit), Infos (pratique + commande).

## Colors

- **Riz** `#F2F3F1` : fond de page, blanc froid neutre (pas crème) du comptoir et des barquettes.
- **Riz 2** `#E4E6E3` : unique fond coloré clair (bandes de respiration, bloc CTA final).
- **Encre** `#141414` : texte. **Encre 2** `#54575A` : texte secondaire sur riz (6,5:1). **Encre 3** `#4A4D50` sur riz 2 (6,8:1).
- **Noir** `#000000` : la seule couleur sombre de fond du site, identique au fond des photos produit pour qu'elles s'y fondent. Texte blanc, secondaire `#A9ADB0` (9,3:1).
- **Rouge action** (`primary`) `#D41920` : rouge du logo assombri pour porter du texte blanc (5,3:1). Rôle unique : le bouton d'action principal (« Commander en ligne »). Jamais décoratif, jamais en fond de section.
- État (page courante, rubrique active du sommaire) : soulignement 2 px dans la couleur du texte, pas de couleur supplémentaire.

## Typography

Une seule famille variable, **Archivo** (Google Fonts, auto-hébergée, sous-ensemble latin, 90 Ko), choisie pour son axe de largeur : en `wdth` 125 elle reprend la carrure des capitales larges du logo ; en `wdth` 100 c'est un corps de texte robuste à grand œil. Pas de serif, pas d'italique de mise en valeur (aucune sur tout le site).

Échelle (desktop → mobile) : display 88 → 44 px ; H2 52 → 34 px ; H3 24 → 21 px ; corps 17 px partout ; petit 15 px (minimum absolu pour tout `p`, `li`, `figcaption`). Rapports : H3/corps ≥ 1,333 ; H2/corps ≥ 2. Prix et heures : `font-variant-numeric: tabular-nums`, `white-space: nowrap`. Titres `text-wrap: balance`, prose `text-wrap: pretty`, mesure ≤ 62ch.

## Layout

Grille 12 colonnes, marges 56 px (20 px mobile), gouttière 24 px, contenu max 1328 px. Sections : `padding-block` 128 px à 1440 (72 px à 390). Ratios photo autorisés : **4:3**, **1:1**, **16:9** (bandeau plein cadre) ; héros d'accueil en fond perdu (hauteur liée à l'écran, recadrage `object-position` sur la rangée de maki).

Vides voulus (règle 11) :
- Carte : la colonne du sommaire collant (≈ 200 px) est vide sous le sommaire par construction ; la colonne titre de Temaki (rubrique sans photo) reste vide sous le titre, comme un en-tête de rubrique de menu.
- Accueil : la section typographique place sa note en bas de la colonne droite (alignée sur la dernière ligne de la phrase).
- Cuisine (« Udon, riz japonais et grillades ») et Infos (« Paiement ») : titre à gauche, contenu à droite ; la colonne du titre est un en-tête, son vide sous le titre est voulu.
- Héros d'accueil desktop : photo à droite (≈ 63 %), dont le fond noir pur prolonge le noir du héros jusqu'au bord ; texte posé sur le noir à gauche.

Rythme : sombre (héros) → clair aéré → clair asymétrique → noir (emporter) → riz 2 (CTA) → pied noir. Jamais deux bandes noires qui se touchent.

## Elevation & Depth

Aucune ombre, aucun cadre de carte. La profondeur vient seulement des photos sur fond noir et du contraste riz / noir.

## Shapes

Angles droits partout ; 2 px sur le bouton d'action seulement. Aucun filet décoratif ; les seuls filets sont les séparations de lignes de la carte (1 px `#14141426`), qui reprennent les lignes d'un menu de comptoir.

## Motion & Micro-interaction

Peu de mouvement, par décision (règle Emil : on anime ce qui informe). Appui sur bouton : `scale(0.97)` 160 ms ease-out. Survol des liens : couleur de soulignement 180 ms. Sommaire de la carte : la rubrique visible est soulignée (`:target-current` + repli IntersectionObserver qui pose `aria-current`). Aucun contenu n'entre en `opacity: 0` ; tout est rendu sans JS et en `prefers-reduced-motion` (où les transitions sont coupées).

## Voice & Content Strategy

Français, phrases courtes, faits de `donnees.json` uniquement. On reprend la formule de la maison « Japanese Sushi & take away ». Aucune histoire, date, avis ou provenance. Ce qui manque est omis (allergènes, descriptions absentes). Formules client : « Commander en ligne », « Appeler ». Prix au format français (4,50 €). Les numéros de commande des plats ne sont pas affichés (le site actuel ne les montre pas).

## Components

- `bouton-action` : fond rouge action, texte blanc, libellé en capitales larges (< 4 mots), un seul par écran.
- Lien d'appel : texte souligné, numéro réel en `tel:`.
- Ligne de carte : nom (+ description en encre 2, 15 px) à gauche, prix tabulaire à droite, filet bas 1 px.
- Sommaire de carte : colonne collante à 1440 ; rangée défilante collante à 390 (première rubrique entière, la suivante coupée sert d'indice + fondu de bord).
- Photos : `astro:assets` (AVIF/WebP), traitement commun `filter: saturate(.92) contrast(1.04)` (légère désaturation qui accorde les photos de téléphone aux visuels sur fond noir).

## Do's and Don'ts

Les 25 règles D1 (texte et contrôle, recopiés de `rd/design-lot2/regles-d1.md`). Une règle est « tenue » si le contrôle ne trouve aucune exception sur aucune page (captures 1440 × 900, 390 × 844, 1440 reduced-motion, + mesures DOM).

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois. — *Contrôle :* écrire la liste « section → motif » de chaque page. Aucun motif ne revient 3 fois de suite. Sur la capture 1440, les 3 types sont présents.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif. — *Contrôle :* sur la capture, compter les italiques colorés (≤ 1 par page). Si crème + serif, la justification renvoie à une photo précise du dossier.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA. — *Contrôle :* capture 1440 : mesurer la largeur de la photo héros. Capture 390 × 844 : photo et nom visibles sans défiler. Contraste du titre sur photo ≥ 4,5:1 (échantillon de pixels).
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ». — *Contrôle :* DOM : `grep -riE "à confirmer|source|relevé|vérifi|inventé" dist/…` ne trouve que la mention du pied de page.
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel. — *Contrôle :* capture : chaque ornement visible se rattache à un objet nommé dans le DESIGN.md. Sinon, on le supprime.
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales (et capitales condensées) réservées aux libellés de moins de 4 mots. Titres en casse normale. — *Contrôle :* capture : compter les blocs en capitales espacées par page (≤ 2, hors navigation et pied de page).
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs (« aujourd'hui… » ou pied de page). Pas de doublon pied de page / section contact. Les infos clés (adresse, téléphone) apparaissent une fois au-dessus de la ligne de flottaison de la page infos. — *Contrôle :* DOM : le tableau des horaires complet n'existe que sur une page. Sur chaque page, adresse et téléphone apparaissent au plus 2 fois, pied de page compris.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (réserver ou appeler, avec le vrai numéro ou le vrai lien) est unique par écran. Chaque page se termine par ce CTA avant le pied de page. — *Contrôle :* captures découpées en écrans de 900 px : au plus 1 bouton plein par écran. Le dernier bloc avant le pied de page est le CTA.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Un débordement n'est permis que s'il est franc et voulu (> 30 % hors cadre). Navigation mobile et onglets jamais tronqués : menu replié, ou onglets défilants avec un indice visible, le premier onglet entier. — *Contrôle :* capture 390 : pas de chevauchement de boîtes de texte. DOM : `scrollWidth ≤ clientWidth` sur `html` et sur chaque section. Le premier onglet est entièrement visible.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques. Pas de rangée de chiffres-clés ni de note en grand (« 4,2/5 »), pas de bloc de 3 avis. Une distinction ou une note se dit dans une phrase ou un sceau, et seulement si `donnees.json` la contient. — *Contrôle :* capture : aucune grille de 3 blocs de même gabarit. Aucun chiffre en corps d'affichage qui ne soit un prix ou une heure.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, et aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite dans le DESIGN.md. Les quinconces s'alignent sur une ligne de base commune. — *Contrôle :* capture 1440 : chercher les rectangles vides de plus de 300 px de large à côté d'un contenu. Chacun doit correspondre à une intention notée.
12. **Une page carte faite pour lire.** Ordre : entrées → plats → desserts → boissons (ou l'ordre de `donnees.json`). Elle occupe la largeur : 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440. — *Contrôle :* capture 1440 de la carte : 2 colonnes, sommaire visible au défilement, hauteur ≤ 6 000 px. Prix alignés à droite.
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure (pas de pizza sous « desserts »). — *Contrôle :* DOM : les `src` des `img` (base du nom de fichier) sont uniques par page. Revue visuelle de chaque paire photo/libellé.
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images ni d'une photo qui « n'est pas du restaurant » en héros ou en carte. S'il manque une photo, on utilise un substitut graphique fort tiré du lieu (typogramme du nom, motif de l'enseigne, matière), jamais une icône SVG générique ni une page purement textuelle. — *Contrôle :* chaque photo affichée vient de `data/restaurants/<slug>/photos/`. Les pages sans photo contiennent un élément graphique propre au lieu.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet (`object-position` ou recadrage réel), sans bandeau mince ni sujet flou ou coupé. Un traitement commun (balance, légère désaturation ou grain) est noté dans le DESIGN.md et appliqué partout. On utilise 2 ou 3 ratios fixes, pas un ratio par image. — *Contrôle :* capture : sujet entier dans chaque cadre à 390 et à 1440. DOM : les ratios rendus appartiennent à la liste du DESIGN.md.
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2. — *Contrôle :* DOM : `getComputedStyle` des H1, H2, H3 et du corps, rapports calculés. Capture : un seul élément dominant par écran de 900 px.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site, jamais deux sections sombres consécutives. — *Contrôle :* capture pleine page réduite à 10 % : pas deux bandes sombres qui se touchent, et alternance lisible.
18. **Le vrai logo, à la bonne taille.** On utilise le logo réel s'il est dans le dossier (`photos/`, `site-actuel/`), à une taille lisible, sans pavé de fond. Pas de mot-symbole improvisé qui se fait passer pour un logo. Sans logo, le nom est composé dans la typo du site, sans faux pictogramme. — *Contrôle :* capture : comparer avec le fichier du dossier. Aucun pictogramme inventé à côté du nom.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page. — *Contrôle :* capture pleine page reduced-motion, et capture avec JS désactivé : tout le texte et toutes les images sont visibles.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios issus de la règle 15. — *Contrôle :* capture : les bords des images s'alignent sur des colonnes communes et les gouttières sont égales.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (viser ≥ 1,5 × la taille affichée pour la netteté). Sinon, on réduit le cadre ou on change de photo. — *Contrôle :* DOM : `naturalWidth / (clientWidth × devicePixelRatio)` ≥ 0,83 pour chaque `img` (DPR 1 à 1440, DPR 3 à 390 pour les héros).
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris. — *Contrôle :* DOM : taille calculée de tous les `p`, `li` et `figcaption` ≥ 15 px. Axe : 0 erreur de contraste.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte. Il ne recopie pas la carte. — *Contrôle :* DOM : aucun bloc de plus de 6 lignes nom-prix sur l'accueil.
24. **Chiffres propres.** Chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`. — *Contrôle :* capture 390 : aucune heure ni aucun prix coupé sur deux lignes, et colonnes de prix alignées.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json`. — *Contrôle :* relecture : chaque mention temporelle renvoie à un champ de `donnees.json`.

Ornements autorisés (règle 5) : filets de ligne de la carte (objet : la carte de comptoir) ; aucun autre. Ajouts propres à ce site :
- Do : le logo réel en grand sur le noir de la photo 19 comme H1 de l'accueil.
- Don't : rouge hors du bouton d'action ; deuxième fond sombre ; photo d'ambiance de cerisiers (photo 24).
