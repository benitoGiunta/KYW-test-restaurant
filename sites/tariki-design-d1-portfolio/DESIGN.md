---
version: alpha
name: Tariki — la feuille de carte et la braise
description: Système du site vitrine de Tariki (Namur), cuisine levantine au feu de bois. Une feuille blanche tirée de la carte papier du soir, l'encre noire du logo, la braise comme seule couleur d'action.
colors:
  primary: "#A93A15"
  papier: "#FCFBF8"
  encre: "#12181B"
  encre-douce: "#4A5357"
  filet: "#D6D2CA"
  braise: "#A93A15"
  braise-appui: "#8C2F10"
  ocre-logo: "#D7AA66"
  sur-nuit: "#F6F1E8"
  sur-nuit-douce: "#C2BCB1"
typography:
  titre-1:
    fontFamily: Hanken Grotesk
    fontSize: 84px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.03em
  titre-2:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.02em
  titre-3:
    fontFamily: Hanken Grotesk
    fontSize: 25px
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: -0.01em
  corps:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  plat-nom:
    fontFamily: Hanken Grotesk
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.3
  prix:
    fontFamily: Hanken Grotesk
    fontSize: 19px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
  libelle:
    fontFamily: Hanken Grotesk
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
  arabe:
    fontFamily: Noto Naskh Arabic
    fontSize: 160px
    fontWeight: 600
    lineHeight: 1.1
rounded:
  aucun: 0px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  section: 120px
  section-mobile: 72px
  marge: 48px
  marge-mobile: 22px
  mesure: 62ch
motion:
  appui:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  survol:
    duration: 160ms
    timingFunction: ease
  page:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  braise-pose:
    duration: 1400ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  bouton-action:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.papier}"
    rounded: "{rounded.bouton}"
    padding: 16px
    height: 52px
  bouton-action-hover:
    backgroundColor: "{colors.braise-appui}"
    textColor: "{colors.papier}"
  lien:
    textColor: "{colors.braise}"
  page:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
  bande-nuit:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.sur-nuit}"
  texte-secondaire:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre-douce}"
  texte-secondaire-nuit:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.sur-nuit-douce}"
  filet-carte:
    backgroundColor: "{colors.filet}"
    height: 1px
  logo-flamme:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.ocre-logo}"
---

# Tariki — la feuille de carte et la braise

## Overview

**Objet directeur : la carte papier du soir** (`data/restaurants/tariki/photos/06-carte-soir-la-carte.jpg`). Une feuille blanche, le logo en haut à gauche (flamme ocre, calligraphie طريقي, « TARIKI » en noir), puis des rubriques séparées par un filet fin : nom du plat en gras à gauche, description au milieu, prix à droite. C'est l'objet le plus « Tariki » du dossier ; le site en reprend la grammaire au lieu d'inventer une ambiance « restaurant chic ».

Seconde matière : **la braise** (`01-braises.jpg`), la seule photo forte et propre au récit du feu. Elle porte l'accueil en fond perdu et donne la couleur d'action.

Direction en une phrase : une feuille de carte claire et nette, où la seule chaleur vient du feu (la photo) et d'un rouge de braise réservé à l'action.

Recherche (skill refero-design, sans MCP : références embarquées + matière du lieu). Verrou de référence :

- Référence principale : la carte papier du soir de Tariki (fond blanc, grotesque noire, filets, prix alignés à droite).
- À préserver : fond papier presque blanc, texte noir d'encre, filets fins entre rubriques, prix en colonne droite, logo réel en haut à gauche de la carte.
- Emprunt limité : la photo de braise en fond perdu pour l'accueil (site actuel : logo sur braises), la calligraphie طريقي du logo composée en grand pour la section « mon chemin ».
- Rôles : braise = action seulement (bouton, lien, état actif du sommaire) ; ocre = flamme du logo seulement ; encre = texte et unique fond sombre.
- Rejeté : crème + serif d'affichage + italique coloré, cartes à ombre, rangées de 3, numérotations, sur-titres en capitales partout, photos d'arcades (03-arcades.jpg : rendu qui n'est pas le restaurant), affiches de carte en image.

Registre de décisions :

| Décision | Source | Rôle préservé | Pourquoi |
|---|---|---|---|
| Fond papier #FCFBF8, pas crème | 06-carte-soir-la-carte.jpg (feuille blanche) | surface | la carte réelle est blanche, pas ivoire |
| Grotesque Hanken Grotesk partout | corps de texte de la carte papier (grotesque grasse pour les noms) | titres et corps | même voix que la carte ; pas de serif d'affichage « chic » |
| Logo réel (PNG recoloré sur nuit) | 04-logo-fond-noir.png | identité | règle 18 : vrai logo, aucun mot-symbole |
| Rouge braise #A93A15 | teinte des braises de 01-braises.jpg, assombrie pour AA | action | une couleur, un rôle |
| Ocre #D7AA66 | flamme du logo | logo seulement | jamais en texte sur papier (contraste 2:1) |
| Filet 1px #D6D2CA entre rubriques | filets de la carte papier | séparation de rubriques de carte et d'horaires | ornement rattaché à un objet réel |
| طريقي en Noto Naskh Arabic | calligraphie du logo | section « mon chemin » | le nom veut dire « mon chemin » (donnees.json) |

## Colors

- **Papier** (#FCFBF8) : fond de toutes les pages, tiré de la feuille de carte.
- **Encre** (#12181B) : texte, et unique fond sombre du site (bande du midi, héros). Jamais deux sections sombres consécutives.
- **Encre douce** (#4A5357) : descriptions de plats, texte secondaire (contraste 8:1 sur papier).
- **Filet** (#D6D2CA) : filets de rubrique, lignes d'horaires.
- **Braise** (#A93A15) : action uniquement (bouton « Réserver une table », liens, rubrique active du sommaire). Contraste 6,4:1 avec le papier.
- **Ocre du logo** (#D7AA66) : n'existe que dans le fichier du logo.
- **Sur nuit** (#F6F1E8) et **sur nuit douce** (#C2BCB1) : texte sur fond encre.

## Typography

Hanken Grotesk (variable 400–700, auto-hébergée, sous-ensembles latin et latin-ext pour « turşu ») pour tout : c'est la voix de la carte papier. Noto Naskh Arabic, sous-ensemble limité aux quatre lettres de طريقي, pour un seul mot.

Échelle : corps 18 px / 1,6 ; titre 3 à 25 px (1,39 × corps) ; titre 2 de 38 à 48 px (≥ 2 × corps) ; titre 1 de 46 à 84 px. Un seul niveau très gros par écran. Prix et heures en `tabular-nums`, `white-space: nowrap`. Libellés en capitales espacées : moins de 4 mots, au plus 2 par page. Titres en casse de phrase, `text-wrap: balance` ; paragraphes `text-wrap: pretty`, mesure 62ch.

## Layout

Grille 12 colonnes, marges 48 px (22 px sous 700 px), contenu max 1344 px. Sections : 120 px de marge verticale (72 px mobile). Trois formes de section, choisies par contenu :

1. **Fond perdu** : photo de braise sous le héros d'accueil ; bande encre du midi.
2. **Asymétrique** : titre sur 5 colonnes, liste de plats sur 6 colonnes décalées.
3. **Typographique** : طريقي en très grand et le trajet Syrie → Liban → Turquie → Grèce → Belgique composé en ligne.

Page carte : sommaire collant à gauche (desktop) ou barre défilante en haut avec fondu indicatif (mobile) ; chaque rubrique sur 2 colonnes nom-description-prix à 1440. Vides voulus : aucun bloc isolé au-delà de 50 % de vide latéral ; la colonne gauche de la carte est occupée par le sommaire.

Photos : trois ratios seulement, **16:9** (héros d'accueil et héros « chemin » sur desktop), **4:5** (feu de la bande du midi) et **1:2** (héros d'accueil sur mobile, plein écran). Traitement commun : `filter: saturate(.92) contrast(1.04)`, aucun voile au-delà de 40 %.

## Elevation & Depth

Aucune ombre. La profondeur vient de la photo et du contraste papier / encre. Le sommaire collant de la carte se détache par un fond papier opaque et un filet.

## Shapes

Angles droits. Rayon de 2 px sur le bouton d'action seulement. Aucun cadre, aucune carte.

## Motion & Micro-interaction

Peu de mouvement, chacun avec un but :

- **Appui** (retour) : bouton `scale(.97)` en 140 ms, courbe ease-out forte.
- **Survol** (retour) : épaisseur et couleur du soulignement des liens, 160 ms, seulement sur pointeur fin.
- **Page** (éviter un changement brutal) : transition de document en fondu, 220 ms, désactivée en mouvement réduit.
- **Braise qui se pose** (accueil, une fois) : la photo du héros passe de `scale(1.05)` à 1 en 1,4 s. Transformation seule, jamais d'opacité ; supprimée en mouvement réduit.
- **Sommaire** (état) : la rubrique visible passe en braise, sans animation.

Aucun contenu ne dépend d'une animation ou de JS pour être visible.

## Voice & Content Strategy

Français, phrases courtes, vouvoiement. Faits uniquement depuis `donnees.json`. Ce qui manque est omis. Aucune note de méthode. Une seule mention « Maquette KYW, certaines données sont illustratives », dans le pied de page KYW. Horaires détaillés seulement sur la page infos ; ailleurs une ligne de résumé. Aucune année en dur.

## Components

- **bouton-action** : fond braise, texte papier, 52 px de haut, un seul par écran.
- **ligne-plat** : nom gras / description encre douce / prix à droite en chiffres tabulaires, filet entre rubriques.
- **sommaire-carte** : liens d'ancre, `scroll-target-group: auto` avec repli IntersectionObserver.
- **appel-final** : dernier bloc de chaque page avant le pied de page : titre, bouton « Réserver une table », téléphone (sauf page infos), résumé d'horaires d'une ligne.

## Do's and Don'ts

Règles D1 (`rd/design-lot2/regles-d1.md`), recopiées avant de coder :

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
13. **Une photo, une fois, au bon endroit.** Une même photo apparaît au plus une fois par page (deux fois sur tout le site au maximum, jamais sur deux héros). Le sujet de la photo correspond au libellé ou à la section qui l'entoure.
14. **Pas d'image étrangère au lieu.** Pas de photo de banque d'images ni d'une photo qui « n'est pas du restaurant » en héros ou en carte. S'il manque une photo, on utilise un substitut graphique fort tiré du lieu (typogramme du nom, motif de l'enseigne, matière), jamais une icône SVG générique ni une page purement textuelle.
15. **Photos traitées comme un ensemble.** Chaque photo est recadrée sur son sujet, sans bandeau mince ni sujet flou ou coupé. Un traitement commun est noté dans le DESIGN.md et appliqué partout. On utilise 2 ou 3 ratios fixes, pas un ratio par image.
16. **Une hiérarchie qui crie une seule fois.** Rapport de taille ≥ 1,333 entre corps et H3, ≥ 2 entre corps et H2. Un seul niveau très gros par écran. Listes et chiffres restent sous la taille du H2.
17. **Rythme vertical maîtrisé.** Alterner pleine largeur, fond coloré et section aérée. Une seule couleur sombre de fond sur le site, jamais deux sections sombres consécutives.
18. **Le vrai logo, à la bonne taille.** On utilise le logo réel s'il est dans le dossier, à une taille lisible, sans pavé de fond. Pas de mot-symbole improvisé qui se fait passer pour un logo. Sans logo, le nom est composé dans la typo du site, sans faux pictogramme.
19. **Contenu visible sans animation.** Aucun contenu en `opacity: 0` initiale qui dépend de JS ou de `animation-timeline: view()`. L'état final est rendu en reduced-motion, à l'impression et en capture pleine page.
20. **Galerie sur une grille commune.** Pas d'escalier arbitraire : colonnes et écarts constants, ratios issus de la règle 15.
21. **Jamais d'image agrandie.** Une image n'est pas affichée au-delà de 1,2 × sa résolution native (viser ≥ 1,5 × la taille affichée pour la netteté). Sinon, on réduit le cadre ou on change de photo.
22. **Lisibilité du corps.** Corps ≥ 15 px (descriptions de plats et légendes comprises). Contraste AA (4,5:1) partout, texte secondaire compris.
23. **L'accueil résume, la carte détaille.** L'accueil montre au plus 3 à 5 plats signature avec un lien vers la carte. Il ne recopie pas la carte.
24. **Chiffres propres.** Chiffres tabulaires pour les prix et horaires. Plages horaires et prix en `white-space: nowrap`.
25. **Textes cohérents avec la date.** Pas de saison, d'événement ou de « nouveau » contredit par la date du jour ou par les données. Pas d'année en dur, sauf fait daté dans `donnees.json`.

Propres au lieu :

- Do : composer le logo réel ; ne jamais redessiner « TARIKI » en texte stylé.
- Do : n'utiliser que 01-braises.jpg, 02-feu-de-camp.jpg et le logo ; jamais 03-arcades.jpg ni les affiches de carte en image.
- Don't : employer l'ocre du logo en texte ou en fond décoratif.
- Don't : utiliser la braise ailleurs que sur l'action ou l'état actif.
