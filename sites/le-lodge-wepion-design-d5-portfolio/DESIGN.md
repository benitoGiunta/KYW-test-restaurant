---
name: Le Lodge Wépion · D5
colors:
  nuit: "#0c1b57"
  nuit-profonde: "#08123c"
  ambre: "#eaa63a"
  toile: "#eef1f7"
  on-nuit: "#eef1f7"
  on-nuit-doux: "#b9c3e6"
  on-toile: "#0c1b57"
  on-toile-doux: "#4a5689"
  on-ambre: "#08123c"
typography:
  affiche:
    fontFamily: Archivo Expanded
    fontSize: 124px
    fontWeight: "800"
    lineHeight: "0.92"
    letterSpacing: -0.02em
  titre:
    fontFamily: Archivo Expanded
    fontSize: 56px
    fontWeight: "800"
    lineHeight: "1.02"
    letterSpacing: -0.01em
  intertitre:
    fontFamily: Archivo Expanded
    fontSize: 28px
    fontWeight: "800"
    lineHeight: "1.15"
  lecture:
    fontFamily: Source Serif 4
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.55"
  etiquette:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: "500"
    lineHeight: "1.4"
    letterSpacing: 0.02em
rounded:
  none: 0px
  claveau: 4px
  arche: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
components:
  bouton-principal:
    backgroundColor: "{colors.ambre}"
    textColor: "{colors.on-ambre}"
    rounded: "{rounded.claveau}"
    padding: 16px
  bouton-principal-hover:
    backgroundColor: "{colors.toile}"
    textColor: "{colors.on-toile}"
  bandeau-ambre:
    backgroundColor: "{colors.ambre}"
    textColor: "{colors.on-ambre}"
  section-toile:
    backgroundColor: "{colors.toile}"
    textColor: "{colors.on-toile}"
  section-nuit:
    backgroundColor: "{colors.nuit}"
    textColor: "{colors.on-nuit}"
  arche-masque:
    rounded: "{rounded.arche}"
---

# Le Lodge Wépion · DESIGN.md (D5)

## Direction artistique (website-art-direction)

### Cadre et limites des preuves
- Site vitrine de 4 pages + 404 : accueil, carte, maison, infos. Public : habitués namurois de la brasserie et visiteurs de la vallée de la Meuse, qui doivent comprendre en un écran que Wépion est fermé depuis l'incendie et où retrouver l'équipe.
- Preuves visuelles : `photos/` (13 fichiers, dont le logo SVG blanc), captures `site-actuel/`, `dossier.md` (matière visuelle seulement). Faits : `donnees.json` exclusivement.
- Limites : aucune photo nommée d'un plat précis (les assiettes restent des ambiances, jamais légendées d'un nom de plat) ; horaires du lieu provisoire inconnus ; date de réouverture inconnue ; aucune note publique vérifiée.

### Audit de l'existant
- Observations : one-page sombre (noir, blanc cassé, vert-gris du bandeau), serif élégante en titres, logo « LE LODGE » en capitales larges aux O ronds, photos 2024 soignées (salle, terrasse, desserts), carte en diaporama non indexable, annonce Wine & More cachée dans une fenêtre modale.
- Hypothèses : le noir et la serif rangent le Lodge dans le « restaurant chic » générique ; la vue Meuse est son seul vrai atout et elle est traitée en vignette ; l'état réel (fermé, équipe ailleurs) doit être la première information, pas une modale.

### Trois directions, chacune sur un objet réel
1. **La baie cintrée** (objet : la grande arche en plein cintre de la façade, `01-facade-jour.jpg` où l'enseigne LODGE s'y loge, `08-facade-nuit.jpg` où elle est la seule fenêtre allumée au bord de la Meuse, répétée dans les fenêtres cintrées de `10-salle-voutee.jpg`). Concept : on regarde le Lodge par son arche. L'arche devient masque d'image, fond de titre, séparateur, marqueur d'index et élément partagé des transitions. Palette tirée de `08` : bleu de l'heure bleue et ambre des vitres allumées.
2. **Le store tendu de la terrasse** (objet : la toile triangulaire au-dessus de la Meuse, `03-terrasse-meuse.jpg`). Concept : des pans obliques coupent les sections comme la toile coupe le ciel. Palette : bleu pâle du ciel, taupe de la toile, vert des rochers.
3. **Les fraises de Wépion** (objet : coupe de fraises et dessert en coupelle, `04-dessert-coupelle.jpg`, glace et crêpe « Wépion » de la carte). Concept : rouge fraise et crème, un site tea-room.

### Élimination
- Direction 3 éliminée : transposable à n'importe quelle maison de Wépion (la fraise est celle du village, pas du Lodge) et elle mène droit au tic crème + rouge.
- Direction 2 écartée : la seule photo du store fait 1 145 px (affichage maximal 763 px), et des pans obliques forment une charpente générique qui ne se décline pas en composants de liste ou d'index (R1).
- **Direction 1 retenue.** Singularité : l'arche allumée de nuit est la silhouette propre de ce bâtiment (façade et salle). Faisabilité : trois photos de qualité la montrent (`01`, `08`, `10`), deux font 2 400 px. Lisibilité de la carte : l'arche se réduit en claveau (petit cintre) pour l'index et l'état ouvert des familles, sans gêner la lecture. Système (R1) : elle produit cinq composants. Elle porte aussi le récit réel : la fenêtre que l'on veut voir se rallumer après l'incendie.

**Phrase du concept (R1)** : « Le Lodge se regarde par sa baie cintrée, la grande arche de la façade qui reste allumée le soir au bord de la Meuse. »

Refero (exécution seulement) : références de masques en arche plein cintre, de grands titres larges en surimpression d'image et d'index collants à repères graphiques. Elles ne changent pas la direction.

## Implementation principles
- **Typographie** : deux voix. Affiche : Archivo Expanded 800 (capitales larges, écho direct aux lettres larges du logo réel). Lecture : Source Serif 4 400 en 18 px (contraste fort avec la grotesque large ; la serif ne sert qu'au texte courant, jamais en titre, pour sortir du tic « serif d'affiche »). Étiquettes et navigation : Archivo 500. Pas d'italique décoratif.
- **Couleur** : nuit `#0c1b57` (ciel de `08-facade-nuit.jpg`, relevé #011f7f approfondi), ambre `#eaa63a` (vitres allumées de `08`, relevé #af8d51 saturé), toile `#eef1f7` (ciel et toile de `03-terrasse-meuse.jpg`, relevé #adb8d8 éclairci à L ≥ 90). Trois fonds au plus (nuit, toile, ambre en bandeau) et un accent (ambre).
- **Espacement** : rythme 8 / 16 / 32 / 64 / 128 ; les sections photo respirent davantage (128) que les sections de liste (64).
- **Imagerie** : les photos passent dans l'arche ou à fond perdu, jamais en carte arrondie ni avec un filet.
- **Hiérarchie** : un seul effet d'échelle extrême par page ; un seul appel principal ambre par écran.

## Direction photo (design-imagery-photography + R5, R6, R7)

DA photo : lieu et assiettes en lumière chaude de soirée, profondeur de champ courte, aucun visage. Température chaude sur fond froid (le bleu nuit du site). Contraste moyen. Ratios : **arche 4:5** (masque en plein cintre, partout), **3:2** (fond perdu et salle claire). Traitement commun : grain léger 4 % sur les photos en nuit (matière, R9), aucun filtre de désaturation sur les plats.

Classement par qualité (qualité visuelle × résolution native) et affectation :

| Rang | Fichier | Natif | Affichage max (natif / 1,5) | Emplacement | Raison |
|---|---|---|---|---|---|
| 1 | 05-salle-vue-meuse.jpg | 2400×1600 | 1600 | Héros arche de l'accueil (scène pleine page) | Lieu signature (tables face à la Meuse), le plus grand emplacement, résolution suffisante |
| 2 | 08-facade-nuit.jpg | 2400×1600 | 1600 | Fond perdu à mi-accueil (O3), révélé en arche | L'arche allumée elle-même ; seule autre photo ≥ 2 160 px pour 100 vw |
| 3 | 03-terrasse-meuse.jpg | 1145×1145 | 763 | Maison, espace « terrasse » | Meilleure photo mais petite : emplacement moyen |
| 4 | 10-salle-voutee.jpg | 2048×1365 | 1365 | Héros arche de la maison | Fenêtres cintrées : l'objet dans la salle |
| 5 | 02-salle-claire.jpg | 1200×1200 | 800 | Maison, espace « salle claire » | |
| 6 | 04-dessert-coupelle.jpg | 1200×1200 | 800 | Accueil, tea-room (arche) | Produit en couleur |
| 7 | 09-plat-viande-assiette-noire.jpg | 1600×2400 | 1067 | Héros arche de la carte | Produit, portrait adapté à l'arche |
| 8 | 12-plat-feuillete-sauce.jpg | 1600×2400 | 1067 | Accueil, à côté des plats en affiche | Produit chaud |
| 9 | 07-dessert-assiette.jpg | 1600×2400 | 1067 | Carte, sélection (arche réduite) | |
| 10 | 13-plat-viande-panee.jpg | 1600×2400 | 1067 | Carte, sélection (arche réduite) | |
| 11 | 01-facade-jour.jpg | 1280×720 | 853 | Héros arche des infos | La façade et son arche de jour : repère d'accès |
| — | 06-plat-bol-soupe.jpg | 1600×2400 | — | Écartée | Qualité 3, mur rouge qui casse la palette |
| — | 11-photo-enseigne-beau-rivage.jpg | 1600×2400 | — | Écartée | Personne devant une enseigne d'un autre nom |

Un héros par page, jamais deux fois : accueil `05`, carte `09`, maison `10`, infos `01`, 404 `08` recadrée en arche (page hors parcours, aucune autre photo de 404). Aucune photo n'est légendée d'un nom de plat.

**Stratégie sans photo (R7)** : sans objet, toutes les rubriques ont des photos réelles. Là où une image manque (plan d'accès), un dessin au trait de l'arche et du fil de la Meuse, jamais d'icône agrandie.

## Typographie (web-typography)
- Corps 18 px / 1,55, mesure 60 à 70 caractères ; étiquettes 15 px (aucun texte de contenu sous 15 px).
- Échelle à 5 niveaux : 15 · 18 · 28 · 56 · affiche (une fois par page, taille différente par page : accueil 124, carte 110, numéro de la page infos 108 ; h1 de la maison 92 et des infos 88, sous le seuil).
- Prix en chiffres tabulaires, jamais plus grands que le nom du plat. Espaces insécables avant €, dans les heures (9 h 30) et les numéros.
- Polices auto-hébergées woff2 en sous-ensemble latin (≈ 36 Ko au total), préchargées, `font-display: swap`.

## Composants du système de l'objet (R1)
1. **arche-masque** : masque en plein cintre (`border-radius: 999px 999px 0 0`) qui porte la photo de tête de chaque page et les photos de la tea-room, de la maison et de la sélection de carte.
2. **imposte** : changement de section dessiné en demi-cintre (le haut de la section suivante s'arrondit comme l'imposte de la baie). Sur chaque page, au moins une transition de fond passe par lui.
3. **claveau** : petit cintre plein (12 × 14 px) qui sert de marqueur : rubrique active de l'index de carte, famille ouverte (il « s'allume » en ambre), puces des listes de producteurs, repère de la frise.
4. **baie-allumee** : le cadre d'arche vide en trait ambre qui encadre un titre (h1 de la maison, numéro de la page infos, bloc d'état), comme la fenêtre éclairée de `08`.
5. **passage** : transition entre pages par l'arche partagée (`view-transition-name: arche`) : l'image de tête d'une page se fond dans celle de la suivante, 500 ms.

## Do's and Don'ts : socle D5 (R1–R20)
- R1 L'objet directeur devient un système : la baie cintrée produit les 5 composants ci-dessus, présents sur chaque page ; le site ne vaut pour aucun autre restaurant.
- R2 Pas de charpente commune : chaque page a une ouverture propre et une forme exclusive (accueil : scène pleine page dans l'arche ; carte : index en claveaux et familles repliables ; maison : frise des dates réelles ; infos : numéro dans la baie allumée et plan au trait). Au plus 2 sections photo/texte par page, jamais de suite.
- R3 Premier écran plein : aucune zone vide de plus de 200 px dans une colonne à 1440×900 ; titre et arche se chevauchent.
- R4 Titre du héros dominant : h1 ≥ 88 px, plus gros élément du premier écran, phrase « quoi + où ».
- R5 Photos classées, la meilleure au plus grand emplacement, affichage ≤ natif / 1,5, srcset jusqu'à la largeur native, aucun filet, aucune photo en héros sur deux pages.
- R6 Le héros de l'accueil montre le lieu signature (salle face à la Meuse) en couleur.
- R7 Sans photo : stratégie écrite ci-dessus ; jamais d'icône SVG primitive agrandie ; au plus 6 pictos.
- R8 Deux voix typographiques contrastées (grotesque large + serif de lecture), aucun texte sous 15 px, AA, 5 niveaux, un seul effet > 100 px par page, prix jamais plus grand que le nom.
- R9 Palette du lieu (fichier `08-facade-nuit.jpg`, `03-terrasse-meuse.jpg`), 3 fonds et 1 accent, fonds alternés, grain comme matière, changements de section dessinés (imposte).
- R10 Mouvement signé : entrée (l'arche monte, le titre suit), révélation (la façade de nuit s'ouvre en arche au défilement), interaction signature (les claveaux s'allument à l'ouverture d'une famille de carte), passage avec élément partagé (arche, 500 ms), survols sur 2 propriétés pour tous les liens ; tout coupé sous `prefers-reduced-motion`.
- R11 Carte de plus de 60 lignes : familles repliables, filtre, sélection illustrée en tête, index collant aussi en mobile, hauteur mobile à l'ouverture < 6 000 px ; 3 niveaux (suggestions du moment en vedette, sélection avec photo, reste) ; rubriques insécables.
- R12 Tous les prix de donnees.json sur la ligne de leur plat.
- R13 L'accueil nomme au moins 3 plats réels avec prix, en affiche.
- R14 Rien d'incertain affirmé : Wépion est fermé, aucun horaire actif ; l'état (Aquaplane avant le 15/09/2026, Wine & More ensuite) dépend de la date de build ; ni date de réouverture, ni note, ni année d'ouverture non sûres.
- R15 Chaque fait à un seul endroit : l'état complet sur la page infos, une ligne dans le pied ; frise de 3 dates réelles ; format fr-BE ; relecture orthographique automatique.
- R16 Une action principale par écran (Réserver, Barestho) ; le numéro en très grand une seule fois (page infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; plan stylisé sur la page infos ; Facebook et Instagram en avant ; pied du restaurant complet au-dessus du pied KYW inchangé.
- R17 Héros mobile composé à part (object-position explicite) : logo, arche et bouton dans 390×844 ; onglets de carte avec indice de défilement.
- R18 h1 des pages intérieures dans les 500 premiers pixels.
- R19 Liste de livraison : og:* + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque ; le layout fait échouer le build si l'un manque.
- R20 Relecture visuelle composant par composant à 1440 et 390, deux tours au plus.
- Don't : crème + serif d'affiche + mot en italique coloré ; sur-titres en capitales numérotés « 01 · » ; rangées de 3 cartes ; chiffres décoratifs ; « à confirmer », « source », notes de méthode visibles.

## Outils D5
- **Retenu O3 Photo pleine largeur à mi-accueil** : `08-facade-nuit.jpg` (2 400 px) montre l'arche allumée, c'est la scène de l'objet ; légendée d'un avis réel (Louise T.).
- **Retenu O7 Plats signatures en affiche** : boulettes, vol-au-vent, tartares, croquettes de crevettes grises, fraises de Wépion sont les spécialités de donnees.json ; liste typographique en grand corps avec prix.
- **Retenu O10 Pages intérieures en côte à côte** : h1 à gauche, arche photo à droite, sur la maison et les infos.
- **Retenu O11 Une section par espace** : trois espaces photographiés (salle claire `02`, salle face à la Meuse `05`, terrasse `03`) sur la page maison.
- **Retenu O12 Index de carte enrichi** : 14 rubriques regroupées en familles, marqueur claveau tiré de l'objet.
- Écarté O1 Nom en affiche : le nom complet est long et le logo réel le porte déjà ; le h1 dit « quoi + où ».
- Écarté O2 Héros photo à fond perdu : le héros est l'arche ; la façade de jour ne fait que 1 280 px.
- Écarté O4 Bandeau de chiffres réels : année d'ouverture et couverts non sûrs, notes non vérifiées ; aucun trio de chiffres réels.
- Écarté O5 Note et distinctions : aucune note publique vérifiée.
- Écarté O6 Grille complète des tarifs : pas de formule ni de prix fixe.
- Écarté O8 Horaires en image : Wépion fermé, horaires du lieu provisoire inconnus (R14).
- Écarté O9 Contraste d'échelle des titres de section : R8 limite l'effet extrême à une fois par page, déjà pris par le h1.
- O13 retiré (R16).

## Plan de sections (section-layout-systems)

| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Héros | Émotion + identité | Scène pleine page : arche géante + h1 en surimpression (nuit) |
| Accueil | État de la maison | Comparaison de deux lieux | Ledger à deux colonnes Wépion / Erpent (bandeau ambre) |
| Accueil | Plats | Liste de spécialités | Affiche typographique de plats avec prix + une arche photo (toile, entrée par imposte) |
| Accueil | La façade de nuit | Émotion | Fond perdu 100 vw révélé en arche, citation d'avis (nuit) |
| Accueil | Tea-room | Liste courte + produit | Arche photo et colonne de douceurs (toile) |
| Accueil | Appel | Action | Bande d'appel propre à la page (ambre) |
| Carte | Ouverture | Identité + produit | h1 + arche photo, chapeau (nuit) |
| Carte | Suggestions du moment | Vedette (3 plats) | Grande ardoise en ledger (ambre) |
| Carte | Sélection | Plats avec photo | Trois arches réduites légendées de leur rubrique (toile) |
| Carte | Carte complète | Catalogue de 92 lignes | Index collant en claveaux + familles repliables + filtre (toile) |
| Carte | Appel | Action | Bande d'appel propre (nuit) |
| Maison | Ouverture | Récit | Côte à côte h1 / arche photo (O10) (nuit) |
| Maison | Depuis le 21 mai | Processus daté | Frise de 3 dates réelles (exclusive) (toile, imposte) |
| Maison | Trois espaces | Lieux | Une section par espace, alternance gauche/droite (O11) (toile) |
| Maison | Producteurs | Spécifications | Ledger producteurs → plats (nuit) |
| Maison | Appel | Action | Bande d'appel propre (ambre) |
| Infos | Ouverture | Action | Côte à côte h1 / arche façade (nuit) |
| Infos | Où nous trouver | État à deux temps | Bloc d'état en baie allumée + numéro en très grand (exclusif) (ambre) |
| Infos | Accès | Repère spatial | Plan au trait (Meuse, chaussée, arche) + adresses (toile, imposte) |
| Infos | Contact et réseaux | Ledger | Lignes label / valeur (toile) |
| Infos | Appel | Action | Bande d'appel propre (nuit) |

Aucun motif trois fois de suite ; aucune rangée de cartes.

## Écarts assumés (contrôle D5)
- Le pied KYW (`@kyw/footer`) garde son style d'origine : son lien n'a pas le survol sur 2 propriétés de R10, car la feuille du site ne doit jamais le surcharger.
- Règle D1 n° 3 (héros ≥ 60 % de la largeur, voile ≤ 40 %) et n° 10 (chiffre d'affiche autre qu'un prix) non tenues : le socle D5 prime (R3 titre en surimpression de l'arche avec voile, R16 numéro en très grand une fois).
