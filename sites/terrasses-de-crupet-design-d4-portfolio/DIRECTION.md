# D4 · Les Terrasses de Crupet : direction, photo, plan de sections

Harnais D4 = D3 (website-art-direction → design-imagery-photography → DESIGN.md + web-typography → section-layout-systems → MWG → Emil) + socle et boîte à outils de `rd/design-lot2/d4.md`. Construit à l'aveugle (aucun site existant de ce restaurant lu).

## 1. Direction artistique (website-art-direction)

### Cadre
- Site : brasserie familiale, Rue Basse 13 à Crupet. 4 pages : accueil, carte, la maison (esprit), infos.
- Public : familles et tablées d'amis du coin, promeneurs de la vallée du Crupet, clients qui veulent réserver vite ou lire la carte avant de venir.
- Décision : le parti pris visuel. Critères écrits : (a) singularité, la direction ne sert à aucun autre restaurant ; (b) faisabilité avec les photos du dossier (largeur native 675 à 1200 px) ; (c) lisibilité de la carte (48 références, 10 rubriques).
- Le choix est fait par l'agent (étape « stop for approval » remplacée par ce choix motivé).

### Preuves et limites
- Faits : `donnees.json` seul. Matière visuelle : `photos/` (22 + logo), `site-actuel/` (captures), `dossier.md`.
- Limites : aucune photo assez large pour un fond perdu à 1440 (max 1200 px natifs, soit 1000 px affichés au plus). Pas d'histoire, pas d'équipe, pas d'avis, pas de note : rien de cela n'apparaît. Logo en 300 px seulement.

### Audit
Observations
- La salle (06, 07, 11) : banquette en velours vert sapin, papier peint feuillage vert-bleu, miroirs ronds rétroéclairés, fauteuils en velours cuivre-orangé, tables en chêne clair, sets ovales en cuir.
- Le bar (10) : comptoir habillé de **carreaux hexagonaux émaillés vert canard**, mur et meuble verts, médaillon « T » lumineux au mur.
- L'entrée (03) : lettres « LES TERRASSES de Crupet » rétroéclairées sur pierre, appliques rondes en cuivre.
- Le logo (00) : médaillon cuivre « T », capitales fines géométriques et script.
- Les plats (13, 14, 19) : assiettes émaillées bleu-vert à bord brun, viande et légumes très saturés, fond sombre.
- Site actuel : bulle verte, Montserrat, carte en PDF illisible.

Hypothèses de design
- Le vert du carrelage et le cuivre des fauteuils sont les deux couleurs qu'un client reconnaît en entrant : ce sont la marque, pas un choix d'agence.
- Les assiettes émaillées vertes font le lien entre la cuisine et la salle : la nourriture se pose naturellement sur le vert.
- Une carte lisible en HTML est le premier service rendu (le PDF actuel ne se lit pas).

### Trois directions, chacune sur un objet réel

1. **« Le comptoir vert »** — objet : le comptoir en carreaux hexagonaux émaillés vert canard (`10-bar-carrelage-vert.jpg`), avec le velours cuivre des fauteuils (`09-tables-fauteuils-orange.jpg`). Système : grands aplats vert carrelage (relevé #285052) et vert nuit des joints (#1B2B2D), cuivre fauteuil (#B2421C) réservé à l'action, clair céladon tiré des reflets de l'émail (#EFF3F0) pour les sections de lecture. Typo : capitales géométriques du logo (Jost) pour le nom, en affiche. Motif unique : l'hexagone du carreau, seulement comme repère de rubrique sur la carte. Photo : plats saturés posés sur le vert. Risques : vert sombre partout = lourd, d'où l'alternance avec le clair céladon. Carte : très lisible sur fond clair.
2. **« La plaque de l'entrée »** — objet : lettres rétroéclairées et appliques rondes en cuivre sur la pierre de façade (`03-enseigne-entree.jpg`). Système : gris pierre, cuivre lumineux, script du logo en titres. Risques : pierre + cuivre + script = la panoplie de n'importe quelle « auberge de charme » ; le script en titre est illisible en grand et copie le logo (interdit par S1). **Éliminée : transposable.**
3. **« Les hublots »** — objet : miroirs ronds rétroéclairés sur papier peint feuillage (`06-salle-banquette-miroirs.jpg`, `11-salle-miroirs-ronds.jpg`). Système : photos dans des masques ronds avec halo, fond feuillage. Risques : le masque rond décliné partout est un ornement (s13, non retenu par le porteur), recadre mal les plats et coupe les prix de la composition. Miroirs ronds = décor très répandu. **Éliminée : transposable et ornementale.**

### Comparaison et choix
| Critère | 1 Comptoir vert | 2 Plaque | 3 Hublots |
|---|---|---|---|
| Singularité | forte (carrelage + fauteuils du lieu) | faible | faible |
| Faisabilité photo | bonne : le vert accueille plats et salle | moyenne (pierre terne) | faible (masques ronds) |
| Lisibilité carte | forte (clair céladon, grille) | moyenne (script) | moyenne |

**Choix : 1, « Le comptoir vert ».** Refero ne sert ensuite qu'à l'exécution (références embarquées, MCP absent) : grandes affiches typographiques de brasseries et cafés européens, cartes en grille tabulaire, bandes d'appel pleines.

### Implementation principles
- Typographie : Jost (géométrique, parente des capitales du logo) pour le nom et les titres, en casse normale sauf l'en-tête ; Public Sans pour le texte et la carte (proportionnelle, chiffres tabulaires). Le nom du restaurant est l'élément le plus gros de l'accueil.
- Couleur : vert carrelage et vert nuit en aplats, cuivre fauteuil pour l'action seulement (bouton, bande d'appel), céladon clair pour lire. Pas de crème, pas de serif, pas d'italique de mise en valeur.
- Espacement : sections de 96 à 144 px à 1440, 64 à 88 px à 390 ; une grille de 12 colonnes, marge 6 vw.
- Imagerie : plats d'abord, saturés, cadres francs à angles droits ; la salle en second.
- Hiérarchie : un seul niveau très gros par écran ; prix toujours sur la ligne du plat.

## 2. Direction photo (design-imagery-photography)

### Inventaire (largeur d'affichage max = largeur native / 1,2)
| Fichier | px | Sujet, point focal | Affichage max | Usage |
|---|---|---|---|---|
| 13-plat-tartare | 1200×795 | tartare dressé, centre | 1000 | **héros accueil** |
| 14-plat-viande-service-table | 800×1200 | assiette servie, tiers haut | 667 | accueil, plats signatures |
| 19-burger | 699×1243 | burger, centre gauche | 582 | héros carte |
| 17-cocktails-shaker | 675×1200 | 3 cocktails, bas | 562 | accueil, bar |
| 18-cocktail-orange-table | 1200×800 | cocktail, tiers gauche | 1000 | non utilisé |
| 21-service-vin-table | 675×1200 | verre servi, centre | 562 | carte, vins |
| 15-plateau-fondue | 1200×800 | caquelon, centre haut | 1000 | non utilisé (saisonnier, pas de prix) |
| 09-tables-fauteuils-orange | 1200×800 | fauteuils cuivre | 1000 | accueil, salle |
| 06-salle-banquette-miroirs | 752×1200 | banquette, miroirs | 627 | maison, salle |
| 10-bar-carrelage-vert | 675×1200 | comptoir hexagonal | 562 | maison, bar (**objet directeur**) |
| 04-terrasse-tables | 798×1200 | tables en enfilade | 665 | maison, terrasse |
| 20-chalet-hiver-table | 800×1200 | table du chalet | 667 | maison, chalet |
| 03-enseigne-entree | 675×1200 | enseigne lumineuse | 562 | héros maison |
| 01-facade-ete | 798×1200 | façade, terrasse | 665 | héros infos |
| 02-facade-vue-drone | 1200×738 | bâtiment dans le village | 1000 | infos, accès |
| 00-logo | 300×300 | médaillon T | 150 | en-tête (médaillon recadré, 36 px) |

### DA photo
- Sujet : la nourriture en premier, puis les lieux habités par la lumière (salle, bar, terrasse). Aucune assiette ni salle vide en image principale (S4).
- Température : chaude (tungstène, velours cuivre), contraste élevé, profondeur de champ courte sur les plats.
- Traitement commun : aucun filtre sur les plats (couleur pleine, pas de voile, pas de vignettage) ; `filter: saturate(1.04) contrast(1.02)` sur toutes les photos pour unifier les séries 2024 et 2025. Fond de chargement = vert nuit.
- Ratios : **16:9** (héros de l'accueil, recadrage mobile 4:3), **4:3** (paysage), **3:4** (portrait). Aucun autre.
- Un héros par page : accueil 13, carte 19, maison 03, infos 01. Une photo une fois par page, jamais sur deux héros.
- Substitut sans photo : l'hexagone du carreau (repère de rubrique de la carte), rien d'autre.
- Texte jamais posé sur une photo (panneaux voisins), donc aucun voile nécessaire.

## 3. Plan de sections (section-layout-systems)

Accueil
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Héros | nom + promesse + action | affiche typographique (O1) puis split asymétrique photo 16:9 sur 7 colonnes / colonne d'action | vert carrelage |
| Plats signatures | 5 plats nommés avec prix | ledger typographique grand corps (O7) + photo 3:4 en marge | céladon clair |
| Le bar | récit court + liste de prix | editorial spread : photo 3:4 + prose + petit ledger | vert nuit |
| La salle | émotion, lieu | artifact plate : photo 4:3 large + légende et lien | céladon clair |
| Fin d'appel | action | bande pleine cuivre, numéro en affiche (O13) | cuivre |
| Pied | infos | colonnes d'infos | vert carrelage |

Carte
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Intro | titre + chapeau + photo | split h1 / photo 4:3 | vert carrelage |
| Carte | 10 rubriques, 48 plats | index latéral collant par familles (O12) + grille 2 colonnes nom-prix | céladon clair |
| Menus de fêtes | 3 formules | ledger large | blanc |
| Fin d'appel | action | bande cuivre (O13) | cuivre |

La maison
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Intro | titre + chapeau | split h1 / photo 3:4 | céladon clair |
| La salle | espace (O11) | editorial spread photo gauche | blanc |
| Le bar | espace (O11), objet directeur | spread photo droite | vert nuit |
| Terrasse et chalet | 2 espaces (O11) | diptyque côte à côte | céladon clair |
| Fin d'appel | action | bande cuivre (O13) | cuivre |

Infos
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Intro | adresse, téléphone, réserver | split h1 + coordonnées / photo façade 3:4 | céladon clair |
| Horaires | 7 jours × 2 services | tableau (grille) | blanc |
| Venir | accès, carte du village | artifact plate photo drone 4:3 + lien itinéraire | vert carrelage |
| Fin d'appel | action | bande cuivre (O13) | cuivre |

Aucun motif ne revient 3 fois de suite sur une page. Pas de rangée de cartes.
