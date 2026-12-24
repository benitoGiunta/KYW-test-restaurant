# Direction photo : Les Terrasses de Crupet (site D3)

Méthode : skill `design-imagery-photography` (@04001db) + compléments D3 (inventaire, doublons, résolution native).
Inventaire produit par un script hors dépôt (Pillow) : dimensions, luminance moyenne, température (R − B moyen), point focal relevé à l'œil sur chaque photo, largeur d'affichage maximale = largeur native / 1,2.

## Inventaire

| Fichier | Dimensions | Orientation | Sujet | Luminance moy. | Temp. (R−B) | Point focal | Larg. affichage max (px CSS) |
|---|---|---|---|---|---|---|---|
| `00-logo.png` | 300×300 | carré | logo Les Terrasses de Crupet (médaillon T, texte cuivré) | 17 | +20 | 50% 50% | 250 |
| `01-facade-ete.jpg` | 798×1200 | portrait | facade ete | 109 | -51 | 45% 55% | 665 |
| `02-facade-vue-drone.jpg` | 1200×738 | paysage | facade vue drone | 129 | +33 | 55% 45% | 1000 |
| `03-enseigne-entree.jpg` | 675×1200 | portrait | enseigne entree | 117 | +19 | 60% 35% | 562 |
| `04-terrasse-tables.jpg` | 798×1200 | portrait | terrasse tables | 138 | +23 | 35% 65% | 665 |
| `05-salle-bar-vue.jpg` | 1200×798 | paysage | salle bar vue | 105 | +8 | 45% 55% | 1000 |
| `06-salle-banquette-miroirs.jpg` | 752×1200 | portrait | salle banquette miroirs | 126 | +44 | 45% 50% | 626 |
| `07-salle-banquette-fenetres.jpg` | 1200×798 | paysage | salle banquette fenetres | 92 | +31 | 60% 60% | 1000 |
| `08-salle-claire-fauteuils.jpg` | 798×1200 | portrait | salle claire fauteuils | 131 | +34 | 50% 60% | 665 |
| `09-tables-fauteuils-orange.jpg` | 1200×800 | paysage | tables fauteuils orange | 91 | +73 | 50% 45% | 1000 |
| `10-bar-carrelage-vert.jpg` | 675×1200 | portrait | bar carrelage vert | 107 | +13 | 35% 60% | 562 |
| `11-salle-miroirs-ronds.jpg` | 675×1200 | portrait | salle miroirs ronds | 124 | +39 | 55% 55% | 562 |
| `12-tables-dressees-soir.jpg` | 675×1200 | portrait | tables dressees soir | 88 | +44 | 40% 45% | 562 |
| `13-plat-tartare.jpg` | 1200×795 | paysage | plat tartare | 138 | +30 | 50% 50% | 1000 |
| `14-plat-viande-service-table.jpg` | 800×1200 | portrait | plat viande service table | 44 | +17 | 45% 45% | 666 |
| `15-plateau-fondue.jpg` | 1200×800 | paysage | plateau fondue | 122 | +80 | 60% 25% | 1000 |
| `16-fondue-table.jpg` | 675×1200 | portrait | fondue table | 87 | +76 | 45% 50% | 562 |
| `17-cocktails-shaker.jpg` | 675×1200 | portrait | cocktails shaker | 86 | +41 | 50% 70% | 562 |
| `18-cocktail-orange-table.jpg` | 1200×800 | paysage | cocktail orange table | 213 | +25 | 60% 55% | 1000 |
| `19-burger.jpg` | 699×1243 | portrait | burger | 121 | +48 | 40% 55% | 582 |
| `20-chalet-hiver-table.jpg` | 800×1200 | portrait | chalet hiver table | 96 | +53 | 45% 70% | 666 |
| `21-service-vin-table.jpg` | 675×1200 | portrait | service vin table | 119 | +84 | 40% 40% | 562 |
| `22-carte-menu-sur-table.jpg` | 800×1200 | portrait | carte menu sur table | 144 | +29 | 55% 50% | 666 |

Constat : aucune photo ne dépasse 1 000 px CSS d'affichage. À 1 440 px, **pas de fond perdu** : toutes les photos sont posées comme des planches sur la page, à taille native ou en dessous. À 390 px, toutes tiennent en pleine largeur (390 < 562).

## Direction photo (fixée avant l'usage)

- **Sujet** : le lieu habité par la table : tables dressées, sets ovales en cuir, verres, assiettes servies. Pas de portrait posé ; présence humaine limitée aux mains et aux gestes de service (`14`, `17`, `21`).
- **Température** : chaude. La série est déjà chaude (R − B de +8 à +84), sauf la façade d'été (−51, ciel bleu) : le traitement commun la ramène vers le chaud.
- **Contraste** : moyen-fort, mais saturation légèrement retenue : les rouges des fauteuils et le sarcelle du papier peint saturent à l'origine.
- **Profondeur et composition** : profondeur moyenne, point focal unique, cadrage au tiers ; on garde les photos où l'objet de table est net.
- **Écartées** : `08-salle-claire-fauteuils.jpg` (qualité 3, blancs brûlés), `18-cocktail-orange-table.jpg` (luminance 213, fond blanc brûlé), `19-burger.jpg` (burger de bœuf, la carte adulte ne propose qu'un burger de poulet : risque de libellé contraire), `16-fondue-table.jpg` et `09-tables-fauteuils-orange.jpg` (doublons de sujet avec `15` et `07`, et `09` est le héros du site actuel), `00-logo.png` gardé comme logo seulement.

## Ratios (2, plus le logo carré)

| Ratio | Rôle | Photos |
|---|---|---|
| **3:2** | héros de page (couverture + planche), planche large en cours de page | paysages 1 200 px |
| **4:5** | planches de support, bande de photos | portraits 675 à 800 px |

Toutes les planches d'un même composant ont le même ratio (`aspect-ratio` + `object-fit: cover` + `object-position` = point focal). Rien n'est étiré ni étendu au-delà de la largeur max.

## Traitement commun

`filter: saturate(.88) sepia(.06) contrast(1.04)` sur toutes les photos : normalise la température (la façade bleue rejoint la série) et calme les rouges et le sarcelle. Angles droits (comme la carte imprimée), pas d'ombre, pas de cadre. Légende éventuelle en Courier Prime sous la photo, jamais dessus.
Fond de réservation (placeholder de chargement) : `#2a2421`, teinte moyenne sombre de la série, sur chaque conteneur.

**Voile sous texte** : aucun texte n'est posé sur une photo (la couverture noire est À CÔTÉ de la planche à 1 440 px, AU-DESSUS à 390 px). Le voile n'a donc pas lieu d'être ; contrôle QA : vérifier qu'aucun texte ne chevauche une image.

## Un héros par page

| Page | Héros (3:2, `fetchpriority="high"`, chargement immédiat) | Largeur max à 1 440 |
|---|---|---|
| Accueil | `07-salle-banquette-fenetres.jpg` (banquette sarcelle, miroirs ronds, fauteuils cuivre, sets ovales) | 1 000 px |
| Carte | `13-plat-tartare.jpg` (tartare de bœuf sur assiette émaillée) | 1 000 px |
| Esprit | `05-salle-bar-vue.jpg` (salle et comptoir sarcelle) | 1 000 px |
| Infos | `02-facade-vue-drone.jpg` (la maison au coin de la rue, terrasse couverte) | 1 000 px |

Aucune photo n'est héros de deux pages.

## Affectation photo → emplacement (une photo au plus une fois par page)

| Page | Emplacement | Photo | Ratio | Largeur max d'affichage prévue |
|---|---|---|---|---|
| Accueil | Héros | `07` | 3:2 | 1 000 |
| Accueil | Planche à côté du relevé des classiques | `14-plat-viande-service-table.jpg` | 4:5 | 460 |
| Accueil | Bande « salle, bar, terrasse, chalet » | `06`, `10`, `04`, `20` | 4:5 | 300 chacune |
| Carte | Héros | `13` | 3:2 | 1 000 |
| Carte | Planche du bar | `17-cocktails-shaker.jpg` | 4:5 | 440 |
| Carte | Planche des vins | `21-service-vin-table.jpg` | 4:5 | 440 |
| Esprit | Héros | `05` | 3:2 | 1 000 |
| Esprit | Planche de la prose | `12-tables-dressees-soir.jpg` | 4:5 | 480 |
| Esprit | Planche des noms de la carte | `22-carte-menu-sur-table.jpg` | 4:5 | 420 |
| Esprit | Planche large (à partager) | `15-plateau-fondue.jpg` | 3:2 | 860 |
| Infos | Héros | `02` | 3:2 | 1 000 |
| Infos | Planche « venir » | `01-facade-ete.jpg` (+ `03-enseigne-entree.jpg` en second plan) | 4:5 | 440 / 300 |
| Toutes | En-tête de couverture | `00-logo.png` (fond noir d'origine) | 1:1 | 120 (max 250) |

## Substitut graphique (là où il n'y a pas de photo)

Tiré de l'objet directeur : **le médaillon cuivré de la couverture** et **la ligne à points de conduite de la carte**.
- Horaires (accueil, infos) : un disque cuivré plein (dégradé radial, rappel du médaillon et des appliques `03`) qui porte les deux services en machine à écrire.
- Menus de fêtes (carte) : pas de photo ; le tableau à points de conduite fait l'image.
- Erreur de chargement : le fond `#2a2421` reste, aucune icône d'image cassée.

Aucune banque d'images.
