---
version: alpha
name: Le Brunchist, la table vue du dessus
description: Site vitrine du café-brunch Le Brunchist, Place d'Armes 8 à Namur. Aucune photo disponible ; le lieu est rendu par la typographie et par les objets de la table dessinés à plat, vus du dessus.
colors:
  primary: "#241712"
  on-primary: "#F7F8F6"
  neutral: "#F7F8F6"
  on-neutral: "#241712"
  muted: "#5E4D44"
  yolk: "#F5B82E"
  on-yolk: "#241712"
  avocado: "#DFE6C9"
  on-avocado: "#241712"
  focus: "#241712"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontSize: 11rem
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.035em
    fontVariation: "'wdth' 80, 'opsz' 96"
  h2:
    fontFamily: Bricolage Grotesque
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
    fontVariation: "'wdth' 85, 'opsz' 72"
  h3:
    fontFamily: Bricolage Grotesque
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  statement:
    fontFamily: Bricolage Grotesque
    fontSize: 2.75rem
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.015em
  body-md:
    fontFamily: Instrument Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.45
  label:
    fontFamily: Instrument Sans
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  sm: 6px
  full: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  section: 144px
  gutter: 24px
  margin: 64px
motion:
  press:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  hover:
    duration: 180ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 18px 28px
  band-yolk:
    backgroundColor: "{colors.yolk}"
    textColor: "{colors.on-yolk}"
  band-avocado:
    backgroundColor: "{colors.avocado}"
    textColor: "{colors.on-avocado}"
  band-espresso:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-neutral}"
  text-secondary:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.muted}"
  focus-ring:
    textColor: "{colors.focus}"
---

# Le Brunchist : la table vue du dessus

## Overview

Le Brunchist est un café-brunch et café de spécialité du centre de Namur (Place d'Armes 8), ouvert en 2022 par Mélisande et Arnaud, qui revendique le local et le fait maison. Le dossier ne contient **aucune photo, aucun logo, aucune carte chiffrée**. Le parti pris : **la table de brunch vue du dessus**, dessinée à plat comme une affiche, avec des aplats francs. L'assiette (un grand disque de porcelaine), le jaune d'œuf des eggs benedict, la tasse de café de spécialité, le bol de granola, le verre de jus frais : ce sont les seuls ornements du site, et chacun est un objet réel du brunch.

Le nom est composé en très grand dans une grotesque à caractère (Bricolage Grotesque, étroite et grasse), sans pictogramme ni faux logo. Le ton est celui d'une enseigne de quartier, chaleureuse et directe, pas celui d'un restaurant chic.

**Direction (méthode Refero, sans MCP : références embarquées et règles de métier).** Référence dominante : l'affiche graphique suisse et les sites de marques alimentaires en aplats (grandes formes géométriques, deux ou trois couleurs pleines, grotesque grasse). Détails empruntés : la discipline d'accent d'un site éditorial (une seule couleur d'action) et la page « menu » des cafés de quartier (liste courte, gros noms de plats, pas de descriptions inventées). Rejeté : crème + serif + mot en italique coloré, cartes à ombre, rangées de 3, sur-titres en capitales espacées, mode sombre par défaut.

Reference lock :
- Préserver : aplats pleins sans dégradé ni ombre ; grotesque grasse étroite pour le nom et les titres ; objets de table vus du dessus comme seule imagerie ; une seule couleur d'action (espresso).
- Rejeter : photo de banque, icône générique, illustration détaillée « faite main » simulée, crème + serif.
- Média : SVG dessinés à la main dans le code, formes géométriques simples (cercles, ellipses, demi-disques), jamais de texture bitmap.

## Colors

La palette vient des objets du brunch, pas du réflexe « restaurant chic ».

- **Espresso (#241712)** : le café de spécialité. Encre de tout le texte, et **seule couleur d'action** (bouton d'appel). Sert aussi de fond pour une seule section sombre par page au plus.
- **Porcelaine (#F7F8F6)** : le blanc froid de l'assiette, légèrement verdi ; ce n'est pas un crème. Fond par défaut.
- **Jaune d'œuf (#F5B82E)** : le jaune des eggs benedict. Couleur de **surface** (bande pleine largeur du héros, bande presse) et du jaune dessiné dans l'assiette ; jamais un accent de texte ni de bouton. Le texte posé dessus est toujours espresso (9,8:1).
- **Avocat (#DFE6C9)** : la chair de l'avocat du toast. Seconde surface claire, pour alterner le rythme.
- **Brun secondaire (#5E4D44)** : texte secondaire, uniquement sur porcelaine ou avocat (7,5:1 et 6,2:1). Jamais sur jaune (4,49:1, refusé).

Justification règle 2 : le fond n'est pas crème (porcelaine froide) et l'affichage n'est pas un serif ; la règle « crème + serif » ne s'applique donc pas. Aucun mot en italique coloré dans aucun titre.

## Typography

Système à deux familles, auto-hébergées (woff2, sous-ensemble latin, 161 Ko au total) :

- **Bricolage Grotesque** (variable : graisse, chasse, taille optique) pour le nom, les titres et les phrases d'affirmation. Chasse réduite (`wdth` 80 à 85) aux grandes tailles pour tenir le nom sur deux lignes, taille optique haute.
- **Instrument Sans** pour le corps, les libellés et les horaires (chiffres tabulaires, `tnum`).

Échelle (règle 16) : corps 17 px ; H3 24 à 28 px (rapport ≥ 1,41) ; H2 36 à 56 px (rapport ≥ 2,1) ; nom en héros 72 à 176 px, un seul par écran. Tailles fluides en `clamp()` avec minimum et maximum en `rem` (maximum ≤ 2,5 × minimum, pour le zoom à 200 %). Corps et légendes jamais sous 15 px. Mesure des paragraphes ≤ 62 caractères. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

Capitales : aucune capitale espacée en sur-titre ; libellés courts en casse normale, en graisse 600. Italique : aucun italique de mise en valeur.

## Layout

Grille de 12 colonnes, gouttière 24 px, marge latérale de 20 px (390) à 64 px (1440), contenu plafonné à 1320 px. Sections de 96 à 144 px de marge verticale. Rythme : bande jaune pleine largeur (héros), section porcelaine aérée, section avocat, une seule section espresso par page, jamais deux sombres consécutives ; le pied de page KYW est clair.

Navigation : marque + trois liens (Carte, Histoire, Infos) sur une seule ligne, dimensionnée pour tenir dès 320 px ; pas de menu replié, donc rien n'est jamais tronqué.

**Intentions de vide (règle 11)**, seuls vides latéraux > 300 px permis :
1. Accueil, section « affirmation » : la phrase commence en colonne 3 et laisse les colonnes 1-2 vides à 1440 ; c'est un retrait d'affiche voulu qui décale la lecture par rapport au héros.
2. Accueil et histoire, section finale d'appel : le bloc d'appel occupe les colonnes 1 à 7 ; les colonnes 9 à 12 portent la tasse dessinée (pas de vide nu).
3. Histoire, « Local. Fait maison. » : deux mots en quinconce (le second en colonne 6), alignés sur une même ligne de base de grille ; le vide autour fait partie de la composition typographique.
Toute autre colonne vide de plus de 25 % est un défaut.
4. Accueil, héros : sous le texte d'introduction (colonnes 1-4), le vide fait face à l'assiette (colonnes 5-12) ; c'est la marge de l'affiche, pas une colonne vide.

Exception de rembourrage assumée (règle 11) : les héros jaunes (accueil, histoire) ont 40 à 48 px de marge haute, parce que l'en-tête de 72 px est de la même couleur et forme avec eux une seule bande ; l'espace réel entre le haut de la bande et le contenu dépasse 96 px.

## Elevation & Depth

Aucune ombre, aucune carte. La profondeur vient de la superposition d'aplats (assiette sur nappe jaune, jaune d'œuf sur blanc d'œuf). Seules exceptions : l'anneau de focus (2 px, décalé de 3 px).

## Shapes

Les formes viennent des objets : disques (assiette, tasse, jaune d'œuf, verre), demi-disque (bol vu de profil dans le sommaire), ellipse (blanc d'œuf). Le seul bouton est une pilule (rappel du bord de l'assiette) ; pas de paire pilule pleine + pilule contour. Pas de cadres ni de filets décoratifs ; les seuls traits sont les soulignements de liens.

**Ornements et objet du lieu (règle 5)** :
| Ornement | Objet réel | Où |
|---|---|---|
| Grand disque porcelaine avec ellipse blanche et disque jaune | L'assiette d'eggs benedict | Héros de l'accueil |
| Disque espresso dans un anneau porcelaine, avec anse | La tasse de café de spécialité | Héros accueil, sommaire carte, appel final, histoire (deux tasses : le couple) |
| Bol (disque avec grains) | Le bol de granola maison | Accueil (section plats), sommaire carte |
| Verre (disque avec rondelle) | Le verre de jus frais | Sommaire carte |
| Assiette-horloge : assiette dont le jaune couvre la demi-journée 9 h 30 – 15 h 30 | L'assiette + les horaires réels | Page infos |
Aucun autre ornement : ni numérotation, ni puces illustrées, ni points décoratifs, ni compteurs.

**Images (règles 13, 14, 15, 20, 21)** : aucune photo n'existe dans le dossier ; aucune image bitmap n'est utilisée hors du logo KYW. Substitut graphique choisi faute de photo : les objets de table vus du dessus en SVG (ci-dessus), plus le typogramme du nom. Ratios des dessins : 1:1 (assiettes, objets) et 4:3 (composition du héros). Pas de traitement photo à définir. Les dessins utilisent, en plus des jetons, quelques teintes dérivées par `color-mix()` (ombre de porcelaine, pain grillé, crema, jus, avocat foncé), réservées aux dessins.

## Motion & Micro-interaction

Méthode Emil Kowalski : on n'anime que ce qui répond à l'utilisateur. Bouton : `scale(0.97)` à l'appui en 140 ms (ease-out fort) ; liens : changement d'épaisseur de soulignement en 180 ms. Aucune animation d'entrée, aucun contenu à `opacity: 0`, aucune animation liée au défilement. En `prefers-reduced-motion: reduce`, les transitions sont supprimées. La ligne « aujourd'hui » de la page infos est une amélioration progressive : le texte statique des horaires reste lisible sans JS.

## Voice & Content Strategy

Faits uniquement tirés de `donnees.json`. Pas de prix (formule unique : « Prix et carte du jour affichés sur place », sur la carte), pas de note, pas d'avis, pas de réservation en ligne : l'action est d'appeler le +32 474 06 92 27. Années seulement quand elles sont datées dans les données (2022, dates des articles). Aucune trace de méthode (« à confirmer », « source »…). Tutoiement exclu, vouvoiement léger, phrases courtes.

## Components

- **Bouton d'appel** (`button-primary`) : espresso plein, texte porcelaine, pilule ; un seul par écran ; libellé « Appeler le +32 474 06 92 27 ».
- **Lien texte** : souligné 1 px, 2 px au survol ; sert aux actions secondaires (itinéraire, Instagram, Facebook, carte).
- **Tableau des horaires** : `<table>` sémantique, chiffres tabulaires, plages en `nowrap` ; présent uniquement sur la page infos.
- **Sommaire de la carte** : trois objets dessinés avec leur libellé, liens d'ancrage, collant à 1440.

## Do's and Don'ts

Les 25 règles D1, à tenir sur chaque page :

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

Propres à ce site :
- Do : faire porter l'émotion par les aplats et le nom en grand ; garder le jaune pour les surfaces et le jaune d'œuf.
- Don't : mettre du texte brun secondaire sur le jaune ; ajouter un deuxième bouton plein dans un même écran ; dessiner un objet qui n'est pas sur une table de brunch.
