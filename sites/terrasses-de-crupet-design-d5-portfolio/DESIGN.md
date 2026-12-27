---
version: alpha
name: Les Terrasses de Crupet · D5 « Le mur aux miroirs »
description: Site vitrine de la brasserie Les Terrasses de Crupet, construit sur les trois miroirs ronds rétroéclairés de la salle.
colors:
  papier-peint: "#2f4a3f"
  velours: "#16302d"
  clair: "#eef0ea"
  encre: "#16302d"
  encre-douce: "#4a5a55"
  sur-sombre: "#eef0ea"
  sur-sombre-doux: "#c9d2cb"
  cuivre: "#a8461f"
  sur-cuivre: "#fbf3ea"
  halo: "#f0c28a"
typography:
  affiche-xl:
    fontFamily: Jost
    fontSize: 120px
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: -0.02em
  affiche-l:
    fontFamily: Jost
    fontSize: 56px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.01em
  affiche-m:
    fontFamily: Jost
    fontSize: 30px
    fontWeight: 500
    lineHeight: 1.15
  lecture:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  lecture-forte:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.45
  etiquette:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.06em
rounded:
  none: 0px
  bouton: 999px
  miroir: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 120px
motion:
  survol:
    duration: 200ms
    timingFunction: ease
  entree:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  transition-page:
    duration: 520ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  bouton-principal:
    backgroundColor: "{colors.cuivre}"
    textColor: "{colors.sur-cuivre}"
    rounded: "{rounded.bouton}"
  miroir:
    rounded: "{rounded.miroir}"
    backgroundColor: "{colors.velours}"
  bandeau-papier-peint:
    backgroundColor: "{colors.papier-peint}"
    textColor: "{colors.sur-sombre}"
  banquette:
    backgroundColor: "{colors.velours}"
    textColor: "{colors.sur-sombre}"
---

# Les Terrasses de Crupet · D5 « Le mur aux miroirs »

## Overview

### Cadrage (website-art-direction, étape 1)
- Site : vitrine de 4 pages + 404 (accueil, carte, la maison, infos). Public : familles et groupes d'amis de la région namuroise qui cherchent une table à Crupet, le midi ou le soir, 7 jours sur 7.
- Décision : la direction visuelle, tirée d'un objet réel du lieu, et le système de composants qui en découle (R1).
- Contraintes : faits uniquement depuis `donnees.json` ; photos de 675 à 1 200 px de large (affichage maximal 450 à 800 px) ; aucune histoire, équipe, avis ni distinction connus.

### Preuves et limites (étape 2)
- Preuves : 22 photos + logo (`photos/`), captures du site actuel (`site-actuel/`), `dossier.md` (visuel seulement).
- Limites : pas d'histoire, d'année, de chef ni d'avis → la page « maison » parle des espaces et des produits nommés, rien d'autre. Pas de photo de la carbonnade ni du vol-au-vent → ces plats restent typographiques. Logo en 300 px seulement → on n'en garde que le médaillon, petit.

### Audit du site actuel (étape 3)
- Observations : one-page WordPress, héros photo de salle avec bulle verte, carte en flipbook PDF, Montserrat, vert profond + orange cuivré, logo médaillon « T » cuivré sur noir. Texte « Lorem ipsum » résiduel.
- Hypothèses : la couleur est juste (elle vient de la salle) mais rien du décor n'est devenu forme ; la carte en PDF empêche de lire les prix ; le médaillon rond et les miroirs ronds de la salle sont la seule forme récurrente du lieu.

### Trois directions, chacune sur un objet réel (étape 4)
1. **Le mur aux miroirs** — objet : les trois miroirs ronds rétroéclairés encastrés dans le papier peint vert à feuillage, au-dessus de la banquette de velours (`06-salle-banquette-miroirs.jpg`, `11-salle-miroirs-ronds.jpg`, `07-salle-banquette-fenetres.jpg`). Concept : *on regarde la brasserie dans ses miroirs.* Système : masque rond à halo chaud, frise de trois cercles, fond papier peint, banquette sombre qui passe devant les images. Risques : le cercle seul est banal ; il ne vaut que s'il garde le halo, le papier peint et la banquette ensemble, comme sur la photo.
2. **Le zellige hexagonal du bar** — objet : le comptoir habillé de carreaux hexagonaux vert sapin (`10-bar-carrelage-vert.jpg`). Système : grille hexagonale, alvéoles pour les rubriques. Risques : l'hexagone se transpose à n'importe quel bar à cocktails ; une seule photo le montre ; la carte en alvéoles est peu lisible.
3. **Le set de table en cuir ovale** — objet : les sets ovales en cuir brun posés sur le chêne (`04-terrasse-tables.jpg`, `12-tables-dressees-soir.jpg`, `20-chalet-hiver-table.jpg`). Système : ovales cuir pour les plats, fond chêne. Risques : brun sur bois = palette « bistrot » générique ; le set n'est jamais photographié en entier et seul.

### Comparaison et choix (étape 5, auto-sélection)
| Critère | Miroirs | Zellige | Set ovale |
|---|---|---|---|
| Singularité (propre à Crupet) | forte : trois miroirs rétroéclairés + papier peint + banquette, et le médaillon rond du logo y répond | moyenne | faible |
| Faisabilité avec les photos | 3 photos montrent l'objet entier, toutes les photos peuvent entrer dans un miroir | 1 photo | photos partielles |
| Lisibilité de la carte | carte en grille claire, le rond sert d'index | alvéoles peu lisibles | correcte |
| Devient un système (R1) | oui : masque, frise, fond, banquette, halo | grille seulement | cadre seulement |

**Choix : « Le mur aux miroirs ».** Les deux autres sont éliminées : le zellige et le set ovale resteraient valables pour un autre restaurant en changeant les textes. Refero (références embarquées, sans abonnement) a servi ensuite uniquement à l'exécution : focus visibles, dimensions d'images, marges d'ancre, cibles tactiles (`references/craft-details.md`).

**Concept en une phrase (R1)** : dans la salle des Terrasses de Crupet, trois miroirs ronds rétroéclairés au-dessus de la banquette verte reflètent la brasserie ; le site la montre dans ces miroirs.

### Implementation principles
- **Typographie** : voix d'affiche Jost 500 (géométrique, parente des capitales du logo réel sans le recopier), voix de lecture Source Serif 4 (texte, empattements). Titres en casse normale. Capitales seulement pour les étiquettes de moins de 4 mots.
- **Couleur** : papier peint vert (`06-salle-banquette-miroirs.jpg`), velours de banquette (`11-salle-miroirs-ronds.jpg`), mur clair (`10-bar-carrelage-vert.jpg`, plafond et murs blancs) ; un seul accent, le cuivre-orange des fauteuils (`09-tables-fauteuils-orange.jpg`) et du médaillon ; le halo chaud des miroirs n'est jamais une couleur de texte sur fond clair.
- **Espacement** : sections de 96 à 160 px ; la banquette chevauche les images de 40 à 80 px ; aucune colonne vide.
- **Imagerie** : les photos sont des reflets. Rondes quand elles jouent le miroir, rectangulaires 2:3 ou 3:2 quand elles documentent un espace.
- **Hiérarchie** : un seul très grand titre par page (le h1), un seul numéro de téléphone en très grand (page infos).

## Colors
- `papier-peint` #2f4a3f : fond du mur aux miroirs et des bandeaux d'appel. Relevé sur le papier peint à feuillage de `06-salle-banquette-miroirs.jpg`. Matière : motif de feuilles en SVG à 7 % + grain.
- `velours` #16302d : banquette, en-tête, pied. Relevé sur la banquette et le zellige (`11`, `10`).
- `clair` #eef0ea : sections de lecture (carte, plats). Mur et plafond blancs de la salle, teintés du vert du zellige.
- `cuivre` #a8461f : accent unique (boutons pleins, prix de la vedette, repère actif). Fauteuils orange de `09-tables-fauteuils-orange.jpg` assombris pour le contraste AA (5,37:1 avec `sur-cuivre`).
- `halo` #f0c28a : lumière des LED derrière les miroirs (`11-salle-miroirs-ronds.jpg`) ; anneau lumineux des miroirs et texte d'accent sur fond sombre (8,56:1 sur velours).
- Contrastes vérifiés : `clair`/`encre` 12,23:1 ; `sur-sombre`/`papier-peint` 8,42:1 ; `encre-douce`/`clair` 6,34:1.

## Typography
- Jost 500 (affiche), Source Serif 4 400 et 600 (lecture), woff2 auto-hébergés, sous-ensemble latin + français, 43,8 Ko au total, préchargés.
- Échelle à 5 niveaux : affiche-xl (h1, 88 à 128 px selon page, un seul par page), affiche-l (h2, 40 à 56 px), affiche-m (h3 et noms de rubrique, 26 à 30 px), lecture (17 à 19 px), étiquette (15 px). Aucun texte de contenu sous 15 px.
- Le grand corps du h1 varie d'une page à l'autre (accueil 128 px, carte 104 px, maison 96 px, infos 96 px avec le téléphone en 112 px sur cette seule page : le téléphone devient le h1 visuel de la page infos, le h1 restant « Venir à Crupet » au-dessus en 88 px).
- Chiffres tabulaires et `white-space: nowrap` pour prix et heures. Un prix est toujours en corps lecture-forte, jamais plus grand que le nom du plat.

## Layout
- Conteneur 1 320 px, marges latérales 24 px (390) à 60 px (1440).
- Accueil : scène pleine page « mur aux miroirs », puis alternance clair → velours → clair → papier peint.
- Plan de sections : voir plus bas.

## Elevation & Depth
Aucune ombre de carte. La profondeur vient de deux choses : le halo des miroirs (`box-shadow` chaud diffus) et la banquette qui passe devant les images.

## Shapes
Le cercle (miroir, médaillon, repère) et le rectangle droit (photos d'espaces). Pas de coins arrondis intermédiaires, pas de cartes. Boutons en pilule.

## Motion & Micro-interaction
- Entrée : les trois miroirs s'allument l'un après l'autre (halo 0 → 1, image 1,18 → 1,08, décalage 140 ms), puis le titre monte de 16 px. 700 ms, `cubic-bezier(0.23, 1, 0.32, 1)`. CSS seul, état final par défaut.
- Révélation au défilement : le reflet de chaque miroir s'éclaire et se resserre (échelle 1,22 → 1,08, luminosité 0,6 → 1) avec `animation-timeline: view()`, sous `@supports`, jamais à partir d'une image invisible.
- Interaction signature : sur l'accueil, le reflet bouge dans les miroirs quand le pointeur se déplace (décalage inverse de 10 px au plus), comme un vrai miroir quand on passe devant. Pointeur fin seulement.
- Transition de page : `@view-transition { navigation: auto }`, éléments partagés `titre` (h1), `tete` (miroir de la carte ↔ photo de la maison) et `medaillon` ; en-tête fixe pendant la transition ; groupes 520 ms, fondus séquencés (sortie 180–200 ms, entrée ensuite) pour éviter toute superposition illisible.
- Survols : liens → couleur + épaisseur et décalage du soulignement ; boutons → fond + translation ; navigation → couleur + repère rond qui s'allume (scale).
- `prefers-reduced-motion: reduce` : plus d'entrée, plus de reflet mobile, plus de révélation, transition de page en fondu court.

## Voice & Content Strategy
Phrases courtes, concrètes, tirées de `donnees.json`. Aucun « à confirmer », aucune source, aucun chiffre inventé. Ce qui manque est omis.

## Components
Composants du système de l'objet (R1) :
1. **Miroir** (`Miroir.astro`) : image ronde dans un anneau de halo chaud, posée sur papier peint ou velours. Accueil (3 miroirs du héros + miroir du plat), carte (miroir d'ouverture et miroirs des signatures), maison (miroir du bar), infos (miroir de la vue du village), 404 (miroir vide).
2. **Frise des trois miroirs** (`Frise.astro`) : trois cercles alignés, le premier allumé ; sert de séparateur entre sections et d'indice de défilement du carrousel des espaces. Toutes les pages.
3. **Papier peint** (classe `.papier-peint`) : fond vert à motif de feuilles (SVG) + grain. Scène d'accueil, bandeaux d'appel de fin de page sur toutes les pages, 404.
4. **Banquette** (classe `.banquette`) : bande velours à bord supérieur arrondi qui passe devant les images (chevauchement de 40 à 150 px). Héros de l'accueil, ouverture de la carte, pied du restaurant sur toutes les pages.
6. **Halo** : lumière chaude des LED derrière les miroirs, dessinée en dégradé radial (pas d'ombre portée), anneau de 2 px au bord du miroir.
5. **Repère rond** : petit cercle cuivre qui s'allume pour l'élément courant (navigation, index de la carte).

## Do's and Don'ts

### Socle D5 (R1–R20)
- **R1** Do : le mur aux miroirs produit 5 composants (ci-dessus) visibles sur chaque page. Don't : un rond décoratif qui ne serait ni miroir, ni médaillon, ni repère.
- **R2** Do : ouverture propre à chaque page (scène pleine page / grille de lecture avec index / côte à côte + carrousel / plaque du téléphone) ; au plus 2 sections photo/texte par page, jamais 2 de suite. Don't : la charpente « nom géant + moitié photo → liste à filets → photo/texte → numéro géant → pied en colonnes ».
- **R3** Do : à 1440×900 l'accueil est plein (miroirs + banquette + titre) ; titre et images se chevauchent. Don't : colonne vide de plus de 200 px.
- **R4** Do : h1 de l'accueil = « Les Terrasses de Crupet » en 128 px, élément le plus gros du premier écran. Don't : copier le logo.
- **R5** Do : photos classées (table ci-dessous), la meilleure au plus grand emplacement, affichage ≤ largeur source / 1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, une même photo en héros sur deux pages.
- **R6** Do : premier écran de l'accueil = la salle (fauteuils orange) et deux plats en couleur dans les miroirs. Don't : objet vide ou photo floue en grand.
- **R7** Do : stratégie sans photo = système typographique (carbonnade, vol-au-vent, rubriques sans photo). Don't : icône SVG agrandie en héros ; plus de 6 pictos du même gabarit (le site n'en a qu'un : la flèche des liens externes).
- **R8** Do : Jost + Source Serif 4, contenu ≥ 15 px, AA, 5 niveaux, un effet > 100 px par page, différent d'une page à l'autre. Don't : prix plus grand que le nom du plat.
- **R9** Do : 3 fonds (papier peint, velours, clair) + 1 accent (cuivre), matière papier peint + grain, changements de section dessinés (banquette arrondie, chevauchements). Don't : filet systématique entre sections.
- **R10** Do : entrée, révélation, reflet mobile, transition avec élément partagé, survols à 2 propriétés partout (pied compris, pied KYW exclu car intouchable). Don't : animation sans `prefers-reduced-motion`.
- **R11** Do : la carte compte 43 lignes → grille régulière à 2 colonnes, navigation collante qui suit la lecture, 3 niveaux (vedette carbonnade, signatures avec photo, reste), rubriques insécables. Don't : `column-count` sur la carte, « prix sur place » répété.
- **R12** Do : chaque prix de `donnees.json` sur la ligne de son plat (43 prix de plats, plus les 3 menus de fêtes). Don't : prix masqué par la décoration.
- **R13** Do : l'accueil nomme 4 plats avec prix (carbonnade, vol-au-vent, os à moelle et tartare, fondus d'abbaye). Don't : rubriques seules.
- **R14** Do : les menus de fêtes à emporter ont deux états selon la date de build (commande ouverte / close). Don't : afficher une offre dont la date de commande est passée.
- **R15** Do : horaires identiques 7 j/7 → une phrase (« Tous les jours, de 12 h à 14 h et de 18 h à 22 h ») sur la page infos, une ligne dans le pied ; format fr-BE. Don't : tableau de 7 lignes identiques, pastille « aujourd'hui ».
- **R16** Do : bouton principal plein cuivre « Réserver une table » (Zenchef, lien externe signalé ↗) ; téléphone en très grand une seule fois (page infos) ; chaque page finit par un appel propre ; en-tête sticky avec le médaillon réel + nom en HTML ; Instagram et Facebook en avant ; pied complet au-dessus du pied KYW. Don't : deux boutons pleins dans le même écran.
- **R17** Do : héros mobile composé à part (un miroir entier + deux miroirs coupés par les bords), `object-position` explicite, marque + image + CTA dans 390×844. Don't : titre coupé au pli.
- **R18** Do : h1 des pages intérieures dans les 500 premiers pixels.
- **R19** Do : og:* complet (og.jpg 1200×630 composé), favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices woff2 ≤ 60 Ko préchargées, images AVIF/WebP. Le build échoue sinon (`controle-livraison.mjs`). Don't : CSS Google Fonts externe. Pas d'Event JSON-LD : l'offre de fêtes n'a pas d'année sûre.
- **R20** Do : relecture des captures 1440 et 390 composant par composant, deux tours au plus.

### Garde-fous hérités
- Don't : crème + serif d'affichage + mot en italique coloré ; sur-titres en capitales en série ; numérotation 01/02 ; rangées de 3 cartes ; chiffres décoratifs.
- Don't : « à confirmer », « source », « non vérifié » visibles.

## Direction photo (design-imagery-photography)
- DA : sujet = la salle et les assiettes, température chaude (tungstène, LED), contraste moyen, profondeur moyenne, peu de présence humaine (mains au service).
- Ratios : 1:1 (miroirs, rond), 2:3 (espaces verticaux), 3:2 (espaces horizontaux). Aucun autre.
- Traitement commun : légère chaleur (`filter: saturate(1.04) contrast(1.03)`), grain 4 % au-dessus des images rondes ; aucune désaturation des plats.
- Un héros par page : accueil = triptyque des miroirs (une seule composition), carte = miroir du pavé servi (14), maison = salle aux miroirs (11), infos = vue du village (02).

### Classement par qualité (R5) et affectation
| Rang | Photo | Largeur | Affichage max (/1,5) | Emplacement |
|---|---|---|---|---|
| 1 | 06-salle-banquette-miroirs | 752 | 501 | Accueil, section « La salle » (plus grand rectangle du site, 500 px) : l'objet directeur entier |
| 2 | 09-tables-fauteuils-orange | 1200 | 800 | Accueil, miroir central du héros (lieu) |
| 3 | 13-plat-tartare | 1200 | 800 | Accueil, miroir gauche du héros (produit) ; carte, signature « os à moelle et tartare » |
| 4 | 11-salle-miroirs-ronds | 675 | 450 | Maison, héros côte à côte (450 px) |
| 5 | 15-plateau-fondue | 1200 | 800 | Accueil, miroir droit du héros (produit) |
| 6 | 14-plat-viande-service-table | 800 | 533 | Carte, miroir d'ouverture |
| 7 | 10-bar-carrelage-vert | 675 | 450 | Maison, carrousel « le bar » |
| 8 | 17-cocktails-shaker | 675 | 450 | Carte, signature cocktails |
| 9 | 02-facade-vue-drone | 1200 | 800 | Infos, miroir d'accès (village) |
| 10 | 04-terrasse-tables | 798 | 532 | Maison, carrousel « la terrasse » |
| 11 | 20-chalet-hiver-table | 800 | 533 | Maison, carrousel « le chalet d'hiver » |
| 12 | 21-service-vin-table | 675 | 450 | Accueil, miroir du plat (service à table) |
| 13 | 07-salle-banquette-fenetres | 1200 | 800 | Maison, carrousel « la salle » |
| 14 | 18-cocktail-orange-table | 1200 | 800 | Écartée : cocktail non identifiable sur la carte, doublon d'ambiance avec 17 |
| 15 | 01-facade-ete | 798 | 532 | Écartée : grand-angle déformé, ciel saturé |
| 16 | 16-fondue-table | 675 | 450 | Photo amateur sombre : petit format (miroir de 260 px) sur la page maison, registre des noms |
| — | 05, 08, 12, 19, 22, 03 | — | — | Écartées : doublons de salle (05, 08), photo de nuit bruitée (12), burger dont la recette n'est pas sûre (19), menu fermé (22), enseigne en contre-plongée (03) |

### Stratégie sans photo (R7)
Le lieu a des photos ; seuls certains plats n'en ont pas. Stratégie : **système typographique fort** (Jost en grand corps pour les plats sans photo, dans la liste d'affiche de l'accueil). Aucune illustration.

## Outils D5
| Outil | Décision | Raison |
|---|---|---|
| O7 Plats signatures en affiche | **retenu** | 4 plats réels avec prix (carbonnade, vol-au-vent de Mamy, os à moelle et tartare, fondus d'abbaye) : liste d'affiche à côté d'un miroir, R13. |
| O10 Pages intérieures en côte à côte | **retenu** | Page maison : h1 à gauche, `11-salle-miroirs-ronds.jpg` à droite (l'objet directeur). |
| O11 Une section par espace | **retenu, adapté** | 4 espaces photographiés (salle, bar, terrasse, chalet d'hiver) : un carrousel horizontal au lieu de 4 sections alternées, pour tenir R2 (pas de zigzag photo/texte). |
| O12 Index de carte enrichi | **retenu** | 9 rubriques : index collant, repère rond (miroir allumé) sur la rubrique en cours. |
| O1 Nom en affiche | écarté | Le nom est long (24 signes) : bord à bord il casserait la scène des miroirs. |
| O2 Héros photo à fond perdu | écarté | Photos de 1 200 px au plus : affichage ≤ 800 px (R5). |
| O3 Photo pleine largeur | écarté | Même raison de résolution. |
| O4 Bandeau de chiffres | écarté | Aucun chiffre réel (note, année, distinction) dans `donnees.json`. |
| O5 Note et distinctions | écarté | Aucune note ni distinction. |
| O6 Grille des tarifs | écarté | Pas de formule permanente ; les menus de fêtes sont datés (R14). |
| O8 Horaires en image | écarté | Horaires identiques 7 j/7 : une phrase suffit (R15). |
| O9 Contraste d'échelle des titres | écarté | R8 limite l'effet > 100 px à une fois par page, déjà pris par le h1. |

## Plan de sections (section-layout-systems)
| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Le mur aux miroirs | émotion + identité | **scène pleine page** (papier peint, 3 miroirs, banquette devant, h1, CTA) |
| Accueil | Quatre assiettes de la maison | liste courte de plats + 1 photo | **liste d'affiche + miroir** (O7) |
| Accueil | La salle aux trois miroirs | récit d'espace | **spread éditorial** (photo 06 entière + texte, asymétrique) |
| Accueil | Fin : une table sous les miroirs | appel | **bandeau papier peint** (CTA + Instagram) |
| Carte | Ouverture | titre + 1 plat | **titre + miroir chevauché par la banquette** |
| Carte | Signatures | 3 plats avec photo | **rangée de miroirs** (3 items répétés de même nature) |
| Carte | La carte complète | catalogue 43 lignes | **grille régulière 2 col. + index collant** (O12) — forme exclusive |
| Carte | Menus de fêtes (état daté) | information datée | **ligne d'état** |
| Carte | Fin | appel | **bandeau papier peint** |
| Maison | Ouverture | titre + photo | **côte à côte** (O10) |
| Maison | Les espaces | 4 espaces | **carrousel horizontal + frise** (O11 adapté) — forme exclusive |
| Maison | Ce qui arrive sur la table | produits nommés | **registre (ledger)** |
| Maison | Fin | appel | **bandeau papier peint** |
| Infos | Ouverture | adresse, horaires, téléphone | **plaque du téléphone** (numéro en très grand, une fois sur le site) — forme exclusive |
| Infos | Venir | accès | **miroir de la vue du village + adresse** |
| Infos | Écrire, réserver, suivre | canaux | **registre** |
| Infos | Fin | appel | **bandeau papier peint** |

Aucun motif trois fois de suite. Photo/texte : accueil 1 (spread), maison 1 (côte à côte), infos 1 (miroir + adresse).
