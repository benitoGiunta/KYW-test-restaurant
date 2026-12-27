---
version: alpha
name: Le D'Arville · le lambris bleu
description: Système D5 du D'Arville (Wierde). L'objet directeur est le lambris bleu nuit à crête ondulée et rétroéclairée de la salle (photos/10-salle-bleue.jpg).
colors:
  nuit: "#0d2a47"
  encre: "#0b1c2e"
  ocre: "#f3e2c2"
  rouille: "#9a4a17"
  orange: "#e3722f"
  lueur: "#f4e27c"
  primary: "{colors.orange}"
  on-primary: "{colors.encre}"
  surface: "{colors.ocre}"
  on-surface: "{colors.encre}"
  surface-dark: "{colors.nuit}"
  on-surface-dark: "{colors.ocre}"
typography:
  affiche:
    fontFamily: Marcellus
    fontSize: 152px
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: -0.01em
  titre:
    fontFamily: Marcellus
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.05
  sous-titre:
    fontFamily: Marcellus
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.15
  corps:
    fontFamily: Schibsted Grotesk
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  etiquette:
    fontFamily: Schibsted Grotesk
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.04em
rounded:
  none: 0px
  bouton: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
  vague: 44px
motion:
  survol:
    duration: 220ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  entree:
    duration: 700ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page:
    duration: 520ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  bouton-reserver:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.encre}"
    rounded: "{rounded.bouton}"
  lambris:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.ocre}"
  lueur:
    backgroundColor: "{colors.lueur}"
  mur-ocre:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.encre}"
  prix:
    textColor: "{colors.rouille}"
---

# Le D'Arville · DESIGN.md (D5)

## Overview

**Concept en une phrase (R1).** Dans la salle du D'Arville, un lambris bleu nuit court le long du mur ocre et sa crête ondule, éclairée par-dessous d'une lumière jaune : le site est construit avec ce lambris, sa vague et sa lueur.

### Direction artistique (website-art-direction)

**Cadre.** Site vitrine de 4 pages (accueil, carte, maison, infos) + 404 pour une table gastronomique installée dans une ferme du XIXe siècle à Wierde. Public : clients de la région namuroise qui préparent un repas ou une occasion (couple, famille, séminaire, nuit à la villa Barabas). Décision : quelle direction visuelle porte le site.

**Preuves et limites.** Preuves : 22 photos (2018, `photos/`), captures du site actuel (`site-actuel/`), `dossier.md`. Faits : seulement `donnees.json`. Limites : pas de logo vectoriel (une photo de l'enseigne, `16-chef-facade.jpg`), heures de service inconnues (seuls les jours et services sont connus), prix des desserts absents, aucun avis cité, photos de plats sans nom de plat.

**Audit de l'existant.**
- Observations : le site actuel est un thème WordPress générique (slider, blocs blancs, typographie système), les photos sont bonnes mais petites et sans hiérarchie, la carte est en texte, la réservation passe par un widget flottant. L'enseigne réelle est une capitale à empattements évasés blanche (« Le D'Arville ») avec un arc orange peint autour du D.
- Hypothèses : le lieu se vend par son décor (salle bleue et ocre, terrasses, étang) autant que par l'assiette ; une clientèle de week-end cherche d'abord le jour d'ouverture et la réservation.

**Trois directions, chacune sur un objet réel.**
1. **Le lambris bleu ondulé** (`10-salle-bleue.jpg`) : panneau bleu nuit à crête en vague, rétroéclairé en jaune, sur un mur ocre rouillé. Système : panneaux bleu nuit à bord ondulé, ligne lumineuse qui suit la vague, fonds ocre. Singularité forte (aucune autre salle de la région n'a cette vague bleue et ocre), faisable (la photo est nette et assez large), lisibilité de carte bonne (fond ocre clair, texte encre). Devient des composants : masque, séparateur, fond de titre, survol, transition.
2. **L'arc orange de l'enseigne** (`16-chef-facade.jpg`) : coup de pinceau orange autour du D, sur brique. Système : arcs peints, cercles autour des assiettes rondes (`02`). Risque : l'arc est une copie du logo (interdit pour le h1) et le cercle autour d'une assiette est un motif de restaurant banal. **Éliminée (transposable).** Gardée comme source de la couleur d'action.
3. **Le bassin et sa passerelle** (`09-batiment-etang.jpg`, `07-terrasse-bassin.jpg`) : eau, plantes, briques reflétées. Système : reflets, lignes d'eau. Risque : tout restaurant au bord de l'eau pourrait l'utiliser, et un effet de reflet est un gadget. **Éliminée (transposable).** Gardée pour la photo de héros.
(La voile rouge de la terrasse, `05`, `08`, a été écartée avant comparaison : objet d'été, formes triangulaires qui tirent vers un graphisme géométrique générique.)

**Choix motivé.** Direction 1. Critères : singularité (objet unique au lieu), faisabilité photo (10-salle-bleue, 2000 px, nette), lisibilité de la carte, capacité à devenir un système de composants (R1).

**Références d'exécution (Refero, craft embarqué, pas de MCP disponible).** Pages de grandes maisons d'hôtes et d'hôtels de campagne où un seul matériau signe toutes les pages ; principes repris : une couleur de surface forte tenue sur toute la page plutôt que des cartes, titres d'affiche composés dans la photo, carte en colonnes régulières sur fond clair. Rien n'est copié d'une référence.

### Implementation principles
- Typographie : Marcellus (capitale évasée proche de l'enseigne réelle) pour les titres et le nom ; Schibsted Grotesk pour la lecture. Aucune italique colorée.
- Couleur : bleu nuit du lambris, ocre clair du mur éclairé, orange de l'arc de l'enseigne pour l'action seulement, jaune de la lueur seulement pour la ligne lumineuse.
- Espacement : sections de 96 à 160 px, la vague (44 px) sert de joint entre deux fonds.
- Imagerie : photos chaudes, nettes, contrastées ; deux ratios (3:2, 2:3) plus le héros large ; jamais de filet autour.
- Hiérarchie : un seul niveau d'affiche (> 100 px) par page, toujours différent d'une page à l'autre.

## Colors

Relevé sur `photos/10-salle-bleue.jpg` (lambris #011e3d à #024067, mur ocre #d69932 à #a5551e, lueur #faea83) et `photos/16-chef-facade.jpg` (arc orange de l'enseigne). Valeurs ajustées pour le contraste AA.

- `nuit` #0d2a47 : le lambris. Fond des panneaux à crête ondulée, du héros, du pied.
- `ocre` #f3e2c2 : le mur ocre éclairé. Fond clair principal (texte `encre`, 13,5:1).
- `orange` #e3722f : l'arc de l'enseigne. Bouton d'action (texte `encre`, 5,5:1) et un bandeau d'appel par page.
- `rouille` #9a4a17 : le mur ocre dans l'ombre. Prix et liens sur fond ocre (4,9:1).
- `lueur` #f4e27c : le rétroéclairage. Seulement la ligne lumineuse sur la crête des vagues.
- Trois fonds au plus : nuit, ocre, orange.

## Typography

Deux voix (R8) : Marcellus, capitale à empattements évasés comme l'enseigne murale, et Schibsted Grotesk, grotesque de lecture (sous-ensemble latin). Échelle à 5 niveaux : affiche (une fois par page, de 96 à 168 px, taille différente par page), titre 56, sous-titre 30, corps 18, étiquette 15. Aucun texte de contenu sous 15 px. Chiffres tabulaires pour prix et jours. Polices auto-hébergées (woff2 latin, 52 Ko au total), préchargées.

## Layout

Grille de 12 colonnes, marge 5 vw, largeur de lecture 62 ch. Aucune boîte de 1 200 px centrée par défaut : les panneaux de lambris vont bord à bord, le texte s'aligne sur la colonne 2.

## Shapes

Angles droits partout (le lambris est une planche), sauf le bouton d'action (pilule, comme le trait de pinceau de l'enseigne). La seule courbe du site est la vague.

## Motion & Micro-interaction

- Entrée (accueil) : la photo se pose (échelle 1,04 → 1), le lambris monte de 40 px, puis le h1, la phrase et le bouton, décalés de 70 ms. 700 ms en tout.
- Révélation : la lueur de chaque vague s'allume au défilement (tracé de 0 à 100 %). Sans JS, elle est allumée.
- Interaction signature : la crête du lambris du héros glisse doucement sous le pointeur (déphasage horizontal), et le soulignement des liens se met à onduler au survol.
- Transition de page : `@view-transition` multipage, élément partagé `lambris` (le panneau de titre) et `titre-page` (h1), 520 ms.
- Survols : au moins deux propriétés (couleur + forme du soulignement, ou fond + translation) sur tous les liens du site restaurant.
- `prefers-reduced-motion` : tout est coupé, états finaux affichés.

## Voice & Content Strategy

Phrases courtes, concrètes, au présent, tirées des faits de `donnees.json`. Pas de triade, pas de « pas X, mais Y », pas de slogan. Les manques sont dits en formule client (« Heures de service au téléphone », « Prix des desserts affichés sur place »).

## Components

Composants tirés de l'objet (R1), présents sur chaque page :

1. **`lambris`** : panneau bleu nuit dont le bord supérieur est la vague de la banquette (période 360 px, amplitude 22 px). Accueil : moitié basse du héros. Pages intérieures : fond du titre de page. Pied : bord supérieur du pied du restaurant.
2. **`lueur`** : ligne jaune floutée qui suit la crête de chaque vague, comme le rétroéclairage. Elle s'allume au défilement (révélation R10). Sert de séparateur dessiné entre deux fonds.
3. **`fenetre-ondulee`** : masque d'image dont le bord inférieur ondule (la photo est « posée derrière » le lambris). Sur chaque photo d'emplacement principal.
4. **`trait-vague`** : soulignement des liens de texte, droit au repos, qui ondule au survol (interaction signature).
5. **`mur-ocre`** : fond ocre avec un grain de plâtre très léger (matière, R9).

## Images (design-imagery-photography)

**DA photo** : sujets = le lieu (salles, terrasses, étang, façade) et des assiettes vues en plongée ; température chaude ; contraste fort, noirs denses ; profondeur moyenne ; composition décentrée ; présence humaine rare (le chef, des mains). Traitement commun : léger réchauffement (`saturate(1.05) contrast(1.04)`) ; le grain de plâtre reste sur les fonds ocre, jamais sur les photos ; pas de duotone. Ratios : héros large (accueil, fond perdu), 3:2 (emplacements), 4:5 (portrait du chef). Un héros par page.

**Classement (R5) et affectation.** Affichage maximal = largeur source / 1,5 (1 333 à 1 365 px pour les 2000-2048 px, 683 px pour la 1024 px).

| Rang | Photo | Qualité | Emplacement | Raison |
|---|---|---|---|---|
| 1 | 09-batiment-etang | 5 | Héros de l'accueil (lieu signature, R6) | Ferme en briques, étang, terrasse : le lieu en une image |
| 2 | 07-terrasse-bassin | 5 | Accueil, section domaine | Même qualité, autre angle |
| 3 | 10-salle-bleue | 4 | Accueil, scène pleine page de l'objet | C'est l'objet directeur, montré en entier |
| 4 | 04-dessert-assiette-blanche | 4 | Accueil, assiette sous le héros ; carte | Assiette la plus nette |
| 5 | 02-plat-assiette-noire | 4 | Carte, signatures | Assiette ronde en plongée |
| 6 | 16-chef-facade | 4 | Héros de la page maison (O10) | Le chef sous l'enseigne réelle (683 px max) |
| 7 | 01-salle-tables | 4 | Maison, la salle aux tableaux | Deuxième salle |
| 8 | 05-terrasse-voile-rouge | 4 | Infos, accès | Terrasse côté jardin |
| 9 | 20-barabas-facade | 4 | Maison, villa Barabas | Façade blanche de la villa |
| 10 | 17-barabas-suite-orientale | 4 | Maison, villa Barabas | Suite colorée |
| 11 | 21-barabas-piscine | 4 | Maison, villa Barabas | Piscine chauffée |
| 12 | 15-plat-bois-mise-en-bouche | 3 | Carte, menus (petit format) | Mises en bouche des menus |
| — | 03, 14 (portraits cuisine) | 3 | Écartées | Floues au tiers, portrait mal adapté |
| — | 06-jardin-salon | 3 | Écartée | Ciel dominant, sujet petit |
| — | 08, 11, 13 (terrasses) | 4 | Écartées | Redondantes avec 05, 07, 09 |
| — | 12-table-lampe | 3 | Écartée | Portrait bruité |
| — | 18, 19, 22 (Barabas) | 4 | Écartées | Trois photos de la villa suffisent |

**Sans photo (R7)** : sans objet, le lieu a des photos de plats et de salle. Aucune icône agrandie en héros ; pas de pictos.

## Do's and Don'ts

### Socle D5 (R1–R20)
- R1 Do : l'objet (lambris ondulé, lueur, fenêtre ondulée) est un composant visible sur chaque page. Don't : un décor valable pour un autre restaurant.
- R2 Do : une ouverture propre par page, une scène pleine page sur l'accueil, une forme exclusive par page, au plus 2 sections photo/texte par page jamais de suite. Don't : héros nom géant + 50/50 → liste à filets → bloc photo/texte → bande au numéro géant → pied en colonnes.
- R3 Do : premier écran plein à 1440×900, titre et image composés ensemble (le h1 chevauche la photo et le lambris). Don't : vide de plus de 200 px dans une colonne.
- R4 Do : h1 de l'accueil = « Le D'Arville », plus gros texte du premier écran, ≥ 88 px.
- R5 Do : photos classées (table ci-dessus), affichage ≤ largeur source / 1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages.
- R6 Do : le héros montre le lieu signature (09-batiment-etang) et une assiette en couleur. Don't : salle vide ou photo floue en grand.
- R7 Do : stratégie sans photo sans objet ici. Don't : icône SVG agrandie en héros, plus de 6 pictos.
- R8 Do : Marcellus + Schibsted Grotesk, corps ≥ 15 px, AA, 5 niveaux, un seul effet > 100 px par page et jamais la même taille sur deux pages. Don't : prix plus grand que le nom du plat.
- R9 Do : accent et fonds tirés de 10-salle-bleue et 16-chef-facade, 3 fonds au plus (nuit, ocre, orange), alternance, grain de plâtre, changements de section dessinés par la vague. Don't : filet systématique entre sections.
- R10 Do : entrée, révélation de la lueur, interaction signature (crête et soulignement ondulés), transition à élément partagé 520 ms, survols à 2 propriétés, tout coupé en reduced-motion.
- R11 Do : la carte compte 15 plats + 4 menus (entre 15 et 60 lignes) : grille régulière, navigation collante qui suit la lecture, 3 niveaux (vedette : le homard ; signatures avec photo ; reste), rubriques insécables, « prix affichés sur place » une seule fois. Don't : column-count sur la carte entière.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : l'accueil nomme au moins 3 plats avec leur prix.
- R14 Do : heures inconnues → « Heures de service au téléphone » ; menu « Tendance de saison » à deux états selon la date de build (avant ou après le 20/12/2026) ; fermetures 2027 affichées selon la date de build ; note Gault&Millau contradictoire → « recommandé par Gault&Millau » sans note. Don't : statut ouvert/fermé, « à confirmer », « source ».
- R15 Do : horaires complets seulement sur la page infos (tableau, les jours diffèrent), une ligne dans le pied ; chaque fait développé à un seul endroit ; formats fr-BE (73 €, 23 h). Don't : titre de section qui reformule un plat.
- R16 Do : un bouton principal « Réserver une table » (lien Zenchef réel) par écran ; téléphone en très grand une seule fois (page infos) ; une fin d'appel propre à chaque page ; en-tête sticky avec le nom en texte HTML (pas de logo vectoriel) ; liens externes signalés (↗) ; plan stylisé sur la page infos ; Facebook mis en avant ; pied du restaurant complet au-dessus du pied KYW inchangé.
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844, rien de coupé ; barre de rubriques de la carte avec indice de défilement ; commandes d'en-tête au même style.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og:* + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices woff2 ≤ 60 Ko préchargées, images WebP (l'AVIF de sharp sortait plus lourd ici) ; contrôle bloquant au build (`livraison.mjs`).
- R20 Do : relecture visuelle composant par composant à 1440 et 390 après build, deux tours au plus.

## Outils D5

| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | Écarté | Il demande une grotesque grasse bord à bord ; le nom est composé en Marcellus, la capitale de l'enseigne, dans le héros composé. |
| O2 Héros photo à fond perdu | **Retenu** | 09-batiment-etang (qualité 5) avec le lambris qui monte dans la photo ; la photo est limitée à 1 365 px (R5), le lambris va bord à bord. |
| O3 Photo pleine largeur à mi-accueil | **Retenu** | La salle bleue est l'objet directeur : elle doit être vue en entier, en grand, et sa vague se prolonge en dessin. |
| O4 Bandeau de chiffres | Écarté | Pas 3 chiffres sûrs (note Gault&Millau contradictoire, heures inconnues) ; motif signalé par l'anti-slop. |
| O5 Note et distinctions en clair | **Retenu** | Tripadvisor 4,5/5 sur 545 avis et la recommandation Gault&Millau, en clair dans le premier écran. |
| O6 Grille des tarifs | Écarté | Les menus vivent sur la carte (matrice comparée) ; l'accueil ne recopie pas la carte. |
| O7 Plats signatures en affiche | **Retenu** | Homard du vivier, sole meunière, lièvre en deux préparations, chariot de fromages : liste de grand corps avec prix. |
| O8 Horaires en image | **Retenu** | Services irréguliers (jeudi soir, vendredi et samedi midi et soir, dimanche midi) : grille jours × services ; aucun statut ouvert/fermé (heures inconnues, R14). |
| O9 Contraste d'échelle des titres | Écarté | R8 limite l'échelle extrême à une fois par page. |
| O10 Pages intérieures en côte à côte | **Retenu** | Page maison : titre à gauche, le chef sous l'enseigne réelle à droite. |
| O11 Une section par espace | Écarté | Alternance photo/texte répétée, contraire à R2. |
| O12 Index de carte enrichi | Écarté | Carte courte (5 rubriques, 19 lignes). |

## Plan de sections (section-layout-systems)

Accueil (`/`)
| Section | Forme du contenu | Motif |
|---|---|---|
| Héros | Lieu + nom + action | Scène composée : photo à fond perdu, lambris ondulé qui monte, h1 en surimpression |
| Assiettes | 4 plats signatures avec prix | Liste d'affiche (O7) sur mur ocre, une assiette en détourage franc |
| La salle | Émotion, l'objet lui-même | **Scène pleine page** : photo de la salle bleue, la vague sort de la photo en dessin (O3) |
| Le domaine | Récit court (terrasse, étang, villa) | Editorial spread asymétrique (photo/texte n° 1) |
| Appel | Réserver le week-end | Bandeau orange à crête ondulée |

Carte (`/carte/`)
| Section | Forme du contenu | Motif |
|---|---|---|
| Ouverture | Titre + navigation | Fond de titre lambris + barre de rubriques collante |
| Menus | 2 menus comparés + enfant + bon plan | **Matrice comparée** (exclusive à la carte) |
| Vedette | Le homard du vivier | Plaque vedette sur nuit |
| Entrées, plats, fromages, desserts | Lignes nom / description / prix | Grille régulière à 2 colonnes, rubriques insécables, une photo par rubrique au plus |
| Appel | Réserver ou appeler pour un groupe | Bandeau orange |

Maison (`/maison/`)
| Section | Forme du contenu | Motif |
|---|---|---|
| Ouverture | Titre + chef | Côte à côte (O10) sur lambris |
| Récit | Étapes de l'histoire (ferme, restaurant, villa, prairie, gîte) | **Récit collant** (sticky story, exclusif) |
| La salle aux tableaux | Une photo, une phrase | Plaque d'artefact (photo/texte n° 1) |
| Villa Barabas | Chambres, piscine, petit-déjeuner | Bande d'images défilante + ledger des prestations |
| Appel | Offrir, réserver une chambre | Bandeau orange |

Infos (`/infos/`)
| Section | Forme du contenu | Motif |
|---|---|---|
| Ouverture | Titre + téléphone géant (unique sur le site) | Fond de titre lambris |
| Jours de service | 7 jours × 2 services | **Grille horaire** (O8, exclusive) |
| Fermetures | Dates 2027 | Ledger |
| Accès | Adresse, plan stylisé, itinéraire | Plan dessiné + colonne d'adresse |
| Appel | Réserver en ligne | Bandeau orange |
