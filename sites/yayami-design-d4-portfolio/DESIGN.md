---
version: alpha
name: Yayami Sushi · D4 « Trait rouge sur fond noir »
description: Site vitrine de Yayami Sushi (Namur), sushi et plats chauds à emporter ou livrés. Direction tirée du logo réel (photos/logo.png) et du fond noir des photos studio de la maison.
colors:
  encre: "#000000"
  rouge: "#F1222A"
  rouge-texte: "#C4161D"
  riz: "#FAF8F3"
  riz-ombre: "#EDE9E0"
  gris-nuit: "#9A9690"
  gris-jour: "#5C5853"
  primary: "#F1222A"
  on-primary: "#000000"
  surface: "#FAF8F3"
  on-surface: "#000000"
  surface-inverse: "#000000"
  on-surface-inverse: "#FAF8F3"
typography:
  display-affiche:
    fontFamily: Archivo
    fontSize: 168px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.02em
    fontVariation: "'wdth' 125"
  headline-lg:
    fontFamily: Archivo
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.015em
    fontVariation: "'wdth' 112"
  headline-md:
    fontFamily: Archivo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.1
    fontVariation: "'wdth' 112"
  prix-affiche:
    fontFamily: Archivo
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 125"
  body-lg:
    fontFamily: Archivo
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Archivo
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: Archivo
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
    fontVariation: "'wdth' 125"
rounded:
  none: 0px
  sm: 2px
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
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  trait:
    duration: 240ms
    timingFunction: "cubic-bezier(0.23, 1, 0.32, 1)"
  appui:
    duration: 120ms
    timingFunction: ease-out
components:
  bouton-principal:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
  bouton-principal-survol:
    backgroundColor: "{colors.riz}"
    textColor: "{colors.encre}"
  bande-rouge:
    backgroundColor: "{colors.rouge}"
    textColor: "{colors.encre}"
  section-nuit:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.riz}"
  section-jour:
    backgroundColor: "{colors.riz}"
    textColor: "{colors.encre}"
---

# Yayami Sushi · DESIGN.md (D4)

## Overview

### Implementation principles (tirés de la direction choisie)
- **Typographie** : une seule famille, Archivo (Google Fonts, auto-hébergée : un seul woff2 variable latin, axes wght 400–800 et wdth 100–125). Le nom et les prix d'affiche en Archivo large (wdth 125) grasse, en capitales, comme l'écartement du logo réel ; les titres de section en Archivo semi-large (wdth 112), casse normale ; le corps en Archivo normale 17 px. Pas de serif, pas d'italique de mise en valeur, pas de script (le « Japanese Sushi & take away » manuscrit du site actuel n'est pas repris).
- **Couleur** : le noir pur du fond des photos studio (18 à 23) et le rouge des traits du logo. Le rouge est la couleur d'action et de bandeau plein ; le texte posé sur le rouge est noir (5,0:1). Le riz (#FAF8F3) sert aux sections claires (le blanc du riz du nigiri, photo 23).
- **Espacement** : sections de 96 à 144 px de marge verticale à 1440, 64 à 80 px à 390. Grille de 12 colonnes, marges latérales de 4 vw.
- **Imagerie** : la nourriture pleine, en couleur, posée sans cadre sur le noir (les photos studio n'ont pas de bord : leur fond est le fond de la page). Les photos de téléphone (barquettes, udon) passent dans un cadre franc 4:3, jamais floutées ni désaturées.
- **Hiérarchie** : le nom crie une fois (affiche du héros) ; ailleurs, l'élément le plus gros d'un écran est un prix ou un numéro de téléphone, parce que ce sont les seules choses que le client vient chercher sur un site de commande.
- **Ornement unique** : le trait rouge court du logo (barre des A et jambage du m de `logo.png`). Il marque la rubrique active de la carte, le jour courant des horaires et le soulignement de survol des liens. Rien d'autre ne décore.

### Audit (website-art-direction)
**Portée** : 4 pages (accueil, carte, la maison, infos), public namurois qui commande à emporter ou en livraison, décision : direction visuelle avant code. Horizon : maquette statique.

**Preuves disponibles et limites** : `donnees.json` (carte complète avec prix, 9 menus et box, horaires 7/7, adresse, téléphone, lien de commande, conditions de livraison et d'emporter, paiements). Aucune histoire, aucune équipe, aucun avis, aucune photo de salle ni de façade, aucun réseau social. Les photos sont toutes des photos de produits (24 fichiers) et le logo.

**Observations** (photos et site actuel, matière visuelle seulement) :
- Le logo réel (`photos/logo.png`) est un lettrage blanc, géométrique, très espacé ; les barres des deux A et le jambage du m sont remplacés par des traits rouges peints (#F1222A).
- Sept photos studio (`17` à `23`) posent le produit seul sur un noir pur (pixels d'angle à 0,0,0), avec reflet sous l'objet.
- Les photos de téléphone (`03`, `09`, `10`, `11`, `13`) montrent des barquettes noires de livraison et des nouilles sautées : lumière chaude, cadrage serré.
- Les photos `04` à `08` sont sur fond blanc détouré, d'un autre ensemble.
- Le site actuel est sombre (ardoise, fleurs de cerisier `24-fond-sakura.jpg`) avec un manuscrit « Japanese Sushi & take away » et un bouton rouge.

**Hypothèses de design** : le noir n'est pas ici un réflexe « dark mode » : il est littéralement le fond des meilleures photos et du logo. Le rouge du logo est la seule couleur de marque identifiable. La cerise et l'ardoise sont un décor de catalogue, pas un objet du lieu.

### Trois directions (chacune sur un objet réel)
1. **Trait rouge sur fond noir** — objet : le logo réel (`photos/logo.png`), lu avec le noir des photos studio (`23-nigiri-saumon-noir.jpg`). Concept : le rouge ne sert qu'à ce que le logo lui fait faire, un trait court qui tient une lettre ; sur le site il tient l'action (commander, appeler) et la position (rubrique, jour). Système : noir / rouge / riz, Archivo large en capitales pour le nom et les prix, produits posés sans cadre sur le noir. Risque : site sombre (corrigé par 2 sections claires par page minimum). **Retenue.**
2. **La barquette** — objet : la barquette noire de livraison à compartiments (`03-menu-matsu.jpg`, `09-plateau-barquette.jpg`). Concept : la page découpée en compartiments comme la boîte. **Éliminée** : la grille de compartiments redevient une grille de cartes (le gabarit qu'on cherche à casser), les deux photos sont des photos de téléphone en 4:3 qui ne tiennent pas une page, et n'importe quel traiteur japonais livre dans la même barquette : direction transposable.
3. **Ardoise et cerisier** — objet : le fond du site actuel (`24-fond-sakura.jpg`). Concept : ardoise, baguettes, fleurs roses. **Éliminée** : la fleur de cerisier est le décor par défaut de toute la catégorie « restaurant japonais », l'image ne montre aucune nourriture (contraire à S4) et elle est en 1980 px de large avec un sujet vide au centre : transposable et sans matière.

**Choix motivé** (critères : singularité, faisabilité avec les photos, lisibilité de la carte) : la direction 1 est la seule qui vienne d'un objet propre à Yayami (son lettrage) ; elle exploite les sept meilleures photos telles qu'elles sont (noir sur noir, sans recadrage forcé) ; elle met la carte en noir sur riz, donc lisible, et réserve le rouge à l'action.

### Références d'exécution (Refero, références embarquées, sans MCP)
Les outils Refero en ligne ne sont pas configurés : j'applique le flux « reference-lock » avec les références embarquées (`typography.md`, `color.md`, `anti-ai-slop.md`) et ces modèles d'exécution : affiches typographiques suisses à grotesque large (nom bord à bord, prix en chiffres d'affiche) ; menus de comptoir japonais éclairés (photo produit sur noir + prix en très gros) ; listes de prix de marché (ledger nom … prix). Trait dominant gardé : le contraste brutal de taille entre le nom et le reste. Pas de crème, pas de serif éditorial, pas de mot en italique coloré.

## Colors

Palette relevée sur les fichiers (pipette, médiane des pixels) :
- **Encre `#000000`** : fond des photos `18` à `23` (angles à 0,0,0 sur `23-nigiri-saumon-noir.jpg`). Fond des sections de nuit, de l'en-tête et du pied.
- **Rouge `#F1222A`** : médiane des traits rouges de `photos/logo.png`. Fond plein du bouton principal, du bandeau de chiffres et de la bande d'appel ; texte noir dessus (5,0:1).
- **Rouge texte `#C4161D`** : le même rouge assombri pour le texte rouge sur riz (5,7:1).
- **Riz `#FAF8F3`** : blanc du riz (photo 23). Fond des sections de jour (L ≈ 98 %).
- **Gris nuit `#9A9690`** (7,1:1 sur noir) et **gris jour `#5C5853`** (6,7:1 sur riz) : textes secondaires.

## Typography

Archivo variable auto-hébergée (woff2 Google Fonts, sous-ensemble latin, axes wght 400–800 et wdth 100–125, préchargée, `font-display: swap`). Corps 17 px (1,0625 rem), interligne 1,55, mesure ≤ 68 ch. Échelle : corps 17 · h3 24 (×1,41) · h2 56 à 1440 / 34 à 390 (×3,3) · h1 accueil 168 à 1440 (clamp), h1 intérieur 88 à 1440. Chiffres tabulaires pour prix et heures, `white-space: nowrap`. Repli : `Arial Black`/`Arial` puis `sans-serif`. Un seul fichier de police par visite (variable).

## Layout

Conteneur fluide (pas de colonne de 1 200 px centrée par défaut) : marges de 4 vw, grille de 12 colonnes à ≥ 1024 px. Carte : une grille de 2 colonnes nom … prix à ≥ 1024 px, une colonne en dessous.

## Elevation & Depth

Aucune ombre. La profondeur vient du reflet déjà présent dans les photos studio.

## Shapes

Angles droits (0 px) partout, comme les traits du logo. Pas de pilule, pas de carte arrondie.

## Motion & Micro-interaction

Survols de 180 ms (fond ou trait rouge qui s'étend), appui à 120 ms ; le bouton Commander de l'en-tête reste en contour rouge pour qu'un écran ne porte jamais deux boutons pleins (`scale(0.97)`), `@view-transition { navigation: auto; }` entre pages. Aucune animation d'entrée de contenu : tout est visible sans JS. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Français, tutoiement exclu, vouvoiement court. Titres de section : phrases concrètes tirées des faits de `donnees.json` (prix, pièces, rue, heures). Rien d'inventé : pas d'histoire, pas d'avis, pas de fondateur. Données manquantes omises.

## Components

Bouton principal (rouge plein, texte noir, capitales larges 15 px, icône téléphone pour l'appel), bande d'appel (rouge pleine, numéro en chiffres d'affiche), ledger de prix (nom … pointillé … prix), tableau des horaires (7 lignes, jour courant marqué du trait rouge), navigation de carte collante.

## Do's and Don'ts

### Socle D4 (obligatoire, 17 règles)
- **S1** Do : h1 de l'accueil = « Yayami Sushi », élément le plus gros du premier écran, ≥ 88 px à 1440 (cible 168 px), ≥ 80 % de la largeur à 390 ; paragraphe suivant ≤ 2 lignes. Don't : aucun chiffre ni objet plus haut que le h1 au-dessus de la ligne de flottaison ; jamais le logo bitmap en h1.
- **S2** Do : rouge du logo (`photos/logo.png`) et noir des photos studio (`23-nigiri-saumon-noir.jpg`) ; bandeau plein rouge sur l'accueil. Don't : crème ou gris neutre par défaut.
- **S3** Do : accueil noir → rouge → riz → noir → riz → rouge → noir ; ≥ 2 sections sur riz par page ; une grande surface rouge par page (bande d'appel). Don't : deux sections noires qui se touchent.
- **S4** Do : premier écran de l'accueil = nigiri saumon en couleur (`23`). Don't : aucune barquette, assiette ou verre vide en image principale ; aucun flou, aucune désaturation sur les plats.
- **S5** Do : « Commander en ligne » rouge plein, élément le plus saturé du premier écran ; « Appeler » avec icône téléphone.
- **S6** Do : en-tête collant, « YAYAMI SUSHI » en texte HTML capitales ≥ 13 px ; à 390 une ligne ≤ 64 px, bouton Commander hors du menu replié.
- **S7** Do : à 390 × 844 sans défiler, h1 + bouton principal + photo bord à bord. Don't : rien de décoratif avant le h1.
- **S8** Do : les 47 prix de la carte et les 9 prix des menus affichés, chacun sur la ligne de son plat. Don't : aucune mise en forme qui masque un prix.
- **S9** Do : une seule grille de plats sur la carte, 2 colonnes à ≥ 1024, description sur la ligne du nom quand elle existe, Archivo proportionnelle. Don't : changer de format d'une rubrique à l'autre ; monospace.
- **S10** Do : 8 rubriques → navigation de rubriques collante à 1440 et 390, rubrique active marquée par le trait rouge (IntersectionObserver).
- **S11** Do : l'accueil nomme au moins 3 menus et 3 plats chauds réels avec leurs prix.
- **S12** Do : tableau 7 jours sur la page infos et dans le pied, jour courant marqué en JS, lisible sans JS.
- **S13** Do : chaque page finit avant le pied par la bande d'appel rouge, `tel:` + lien de commande.
- **S14** Do : pied noir (couleur de marque avec le rouge) : adresse + itinéraire, horaires, téléphone, Commander, liens des pages (pas de réseaux : aucun n'existe). Don't : jamais toucher au pied KYW.
- **S15** Do : h1 des pages intérieures dans les 500 premiers pixels à 1440 × 900. Don't : photo pleine largeur au-dessus du titre.
- **S16** Do : chaque lien et bouton change au survol (fond, transform ou `::after`) en 150–300 ms ; `@view-transition { navigation: auto; }` ; tout neutralisé en reduced-motion.
- **S17** Do : titres de section = phrases concrètes du lieu (« Des plateaux déjà composés, de 14,90 € à 42,90 € »). Don't : étiquette seule (« la carte »), triade, slogan creux, tournure « pas X, mais Y », rien d'inventé.

### Hygiène
- Don't : « à confirmer », « source », « non vérifié » ou note de méthode visibles. Une seule mention « Maquette KYW, certaines données sont illustratives » (pied KYW).
- Don't : numéros de rubrique décoratifs, cartes arrondies, ombres, sur-titres en capitales à répétition (≤ 2 par page).
- Do : les numéros de commande de la carte du lieu sont retirés de l'affichage (doublons dans les données, sans valeur pour le lecteur).

## Direction photo (design-imagery-photography)

**DA photo** : sujet = le plat seul, sans personne ; température chaude-neutre ; contraste fort (produit éclairé sur noir) ; profondeur faible ; composition centrée avec espace négatif noir ; aucune présence humaine (aucune photo n'en montre).

**Inventaire** (largeur native → largeur d'affichage maximale = native / 1,2) :
| Fichier | Dimensions | Sujet / point focal | Max affiché | Retenu |
|---|---|---|---|---|
| 23-nigiri-saumon-noir | 1280×929 | nigiri saumon, centre-bas | 1066 px | Héros accueil |
| 18-california-roll-noir | 1280×929 | deux california, centre | 1066 | Carte : tête |
| 19-maki-assortiment-noir | 1280×929 | rangée de maki, centre | 1066 | Maison : froid |
| 21-gyoza-noir | 1280×929 | gyoza sur salade, centre | 1066 | Carte : plats chauds |
| 17-salade-wakame | 1280×929 | bol wakame, centre | 1066 | Carte : salades |
| 20-ramune | 1280×929 | bouteille, centre étroit | 1066 | Maison : boissons |
| 22-biere-asahi | 1280×929 | bouteille + verre | 1066 | Carte : bières |
| 03-menu-matsu | 1440×1080 | barquette pleine | 1200 | Accueil : menus |
| 09-plateau-barquette | 1440×1080 | barquette maki/california | 1200 | Carte : menus |
| 11-udon-scampis | 1440×1080 | scampis sur nouilles | 1200 | Accueil : plats chauds |
| 02-chirashi-bowl | 1440×1080 | bol chirashi, centre | 1200 | Maison : tête |
| 14-tempura-crevettes | 1299×1080 | crevettes + sauce | 1082 | Maison : chaud |
| 10-udon-poulet | 1440×1080 | nouilles poulet | 1200 | Infos : emporter |
| 13-udon-boeuf | 1373×882 | nouilles bœuf | 1144 | réserve |
| 01, 12, 15, 16 | ≤ 1440 | flous ou dominante jaune | — | écartées (qualité) |
| 04 à 08 | ≤ 1080, fond blanc | autre ensemble détouré | — | écartées (incohérentes avec le noir) |
| 24-fond-sakura | 1980×953 | décor sans nourriture | — | écartée (S4, cliché) |

**Ratios** : deux en tout. 4:3 (photos de téléphone en cadre franc, têtes de page et vignettes de rubrique) et 1280:929 (1,38, ratio natif des photos studio posées sans cadre sur le noir : héros de l'accueil, spreads de la maison).
**Traitement commun** : aucun filtre. Les photos studio sont posées sur un fond noir identique au leur (bord invisible) ; les photos de téléphone ont un cadre franc à angle droit. Pas de voile, pas de flou, pas de grain.
**Héros** : un par page (accueil 23, carte 18, maison 02, infos 10), `fetchpriority="high"`, jamais réutilisé sur un autre héros. Une photo au plus une fois par page.
**Substitut sans photo** : le trait rouge et le nom en Archivo large (bande d'appel, temaki, nigiri sans photo propre).

## Plan de sections (section-layout-systems)

| Page | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| Accueil | Héros | nom + promesse + action | affiche typographique + produit sur noir (asymétrique) | noir |
| Accueil | Faits de commande (O4) | 4 faits chiffrés réels | bande de chiffres | rouge |
| Accueil | Menus et box (O7, S11) | 5 formules nom/contenu/prix | ledger d'affiche + artifact plate (03) | riz |
| Accueil | Plats chauds (S11) | 3 plats + 1 photo | editorial spread (photo à fond perdu à droite) | noir |
| Accueil | Emporter / livrer | 2 conditions + horaires du jour | texte en deux colonnes typographique | riz |
| Accueil | Bande d'appel (O13, S13) | téléphone + commande | bande d'appel | rouge |
| Carte | Tête | titre + chapeau + photo | côte à côte | riz |
| Carte | Navigation (S10) | 8 rubriques | barre collante | noir |
| Carte | Rubriques | 56 lignes nom/description/prix | ledger 2 colonnes (même format partout) | riz |
| Carte | Bande d'appel | appel | bande d'appel | rouge |
| Maison | Tête | titre + chapeau + photo | côte à côte | riz |
| Maison | Le froid | familles de sushi + photo studio | spread produit sur noir | noir |
| Maison | Le chaud | plats chauds + photo | ledger + artifact plate | riz |
| Maison | Boissons | ramune et bières | spread produit sur noir | noir |
| Maison | Bande d'appel | appel | bande d'appel | rouge |
| Infos | Tête | titre + adresse + téléphone | typographique | riz |
| Infos | Horaires + adresse (S12) | tableau 7 jours + itinéraire | tableau + ledger | riz-ombre |
| Infos | Livraison | zone + seuil + paiements | ledger sur noir | noir |
| Infos | Emporter | remise + photo | artifact plate | riz |
| Infos | Bande d'appel | appel | bande d'appel | rouge |

Aucun motif trois fois de suite ; pas de rangée de cartes.

## Outils D4

Retenus (5) :
- **O1 Nom en affiche** : « Yayami » est court (6 lettres) et son logo est un lettrage écarté ; le nom en Archivo large grasse bord à bord porte la direction typographique.
- **O2 Héros photo (forme panneau)** : `23-nigiri-saumon-noir.jpg` a un fond noir pur ; posé à droite sur ≥ 55 % de la largeur sur le panneau noir de la même couleur, sans cadre. Pas de façade photographiée, donc pas d'adresse imposée, mais l'adresse est dans le premier écran.
- **O4 Bandeau de chiffres réels** : 4 faits de `donnees.json` (−10 % à emporter, livraison offerte dès 30 €, 7 jours sur 7, 7 codes postaux livrés), chacun avec sa légende d'une ligne. Un seul bandeau sur le site.
- **O7 Plats signatures en affiche** : 9 menus et box à prix fixes réels (14,90 € à 42,90 €) ; 5 en ledger de grand corps avec leur contenu et leur prix.
- **O13 Variantes de la bande d'appel** : le téléphone est le canal de commande ; une phrase différente par page, numéro en chiffres d'affiche ≥ 64 px.

Écartés :
- **O3 Photo pleine largeur à mi-accueil** : aucune photo de plus de 1440 px de large utile (il faudrait ≥ 1728 px à 1440).
- **O5 Note et distinctions** : aucune note ni distinction dans `donnees.json`.
- **O6 Grille complète des tarifs** : 9 formules sur l'accueil recopieraient la carte ; O7 en montre 5 et renvoie à la carte.
- **O8 Horaires en image** : horaires réguliers (12 h–14 h, 18 h–22 h tous les jours) ; un tableau simple suffit, et aucune fermeture n'est connue pour un statut ouvert/fermé.
- **O9 Contraste d'échelle des titres** : l'échelle d'affiche est déjà prise par le nom et les prix ; des titres de section à 80 px leur feraient concurrence.
- **O10 Pages intérieures côte à côte** : utilisé seulement comme tête simple (photo dans la grille), pas comme outil : aucune page d'histoire réelle.
- **O11 Une section par espace** : aucune photo de salle, bar ou terrasse.
- **O12 Index de carte enrichi** : 8 rubriques courtes (56 lignes) ; une barre collante simple suffit.
