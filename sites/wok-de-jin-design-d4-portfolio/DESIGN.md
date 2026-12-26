---
name: Wok de Jin · Le bac jaune
description: Buffet asiatique à volonté à Jambes. Le site se lit comme le comptoir du buffet, bac jaune après bac jaune.
colors:
  primary: "#EDBA12"
  on-primary: "#1A1310"
  background: "#EEF0EF"
  on-background: "#1A1310"
  ink: "#17110E"
  on-ink: "#F6F4F1"
  housse: "#B8060B"
  on-housse: "#FFFFFF"
  steel: "#C9CDCB"
  muted: "#4A4440"
typography:
  display:
    fontFamily: Archivo
    fontSize: 240px
    fontWeight: "900"
    lineHeight: 0.84
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Archivo
    fontSize: 64px
    fontWeight: "800"
    lineHeight: 1
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Archivo
    fontSize: 30px
    fontWeight: "700"
    lineHeight: 1.15
  price-lg:
    fontFamily: Archivo
    fontSize: 60px
    fontWeight: "800"
    lineHeight: 1
  body-lg:
    fontFamily: Archivo
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 1.5
  body-md:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: "400"
    lineHeight: 1.55
  label-md:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: "700"
    lineHeight: 1.2
    letterSpacing: 0.06em
rounded:
  none: 0px
  bac: 10px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.bac}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.on-background}"
    textColor: "{colors.primary}"
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-background}"
  band-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  band-housse:
    backgroundColor: "{colors.housse}"
    textColor: "{colors.on-housse}"
  band-steel:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.on-background}"
  text-muted:
    backgroundColor: "{colors.background}"
    textColor: "{colors.muted}"
---

# Wok de Jin · DESIGN.md (D4)

## Overview

Wok de Jin est un buffet asiatique à volonté, avenue du Bourgmestre Jean Materne 219 à Jambes. Le site ne raconte pas une histoire de chef : il montre un comptoir plein et dit combien il coûte. L'objet directeur est **le bac jaune du buffet** (`photos/22-reveillon-sushis.jpg`, `photos/05-buffet-homards-huitres.jpg`) : des plateaux en plastique jaune vif, posés dans l'inox sous la vitre, remplis de saumon, de makis, de homards et d'huîtres. Le site se lit comme on longe le comptoir : un bac après l'autre, chacun plein, chacun avec son étiquette de prix.

### Implementation principles (website-art-direction)

- **Typography** : une seule famille, Archivo (Google Fonts, axe de largeur 62–125). Le nom en affiche en Archivo extra-condensée noire (wdth 62, wght 900), comme le lettrage d'une enseigne de comptoir. Les titres de section en condensée 800, le texte courant en largeur normale. Pas de serif, pas d'italique de mise en valeur.
- **Color** : jaune bac = action (boutons pleins, bande d'appel, prix sur fond sombre). Rouge housse = surface de la salle (bandeau « salle », pied du restaurant), jamais un bouton. Noir plafond = bande des tarifs. Inox clair = fond de lecture. Aucune autre couleur.
- **Spacing** : sections de 96 à 144 px. Les blocs de prix collent entre eux comme les bacs dans le comptoir (gouttière de 2 px d'inox).
- **Imagery** : nourriture en couleur pleine, cadrage serré sur le contenu du bac. La salle rouge seulement à partir du deuxième écran. Aucun visage (photos 10 et 11 écartées).
- **Hierarchy** : le nom crie une fois (accueil), puis les prix. Titres de section en phrases courtes.

## Direction artistique (website-art-direction)

### Cadre et limites des preuves
Pages : accueil, buffet et tarifs (la carte), réveillon, la maison (esprit), infos pratiques. Public : familles, groupes, anniversaires, gens du coin qui veulent manger beaucoup pour un prix fixe. Preuves : 22 photos du site actuel, captures du site actuel, logo rond. Manques : pas d'histoire, pas de chef nommé, pas de liste de plats chiffrée (buffet), pas d'avis publiés, pas de réseaux. Le site n'en parle pas.

### Audit (observations)
- Le site actuel : fond noir-bordeaux, rose corail, doré, caractères chinois décoratifs, une modale qui cache le haut de page, tarifs derrière des onglets.
- Les photos : trois familles. (a) Le comptoir du buffet, inox et bacs jaunes ou blancs, très coloré (04, 05, 07, 09, 22). (b) La salle : housses de chaises rouges, plafond noir, spots, nappes beige (12, 13, 14). (c) Les cuisiniers au wok et au teppanyaki (02, 03). Le logo : dragon blanc gravé dans un disque noir (16).
- Couleurs relevées (pixels moyens) : jaune des bacs `#E3B206`–`#EAC33B` (22), rouge des housses `#CD050B` (14), noir du plafond `#140B06` (14).

### Hypothèses
- Ce qui distingue un buffet à volonté, c'est l'abondance visible et le prix unique. Le visiteur veut voir le comptoir plein et lire les six prix sans onglet.
- Le rouge, le noir et l'or du site actuel sont ceux de n'importe quel restaurant chinois. Le jaune des bacs, lui, n'appartient qu'au comptoir.

### Trois directions
1. **Le bac jaune** (objet : les plateaux jaunes du comptoir, `22-reveillon-sushis.jpg`, `05-buffet-homards-huitres.jpg`). Concept : le site est le comptoir. Fond inox clair, sections posées comme des bacs, jaune pour tout ce qui se prend (appeler, réserver, prix), nourriture en grand et en couleur. Typo d'enseigne condensée. Risque : le jaune peut faire « fast-food » ; parade : le jaune ne sert qu'aux actions et aux prix, l'inox et le noir tiennent le reste.
2. **La housse rouge** (objet : les housses de chaises rouges plissées de la salle, `14-table-dressee.jpg`, `13-salle-large.jpg`). Concept : le site est la salle de fête, rouge velours, plafond noir, nappes beige. Risque : le trio rouge-noir-or est celui de tout restaurant chinois ; il pousse la salle vide au premier écran.
3. **Le sceau au dragon** (objet : le logo rond, `16-logo.png`). Concept : noir et blanc gravé, le dragon comme tampon, typographie de sceau. Risque : éteint la couleur de la nourriture, transforme le logo en ornement partout.

### Comparaison et choix
Critères : singularité (l'objet n'existe que chez ce restaurant ou dans ce type de lieu précis), faisabilité avec les photos (résolution, nourriture), lisibilité des tarifs.
- La housse rouge : **éliminée**, transposable à n'importe quel restaurant chinois, et contraire à la règle « nourriture d'abord ».
- Le sceau au dragon : **éliminée**, elle repose sur un logo et éteint la nourriture ; elle pourrait servir à n'importe quelle enseigne à logo gravé.
- **Le bac jaune : retenue.** Elle part de l'objet qui dit « buffet à volonté » et rend les prix lisibles d'un coup. Les meilleures photos (22 : 1600 px, 06 et 07 : 1440 px) sont des bacs pleins. Le rouge des housses reste, mais comme surface de la salle, au deuxième écran.

### Refero (exécution seulement, références embarquées, sans MCP)
Pas d'outil Refero en ligne dans cette session : lecture des références embarquées (`typography.md`, `color.md`, `anti-ai-slop.md`). Ce qui est repris pour l'exécution : une famille unique à axe de largeur pour éviter l'appariement serif/sans par défaut ; un accent unique par rôle ; pas de rangée de trois cartes ni de chiffres décoratifs ; textes d'action à verbe (« Appeler », « Réserver le réveillon »).

## Colors

Palette tirée du lieu (S2) :
- **Jaune bac** `#EDBA12` : pixels des bacs, `22-reveillon-sushis.jpg` (moyennes `#E3B206` et `#EAC33B`). Accent unique : bouton plein, bande d'appel, prix en grand sur noir.
- **Rouge housse** `#B8060B` : housses de chaises, `14-table-dressee.jpg` (moyenne `#CD050B`, assombri pour porter du blanc en AA). Fond plein du bandeau « salle » et du pied du restaurant.
- **Noir plafond** `#17110E` : plafond de la salle, `14-table-dressee.jpg` (`#140B06`). Bande des tarifs, en-tête.
- **Inox clair** `#EEF0EF` (L ≈ 94 %) : fond de lecture, reflet de l'inox du comptoir (`07`, `22`). Gris inox `#C9CDCB` pour les filets et la bande des comptoirs.
Contrastes : texte `#1A1310` sur jaune 10,9:1 ; jaune sur noir 11,2:1 ; blanc sur rouge 6,6:1 ; `#4A4440` sur inox 8,6:1.

## Typography (web-typography)

- Archivo variable (Google Fonts CDN, `display=swap`, axes wdth 62–125, wght 400–900), une seule requête.
- Corps 17 px (18 px sur la carte à 1440), interligne 1,55, mesure 60–70 caractères (`max-width: 34em`).
- Échelle : corps 17 → h3 24 (×1,41) → h2 44–64 (×2,6 à ×3,8) → h1 accueil ≥ 200 px à 1440 (nom en affiche), h1 intérieurs 64–96 px.
- Chiffres tabulaires (`tabular-nums`) et `white-space: nowrap` pour prix et heures.
- Capitales réservées aux libellés courts (navigation, étiquettes de bac), au plus deux sur-titres par page.

## Layout

Grille de 12 colonnes, marges 24 px (390) à 56 px (1440), largeur max 1328 px pour le texte ; les bandes pleines vont bord à bord.

## Elevation & Depth

Aucune ombre portée. La profondeur vient des aplats (inox / noir / rouge / jaune) qui se succèdent.

## Shapes

Rayon de 10 px seulement sur les boutons et les blocs de prix (le coin arrondi du bac en plastique). Photos à angles droits.

## Components

- Bouton plein jaune (icône téléphone pour l'appel), survol : passe au noir, texte jaune, 180 ms.
- Étiquette de bac : bloc de prix jaune ou noir, nom de la formule en capitales courtes, prix en Archivo 800.
- En-tête sticky noir : logo rond réel 40 px + nom « WOK DE JIN » en texte HTML, navigation, bouton Appeler.

## Direction photo (design-imagery-photography)

- **Sujet** : la nourriture dans son bac, de près ; puis la salle et les cuisiniers. Pas de visage de client (10, 11 écartées : visages identifiables).
- **Température** : chaude (lumière des vitrines). **Contraste** : élevé, couleurs franches. **Profondeur** : moyenne. **Composition** : diagonales du comptoir, sujet plein cadre.
- **Traitement commun** : aucun filtre de couleur sur les plats (S4). Seul réglage, appliqué partout : `filter: contrast(1.04) saturate(1.04)`, pour unifier les photos du comptoir et de la salle. Pas de vignettage, pas de flou, pas de voile sur les plats ; le texte n'est jamais posé sur une photo (panneau plein à côté).
- **Ratios** (3) : 4:3 (paysage : 02, 12, 13, 14, 17, 19, 21, 22), 1:1 (06, 07, 08, 15), 3:4 (portrait : 01, 03, 05, 04, 09, 20 recadrée).
- **Largeur d'affichage max = native / 1,2** : 22 → 1333 px ; 13, 14, 12 → 1706 ; 06, 07, 15 → 1200 ; 02, 01, 03 → 975 ; 17 → 1133 ; 21, 19 → 1333 ; 08 → 800 ; 05, 04, 09 → 600 ; 20 → 750.
- **Un héros par page** : accueil = 22 (bacs jaunes de saumon et de makis) ; buffet = 07 (le tapis de sushis) ; réveillon = 21 (cochon de lait, dinde) ; maison = 02 (cuisinier au wok, flamme) ; infos = 12 (salle aux chaises rouges). Aucune photo sur deux héros.
- **Affectation** : accueil → 22 (héros), 06, 05, 03, 01 (comptoirs), 13 (bandeau salle) ; buffet → 07 (héros), 08, 04, 09 ; réveillon → 21 (héros), 19, 20 ; maison → 02 (héros), 14, 17, 15 ; infos → 12. Une photo au plus une fois par page.
- **Substitut sans photo** : l'étiquette de bac jaune (bloc plein au coin arrondi) porte les prix ; pas d'icône générique.

## Outils D4

Retenus (6) :
- **O1 Nom en affiche** : « Wok de Jin » tient en 10 signes, court et sonore ; le lettrage condensé de comptoir porte la direction. h1 ≥ 85 % de la largeur à 1440, ≥ 90 % à 390.
- **O2 Héros photo (variante ≥ 55 % de largeur + panneau)** : la 22 fait 1600 px, trop peu pour un fond perdu à 1440 (×1,11 < ×1,2), assez pour 60 % de la largeur ; panneau noir, la couleur du fond de la photo (comptoir et vitre).
- **O6 Grille complète des tarifs** : six prix fixes réels (16,80 à 40,00 €) que le site actuel cache derrière des onglets ; grille 2 × 3 dès l'accueil, prix ≥ 48 px en jaune sur noir.
- **O8 Horaires en image** : deux services par jour et un jour fermé (mardi) ; grille jours × midi/soir, mardi en sombre, aujourd'hui allumé. Pas de statut « ouvert » : jours fériés et fermetures absents des données.
- **O11 Une section par espace** : salle rouge, îlot du buffet, salle de jeux, cuisine ouverte, tous photographiés (14, 17, 15, 02) ; page « la maison ».
- **O13 Variantes de la bande d'appel** : une phrase différente par page, le numéro 081 30 68 88 en chiffres d'affiche ≥ 64 px.

Écartés :
- **O3 Photo pleine largeur à mi-accueil** : aucune photo de plat assez large pour 100 vw (22 : 1600 px) ; la salle 13 sert au bandeau rouge à 58 % de largeur.
- **O4 Bandeau de chiffres réels** : les seuls chiffres réels sont les prix, déjà dans la grille O6 ; pas de note ni de distinction.
- **O5 Note et distinctions** : aucune note ni distinction dans donnees.json.
- **O7 Plats signatures en affiche** : buffet sans plat chiffré ; les comptoirs (sushis, fruits de mer, wok, desserts) sont montrés en bande photo, pas en liste d'affiche à prix.
- **O9 Contraste d'échelle des titres** : la direction est d'enseigne, pas éditoriale ; le seul très grand corps est le nom.
- **O10 Pages intérieures en côte à côte** : pas d'histoire à raconter ; la page maison prend O11.
- **O12 Index de carte enrichi** : carte courte (cinq rubriques), une barre de rubriques suffit.

## Plan de sections (section-layout-systems)

Accueil
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Héros | nom + promesse + action | affiche typographique + plaque photo 60 % avec panneau | inox / noir |
| Tarifs | comparaison 2 formules × 3 services | matrice de comparaison (étiquettes de bac) | noir |
| Comptoirs | catalogue de 4 stations | bande média (4 photos 3:4 + légende) | inox |
| Salle | émotion, lieu | double page asymétrique (photo 58 % + texte) | rouge housse |
| Réveillon | annonce datée | énoncé typographique | inox |
| Appel (S13, O13) | action | bande d'appel, numéro en affiche | jaune |
| Pied (S14) | infos | registre en colonnes + horaires 7 jours | rouge housse |

Buffet et tarifs (la carte) : en-tête h1 + photo (plaque) → barre de rubriques sticky → 5 rubriques dans **une seule grille ledger 2 colonnes** (nom, description, prix à droite) → appel jaune → pied.
Réveillon : h1 + détails en ledger + photo héros (plaque) → menu de fête en énoncé typographique → deux photos en diptyque 4:3 / 3:4 → appel jaune (réserver en ligne + téléphone) → pied.
La maison : h1 + chapeau + photo héros → quatre espaces (O11) en alternance gauche/droite, motifs « espace » × 4 justifiés par la comparaison des lieux, coupés au milieu par un énoncé typographique → appel jaune → pied.
Infos : h1 + adresse + téléphone (premier écran) → grille horaires jours × services (O8) → accès (registre) → appel jaune → pied.

Aucun motif trois fois de suite ; pas de rangée de cartes (la bande des comptoirs montre 4 stations réelles, la répétition est le contenu).

## Do's and Don'ts

### Socle D4 (S1–S17)
- S1 Titre du héros dominant : h1 accueil = « Wok de Jin », plus gros élément du premier écran, ≥ 88 px à 1440 (cible ~230 px), ≥ 80 % de la largeur à 390, paragraphe suivant ≤ 2 lignes. Rien de décoratif plus haut que lui au-dessus de la ligne de flottaison.
- S2 Palette tirée du lieu : jaune bac (22) en accent, rouge housse (14) en fond plein d'au moins un bandeau.
- S3 Fonds qui alternent : accueil inox → noir → inox → rouge → inox → jaune → rouge ; jaune en grande surface sur chaque page (bande d'appel) ; ≥ 2 sections claires.
- S4 Nourriture d'abord : premier écran de l'accueil = bacs de saumon et de makis (22) en couleur, cadre franc ; jamais de salle vide en image principale de l'accueil.
- S5 Bouton d'action principal plein : « Appeler » jaune avec icône téléphone, élément le plus saturé du premier écran.
- S6 En-tête sticky, nom en texte HTML capitales ≥ 13 px ; à 390 : une ligne ≤ 64 px, bouton Appeler hors du menu replié.
- S7 Premier écran mobile 390 × 844 : h1, bouton Appeler et photo bord à bord, rien de décoratif avant le h1.
- S8 Tous les prix de donnees.json affichés sur la ligne de leur formule (16,80 · 23,80 · 27,80 · 28,00 · 37,00 · 40,00 · 80 · acompte 20 · enfants 5).
- S9 Carte : une seule grille ledger 2 colonnes à ≥ 1024 px, description sur la ligne de chaque formule, police proportionnelle, même format pour toutes les rubriques.
- S10 Navigation de rubriques sticky (5 rubriques), rubrique en cours marquée par IntersectionObserver.
- S11 Accueil : les six formules nommées avec leur prix (grille des tarifs) + comptoirs nommés.
- S12 Horaires en grille de 7 jours sur la page infos et dans le pied, jour courant allumé en JS, mardi fermé visible.
- S13 Chaque page finit par la bande d'appel jaune, lien `tel:+3281306888` (et réservation du réveillon en ligne là où elle sert).
- S14 Pied du restaurant sur rouge housse : adresse + itinéraire, horaires 7 jours, téléphone, bouton Appeler, lien de réservation du réveillon, liens des pages ; pied KYW dessous, inchangé.
- S15 Pages intérieures : h1 dans les 500 premiers px à 1440 × 900.
- S16 Survols mesurables (fond, transform ou `::after`) en 150–300 ms, `@view-transition { navigation: auto; }`, tout neutralisé sous `prefers-reduced-motion`.
- S17 Titres de section en phrases propres au lieu (verbe, image concrète ou adresse au visiteur) ; pas d'étiquette seule, pas de triade, pas de « pas X, mais Y », rien d'inventé.

### Do
- Afficher les six prix d'un coup, sans onglet.
- Garder le jaune pour ce qui se prend : appeler, réserver, lire un prix.
- Montrer des bacs pleins.

### Don't
- Pas de caractères chinois décoratifs, pas de lanterne, pas de dragon en motif (le logo réel reste dans l'en-tête, à sa taille).
- Pas de crème, pas de serif d'affichage, pas d'italique coloré.
- Pas de numérotation 01/02, pas de compteurs, pas de rangée de trois cartes, pas de note inventée.
- Pas de « à confirmer », de source ou de note de méthode visible.
