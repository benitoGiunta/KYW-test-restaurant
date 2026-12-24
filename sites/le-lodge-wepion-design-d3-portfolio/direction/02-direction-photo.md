# Direction photo : Le Lodge Wépion (skill design-imagery-photography)

Inventaire produit par un script hors dépôt (`identify` + `convert`, scratchpad d3) : dimensions, ratio, largeur d'affichage maximale (= largeur native / 1,2), luminance moyenne, température (R − B moyen). Sujet et point focal : lecture visuelle de chaque image.

## 1. Inventaire

| Fichier | Natif | Ratio | Affichage max | Lum. | Temp. | Sujet | Point focal (x %, y %) |
|---|---|---|---|---|---|---|---|
| 01-facade-jour | 1280×720 | 16:9 | **1066 px** | 56 % | +7 | Façade, demi-lune, bandeau « LE LODGE » | 58 %, 42 % (demi-lune) |
| 02-salle-claire | 1200×1200 | 1:1 | 1000 px | 46 % | +2 | Salle claire, baie vitrée | 50 %, 55 % |
| 03-terrasse-meuse | 1145×1145 | 1:1 | **954 px** | 36 % | +10 | Terrasse, Meuse, rochers | 50 %, 40 % (eau et rochers) |
| 04-dessert-coupelle | 1200×1200 | 1:1 | 1000 px | 47 % | +32 | Coupelle, biscuit estampillé | 50 %, 45 % |
| 05-salle-vue-meuse | 2400×1600 | 3:2 | 2000 px | 25 % | −1 | Tables à la fenêtre, Meuse | 45 %, 55 % |
| 06-plat-bol-soupe | 1600×2400 | 2:3 | 1333 px | 28 % | +60 | Bol et garniture | 40 %, 65 % |
| 07-dessert-assiette | 1600×2400 | 2:3 | 1333 px | 24 % | +24 | Dessert sur assiette blanche | 55 %, 58 % |
| 08-facade-nuit | 2400×1600 | 3:2 | 2000 px | 13 % | −61 | Façade à l'heure bleue, demi-lune allumée | 52 %, 55 % |
| 09-plat-viande-assiette-noire | 1600×2400 | 2:3 | 1333 px | 38 % | +34 | Viande sur assiette noire | 55 %, 68 % |
| 10-salle-voutee | 2048×1365 | 3:2 | 1706 px | 37 % | +18 | Demi-lune vue de la salle | 38 %, 35 % |
| 12-plat-feuillete-sauce | 1600×2400 | 2:3 | 1333 px | 25 % | +26 | Feuilleté en sauce, verre de blanc | 42 %, 68 % |
| 13-plat-viande-panee | 1600×2400 | 2:3 | 1333 px | 31 % | +18 | Viande panée et salade | 48 %, 60 % |
| 11-photo-enseigne-beau-rivage | 1600×2400 | 2:3 | — | 26 % | +30 | Personne devant une autre enseigne | **exclue** |

## 2. Direction photo

- **Sujet** : le lieu (façade, salles, terrasse sur la Meuse) et les assiettes ; pas de personnes (aucune photo d'équipe utilisable).
- **Température** : deux familles assumées et séparées par rôle : **froide** pour le lieu la nuit (08, heure bleue) et **chaude** pour les assiettes (06–13). On ne les juxtapose jamais côte à côte dans un même bloc.
- **Contraste** : moyen à fort, noirs profonds (assiettes noires, menuiseries). On garde les noirs ; on n'éclaircit pas.
- **Profondeur de champ** : faible pour les plats (sujet isolé), profonde pour le lieu.
- **Composition** : plats en portrait, sujet dans le tiers bas ; lieu en paysage, demi-lune au centre.

## 3. Ratios (trois seulement)

| Ratio | Rôle |
|---|---|
| **Fond perdu** : 16:9 à 1440 px, 4:5 à 390 px (même fichier, `object-position` sur le point focal) | Héros |
| **2:3 en arche** (sommet en plein cintre, deux meneaux en filet) | Photos de support, plats et lieu |
| **3:2** | Photos de support paysage (salles, terrasse) |

## 4. Traitement commun (normalisation, pas décoration)

- Filtre unique sur toutes les photos : `saturate(0.92) contrast(1.04)` (ramène les plats très chauds, R − B jusqu'à +60, vers la même famille).
- Cadre **menuiserie** : les photos en arche portent un filet acier de 2 px et deux meneaux verticaux de 2 px sur le tiers supérieur, comme la baie.
- **Voile sous texte** : uniquement sur le héros d'accueil (texte sur photo) ; dégradé acier du bas vers le haut, 0,78 → 0 sur 65 % de la hauteur ; contraste du texte vérifié ≥ 4,5:1 sur la zone la plus claire.
- Fond de réserve pendant le chargement : couleur moyenne de la photo (`background-color`) + `aspect-ratio`.
- Aucun grain, aucun duotone, aucun flou.

## 5. Affectation (un héros par page, jamais deux fois le même héros, une photo au plus une fois par page)

| Page | Héros | Photos de support |
|---|---|---|
| Accueil | **08-facade-nuit** (fond perdu, voile, texte) | 09 (arche, carte), 03 (3:2, Meuse), 04 (arche, tea-room) |
| Carte | **05-salle-vue-meuse** (fond perdu sans texte dessus, titre dessous) | 13 (arche, viandes), 07 (arche, desserts) ; 06 non utilisée (une arche entre les entrées aurait coupé le registre) |
| La maison | **10-salle-voutee** (fond perdu, demi-lune intérieure) | 03 (arche, terrasse), 12 (arche), 02 (3:2, salle claire) |
| Infos | **01-facade-jour** (cadré, **largeur max 1060 px**, jamais en plein écran : natif 1280) | aucune |

Vérification « jamais agrandie » : 01 ≤ 1060 px, 03 ≤ 950 px (support), 02/04 ≤ 1000 px ; les portraits 2:3 sont affichés à 560 px au plus.

## 6. Substitut graphique

Là où il n'y a pas de photo (le lieu provisoire, Wine & More ; la page carte entre deux photos ; les états de chargement), on utilise **la demi-lune dessinée** : arc en plein cintre et deux meneaux en filet acier ou lumière, en SVG inline, sans texte incrusté.

## 7. Alt

- Héros et photos du lieu : alt bref et contextuel (« La façade du Lodge et sa baie en demi-lune allumée, à la tombée de la nuit »).
- Plats : alt descriptif sans nom de plat (les sujets ne sont pas identifiés avec certitude) : « Une assiette de viande et de salade, servie au Lodge ».
- Demi-lune dessinée : décorative, `aria-hidden`.
