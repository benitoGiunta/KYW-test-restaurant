# Pizzeria Doria · D4 · direction, photo, plan de sections

Document de travail du harnais D4 (website-art-direction → design-imagery-photography → section-layout-systems).
Preuves visuelles seulement : `photos/`, `site-actuel/`, `dossier.md`. Les faits viennent de `donnees.json`.

## 1. Direction artistique (website-art-direction)

### Cadre
- Site : vitrine de la Pizzeria Doria, Rue Fond de Malonne 66, Malonne. 4 pages : accueil, carte, la banque (histoire), infos.
- Public : voisins de Malonne et de Namur, familles, clients du midi (cornets, paninis), clients de la commande à emporter.
- Décision : le parti pris visuel. Critères écrits : (a) singularité, la direction ne sert à aucun autre restaurant ; (b) faisabilité avec les photos réelles (4 photos client, dont 2 assiettes) ; (c) lisibilité d'une carte de 181 lignes.
- Limites : aucune photo de pizza du client (les 4 photos de pizza du dossier sont des banques d'images, exclues). Aucune façade photographiée. Salle des coffres en 640 px seulement. Aucune note publique vérifiée.

### Audit du site actuel
Observations
- Fond noir, photo de pizza de banque d'images floutée en fond, navigation en script calligraphique doré (`site-actuel/desktop-haut.png`).
- Le logo réel (`photos/05-logo-doria.png`) : « Doria » en script blanc, « PIZZERIA » en capitales espacées séparées par des filets vert, blanc, rouge. Fond noir opaque.
- La salle des coffres (`photos/01-salle-des-coffres.jpg`) : murs entiers de coffres en acier brossé, chacun avec deux boutons ronds et un porte-étiquette ; plafond en lattes de bois ; chaises métal noires ; carreaux de ciment au sol.
- Le mur orangé (`photos/04-decor-bouchons.jpg`) : enduit orange chaud, cadre noir de bouchons de liège posé en losange.
- L'affiche des suggestions (`site-actuel/suggestions_novembre_2026.jpg`) : vert sapin, capitales blanches.
- Carte complète et claire sur le site, prix aux formats mélangés.
Hypothèses
- La salle des coffres est le seul élément que personne d'autre n'a : c'est la mémoire du lieu (un avis client le dit : « nous avons mangé dans un coffre de banque »).
- Le noir et le script du site actuel tirent vers le cliché « restaurant chic » et cachent la salle.

### Trois directions
1. **La salle des coffres** — objet : le mur de coffres en acier brossé (`01-salle-des-coffres.jpg`). Concept : la carte et les pages se rangent comme un mur de coffres. Grille à joints fins couleur acier, rubriques posées comme des porte-étiquettes, capitales gravées des plaques bancaires (grotesque à chasse variable, étroite pour le nom, normale pour le texte). Couleur : acier clair, anthracite des parois, et l'orangé du mur de la salle (`04`) pour l'action. Risques : froideur métallique ; la photo de la salle est petite (640 px). Implications : typographie seule pour l'affiche du nom, la photo de salle en format portrait à taille native.
2. **Le mur orangé** — objet : le cadre de bouchons sur l'enduit orange (`04-decor-bouchons.jpg`). Concept : la cave de Luigi, aplats orange, losange du cadre comme motif, texture d'enduit. Risques : les bouchons parlent du vin, pas d'une pizzeria ; le losange devient vite un ornement répété ; l'orange terre cuite est une palette réflexe si rien ne la porte.
3. **L'enseigne tricolore** — objet : le logo (`05-logo-doria.png`). Concept : script blanc sur noir, filets vert-blanc-rouge comme séparateurs de prix et de rubriques. Risques : le tricolore et le script servent à n'importe quelle pizzeria. **Éliminée : transposable.**

### Comparaison et choix
| Critère | 1 Salle des coffres | 2 Mur orangé | 3 Enseigne |
|---|---|---|---|
| Singularité | forte : une banque à Malonne, unique | moyenne | nulle (éliminée) |
| Faisabilité photo | moyenne : salle en 640 px, mais le système est typographique et n'en dépend pas | bonne (1800 px) mais sujet secondaire | — |
| Lisibilité carte | forte : la grille de coffres est une grille de lecture | moyenne | — |

**Choix : 1, la salle des coffres**, avec l'orangé du mur (direction 2) gardé comme couleur d'action et de bandeaux, parce qu'il est relevé sur une photo du lieu. La direction 2 est rejetée comme parti pris (sujet du vin, motif ornemental), la 3 comme transposable.

### Implementation principles
- Typographie : Archivo à chasse variable. Nom et titres en capitales étroites (wdth 62–75, graisse 800), comme les plaques gravées des coffres. Texte et carte en chasse normale (wdth 100), casse normale. Chiffres tabulaires pour prix et heures.
- Couleur : acier clair (fond), anthracite des parois (texte, section sombre), orangé du mur (bouton principal, bandeau des horaires, bande d'appel), noir du logo (pied du restaurant, où le logo réel se pose sans pavé).
- Espacement : grille de coffres, modules rectangulaires à joints de 1 px acier ; sections de 96 à 144 px.
- Imagerie : les deux assiettes réelles en couleur, cadre franc sans vignettage ; la salle en portrait à taille native ; aucun visuel de banque d'images.
- Hiérarchie : un seul niveau qui crie par écran (le nom à l'accueil, le h1 ailleurs). Ornement unique : le joint de coffre (filet acier) et le porte-étiquette (rubrique active).

Refero (exécution seulement, références embarquées faute de MCP) : `references/typography.md` et `color.md` pour l'échelle et les rôles de couleur ; règle « pas de mot échangé en italique ou en script dans le titre », « pas de crème par défaut », « un détail mémorable » : ici l'index de carte en porte-étiquettes de coffres.

## 2. Direction photo (design-imagery-photography)

### Inventaire (script `identify`, hors dépôt)
| Fichier | Dimensions | Sujet | Point focal | Largeur affichable max (natif / 1,2) | Statut |
|---|---|---|---|---|---|
| 01-salle-des-coffres.jpg | 640 × 800 | salle des coffres, tables, chaises | table centrale, tiers bas | 533 px | client |
| 02-plat-friture-poisson.jpg | 1440 × 945 | assiette de calamars frits, gambas, salade | gambas, centre-droit | 1200 px | client |
| 03-plat-carpaccio-roquette.jpg | 921 × 691 | roquette, tomates cerises, copeaux, balsamique | centre | 767 px | client (plat non identifié : jamais nommé) |
| 04-decor-bouchons.jpg | 1800 × 2400 | cadre de bouchons sur mur orange | cadre centré | 1500 px | client |
| 05/06 logo | 600 × 567 / 600 | logo blanc sur noir | — | — | client |
| 07 à 10 | — | banques d'images | — | — | **exclues** |

### DA photo
Sujet : l'assiette réelle, vue plongeante, et la salle. Température chaude (lumière de salle). Contraste moyen. Aucune personne. Traitement commun : aucun filtre sur les plats (S4 : ni vignettage ni désaturation) ; cadre franc à angles droits, filet acier de 1 px. Le fond inox des photos de plats est gardé : il répond à l'acier des coffres.

### Ratios
3:2 (assiettes, paysage) et 4:5 (salle, bouchons, portrait). Rien d'autre.

### Affectation (une photo au plus une fois par page, jamais deux héros)
| Page | Héros | Photos de support |
|---|---|---|
| Accueil | 02 friture (3:2, `fetchpriority=high`) | 01 salle (4:5, section salle des coffres) |
| Carte | aucune photo en tête (S15) | 03 roquette (3:2, rubrique Salades & Antipasti), 04 bouchons (4:5, rubrique vins) |
| La banque | 01 salle (4:5, à taille native ≤ 533 px) | 04 bouchons (4:5) |
| Infos | aucune photo : substitut = logo réel et grille des horaires | — |

Substitut graphique sans photo : la grille de coffres (joints acier) qui porte les horaires et la carte.

## 3. Plan de sections (section-layout-systems)

Motifs : AFF (affiche typographique), SPLIT (photo + panneau), LEDG (ledger nom-prix), SPREAD (editorial spread asymétrique), GRID (grille jours × services), BAND (bande d'appel pleine), FOOT (pied).

### Accueil
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Héros : nom + quoi/où + appel | identité, une action | AFF (O1) puis SPLIT photo 02 / panneau | acier clair |
| Spécialités (S11, O7) | 5 plats nommés avec prix | LEDG d'affiche (grand corps) | blanc acier |
| La salle des coffres | récit + avis réel | SPREAD sombre, photo 01 | anthracite |
| Horaires (S12, O8) | 7 jours × 2 services | GRID | orangé |
| Les midis | liste courte de prix fixes | LEDG compact en 2 colonnes | acier clair |
| Fin d'appel (S13, O13) | une action, un numéro | BAND | orangé foncé |
| Pied (S14) | coordonnées | FOOT | noir du logo |
Suite des motifs : AFF/SPLIT → LEDG → SPREAD → GRID → LEDG → BAND → FOOT : aucun motif 3 fois de suite.

### Carte
| Section | Forme | Motif |
|---|---|---|
| En-tête : h1 + chapeau + mentions (sans lactose, Eggusto) | intro | AFF court |
| Index des rubriques (S10, O12) | navigation | index collant en porte-étiquettes, par familles |
| 13 rubriques | catalogue | LEDG 2 colonnes, une seule grille ; photos 03 et 04 en plaque dans leur rubrique |
| Fin d'appel | action | BAND |

### La banque
| Section | Forme | Motif |
|---|---|---|
| h1 + chapeau + photo 01 | récit | SPLIT texte / photo native |
| Le déménagement, la salle | chronologie de 2 dates réelles | timeline courte (2017, 2023) |
| Les produits | liste de fournisseurs réels | LEDG |
| Un avis | citation | citation pleine largeur |
| Fin d'appel | action | BAND |

### Infos
| Section | Forme | Motif |
|---|---|---|
| h1 adresse + téléphone + itinéraire | données clés | AFF court + ledger |
| Horaires 7 jours (S12, O8) | tableau | GRID |
| Réserver, emporter, payer | 3 actions différentes | LEDG |
| Fin d'appel | action | BAND |
