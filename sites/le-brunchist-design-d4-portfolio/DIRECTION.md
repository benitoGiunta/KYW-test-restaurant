# Le Brunchist · D4 · direction (website-art-direction, design-imagery-photography, section-layout-systems)

## 1. Direction artistique (website-art-direction)

### Cadre
- Site : vitrine de 4 pages (accueil, carte, maison, infos) pour Le Brunchist, café-brunch, Place d'Armes 8, Namur.
- Public : Namurois et visiteurs qui cherchent un brunch en journée, surtout sur mobile, qui veulent savoir quoi manger, quand c'est ouvert et comment joindre le café.
- Décision : choisir une direction visuelle unique, tirée d'un objet réel du lieu, puis la traduire en principes.
- Contraintes : faits uniquement depuis `donnees.json`, Astro statique, HTML/CSS/JS vanilla, socle D4 (17 règles).

### Inventaire des preuves et limites
| Pièce | Contenu | Limite |
|---|---|---|
| `photos/index.json` | vide | **Aucune photo du lieu, des plats, de la façade ni de logo.** |
| `site-actuel/*.png` | page anti-robot « Confirm you are human » | Aucune matière visuelle du site réel (couleurs, logo, typo inconnus). |
| `dossier.md` | « vaisselle vintage, lieu cosy » (ELLE.be), terrasse (Restaurant Guru) | Matière visuelle seulement, sans image. |
| `donnees.json` | spécialités : eggs benedict, granola maison, jus frais, toast à l'avocat, pancakes, granola bowls ; valeurs local, fait maison ; adresse, téléphone, horaires, réseaux, 2 articles de presse | Pas de carte, pas de prix, pas de note, pas de réservation. |

Conséquence : les objets réels du lieu ne sont connus que par leur nom. Aucun fichier photo ne peut appuyer une direction. L'objet directeur sera donc un **plat réel nommé dans `donnees.json`**, dessiné, jamais photographié ni emprunté à une banque d'images.

### Audit de l'existant
- Observations : aucune identité visuelle accessible (site bloqué, pas de logo). Le nom « Le Brunchist » est court, en un mot fort après l'article. La carte connue tient en 6 plats et boissons. Les horaires sont réguliers (5 jours, même plage 9:30-15:30, lundi et mardi fermés). Deux articles de presse réels, dont un titre qui qualifie le lieu (« le meilleur brunch de Namur », Namur.top 2023).
- Hypothèses : le visiteur décide sur le plat (photo absente : il faut une image de nourriture forte) et sur l'heure (journée seulement : l'horaire doit sauter aux yeux). Le site doit rester vivant malgré l'absence de photo, sans tomber dans la page purement textuelle.

### Trois directions, chacune sur un objet réel nommé
1. **« Le jaune qui coule »** — objet : l'assiette d'eggs benedict (`donnees.json` › specialites[0] ; pas de photo, plat nommé). Concept : la carte du Brunchist dessinée vue de dessus, en aplats francs, comme on regarde son assiette à table. Le jaune d'œuf et la hollandaise donnent l'accent, l'avocat (toast à l'avocat, specialites[3]) donne le fond sombre, la porcelaine de l'assiette donne le fond clair. Le nom en affiche très large, l'assiette posée dans l'espace laissé par « Le ». Système : grotesque à largeur variable (étendue grasse pour le nom, normale pour le texte), cercles d'assiette comme seule forme récurrente, bandeaux pleins jaune et vert. Risques : illustrations à soigner (sinon effet clip-art), jaune exigeant pour le contraste (texte toujours encre sur jaune). Public : immédiat, appétissant, lisible sur mobile.
2. **« La vaisselle chinée »** — objet : la vaisselle vintage citée par le dossier (ELLE.be), sans photo. Concept : liserés de porcelaine ancienne en cadres de section, assiettes à motif en vignettes. Risques : rien ne dit quelle vaisselle (motif, couleur) : tout serait inventé. Une assiette décorée vide en image principale contredit S4. **Transposable** à n'importe quel café « brocante ». **Éliminée.**
3. **« La plaque de la Place d'Armes »** — objet : l'adresse, Place d'Armes 8. Concept : typographie de plaque de rue, plan du centre, repère de place. Risques : aucune image de la place dans le dossier, dessiner la plaque ou le plan reviendrait à inventer un décor ; la direction parle du quartier, pas du brunch ; **transposable** à tout commerce de la place. **Éliminée.**

### Comparaison et choix
| Critère | 1 Jaune qui coule | 2 Vaisselle chinée | 3 Plaque de la place |
|---|---|---|---|
| Singularité (propre au Brunchist) | forte : plat signature cité en premier | faible : cliché café vintage | faible : partagée par la place |
| Faisabilité sans photo | bonne : plats dessinables en aplats vus de dessus | faible : motif inconnu | faible : décor inconnu |
| Lisibilité de la carte | la carte devient une galerie d'assiettes nommées | neutre | neutre |
| Socle S4 (nourriture d'abord) | tenu par construction | contraire (assiette vide) | contraire (pas de nourriture) |

**Choix : direction 1, « Le jaune qui coule ».** Elle est la seule à partir d'un objet propre au lieu qui produit à la fois l'image (le plat dessiné), la palette (jaune, vert avocat, porcelaine) et la forme récurrente (le cercle d'assiette). Les deux autres ont été éliminées comme transposables.

### Exécution (Refero, références embarquées seulement)
Le MCP Refero n'est pas branché : recherche faite avec les références embarquées de la skill (typography, color, anti-ai-slop, craft-details). Décisions retenues : pas de crème + serif + italique (tic n° 4), pas de cartes (tic n° 2), mode clair par défaut, un détail mémorable (l'assiette logée dans la ligne du nom), `text-wrap: balance` sur les titres, jetons avant le code.

### Principes d'implémentation
- Typographie : Archivo (Google Fonts, variable, axe de largeur 62-125). Nom et titres en Archivo étendu (wdth 112-125) gras ; corps en Archivo normal 400, 18 px. Une seule famille, contraste par la largeur et la graisse. Casse normale pour les titres.
- Couleur : jaune d'œuf (accent, boutons, bandeaux d'appel), vert avocat (fond sombre unique, pied), blanc porcelaine (fond clair), encre vert-noir pour le texte. Rouge paprika réservé aux détails d'illustration.
- Espacement : sections de 96 à 160 px en desktop, rythme serré dans les listes.
- Imagerie : plats dessinés vus de dessus en SVG, aplats francs, contour net, sans flou ni ombre portée floue. Pas de photo de banque d'images.
- Hiérarchie : le nom domine l'accueil ; ensuite le nom des plats en grand corps ; l'horaire en grille. Un seul niveau très gros par écran.

## 2. Direction photo (design-imagery-photography)

### Inventaire
`photos/` : 0 fichier. Script d'inventaire : `ls photos/` → `index.json` (tableau vide). Aucune largeur native à mesurer, aucun point focal.

### DA image (fixée avant l'usage)
- Sujet : des plats réels de `donnees.json` uniquement (eggs benedict, toast à l'avocat, pancakes, granola maison, granola bowl, jus frais) et le café de spécialité (`type_cuisine`). Jamais de salle, de vaisselle vide ni de personne.
- Température : chaude (jaunes, bruns de pain grillé), contrebalancée par le vert avocat.
- Contraste : élevé, aplats francs, contour encre de 2 à 3 px.
- Profondeur : nulle (vue de dessus, plan à plat), aucune ombre floue ; une ombre pleine décalée de l'assiette au plus.
- Composition : assiette centrée dans un cadre carré, aliments en triangle autour du centre.
- Présence humaine : aucune.
- Traitement commun : palette restreinte aux jetons du DESIGN.md, contour encre, aucun dégradé.

### Ratios (2)
- 1:1 pour toutes les assiettes (héros, liste des plats, carte).
- 3:2 pour la scène de boisson de la page maison (tasse + verre côte à côte).

### Héros par page (un seul)
| Page | Héros | Taille | Chargement |
|---|---|---|---|
| Accueil | assiette d'eggs benedict, logée dans la ligne « Le » du nom | 300-420 px à 1440, 132 px à 390 | SVG en ligne, aucune requête |
| Carte | aucune image héros : titre seul en haut (S15), assiettes dans la grille | — | — |
| Maison | scène tasse + verre (3:2) à côté du titre (côte à côte étroit) | ≤ 40 % de la largeur | SVG en ligne |
| Infos | aucune image : la grille d'horaires sert de visuel | — | — |

### Affectation (une assiette au plus une fois par page)
| Dessin | Accueil | Carte | Maison | Infos |
|---|---|---|---|---|
| eggs benedict | héros (seul emploi sur l'accueil) | grille | — | — |
| toast à l'avocat | liste des plats | grille | — | — |
| pancakes | liste des plats | grille | — | — |
| granola maison | liste des plats | grille | — | — |
| granola bowl | liste des plats | grille | — | — |
| jus frais | — | grille | scène | — |
| café | section café | grille | scène | — |

Substitut graphique là où il n'y a pas d'image : le cercle d'assiette (porcelaine, liseré encre) porte les jours dans la grille d'horaires.

## 3. Plan de sections (section-layout-systems)

Motifs : A = affiche typographique avec image logée ; L = liste d'affiche (grand corps, une ligne par élément) ; P = plaque d'objet (artifact plate : grand dessin + légende) ; G = grille de jours ; E = double page asymétrique (editorial spread) ; R = registre (ledger : libellé / valeur) ; T = frise (timeline) ; C = bande d'appel pleine ; M = grille de carte (2 colonnes nom-dessin).

### Accueil
| Section | Forme du contenu | Motif | Fond | Socle / outil |
|---|---|---|---|---|
| Héros | nom + promesse + action + presse | A | porcelaine | S1, S4, S5, S7, O1, O5 |
| On vient ici pour ces assiettes-là | 4 plats nommés (l'eggs benedict est déjà le héros) | L | jaune (bandeau plein) | S2, S3, S11, O7 |
| Le café se commande en spécialité | 1 boisson + valeurs | P | porcelaine | — |
| Ouvert en 2022 par un couple namurois | histoire courte + presse | E | vert avocat | S3 |
| Fin d'appel | téléphone | C | jaune | S13, O13 |
| Pied restaurant | adresse, horaires 7 jours, téléphone, réseaux, pages | R + G | vert avocat | S12, S14 |
Suite des motifs : A, L, P, E, C : aucun motif répété.

### Carte
| Section | Forme du contenu | Motif | Fond | Socle / outil |
|---|---|---|---|---|
| Titre | h1 + chapeau + mention des prix | A (sans image) | porcelaine | S15 |
| La carte | 3 rubriques, 7 éléments | M (une seule grille, 2 colonnes ≥ 1024 px) | porcelaine puis bande jaune derrière les rubriques | S8, S9 |
| Fin d'appel | téléphone | C | jaune | S13, O13 |
S10 : 3 rubriques sur moins de 3 écrans, pas de navigation de rubriques exigée.

### Maison
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Titre + scène | h1, chapeau, dessin 3:2 | E (côte à côte) | porcelaine |
| Deux adresses | 2 étapes datées | T | jaune |
| La presse | 2 articles | R | vert avocat |
| Fin d'appel | téléphone | C | jaune |
Suite : E, T, R, C.

### Infos
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Titre + coordonnées | h1, adresse, téléphone, itinéraire | R | porcelaine |
| Horaires | 7 jours | G (O8) | jaune |
| Suivre le café | 2 réseaux | L court | porcelaine |
| Fin d'appel | téléphone | C | jaune (S13) |
Suite : R, G, L, C.


## 4. Écarts constatés au contrôle
- Accueil : l'eggs benedict apparaissait deux fois (héros + liste) ; retiré de la liste (une image une fois par page).
- Carte : la section « valeurs » prévue a été fondue dans le chapeau (contenu trop mince pour une section).
