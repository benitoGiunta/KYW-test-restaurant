---
version: alpha
name: Escale en Vue ! · D4
description: Guinguette-terrasse saisonnière de Dave. Le site est composé comme l'affiche des horaires 2026 du lieu (cases réglées d'un trait noir épais, pictogrammes de couleur), dans les couleurs du parasol rouge et du logo vert olive.
colors:
  parasol: '#C23B22'
  parasol-hover: '#A52E19'
  olive: '#687C42'
  olive-nuit: '#2E3F1E'
  ciel: '#DCEBF5'
  papier: '#FFFFFF'
  encre: '#1B1F14'
  encre-douce: '#3D4433'
  on-parasol: '#FFFFFF'
  on-olive: '#FFFFFF'
  on-olive-nuit: '#F4F7EE'
typography:
  affiche:
    fontFamily: Urbanist
    fontSize: 104px
    fontWeight: '800'
    lineHeight: '0.95'
    letterSpacing: -0.03em
  titre-section:
    fontFamily: Urbanist
    fontSize: 52px
    fontWeight: '800'
    lineHeight: '1.05'
    letterSpacing: -0.02em
  plat-affiche:
    fontFamily: Urbanist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.05'
  titre-bloc:
    fontFamily: Urbanist
    fontSize: 26px
    fontWeight: '700'
    lineHeight: '1.2'
  corps:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  corps-petit:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  etiquette:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.08em
  numero:
    fontFamily: Urbanist
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1'
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  bouton: 4px
spacing:
  trait: 3px
  xs: 8px
  s: 16px
  m: 24px
  l: 48px
  xl: 96px
  xxl: 128px
motion:
  survol:
    duration: 200ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  appui:
    duration: 140ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
components:
  bouton-appel:
    backgroundColor: '{colors.parasol}'
    textColor: '{colors.on-parasol}'
    rounded: '{rounded.bouton}'
  bandeau-appel:
    backgroundColor: '{colors.parasol}'
    textColor: '{colors.on-parasol}'
  pied:
    backgroundColor: '{colors.olive}'
    textColor: '{colors.on-olive}'
  bande-sombre:
    backgroundColor: '{colors.olive-nuit}'
    textColor: '{colors.on-olive-nuit}'
  bande-ciel:
    backgroundColor: '{colors.ciel}'
    textColor: '{colors.encre}'
---

# Escale en Vue ! · système D4

## Overview

### Implementation principles (website-art-direction, étape 6)
- **Typographie** : une grotesque géométrique (Urbanist), proche du lettrage de l'affiche des horaires 2026 (`site-actuel/horaires-2026.jpg`), pour les titres, en graisse 800 et en casse normale. Figtree pour le texte courant. Pas de serif, pas d'italique de mise en valeur.
- **Couleur** : le rouge du parasol (`photos/01-terrasse-parasol-vue.jpg`, `photos/02-planchette-table-vue.jpg`) pour l'action et la bande d'appel ; le vert du logo (`photos/12-logo.png`) pour la marque et le pied ; le bleu du ciel au-dessus de la vallée (01, 04) comme fond clair ; un vert nuit (ombre de la haie et du verre-tulipe de l'affiche) comme seule couleur sombre.
- **Espacement** : sections de 96 à 128 px, réglées par des traits noirs de 3 px, comme les cases de l'affiche. Aucune carte arrondie flottante.
- **Imagerie** : photos du lieu prises par la maison, lumière de fin d'après-midi, toujours avec la vallée ou la table. La nourriture d'abord (planchette 02 en héros).
- **Hiérarchie** : un seul cri par écran. Le nom en affiche dans le héros ; ailleurs, titres de section en phrases courtes.

### Audit (website-art-direction, étapes 1 à 3)
- **Cadre** : maquette vitrine 4 pages (accueil, à table, le lieu, infos) pour une guinguette ouverte de juin à septembre, réservation au téléphone seulement. Public : promeneurs, familles et habitués de Dave et de Namur.
- **Preuves et limites** : 13 photos (7 exploitables), une affiche d'horaires, un logo vectoriel vert. Ni carte, ni prix, ni histoire, ni avis vérifiés dans les données. Aucune photo de façade utilisable (13 : 400 px). Le site doit donc vivre du lieu, de la semaine et de la vue, pas d'une carte riche.
- **Observations** : le site actuel est une page Divi avec un bandeau bleu ciel, un nom en capitales serif et une photo de terrasse verte. L'affiche des horaires est l'objet graphique le plus net du lieu : tableau à traits noirs épais, trois pictogrammes (verre-tulipe vert, couverts orange « MAISON », couverts bleus « LOCAL »). Le logo est un dessin au trait vert olive (maison, arbre, famille), repris sur l'affiche fixée au mur de pierre (05). Sur les photos, deux couleurs reviennent : le rouge du parasol et le bleu du ciel sur la vallée verte.
- **Hypothèses** : le visiteur vient d'abord vérifier « c'est ouvert quand ? » (4 jours sur 7, saison courte) puis « comment je réserve ? » (téléphone). La vue est la promesse du nom.

### Trois directions, chacune sur un objet réel (étape 4)
1. **L'affiche de la semaine** · objet : l'affiche des horaires 2026 (`site-actuel/horaires-2026.jpg`). Concept : le site se lit comme ce tableau, en cases réglées d'un trait noir de 3 px ; la semaine (quatre jours ouverts) structure l'information ; les couleurs d'action viennent des photos (parasol, logo). Typo : grotesque géométrique comme l'affiche. Risque : sécheresse « tableau » ; compensé par les photos de table et de vallée en grand.
2. **Le parasol rouge sur la vallée** · objet : le parasol rouge de la terrasse (01, 02). Concept : photo panoramique dominante, aplat rouge, ligne d'horizon comme axe de composition. Éliminée : n'importe quelle terrasse avec vue et parasol pourrait la porter ; elle exige des photos larges en haute résolution (01 et 04 font 1 024 et 1 080 px, trop étroites pour un fond perdu de 1 440 px).
3. **Le trait du logo** · objet : le logo dessiné (12) et sa reproduction sur l'affiche du mur de pierre (05). Concept : tout en trait vert à main levée, fonds papier, illustrations au trait. Éliminée : elle pousse vers le fond crème + vert olive « artisanal » que la catégorie produit par défaut, et elle ne montre pas de nourriture (S4) ; elle rend la carte et les horaires moins lisibles.

### Choix motivé (étape 5, remplace « stop for approval »)
| Critère | Affiche de la semaine | Parasol | Trait du logo |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : l'affiche n'existe qu'ici | faible | forte |
| Faisabilité avec les photos | bonne : la photo 02 (1 152 px) porte un héros à 58 % | faible : pas de photo large | moyenne |
| Lisibilité de la carte et des horaires | excellente : c'est un tableau | moyenne | faible |

**Choix : « L'affiche de la semaine ».** Le parasol rouge y entre seulement comme couleur d'action (S2), le logo comme marque.

### Références d'exécution (Refero, sans MCP : références de métier)
Tableaux horaires de gares et affiches suisses à grille réglée (trait épais, chiffres tabulaires, cases pleines pour « fermé ») ; signalétique de marché couverte (gros mots, couleur par fonction). On en garde trois traits : la règle noire épaisse, la case pleine pour « fermé », le gros numéro de téléphone. Rien d'autre n'en est copié.

## Colors

- Accent d'action et bande d'appel : **parasol #C23B22**, relevé sur le parasol de `photos/01-terrasse-parasol-vue.jpg` et `photos/02-planchette-table-vue.jpg` (assombri pour un contraste 5,3:1 avec le blanc).
- Marque et pied : **olive #687C42**, couleur exacte du trait de `photos/12-logo.png` (blanc dessus : 4,6:1).
- Fond clair : **ciel #DCEBF5**, ciel au-dessus de la vallée (01, 04). L = 92 %.
- Seule couleur sombre : **olive-nuit #2E3F1E** (ombre de la haie, verre-tulipe de l'affiche).
- Papier #FFFFFF (le fond de l'affiche), encre #1B1F14.
- Bandeau plein (S2) : bande d'appel parasol sur chaque page ; bande ciel en accueil et au lieu.

## Typography

Urbanist 700/800 (titres, prix, heures, numéro) et Figtree 400/600/700 (texte), Google Fonts, `display=swap`. Corps 18 px, ligne 1,6, mesure ≤ 66 ch. Échelle : corps 18 → h3 26 (1,44) → h2 52 (2,9) → h1 104 (5,8). Chiffres tabulaires pour les heures et le téléphone, `white-space: nowrap`. Capitales espacées seulement pour les étiquettes de moins de 4 mots (au plus 2 par page). `text-wrap: balance` sur les titres.

## Layout

Grille de 12 colonnes, largeur max 1 320 px, gouttière 24 px. Les sections se séparent par un trait noir de 3 px (l'affiche). Ratios photo : 4:5 (portrait), 3:2 (paysage), 16:9 (bande). Aucun autre.

### Direction photo (design-imagery-photography)
DA : lumière naturelle de fin d'après-midi, chaude, contraste moyen, profondeur grande (la vallée nette), sans personnes, table ou terrasse au premier plan. Traitement commun : aucun filtre sur les plats ; léger `saturate(1.05) contrast(1.03)` partout pour unifier les smartphones. Pas de vignettage, pas de désaturation, pas de voile sur les plats.

| Fichier | Taille | Sujet / point focal | Affichage max (natif / 1,2) | Affectation |
|---|---|---|---|---|
| 02-planchette-table-vue | 1152×1536 | planchette et jus, bas-centre | 960 px | **héros accueil** (4:5 desktop, 3:2 mobile) |
| 01-terrasse-parasol-vue | 1024×768 | parasol et table, gauche | 853 px | lieu : la terrasse (3:2) |
| 04-table-panorama-biere | 1080×608 | table, plante, vallée | 900 px | accueil : bande olive-nuit (16:9) |
| 05-terrasse-mur-pierre | 1080×1620 | chaises et affiche au mur | 900 px | lieu : le coin du mur (4:5) |
| 06-bieres-trappistes | 1024×575 | huit bouteilles alignées | 853 px | à table : bières (16:9) |
| 07-pres-transats | 1279×720 | transats jaunes dans le pré | 1 066 px | lieu : le pré (16:9) |
| 03-bol-coucher-soleil | 382×510 | bol-salade au couchant | 318 px | à table : en-tête (4:5, petit) |
| 12-logo | 512×512 (vectoriel tracé) | maison, arbre, famille | — | en-tête, page lieu (substitut graphique) |
| 08, 09, 10, 11, 13 | — | flou, rendu douteux, détail, événement privé, trop petite | — | écartées |

Un héros par page : accueil = 02 ; à table = 03 (petit, à côté du h1, S15) ; le lieu = logo dessiné (substitut graphique tiré du lieu) ; infos = aucun héros photo, la grille des horaires fait office d'image. Une photo au plus une fois par page ; aucune n'est réutilisée sur deux héros.

### Plan de sections (section-layout-systems)
| Page | Section | Forme du contenu | Motif |
|---|---|---|---|
| Accueil | Héros | nom, promesse, action, photo de plat | split asymétrique : panneau ciel 42 % + photo à fond perdu 58 % |
| Accueil | Ce qu'on sert | 4 offres nommées | liste d'affiche typographique (O7), réglée |
| Accueil | Artisans et potager | valeurs + vue | bande pleine olive-nuit, éditorial asymétrique avec photo 16:9 |
| Accueil | La saison | dates + photo terrasse… | (fusionné dans la bande d'appel pour ne pas répéter) |
| Accueil | Appel | téléphone | bande d'appel parasol, numéro en affiche (O13) |
| À table | En-tête | h1, chapeau, petit bol | titre typographique + vignette 4:5 |
| À table | La carte | 3 rubriques, 4 offres | grille unique de 2 colonnes réglée (ledger) |
| À table | Bières | une photo, une ligne | plaque d'objet sur fond ciel (artifact plate) |
| À table | Appel | téléphone, plat sur réservation | bande d'appel parasol |
| Le lieu | En-tête | h1, chapeau, logo dessiné | typographique + dessin |
| Le lieu | Espaces | terrasse, mur de pierre, pré | une section par espace (O11) : gauche, droite, puis plaque large |
| Le lieu | Valeurs | 4 valeurs courtes | ledger sur fond ciel |
| Le lieu | Appel | téléphone | bande d'appel parasol |
| Infos | En-tête | adresse, téléphone, e-mail | titre + ledger des coordonnées |
| Infos | Horaires | 7 jours × heures | frise réglée jours × 11 h–22 h (O8) |
| Infos | Venir | itinéraire, réseaux | split texte + liens |
| Infos | Appel | téléphone | bande d'appel parasol |

Aucun motif trois fois de suite ; pas de rangée de cartes.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats et des traits de 3 px.

## Shapes

Angles droits (cases de l'affiche). Boutons à 4 px. Le seul ornement est le trait noir de l'affiche.

## Motion & Micro-interaction

Survols de 200 ms, courbe `cubic-bezier(0.23, 1, 0.32, 1)` : soulignement en `::after` (scaleX) sur les liens, fond plus sombre et léger relèvement sur les boutons. `@view-transition { navigation: auto; }` entre pages. Aucun contenu caché en attente d'animation. Tout est neutralisé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple. Faits tirés de `donnees.json` uniquement. Pas de prix : « Prix affichés sur place ». La saison 2026 est terminée : on le dit avec ses dates. Pas de note de méthode visible.

## Components

En-tête collant (logo + nom en texte, navigation, bouton Appeler), bouton d'appel plein, liste d'affiche, grille de carte, frise des horaires, bande d'appel, pied du restaurant, pied KYW.

## Do's and Don'ts

### Socle D4 (obligatoire)
- S1 Do : le h1 de l'accueil (le nom) est le plus gros élément du premier écran, ≥ 88 px à 1440, ≥ 80 % de la largeur ou ≤ 3 lignes à 390 ; paragraphe suivant ≤ 2 lignes.
- S2 Do : palette tirée du lieu, parasol (01, 02) en accent et bande pleine, ciel (01, 04) en fond ; pas de noir, blanc ou crème par défaut.
- S3 Do : l'accueil change de fond au moins 3 fois ; l'accent couvre une grande surface par page ; au moins 2 sections claires.
- S4 Do : la planchette (02) pleine, en couleur, dans le premier écran ; jamais de table ou salle vide en image principale ; pas de vignettage ni de désaturation.
- S5 Do : bouton « Appeler » plein parasol avec icône téléphone, élément le plus saturé du premier écran.
- S6 Do : en-tête collant, nom en texte HTML capitale ≥ 13 px ; à 390, une ligne ≤ 64 px, « Appeler » hors du menu replié.
- S7 Do : à 390 × 844, h1 + bouton + photo bord à bord sans défiler ; rien de décoratif avant le h1.
- S8 Do : tous les prix de donnees.json affichés (il n'y en a aucun : « Prix affichés sur place »).
- S9 Do : une seule grille de carte, ≥ 2 colonnes à ≥ 1024 px, description sur chaque plat qui en a une, noms en police proportionnelle.
- S10 Do : navigation de rubriques collante seulement si > 3 rubriques ou > 3 écrans (ici 3 rubriques, 1 écran : sans objet).
- S11 Do : l'accueil nomme au moins 3 plats réels (planchette, parmigiana, tagliatelles fraîches, filet de poulet mariné, bières trappistes).
- S12 Do : horaires en grille de 7 jours sur la page infos et dans le pied, jour courant marqué en JS, jours fermés visibles.
- S13 Do : chaque page finit par une bande d'appel parasol avec le lien `tel:`.
- S14 Do : pied du restaurant complet sur fond olive (adresse + itinéraire, horaires, téléphone, bouton, réseaux, pages), au-dessus du pied KYW inchangé.
- S15 Do : h1 des pages intérieures dans les 500 premiers pixels à 1440 × 900.
- S16 Do : survol mesurable (fond, transform ou `::after`) en 150–300 ms sur chaque lien et bouton ; `@view-transition` ; reduced-motion neutralise tout.
- S17 Do : titres de section en phrases courtes propres au lieu ; Don't : étiquette seule, triade, slogan creux, « pas X, mais Y », invention.

### Garde-fous
- Don't : sur-titres numérotés, compteurs, icônes de puce, cartes arrondies, ombres.
- Don't : avis, notes ou chiffres non présents dans donnees.json.
- Don't : agrandir une image au-delà de natif / 1,2.

## Outils D4

| Outil | Choix | Raison tirée du lieu |
|---|---|---|
| O1 Nom en affiche | écarté | le héros partage l'écran avec la planchette (S4) ; un nom bord à bord repousserait le plat sous la ligne de flottaison |
| O2 Héros photo à fond perdu | **retenu** | la photo 02 fait 1 152 px de large pour ~830 px affichés (58 % de 1 440) : ratio 1,39 ; panneau de texte bleu ciel, couleur du ciel de la photo |
| O3 Photo pleine largeur à mi-accueil | écarté | aucune photo n'atteint 1,2 × 1 440 px (la plus large fait 1 279 px) |
| O4 Bandeau de chiffres réels | écarté | aucun chiffre réel hors horaires (pas de prix, avis non vérifiés) |
| O5 Note et distinctions | écarté | note Google nulle, avis tiers non vérifiés |
| O6 Grille des tarifs | écarté | aucun prix publié |
| O7 Plats signatures en affiche | **retenu** | 4 offres réelles (planchette, plat du jour maison, alternative végé, bières) : liste typographique de 48 px |
| O8 Horaires en image | **retenu** | ouvert 4 jours sur 7 avec des plages irrégulières, et l'affiche des horaires est l'objet directeur : frise jours × heures |
| O9 Contraste d'échelle des titres | écarté | direction « tableau », pas éditoriale ; le seul grand numéral est le téléphone (O13) |
| O10 Pages intérieures en côte à côte | écarté | trop peu de bonnes photos pour un héros latéral par page sans répéter celles des espaces |
| O11 Une section par espace | **retenu** | trois espaces photographiés : terrasse au parasol (01), coin du mur de pierre (05), pré aux transats (07) |
| O12 Index de carte enrichi | écarté | 3 rubriques et 4 offres seulement |
| O13 Variantes de la bande d'appel | **retenu** | le téléphone est le seul canal de réservation : numéro en affiche, phrase différente par page |
