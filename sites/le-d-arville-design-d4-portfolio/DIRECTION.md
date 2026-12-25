# Le D'Arville · D4 · direction, photo et plan de sections

Harnais D4 : `website-art-direction` → `design-imagery-photography` → DESIGN.md + web-typography → `section-layout-systems` → Modern Web Guidance → Emil Kowalski. Socle et boîte à outils : `rd/design-lot2/d4.md`. Construction à l'aveugle (aucun site existant du restaurant consulté).

## 1. Direction artistique (website-art-direction)

### Cadrage
- Site : vitrine de 4 pages (accueil, carte, la maison, infos) pour Le D'Arville, table gastronomique de saison à Wierde (Namur).
- Public : couples et familles de la région namuroise qui réservent un repas d'occasion (menus à 73 € et 90 €), clientèle de la villa Barabas.
- Décision : choisir une direction visuelle unique, ancrée dans un objet réel du lieu.
- Contraintes : faits seulement depuis `donnees.json` ; heures de service inconnues ; prix des desserts absents ; photos de 2018 au style HDR saturé ; pas de logo vectoriel (favicon « b » seulement).
- Décideur : auto-sélection documentée (l'étape « stop for approval » est remplacée par le choix motivé ci-dessous).

### Inventaire des preuves et limites
- 22 photos (`photos/index.json`) : 4 plats, 3 salles, 7 terrasse et jardin, 1 cuisine, 1 chef devant l'entrée, 6 villa Barabas. Largeur native 2000 à 2048 px sauf `16-chef-facade.jpg` (1024 px).
- Captures du site actuel (`site-actuel/desktop-haut.png`) : fond blanc, accent orange, logo « b » orange, serif fine.
- Manques qui limitent la décision : heures exactes (pas de statut ouvert/fermé possible), avis cités (pas de citation), logo vectoriel (le nom sera composé en texte).

### Audit (site actuel et matière)
Observations :
- Le site actuel pose une serif fine blanche sur une photo de façade couverte de vigne, avec un bouton orange. L'orange est la seule couleur de marque.
- Les photos du lieu portent trois couleurs franches et récurrentes : le **vermillon** de la voile d'ombrage de la terrasse (`08-terrasse-table.jpg`, `05-terrasse-voile-rouge.jpg`, relevé #F21B02 à #EE2903), le **bleu** de la banquette ondulée de la salle (`10-salle-bleue.jpg`, relevé #314666) et le **cuivre orangé** du mur derrière elle (#CE8264). L'orange de l'arc de l'enseigne (`16-chef-facade.jpg`, #D67254) est de la même famille.
- Les plats sont photographiés de près, en couleur vive, sur assiette noire (`02`) ou blanche (`04`).
- Pas de visage hors du portrait du chef ; aucune photo de groupe.

Hypothèses de design :
- Une palette vermillon + bleu profond, présente dans deux photos indépendantes (terrasse et salle), distinguerait le site du réflexe « crème + serif » de la catégorie.
- La photo HDR très saturée supporte mal un traitement sombre ou désaturé ; un fond clair et froid la laisse respirer.

### Trois directions, chacune sur un objet réel
1. **La voile vermillon** · objet : la voile d'ombrage triangulaire tendue au-dessus de la terrasse (`08-terrasse-table.jpg`, `05-terrasse-voile-rouge.jpg`). Concept : un aplat vermillon tendu sur fond de ciel, avec une seule diagonale franche (le bord de la voile). Système : vermillon pour l'action et une grande surface par page, bleu de la banquette pour les bandes sombres, fond clair froid comme la toile. Typo grotesque condensée, grasse, pour la tension de la toile. Risques : la diagonale peut devenir un gimmick si elle se répète ; le vermillon doit rester réservé. Implications : la diagonale apparaît 2 fois au plus par page (coupe du héros, bord de la bande d'appel).
2. **La vague du salon** · objet : la banquette bleue à crête ondulée devant le mur cuivré (`10-salle-bleue.jpg`). Concept : le site comme la salle du soir, bleu nuit en bas, cuivre lumineux en haut, séparés par une onde. Système : fonds sombres, filets ondulés entre sections, serif chaude. Risques : la séparation en vague SVG est un motif de gabarit très répandu et transposable ; direction sombre par défaut ; les photos de jour (terrasse, jardin) y jurent.
3. **L'enseigne sur brique** · objet : l'enseigne translucide « Le D'Arville » à arc orange sur le mur de briques de l'entrée (`16-chef-facade.jpg`). Concept : brique, arc orange, lettrage de l'enseigne. Risques : reproduire le lettrage revient à copier le logo (interdit par S1) ; « brique + orange » vaut pour toute ferme rénovée ; la seule photo de l'enseigne fait 1024 px.

Écartée avant comparaison : « La ferme au bord de l'étang » (`09-batiment-etang.jpg`) : vert, brique et eau, la palette de n'importe quelle auberge de campagne. Transposable, donc éliminée.

### Comparaison et choix
| Critère | Voile vermillon | Vague du salon | Enseigne sur brique |
|---|---|---|---|
| Singularité (transposable ?) | Forte : couleur, forme et bleu du même lieu, relevés sur deux photos | Moyenne : la vague est un séparateur de gabarit | Faible : brique + orange génériques |
| Faisabilité avec les photos | Bonne : 2 photos de voile à 2048 px, plats en couleur vive | Moyenne : photos de jour hors ton | Faible : une photo à 1024 px |
| Lisibilité de la carte | Bonne : fond clair, texte bleu-noir | Moyenne : carte sur fond sombre | Bonne |
| Socle D4 (S2, S3, S4, S5) | Accent vermillon = CTA le plus saturé, alternance clair / bleu / vermillon naturelle | Direction sombre, S3 exige 2 sections claires | Accent orange proche, fond brique lourd |

**Choix : la voile vermillon.** Elle tient sur deux photos indépendantes, elle donne un accent d'action évident (le vermillon) et un fond sombre réel (le bleu de la banquette), et aucune de ses pièces ne se transpose sans le lieu. Refero (références embarquées seulement, pas de MCP) sert ensuite à l'exécution : affiches typographiques en grotesque condensée, menus en tableau comparatif, pas de cartes.

### Implementation principles
- Typographie : Archivo (Google Fonts, axe de largeur 62 à 125). Le nom en capitales condensées très grasses (largeur 62, graisse 800), bord à bord. Le texte en Archivo largeur 100, graisse 400. Aucun italique de mise en valeur, aucune serif.
- Couleur : vermillon de la voile (#D4240A) réservé à l'action et à une grande surface par page (bande d'appel) ; bleu de la banquette (#2A3D5C) pour la bande des plats et le pied ; fond clair froid de la toile (#F3F5F7) ; bleu ciel pâle (#DCE8F3) pour la grille des horaires. Texte bleu-noir (#1F2F4B), jamais noir pur.
- Espacement : marges de section de 96 à 160 px à 1440, 64 à 96 px à 390 ; colonne de lecture de 60 à 70 caractères.
- Imagerie : plats en couleur, cadres francs sans voile ni vignettage ; une seule diagonale de voile qui coupe le coin du héros.
- Hiérarchie : le nom crie une fois (h1 affiche) ; les titres de section sont des phrases en casse normale ; les prix en chiffres tabulaires.

## 2. Direction photo (design-imagery-photography)

Inventaire (script hors dépôt, largeur d'affichage max = largeur native / 1,2) :

| Fichier | Dimensions | Sujet | Point focal | Affichage max |
|---|---|---|---|---|
| 01-salle-tables | 2000×1334 | salle, tables, tableaux | centre-gauche | 1667 px |
| 02-plat-assiette-noire | 2000×1333 | assiette noire vue de dessus | centre (assiette) | 1667 px |
| 03-plat-dressage-sauce | 2000×3000 | sauce versée sur l'assiette | tiers supérieur | 1667 px |
| 04-dessert-assiette-blanche | 2000×1333 | assiette blanche sur rondin | centre | 1667 px |
| 05-terrasse-voile-rouge | 2048×1363 | voile rouge, pierre sculptée | tiers gauche (voile) | 1707 px |
| 06-jardin-salon | 2000×2944 | salon de jardin, prairie | bas | 1667 px |
| 07-terrasse-bassin | 2048×1363 | terrasse et bâtiment, bassin | centre | 1707 px |
| 08-terrasse-table | 2048×1364 | table sous la voile rouge | haut (voile), table centre | 1707 px |
| 09-batiment-etang | 2048×1363 | bâtiment en briques, étang | centre | 1707 px |
| 10-salle-bleue | 2000×1333 | banquette ondulée bleue | centre-droit | 1667 px |
| 11-terrasse-toile-blanche | 2048×1364 | terrasse en bois, campagne | centre | 1707 px |
| 12-table-lampe | 2000×2999 | table, mur de briques | centre | 1667 px |
| 13-table-verres-terrasse | 2048×1364 | verres, huile, poivrier | gauche | 1707 px |
| 14-cuisine-dressage | 2000×3000 | mains en cuisine | centre | 1667 px |
| 15-plat-bois-mise-en-bouche | 2000×1333 | deux mises en bouche | centre | 1667 px |
| 16-chef-facade | 1024×1534 | chef devant l'entrée et l'enseigne | haut (enseigne), centre (chef) | 853 px |
| 17 à 22 (Barabas) | 2048×1152 à 1364 | chambres, piscine, façade | centre | 1707 px |

DA photo : sujet = assiettes et espaces du domaine, lumière du jour chaude, contraste élevé (HDR d'origine, gardé tel quel), profondeur moyenne, composition centrée, présence humaine limitée aux mains et au chef. Traitement commun : **aucun filtre**, cadres francs à angles vifs, fond de chargement de la couleur dominante. Normalisation par le recadrage seulement (`object-position` sur le sujet). Nourriture toujours en couleur, jamais floutée ni assombrie (S4).

Ratios (3) : **4:5** (héros plat de l'accueil, portraits), **3:2** (espaces, plats de support), **21:9** (bande large de la maison).

Héros par page (un seul) et affectation (une photo au plus une fois par page, jamais sur deux héros) :
| Page | Héros | Photos de support |
|---|---|---|
| Accueil | `02-plat-assiette-noire` (4:5, coin coupé en diagonale de voile) | `04-dessert-assiette-blanche` (plats signatures, 4:5), `08-terrasse-table` (domaine, 3:2 sur 7 colonnes) |
| Carte | `03-plat-dressage-sauce` (4:5, à droite du titre) | `15-plat-bois-mise-en-bouche` (menus, 3:2) |
| La maison | `09-batiment-etang` (21:9 sous le titre) | `10-salle-bleue`, `05-terrasse-voile-rouge`, `11-terrasse-toile-blanche` (espaces, 3:2), `14-cuisine-dressage` (4:5), `21-barabas-piscine` (3:2) |
| Infos | `16-chef-facade` (4:5, entrée et enseigne, 520 px max) | `07-terrasse-bassin` (accès, 3:2) |

Substitut graphique : la diagonale de la voile (aplat vermillon) sur les bandes d'appel ; aucune page sans photo.

## 3. Plan de sections (section-layout-systems)

### Accueil
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Héros | identité + promesse + action | Affiche typographique (nom bord à bord) + plat en coin coupé | toile #F3F5F7 |
| Plats signatures (S11, O7) | 4 plats, chacun nom + prix | Liste d'affiche grand corps (ledger typographique) + une photo | bleu banquette |
| Menus (O6) | 2 menus à comparer + menu enfant | Tableau comparatif (split ledger) | ciel |
| Le domaine | contenu émotionnel | Spread asymétrique : photo de la voile sur 7 colonnes, prose courte | toile |
| Horaires (O8, résumé) | 7 jours × 2 services | Grille jours × services compacte | ciel #DCE8F3 |
| Bande d'appel (S13) | action | Bande pleine à bord diagonal | vermillon |
| Pied (S14) | infos pratiques | Colonnes de pied | bleu banquette |

### Carte
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Titre | titre + intro + photo | Côte à côte titre / plat | toile |
| Navigation des rubriques (S10) | ancres | Barre collante | toile |
| Menus | 3 formules à comparer | Tableau comparatif à 3 colonnes | ciel |
| Entrées, plats, fromages, desserts (S9) | 15 plats nom + description + prix | Une seule grille ledger à 2 colonnes | toile |
| Bande d'appel | action | Bande pleine diagonale | vermillon |
| Pied | | Colonnes | bleu |

### La maison
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Titre + photo | titre, chapeau | Titre puis bande photo 21:9 | toile |
| Histoire | récit en étapes | Récit numéroté par étapes réelles (frise sans dates inventées) | toile |
| Espaces (O11) | 3 espaces photographiés | Une section par espace, gauche/droite (rythme voulu, compté comme un motif) | ciel |
| La cuisine | contenu humain | Portrait vertical + prose (editorial spread inversé) | bleu |
| Villa Barabas et prestations | faits | Ledger libellé / valeur + photo | toile |
| Bande d'appel | action | Bande pleine | vermillon |

### Infos
| Section | Forme | Motif | Fond |
|---|---|---|---|
| Titre + adresse | adresse, téléphone, photo de l'entrée | Côte à côte | toile |
| Horaires (S12, O8) | 7 jours × 2 services + fermetures | Grille jours × services | ciel |
| Réserver | 3 canaux | Ledger libellé / valeur | toile |
| Venir | adresse, itinéraire, photo | Spread asymétrique | toile |
| Bande d'appel | action | Bande pleine | vermillon |

Aucun motif trois fois de suite ; pas de rangée de cartes (aucun élément répété ne la justifie).
