# Le Lodge Wépion · D4 · direction, photos, plan de sections

Document de travail du harnais D4 (website-art-direction → design-imagery-photography → section-layout-systems). Les faits viennent de `donnees.json` uniquement ; photos et dossier servent de matière visuelle.

## 1. Direction artistique (website-art-direction)

### Cadre
- Site : Le Lodge Wépion, brasserie, restaurant et tea-room au bord de la Meuse. 4 pages : accueil, carte, la maison, infos.
- Public : familles et habitués de Namur, promeneurs de la Meuse, clients qui cherchent où l'équipe travaille depuis l'incendie.
- Décision : le parti pris visuel du site. Contraintes : faits de `donnees.json`, maison de Wépion fermée depuis l'incendie du 21/05/2026, accueil provisoire au Wine & More (Erpent), réservation Barestho et téléphone 0496 92 55 13. Pas de note publique affichable, pas de chiffres réels exploitables.
- Décideur : le porteur. L'étape « stop for approval » est remplacée par un choix motivé (critères : singularité, faisabilité avec les photos, lisibilité de la carte).

### Preuves disponibles et limites
- 12 photos utilisables (shooting soigné : façades jour et nuit, deux salles, terrasse sur la Meuse, 4 plats, 2 desserts). `11-photo-enseigne-beau-rivage` écartée (autre enseigne). Logo SVG blanc « LE LODGE ».
- Limites : aucun plat photographié n'est identifiable avec certitude (pas de légende « vol-au-vent » sur une photo), façade de jour en 1280 px seulement, terrasse en 1145 px, pas de photo du Wine & More.

### Audit de l'existant
- Observations : site Webflow d'une page, palette sombre (noir, blanc cassé, vert-gris), serif fine pour les titres, vidéo de façade en héros, carte en diaporama Google Slides, bouton flottant Réserver.
- Hypothèses : le noir neutre efface ce que les photos montrent (la façade éclairée au crépuscule, le bleu de l'heure bleue sur la Meuse). La serif fine pousse vers le « restaurant chic » générique, loin d'une brasserie familiale. La carte en images empêche de lire les prix.

### Trois directions, chacune sur un objet réel
1. **La demi-lune** : la grande baie cintrée en demi-cercle de la façade, qui s'allume le soir (`08-facade-nuit.jpg`, `01-facade-jour.jpg`, reprise par les fenêtres cintrées de la salle `10-salle-voutee.jpg`). Concept : on regarde le Lodge par sa fenêtre allumée. Système : bleu de l'heure bleue relevé sur le ciel de `08` (#0E1E5B), orange des lampes relevé dans la baie de `08` (#EE8A3E), ciel pâle de `01` (#EEF0FA) pour les fonds clairs. Forme : la demi-lune sert de fenêtre aux photos de plats (haut en plein cintre), jamais en ornement libre. Typo : grotesque large et franche (Archivo), proche des capitales géométriques du logo. Risque : un arc décliné partout deviendrait un tic, donc 2 usages au plus par page. Carte : très lisible, la direction ne touche pas sa grille.
2. **La voile de la terrasse** : le store tendu au-dessus de la terrasse, face aux rochers de la rive d'en face (`03-terrasse-meuse.jpg`). Concept : déjeuner sous toile au bord de l'eau. Système : gris des rochers, vert des berges, toile écrue ; formes triangulaires tendues. Risque : terrasse en 1145 px, impossible en fond perdu ; la palette gris-vert-écru retombe sur le crème générique ; une « voile » se transpose à n'importe quelle terrasse de bord de Meuse. **Éliminée** (transposable, photo trop petite).
3. **La fraise de Wépion** : les fraises de la coupelle et le biscuit marqué du Lodge (`04-dessert-coupelle.jpg`), la glace et la crêpe « Wépion » de la carte. Concept : le tea-room du village de la fraise. Système : rouge fraise, blanc crème, biscuit. Risque : n'importe quel établissement de Wépion peut revendiquer la fraise ; rouge + crème = goût par défaut ; elle réduit une brasserie salée à son dessert. **Éliminée** (transposable à tout Wépion, contraire à la carte qui est d'abord salée).

### Comparaison et choix
| Critère | Demi-lune | Voile | Fraise |
|---|---|---|---|
| Singularité (propre à CE bâtiment) | forte : la baie est l'élément le plus reconnaissable de la façade | faible | faible (le village entier) |
| Faisabilité photo | 08 en 2400 px, 10 en 2048 px, 3 plats verticaux en 1600 × 2400 qui remplissent un cintre | 03 en 1145 px seulement | 04 en 1200 px, une seule photo |
| Lisibilité de la carte | intacte (couleur et cintre hors de la grille) | intacte | risque de rose sur les prix |

**Choix : la demi-lune.** C'est la seule direction qu'on ne peut pas poser sur un autre restaurant : la baie cintrée allumée sur fond de ciel bleu nuit est la vue que tout Namurois a du Lodge depuis la berge. Refero (références embarquées, pas de MCP) sert ensuite à l'exécution seulement : typographie d'affiche large, fonds pleins qui alternent, listes de prix alignées.

### Implementation principles
- Typographie : Archivo variable. Titres en largeur 112 à 118, graisse 700 à 800, casse normale ; corps Archivo largeur 100, 400, 18 px. Pas de serif, pas d'italique de mise en valeur.
- Couleur : bleu nuit #0E1E5B (fonds pleins, texte des titres sur clair), orange lampe #EE8A3E (action principale et une grande surface par page), ciel #EEF0FA et blanc pour les fonds clairs. Rien d'autre.
- Espacement : sections de 96 à 144 px verticaux à 1440, 64 à 80 px à 390 ; contenu jusqu'à 1320 px.
- Imagerie : plats en couleur franche, cadrés serrés, dans un cadre en plein cintre (rayon = demi-largeur) ou un cadre droit ; salles et façades en cadre droit ; aucun voile sur un plat.
- Hiérarchie : un seul très gros niveau par écran (le h1 sur l'accueil, le numéro de téléphone dans la bande d'appel).

## 2. Direction photo (design-imagery-photography)

### Inventaire (largeur d'affichage max = native / 1,2)
| Fichier | Taille | Sujet | Point focal | Affichage max | Verdict |
|---|---|---|---|---|---|
| 01-facade-jour | 1280 × 720 | façade, baie cintrée, de jour | baie au centre (x 55 %, y 45 %) | 1067 px | infos (plaque) |
| 02-salle-claire | 1200 × 1200 | salle blanche, chaises claires | centre | 1000 px | non utilisée (ton froid, redondant avec 10) |
| 03-terrasse-meuse | 1145 × 1145 | terrasse sous store, rochers | tables (y 70 %) | 954 px | maison, espace terrasse |
| 04-dessert-coupelle | 1200 × 1200 | coupelle, fraises, biscuit du Lodge | coupelle (centre) | 1000 px | accueil, tea-room |
| 05-salle-vue-meuse | 2400 × 1600 | tables à la fenêtre, Meuse au soir | fenêtre (x 60 %) | 2000 px | accueil, pleine largeur |
| 06-plat-bol-soupe | 1600 × 2400 | bol et feuilleté, fond rouge | bol (y 60 %) | 1333 px | carte, famille « à partager » |
| 07-dessert-assiette | 1600 × 2400 | dessert meringué | assiette (y 55 %) | 1333 px | carte, famille sucrée |
| 08-facade-nuit | 2400 × 1600 | façade, baie allumée, heure bleue | baie (x 50 %, y 55 %) | 2000 px | maison, héros côte à côte |
| 09-plat-viande-assiette-noire | 1600 × 2400 | viande rosée, assiette noire, verres | assiette (y 68 %) | 1333 px | accueil, héros (cintre) |
| 10-salle-voutee | 2048 × 1365 | salle, fenêtres cintrées, tables rondes | table (x 50 %) | 1707 px | maison, espace salle |
| 12-plat-feuillete-sauce | 1600 × 2400 | feuilleté sur sauce crémeuse | assiette (y 62 %) | 1333 px | accueil, plats maison |
| 13-plat-viande-panee | 1600 × 2400 | viande panée, salade | assiette (y 58 %) | 1333 px | carte, famille « cœur du repas » |

### DA photo
- Sujet : l'assiette pleine d'abord, la salle ensuite, la façade pour situer. Personne à l'image.
- Température : chaude (lampes, bois) ; on garde la couleur d'origine. Contraste moyen à fort, profondeur de champ courte des plats conservée.
- Traitement commun : aucun filtre sur les plats (S4). Sur salles et façades seulement, `filter: saturate(1.04) contrast(1.03)` pour accorder 01 et 03 (plus ternes) au reste. Pas de grain, pas de duotone, pas de vignettage.
- Ratios : **2:3** (plats dans le cintre et colonnes verticales), **3:2** (salles, façades, plaques), **21:9** (bande pleine largeur de 05). Rien d'autre.
- Un héros par page : accueil 09 (cintre), carte aucun héros photo (le h1 et la navigation d'abord, S15), maison 08 (côte à côte), infos 01 (plaque sous le h1).
- Une photo une seule fois par page, jamais sur deux héros. Substitut sans photo : la demi-lune pleine en orange lampe (bande d'appel), jamais une icône.

## 3. Plan de sections (section-layout-systems)

Forme du contenu → motif. Aucun motif 3 fois de suite.

### Accueil
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Héros | nom + où + action + une assiette | split asymétrique : titre d'affiche à gauche, plat dans le cintre à droite (bord à bord à 390) | ciel |
| 2 | Où nous trouver maintenant | avis court, adresse provisoire, lien | bande typographique pleine largeur | nuit |
| 3 | Plats faits maison (S11, O7) | 5 plats réels avec prix | ledger d'affiche (nom en grand, ingrédients, prix) + une photo de support | blanc |
| 4 | La Meuse par la fenêtre (O3) | vue émotionnelle + avis réel | fond perdu 21:9 + légende d'une ligne | photo |
| 5 | Tea-room | 4 douceurs avec prix + photo carrée | editorial spread : photo à gauche, liste à droite | ciel |
| 6 | Bande d'appel (S13, O13) | phrase + numéro géant + réserver | bande pleine couleur avec demi-lune | orange lampe |
| 7 | Pied du restaurant (S14, S12) | adresses, horaires 7 jours, contact | colonnes de ledger | nuit |

### Carte
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Titre | h1 + une ligne | en-tête typographique court | ciel |
| 2 | Navigation de rubriques (S10) | 16 ancres | barre collante défilante | blanc |
| 3 | 4 familles × rubriques (S9) | 107 lignes nom-description-prix | une seule grille 2 colonnes, intertitre de famille avec photo de support | blanc, intertitres ciel |
| 4 | Bande d'appel | appel + numéro | bande pleine | orange lampe |
| 5 | Pied | | ledger | nuit |

### La maison
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Titre (O10) | h1 + chapeau + façade la nuit | côte à côte, photo jusqu'au bord droit | ciel |
| 2 | Ce qu'il y a dans l'assiette | producteurs et maison | ledger étiquette / valeur | blanc |
| 3 | Les espaces (O11) | terrasse, salle cintrée | une section par espace, gauche puis droite (2 fois, pas plus) | blanc puis ciel |
| 4 | Depuis le 21 mai | 3 étapes datées | frise horizontale | nuit |
| 5 | Bande d'appel | | bande pleine | orange lampe |

### Infos
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Titre + deux adresses | comparaison maintenant / Wépion | split ledger 2 colonnes | ciel |
| 2 | Horaires (S12) | 7 jours | grille de 7 jours, jour courant allumé | blanc |
| 3 | La façade | photo + légende + itinéraire | artifact plate | nuit |
| 4 | Contact et réseaux | liens | ledger | blanc |
| 5 | Bande d'appel | | bande pleine | orange lampe |
