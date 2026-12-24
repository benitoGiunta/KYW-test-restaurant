# Direction photo (skill `design-imagery-photography`)

## Inventaire (script `scratchpad/d3/inventaire.py`, PIL ; foyer auto = barycentre de l'énergie des contours, corrigé à l'œil)
Largeur d'affichage maximale = largeur native ÷ 1,2 (aucune image agrandie au-delà, DPR 1).

| fichier | px | ratio | larg. max | teinte / temp. | lum. | σ | sujet et point focal (œil) |
|---|---|---|---|---|---|---|---|
| 01-desserts-macarons | 1170×1440 | 0,81 | 975 | chaude | 103 | 60 | pyramide de macarons, tiers gauche-haut (35 %, 35 %) |
| 02-chef-wok-flamme | 1170×870 | 1,34 | 975 | neutre | 114 | 57 | flamme du wok, centre-bas (40 %, 70 %) |
| 03-chef-teppanyaki | 1170×1516 | 0,77 | 975 | neutre | 105 | 67 | cuisinier à la plaque, tiers gauche (40 %, 35 %) |
| 04-buffet-fruits-de-mer | 720×960 | 0,75 | 600 | neutre | 133 | 66 | bacs, moules en bas (45 %, 65 %) |
| 05-buffet-homards-huitres | 720×960 | 0,75 | 600 | chaude | 124 | 65 | huîtres (60 %, 55 %) |
| 06-sashimi-saumon | 1440² | 1,00 | 1200 | chaude | 132 | 46 | tranches de saumon (55 %, 45 %) |
| 07-buffet-sushis-tapis | 1440² | 1,00 | 1200 | neutre | 110 | 56 | diagonale du tapis, nigiris (55 %, 50 %) |
| 08-makis-crevette | 960² | 1,00 | 800 | chaude | 110 | 71 | rolls crevette, diagonale (60 %, 55 %) |
| 09-buffet-wok-ingredients | 720×960 | 0,75 | 600 | chaude | 122 | 62 | bœuf cru et légumes (50 %, 65 %) |
| 10-tablee-fete-bonnets | 960×720 | 1,33 | 800 | chaude | 100 | 55 | visages (non utilisée : visages identifiables) |
| 11-tablee-fete-detail | 960×720 | 1,33 | 800 | chaude | 91 | 53 | visages (non utilisée, même raison) |
| 12-salle-tables-rouges | 2048×1536 | 1,33 | 1706 | chaude | 90 | 79 | rangées de housses rouges (50 %, 70 %) |
| 13-salle-large | 2048×1536 | 1,33 | 1706 | chaude | 75 | 70 | mur aux niches et allée (70 %, 45 %) |
| 14-table-dressee | 2048×1536 | 1,33 | 1706 | chaude | 106 | 78 | housse au brandebourg, verres (35 %, 60 %) |
| 15-salle-de-jeux | 1440² | 1,00 | 1200 | chaude | 133 | 59 | jeux, toboggan (40 %, 65 %) |
| 16-logo (png) | 512² | 1,00 | 426 | — | — | — | logo rond, dragon blanc : en-tête uniquement, ≤ 56 px |
| 17-salle-buffet | 1360×1020 | 1,33 | 1133 | chaude | 112 | 61 | îlot du buffet (50 %, 55 %) |
| 18-cocktail-vert | 765×1020 | 0,75 | 637 | chaude | 140 | 49 | verre (50 %, 45 %) ; qualité 3, petite niche |
| 19-reveillon-desserts | 1600×1200 | 1,33 | 1333 | chaude | 124 | 59 | tours de macarons (45 %, 60 %) |
| 20-reveillon-fruits-sapin | 900×1600 | 0,56 | 750 | chaude | 100 | 56 | sapin de fruits (45 %, 45 %) |
| 21-reveillon-roti-dinde | 1600×1200 | 1,33 | 1333 | chaude | 113 | 64 | cochon de lait et dinde (40 %, 40 %) |
| 22-reveillon-sushis | 1600×1200 | 1,33 | 1333 | chaude | 121 | 52 | bacs de sashimi (50 %, 50 %) |

## DA photo
- Sujet : la nourriture réelle du buffet, les cuisiniers au travail, la salle vide et dressée. Pas de visages de clients (10 et 11 écartées).
- Température : chaude (déjà homogène : 19 photos sur 21 chaudes) ; on ne la corrige pas.
- Contraste : moyen à fort ; le fond noir du mur l'accentue. Traitement commun très léger pour unifier des sources inégales.
- Profondeur : mixte (gros plans de plats, vues profondes de salle) ; la règle de ratio les sépare.
- Présence humaine : mains et cuisiniers seulement.

## Ratios (3)
1. **4:3** (1,33) : niches paysage (salle, cuisiniers, réveillon) et héros des pages en niche.
2. **3:4** (0,75) : niches portrait (bacs du buffet 04, 05, 09, desserts 01, cuisinier 03, cocktail 18, sapin 20 recadré).
3. **Héros à fond perdu** : 16:9 au desktop (≥ 1024 px), 4:5 au mobile, même fichier, recadrage par `object-position` sur le point focal ; réservé aux photos de 2048 px (12, 13, 14).
Les carrés (06, 07, 08, 15) sont recadrés en 4:3 ou 3:4 selon l'emplacement (jamais de 1:1 mêlé).

## Un héros par page
| Page | Héros | Forme | Justification |
|---|---|---|---|
| Accueil | 13-salle-large | fond perdu 16:9 / 4:5, foyer 70 % 45 % | montre l'objet directeur (le mur aux niches) |
| Buffet et tarifs | 07-buffet-sushis-tapis | grande niche 4:3, max 1 200 px | le buffet lui-même ; 1440 px natifs → pas de fond perdu |
| La salle | 14-table-dressee | fond perdu 16:9 / 4:5, foyer 35 % 60 % | la housse au brandebourg au premier plan |
| Réveillon | 21-reveillon-roti-dinde | grande niche 4:3, max 1 200 px | plats de fête nommés dans les données |
| Infos | **substitut graphique** | composition de niches vides en escalier (CSS) portant l'adresse | aucune photo de façade ni d'accès |
Aucune photo n'est héros sur deux pages.

## Affectation (une photo au plus une fois par page)
- Accueil : héros 13 ; escalier de niches « à volonté » : 06, 08 (4:3), 01 (3:4) ; « devant vous » : 02 ; tablées : 12 ; réveillon : 19.
- Buffet : héros 07 ; froid : 04, 05 (3:4), 06 (4:3) ; chaud : 09 (3:4), 03 (3:4), 02 (4:3) ; sucré : 01 (3:4) ; boissons : 18 (3:4).
- La salle : héros 14 ; 13 (4:3, en support), 12 (4:3), 17 (4:3), 15 (4:3).
- Réveillon : héros 21 ; 22 (4:3), 19 (4:3), 20 (3:4).
- Infos : substitut graphique ; 17 (4:3) en support.

## Traitement commun (noté dans DESIGN.md)
- Niche : rectangle à angles vifs, liseré intérieur blanc chaud 2 px (l'embrasure éclairée), fond de réserve `#2a2220` (teinte moyenne sombre) pendant le chargement, `aspect-ratio` fixé, `object-fit: cover` + `object-position` = point focal.
- Filtre unique : `contrast(1.04) saturate(0.95)` pour lisser les sources inégales ; aucun duotone (la couleur réelle de la nourriture est l'argument).
- Voile sous texte : seulement sur les héros à fond perdu, dégradé noir du bas (0 → 78 %) sur 55 % de la hauteur, le texte posé dans cette zone ; jamais de texte sur une niche.
- Livraison : `astro:assets` `<Picture>` AVIF + WebP, `widths` plafonnés à la largeur native, `sizes` exacts ; héros `loading="eager"` + `fetchpriority="high"`, le reste `lazy`.
- Substitut graphique (pas de photo) : niches vides (rectangles noirs à liseré blanc) en escalier, sans motif ni icône.
