---
version: alpha
name: Rue Haute Marcelle
description: Système visuel du site D1 de La Maison des Desserts (Namur). Boiserie blanche, pierre bleue, mur rayé anthracite du salon et vert de l'enseigne émaillée.
colors:
  canvas: "#F6F6F3"
  stone: "#E3E5E2"
  ink: "#24272A"
  ink-soft: "#4E5459"
  rule: "#C9CCC8"
  dark: "#26292C"
  dark-stripe: "#303438"
  on-dark: "#F1F1EE"
  on-dark-soft: "#BFC3BE"
  action: "#1D5B3F"
  action-hover: "#174A33"
  on-action: "#FFFFFF"
  brass: "#C9A574"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: 112px
    fontWeight: 650
    lineHeight: 0.95
    letterSpacing: -0.02em
    fontVariation: "'wdth' 72"
  display-l:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 650
    lineHeight: 1
    letterSpacing: -0.015em
    fontVariation: "'wdth' 72"
  h2:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 620
    lineHeight: 1.05
    letterSpacing: -0.01em
    fontVariation: "'wdth' 78"
  h3:
    fontFamily: Archivo
    fontSize: 25px
    fontWeight: 600
    lineHeight: 1.2
    fontVariation: "'wdth' 85"
  body:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-strong:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.6
  item:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 560
    lineHeight: 1.3
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 90"
  label:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
    fontVariation: "'wdth' 100"
  ui:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 560
    lineHeight: 1.2
    fontVariation: "'wdth' 92"
rounded:
  none: 0px
  sign: 4px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 72px
  section: 128px
  section-mobile: 72px
  gutter: 32px
  container: 1360px
motion:
  press:
    duration: 120ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  hover:
    duration: 180ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  menu:
    duration: 220ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  page:
    duration: 240ms
    timingFunction: "cubic-bezier(0.77, 0, 0.175, 1)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.ui}"
    rounded: "{rounded.sign}"
    padding: 16px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.on-action}"
  link:
    textColor: "{colors.action}"
    typography: "{typography.ui}"
  plate:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: 48px
  band-dark:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.on-dark}"
  band-stone:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
  menu-item:
    textColor: "{colors.ink}"
    typography: "{typography.item}"
  menu-price:
    textColor: "{colors.ink}"
    typography: "{typography.item}"
---

# La Maison des Desserts, site D1 : « Rue Haute Marcelle »

## Overview

Direction : le site se lit comme la façade et la salle de la maison du 17e siècle, rue Haute Marcelle : fond de boiserie blanche, bandes de pierre bleue, un seul fond sombre, celui du mur rayé anthracite du salon, et le vert de l'enseigne émaillée réservé à l'action (appeler, commander).

Objet directeur : **le mur rayé anthracite du salon** (`photos/04-salle-tableau-rayures.jpg`), avec l'enseigne verte suspendue (`photos/02-facade-jour.jpg`). Le logo réel (`photos/19-logo.png`, doré) est utilisé tel quel.

Recherche (harnais D, Refero sans MCP) : pas de catalogue Refero disponible, la référence primaire est le lieu lui-même (photos du dossier), arbitrée par les guides embarqués de Refero (anti-slop : pas de crème + serif d'affichage + mot italique coloré, pas de cartes partout, pas de sombre par défaut).

Verrou de référence :
- Primaire : façade et salon réels. À préserver : fond blanc boiserie froid (pas de crème), anthracite des rayures comme seul fond sombre, vert émail pour l'action seulement, titres en grotesque étroite (lettrage d'enseigne et de vitrine), photos réelles dominantes.
- Emprunt limité : les rayures verticales du mur (photo 04) comme seule texture, uniquement dans la bande sombre ; le cadre de pierre bleue (photo 02) comme fond de bande claire `stone`.
- Rejets : crème + serif d'affichage, pilules pleine + contour, rangées de 3 cartes, chiffres-clés, numérotation 01/02, sur-titres partout, voile sombre sur photo.

Registre de décisions :

| Décision | Source | Rôle | Pourquoi |
|---|---|---|---|
| Fond `canvas` #F6F6F3 | boiseries blanches, photo 04/05 | fond de page | blanc froid du lieu, pas le crème « restaurant chic » |
| Fond `stone` #E3E5E2 | encadrements en pierre bleue, photo 02 | bandes claires alternées | rythme sans second sombre |
| Fond `dark` #26292C + rayures `dark-stripe` | mur rayé du salon, photo 04 | une seule bande sombre par page | objet réel, nommé |
| `action` #1D5B3F | enseigne émaillée verte, photo 02 | boutons et liens d'action uniquement | un accent, un rôle |
| `brass` #C9A574 | logo doré, photo 19 | logo seulement, jamais du texte | rôle du logo conservé |
| Archivo étroite pour titres | lettrage de vitrine et d'enseigne | titres, libellés, prix | grotesque, pas de serif d'affichage |
| Source Serif 4 pour le corps | lecture longue (web-typography) | paragraphes | contraste de structure avec les titres |

## Colors

Fond clair par défaut. Le texte courant est `ink` sur `canvas` (14,9:1). Le texte secondaire `ink-soft` sur `canvas` (7,4:1) et sur `stone` (6,4:1). Sur `dark`, le texte est `on-dark` (14:1) ou `on-dark-soft` (9:1). Le vert `action` porte du blanc à 7,9:1 et se lit à 7,5:1 comme lien sur `canvas`. Le laiton `brass` n'est que la couleur du logo. Une seule couleur sombre de fond sur tout le site, jamais deux bandes sombres consécutives.

## Typography

Deux familles, auto-hébergées en WOFF2 (sous-ensemble latin) : Archivo (variable, axes `wdth` 62–125 et `wght`) pour titres, libellés, noms de plats et prix ; Source Serif 4 (variable, `opsz`) pour le corps. Corps 18 px, interligne 1,6, mesure ≤ 65 ch. Échelle : corps 18, H3 25 (× 1,39), H2 44 en bureau et 36 au minimum en mobile (× 2), titre d'accueil jusqu'à 112 px. Un seul niveau très gros par écran. Capitales espacées (`label`) réservées aux libellés de moins de 4 mots, 2 au plus par page. Prix et heures en chiffres tabulaires et `white-space: nowrap`. Aucun italique de mise en valeur.

## Layout

Grille de 12 colonnes, conteneur 1360 px, gouttière 32 px (20 px en mobile). Marges de section 128 px en bureau, 72 px en mobile. Ratios photo fixes : **16:9** (fonds perdus et ouvertures), **4:5** (portraits), **1:1** (détails). Intentions de vide notées : la plaque du héros d'accueil laisse la photo respirer à droite (la vitrine) ; la page carte réserve une colonne de 3/12 au sommaire collant ; aucune autre colonne vide.

## Elevation & Depth

Aucune ombre, aucune carte. La profondeur vient du chevauchement de la plaque blanche sur la photo du héros et des bandes de fond (canvas, stone, dark).

## Shapes

Angles droits partout (pierre, boiseries). Seuls les boutons ont un rayon de 4 px, celui des coins de l'enseigne émaillée. Traitement photo commun : `saturate(0.92) contrast(1.03)`, appliqué à toutes les photos, recadrage par `object-position` sur le sujet.

## Motion & Micro-interaction

Mouvement rare et fonctionnel (Emil Kowalski) : pression des boutons `scale(0.97)` en 120 ms, soulignement des liens et survol en 180 ms, ouverture du menu mobile en 220 ms depuis son bouton, transition de page croisée (View Transitions) de 240 ms. Aucune entrée au défilement, aucun contenu masqué au départ. `prefers-reduced-motion: reduce` coupe tout mouvement de déplacement.

## Voice & Content Strategy

Français, phrases courtes et concrètes, tout tiré de `donnees.json`. Pas de superlatifs, pas de formule creuse. Ce qui manque est omis ou dit en formule client (« Prix affiché sur place »). L'action réelle est le téléphone (081 22 74 51), l'e-mail, la boutique en ligne et les réseaux : pas de réservation en ligne.

## Components

- `button-primary` : bouton plein vert émail, un seul par écran, toujours l'appel téléphonique ou la commande réelle.
- `link` : texte vert souligné, pour les actions secondaires.
- `plate` : plaque blanche posée sur la photo du héros, porte le nom.
- `band-dark` : bande anthracite rayée (mur du salon), une par page au plus.
- `band-stone` : bande pierre bleue claire.
- `menu-item` / `menu-price` : ligne nom-prix, prix aligné à droite, tabulaire.

## Do's and Don'ts

Les 25 règles D1 (`rd/design-lot2/regles-d1.md`), recopiées avant de coder :

1. **Casser le squelette.** Chaque section prend la forme de son contenu. Au plus 2 sections consécutives sur le motif sur-titre + titre + filet + paragraphe. Chaque accueil contient au moins 1 section pleine largeur (fond perdu), 1 asymétrique et 1 purement typographique. Pas de zigzag texte/photo alterné plus de 2 fois.
2. **Palette et typo tirées du lieu, pas du réflexe « restaurant chic ».** Pas de fond crème + serif d'affichage + mot en italique coloré dans le titre, sauf si les photos ou l'enseigne réelle l'imposent (à justifier en une phrase). Au plus 1 italique de mise en valeur par page. Un accent par rôle (action, état), jamais un accent décoratif.
3. **Héros = le lieu, nommé.** Desktop : vraie photo du lieu ou d'un plat, dominante (≥ 60 % de la largeur ou fond perdu). Pas de 50/50 texte/photo par défaut, pas de mosaïque de vignettes, pas de voile sombre > 40 %. Le premier mot lisible est le nom ou une promesse tirée d'un fait du lieu, jamais une donnée (horaires, note) ni une formule creuse. Mobile : le premier écran (390 × 844) montre photo + nom. Texte posé sur une zone calme de la photo ou sur un voile vérifié AA.
4. **Aucune trace de l'arrière-boutique.** Jamais de « à confirmer », « source », « relevé par », « non vérifié », « sans prix inventés » ni de note de méthode dans le contenu. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). Une seule mention globale en bas de page : « Maquette KYW, certaines données sont illustratives ».
5. **Pas d'ornement sans sens.** Pas de numérotation 01/02, de numéros de casier, de repères de coupe, de compteurs, de points décoratifs, d'icônes de puce répétées, de cadres, filets ou ombres de carte partout. Un ornement doit venir d'un objet réel du lieu, et on peut dire lequel. (Ici : rayures = mur du salon, photo 04 ; fond pierre = encadrements, photo 02 ; filets fins des lignes de carte = rien d'autre, ils séparent des prix.)
6. **Sur-titres et capitales rares.** Au plus 2 sur-titres en capitales espacées par page, uniquement informatifs. Capitales (et capitales condensées) réservées aux libellés de moins de 4 mots. Titres en casse normale.
7. **Une info pratique, un seul endroit.** Les horaires détaillés apparaissent une seule fois sur le site (page infos), avec un résumé d'une ligne ailleurs (« aujourd'hui… » ou pied de page). Pas de doublon pied de page / section contact. Les infos clés (adresse, téléphone) apparaissent une fois au-dessus de la ligne de flottaison de la page infos.
8. **Un CTA principal par écran.** Pas systématiquement la paire pilule pleine + pilule contour. L'action principale (réserver ou appeler, avec le vrai numéro ou le vrai lien) est unique par écran. Chaque page se termine par ce CTA avant le pied de page.
9. **Rien de coupé, rien qui se chevauche.** À 390 et à 1440 : aucun texte, motif ou photo coupé ou en collision. Un débordement n'est permis que s'il est franc et voulu (> 30 % hors cadre). Navigation mobile et onglets jamais tronqués : menu replié, ou onglets défilants avec un indice visible, le premier onglet entier.
10. **Pas de rangées toutes faites.** Pas de rangée de 3 cartes identiques. Pas de rangée de chiffres-clés ni de note en grand (« 4,2/5 »), pas de bloc de 3 avis. Une distinction ou une note se dit dans une phrase ou un sceau, et seulement si `donnees.json` la contient.
11. **Pas de vide accidentel.** Sections de 96 à 160 px de marge verticale. Aucune colonne vide de plus de 25 % de la largeur, et aucun bloc isolé avec plus de 50 % de vide latéral, sauf intention écrite dans le DESIGN.md. Les quinconces s'alignent sur une ligne de base commune.
12. **Une page carte faite pour lire.** Ordre : entrées → plats → desserts → boissons (ou l'ordre de `donnees.json`). Elle occupe la largeur : 2 colonnes nom-prix à 1440 et un sommaire collant (ancres). Au plus une photo par grande rubrique. Pas de colonne vide. Hauteur ≤ 6 000 px à 1440.
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure.
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images ni d'une photo qui « n'est pas du restaurant » en héros ou en carte (les photos 16, 17, 18 sont donc écartées). S'il manque une photo, on utilise un substitut graphique fort tiré du lieu, jamais une icône SVG générique ni une page purement textuelle.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet, sans bandeau mince ni sujet flou ou coupé. Traitement commun `saturate(0.92) contrast(1.03)` appliqué partout. Ratios fixes : 16:9, 4:5, 1:1.
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site, jamais deux sections sombres consécutives.
18. **Le vrai logo, à la bonne taille.** On utilise le logo réel (`photos/19-logo.png`), à une taille lisible, sans pavé de fond. Pas de mot-symbole improvisé ni de pictogramme inventé.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios issus de la règle 15.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (viser ≥ 1,5 ×). Sinon, on réduit le cadre ou on change de photo.
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte. Il ne recopie pas la carte.
24. **Chiffres propres.** Chiffres tabulaires pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json`.
