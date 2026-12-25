---
version: alpha
name: Tariki — l'affiche de service
description: Site vitrine de Tariki (Namur), mis en page comme la carte imprimée du restaurant ; flamme ocre du logo et braise du feu de bois.
colors:
  papier: "#FFFFFF"
  ocre: "#DAAE6C"
  encre: "#17150F"
  braise: "#A8320A"
  ocre-fonce: "#7A5520"
  gris-encre: "#5C574D"
  braise-claire: "#F2A36B"
  primary: "#A8320A"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#17150F"
typography:
  affiche:
    fontFamily: Schibsted Grotesk
    fontSize: 168px
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: -0.035em
  titre:
    fontFamily: Schibsted Grotesk
    fontSize: 56px
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: -0.02em
  plat-affiche:
    fontFamily: Schibsted Grotesk
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  plat:
    fontFamily: Schibsted Grotesk
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.3
  corps:
    fontFamily: Schibsted Grotesk
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
  libelle:
    fontFamily: Schibsted Grotesk
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.04em
rounded:
  none: 0px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
motion:
  survol:
    duration: 180ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  appui:
    duration: 120ms
    timingFunction: ease-out
components:
  bouton-action:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bandeau-ocre:
    backgroundColor: "{colors.ocre}"
    textColor: "{colors.encre}"
  bandeau-braise:
    backgroundColor: "{colors.braise}"
    textColor: "{colors.papier}"
  bandeau-encre:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.papier}"
---

## Overview

**Direction retenue : « L'affiche de service ».** Le site se lit comme la carte que Tariki imprime pour la salle (`photos/07-carte-midi.jpg`, `photos/06-carte-soir-la-carte.jpg`) : papier blanc, grotesque noire grasse pour les noms de plats, description en romain sur la même ligne, prix calés à droite, filets fins entre les familles, un libellé ocre posé à la verticale dans la marge (« Midi » sur l'affiche), et la bande de contact en bas de feuille. La seule forme libre du site est la flamme ocre du logo (`photos/04-logo-fond-noir.png`) : elle porte l'assiette illustrée du héros, et rien d'autre. La braise (`photos/01-braises.jpg`) donne la couleur de l'action.

### Audit (website-art-direction)

Périmètre : 4 pages (accueil, carte, le chemin, infos), public local namurois qui cherche où manger le midi ou le soir, décision = direction visuelle. Preuves visuelles : 7 fichiers `photos/`, captures `site-actuel/`, `dossier.md` (matière visuelle seulement). Faits : `donnees.json` uniquement.

Limites des preuves : aucune photo de plat, de salle, de façade ni d'équipe. `01-braises` et `02-feu-de-camp` sont des visuels d'ambiance, le second ressemble à une image de banque. `03-arcades` n'est pas le restaurant (rendu de synthèse). Les trois affiches de carte sont des documents, pas des photos.

Observations :
- Le logo est fort : flamme ocre (#DAAE6C mesuré) à bord déchiré, nom arabe calligraphié, « TARIKI » en capitales à empattements, sous-titre en capitales espacées.
- Les affiches de carte sont propres, très lisibles, en grotesque noire sur blanc, avec un seul accent ocre (libellé vertical et coordonnées).
- Le site actuel pose le logo sur un pavé crème au-dessus des braises, puis les affiches en images sur les arcades.

Hypothèses de design :
- Le crème du site actuel est un réflexe de modèle Wix, pas une matière du lieu : l'affiche réelle est sur blanc.
- L'absence de photos de plats est le principal risque : sans nourriture, le site ressemblerait à un dossier de presse.

### Trois directions (chacune sur un objet réel)

1. **L'affiche de service** — objet : la carte imprimée (`07-carte-midi.jpg`). Papier blanc, grotesque grasse, lignes de carte nom / description / prix, libellé vertical ocre, bande de contact. Lisibilité de la carte maximale ; singulier par le libellé vertical et la flamme. **Retenue.**
2. **La tache de flamme** — objet : le logo (`04-logo-fond-noir.png`). Tout le site sur noir, des taches ocre comme cadres de chaque bloc. Rejetée : sombre par défaut, et la tache déclinée en cadre partout devient un motif décoratif répété (refusé par le porteur, s13) ; la carte serait moins lisible.
3. **La braise** — objet : `01-braises.jpg`. Charbon, dégradés rouge-orange, photo en fond partout. Rejetée : transposable à n'importe quelle grillade, photo probablement d'ambiance générique, et une seule photo ne porte pas un site.

Critères de choix : singularité (1 > 2 > 3), faisabilité avec les photos réelles (1 n'en dépend pas, 3 en dépend entièrement), lisibilité de la carte (1 est la carte elle-même). La 1 garde de la 2 la couleur ocre et de la 3 la couleur d'action.

Exécution (Refero, sans MCP, références embarquées) : craft `typography.md`, `anti-ai-slop.md` (pas de crème + serif + italique, pas de cartes, pas de sombre par défaut). Détail mémorable : le libellé vertical ocre de l'affiche, repris en marge de chaque section comme sur la feuille.

### Implementation principles

- Typographie : une seule famille, Schibsted Grotesk (400 à 800), comme l'affiche qui n'en a qu'une. Noms de plats en 700, descriptions en 400 sur la même ligne à ≥ 1024 px. Chiffres tabulaires pour prix et heures.
- Couleur : papier blanc, encre, ocre de la flamme en grands bandeaux, braise réservée à l'action (bouton, bande d'appel).
- Espacement : marges de feuille larges (gouttière 48 px à 1440), sections de 96 à 144 px.
- Image : une photo réelle (braises) en pleine largeur, une illustration d'assiette dans la flamme pour remplacer la photo de plat absente, le logo réel en pièce d'archive sur la page « le chemin ».
- Hiérarchie : le nom en affiche, puis les noms de plats en grand corps ; le reste au corps.

## Colors

Palette tirée du lieu (S2) :
- **Ocre flamme `#DAAE6C`** : relevé sur `photos/04-logo-fond-noir.png` (couleur dominante non noire, 218/174/108). Fond des grands bandeaux (midi, pied du restaurant).
- **Braise `#A8320A`** : relevé sur `photos/01-braises.jpg` (164/47/9). Couleur d'action : bouton Réserver, bande d'appel de fin de page. Texte blanc dessus : 6,7:1.
- **Encre `#17150F`** : le noir de la calligraphie et de l'affiche. Bandeau photo, texte courant (18,3:1 sur papier).
- **Papier `#FFFFFF`** : le blanc réel de l'affiche (`07-carte-midi.jpg`), pas un crème.
- Ocre foncé `#7A5520` pour les libellés ocre sur papier (6,7:1). Gris encre `#5C574D` pour les descriptions (7,2:1).
- Prix braise sur ocre (3,3:1) seulement en corps ≥ 48 px.

## Typography

Schibsted Grotesk, chargée par Google Fonts (`display=swap`, préconnexion). Échelle : 14 / 18 / 19 / 24 / 56 / 168 px à 1440, `clamp()` entre 390 et 1440. Rapport corps → h2 ≥ 3. Mesure du corps : 60 à 68 caractères. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes. Capitales espacées réservées au libellé vertical et aux jours de la grille horaire.

## Layout

Grille de 12 colonnes, conteneur 1344 px, gouttière 48 px (24 px à 390). Les sections sont des bandes pleine largeur qui changent de fond ; aucune carte arrondie, aucune ombre.

### Direction photo (design-imagery-photography)

Inventaire (largeur d'affichage maximale = native / 1,2) :
| Fichier | Dimensions | Sujet, point focal | Affichage max | Usage |
|---|---|---|---|---|
| 01-braises.jpg | 1920 × 1080 | braises et flammes, centre-gauche | 1600 px | **héros de section** accueil (pleine largeur, 21:9) |
| 02-feu-de-camp.jpg | 1024 × 1024 | feu sur fond noir, centré | 853 px | écarté (image de banque probable) |
| 03-arcades.jpg | 1856 × 1472 | couloir d'arcades | — | écarté (n'est pas le restaurant) |
| 04-logo-fond-noir.png | 1320 × 537 (403 × 373 utile) | flamme, calligraphie | 336 px | pièce d'archive, page « le chemin » |
| 05/06/07 cartes | affiches | texte | — | non affichées (documents) |

DA photo : sujet = le feu et la nourriture ; température chaude ; contraste fort, noirs profonds. Ratios : **21:9** (bande pleine largeur), **1:1** (assiette illustrée), **libre** pour le logo (pièce d'archive, non recadrée). Traitement commun : aucun filtre sur les braises (déjà contrastées), aucun vignettage, aucune désaturation. Un héros par page : accueil = assiette illustrée dans la flamme (S4) ; carte, chemin, infos = titre typographique (S15), pas de photo en tête.

Substitut graphique (pas de photo de plat) : **assiette illustrée en SVG**, vue de dessus, houmous à l'huile d'olive et pois chiches, deux brochettes de kefta marquées par la grille, pickles roses, piment vert, sur la flamme ocre du logo. Couleurs pleines, bords nets, pas de flou.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats qui se succèdent et des filets d'encre de 1 px.

## Shapes

Angles droits partout (bouton : 2 px). Une seule forme libre : la flamme ocre, sous l'assiette du héros.

## Motion & Micro-interaction

Emil Kowalski : le site se visite quelques fois, l'animation est rare et sert le retour d'état. Survols : liens soulignés qui s'épaississent (`text-decoration-thickness` + couleur), bouton qui fonce et descend de 1 px à l'appui (`scale(0.97)`), lignes de carte dont le filet passe en ocre. Durées 150 à 250 ms, courbe `cubic-bezier(0.23, 1, 0.32, 1)`. `@view-transition { navigation: auto; }`. Aucune entrée animée au défilement (contenu toujours visible). Tout est neutralisé sous `prefers-reduced-motion`.

## Voice & Content Strategy

Phrases courtes, au présent, faits de `donnees.json` seulement. Titres de section propres au lieu, avec un verbe ou une image concrète. Ce qui manque est omis.

## Components

- En-tête sticky : « TARIKI » en texte, navigation, bouton Réserver (braise) hors menu à 390.
- Ligne de carte : nom (700) / description (400, gris encre) / prix (tabulaire, à droite).
- Grille horaire 7 jours × midi / soir : fermé en encre, aujourd'hui en braise.
- Bande d'appel : fond braise, phrase propre à la page, numéro en chiffres d'affiche.
- Pied du restaurant : fond ocre, adresse + itinéraire, horaires, téléphone, Réserver, Instagram, pages.

### Outils D4

Retenus (5) :
- **O6 Grille complète des tarifs** : le midi a des prix fixes (sandwichs à 9, formule à 17, du mercredi au samedi) ; c'est l'offre la plus claire du lieu, posée en bandeau ocre avec prix d'affiche en braise.
- **O7 Plats signatures en affiche** : la rubrique « Au feu de bois » compte exactement 5 pièces avec prix ; en grand corps, c'est la carte imprimée agrandie (S11).
- **O8 Horaires en image** : horaires irréguliers (midi seulement du mercredi au samedi, lundi et mardi le soir seulement, dimanche fermé) ; grille jours × services. Pas de statut ouvert / fermé (aucune donnée de fermetures ni de jours fériés).
- **O3 Photo pleine largeur à mi-accueil** : `01-braises.jpg` est la seule photo réelle assez large (1920 px) ; elle dit le feu de bois, légendée par la valeur de `donnees.json` « cuisson au charbon et à flamme ouverte ».
- **O13 Variantes de la bande d'appel** : une phrase différente par page, numéro en ≥ 64 px ; le téléphone est le seul moyen de réserver hors du site actuel.

Écartés :
- O1 Nom en affiche bord à bord : à 85 % de la largeur, « Tariki » repousserait l'assiette hors du premier écran (S4 prime) ; le nom reste grand (168 px) sans être bord à bord.
- O2 Héros photo à fond perdu : aucune photo du lieu ni de façade.
- O4 Bandeau de chiffres réels : seulement deux chiffres solides (9 et 17 €), déjà dans O6.
- O5 Note et distinctions : aucune note publique ; la mention Moustique va en une phrase sur la page « le chemin ».
- O9 Contraste d'échelle des titres : le grand corps est déjà pris par le nom et les plats signatures.
- O10 Pages intérieures en côte à côte : aucune bonne photo pour l'histoire.
- O11 Une section par espace : aucun espace photographié.
- O12 Index de carte enrichi : 7 rubriques et 27 lignes ; une navigation simple suffit.

### Plan de sections (section-layout-systems)

Accueil :
| Section | Forme du contenu | Motif | Fond |
|---|---|---|---|
| Héros | nom + promesse + action + image | affiche asymétrique 7/5, assiette dans la flamme | papier |
| Au feu de bois (O7, S11) | 5 plats avec prix | ledger d'affiche, grand corps | papier, filet |
| Braises (O3) | image émotionnelle | bande pleine largeur 21:9 + légende | encre |
| Le midi (O6, S11) | prix fixes, formule | matrice de prix 2 colonnes | ocre |
| Le chemin | séquence de pays | frise horizontale | papier |
| Appel (S13, O13) | action | bande d'appel | braise |
| Pied (S12, S14) | coordonnées, horaires | colonnes de feuille | ocre |

Carte : en-tête typographique → navigation de rubriques sticky (S10) → une grille de plats 2 colonnes (S9) avec libellé vertical par rubrique → appel → pied.
Le chemin : en-tête typographique → frise des pays (séquence) → trois adresses (ledger) → pièce d'archive : le logo (artifact plate) → presse (citation courte) → appel → pied.
Infos : en-tête avec adresse → ledger contact → grille horaire (O8) → appel → pied.

## Do's and Don'ts

Socle D4 (obligatoire) :
- S1 Do : h1 d'accueil = élément typographique le plus gros du premier écran, ≥ 88 px à 1440, nom du restaurant ; paragraphe suivant ≤ 2 lignes.
- S2 Do : palette du lieu, ocre (`04-logo-fond-noir.png`) et braise (`01-braises.jpg`) en accent et en fond de bandeau plein.
- S3 Do : l'accueil change de fond au moins 3 fois ; la braise couvre une grande surface par page (bande d'appel) ; au moins 2 sections claires.
- S4 Do : assiette pleine en couleur dans le premier écran (illustration de nourriture). Don't : verre, assiette ou salle vide en image principale, vignettage, désaturation.
- S5 Do : bouton Réserver plein, braise, élément le plus saturé du premier écran ; icône téléphone sur l'action d'appel.
- S6 Do : en-tête sticky, « TARIKI » en texte HTML ≥ 13 px ; à 390, une ligne ≤ 64 px, Réserver hors du menu replié.
- S7 Do : à 390 × 844, h1 + bouton visibles sans défiler ; rien de décoratif avant le h1.
- S8 Do : tous les prix de `donnees.json` sur la ligne de leur plat.
- S9 Do : une seule grille de plats, 2 colonnes à ≥ 1024 px, description de chaque plat, noms en grotesque proportionnelle, même format pour chaque rubrique.
- S10 Do : navigation de rubriques sticky à 1440 et 390, lien actif par IntersectionObserver.
- S11 Do : l'accueil nomme au moins 3 plats réels avec prix.
- S12 Do : horaires en grille de 7 jours (page infos et pied), jour courant marqué en JS, jours fermés visibles.
- S13 Do : chaque page finit par la bande d'appel braise avec `tel:` et le lien de réservation.
- S14 Do : pied du restaurant complet sur fond ocre au-dessus du pied KYW inchangé.
- S15 Do : h1 des pages intérieures dans les 500 premiers pixels à 1440 × 900.
- S16 Do : survols mesurables (fond, transform ou `::after`) en 150 à 300 ms, `@view-transition`, tout neutralisé en reduced-motion.
- S17 Do : titres de section = phrases propres au lieu, avec verbe ou image concrète. Don't : étiquette seule, triade, slogan creux, « pas X, mais Y ».

Hérités de la direction :
- Don't : crème, serif d'affichage, mot en italique coloré, cartes arrondies, ombres, numérotation 01/02, compteurs.
- Don't : « à confirmer », « source », notes de méthode ; ce qui manque est omis.
- Do : le libellé vertical ocre est le seul ornement ; il vient de l'affiche `07-carte-midi.jpg` (« Midi » en marge).
