---
version: alpha
name: Café Fleuri D4
description: Café-brunch, Rue des Fossés Fleuris 38, Namur. Direction « le verre de limonade framboise » (voir DIRECTION.md).
colors:
  primary: "#B5123D"
  framboise: "#B5123D"
  framboise-hover: "#930E31"
  framboise-noire: "#3A0A19"
  citron-pale: "#FFF2A6"
  citron-vif: "#F4D232"
  rose-pale: "#FCE3EA"
  blanc: "#FFFFFF"
  texte-doux: "#5A2232"
  erable: "#C8701A"
  gravlax: "#F08A6C"
  avocat: "#7A9A2E"
typography:
  affiche:
    fontFamily: Bricolage Grotesque
    fontSize: 232px
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: -0.035em
    fontVariation: "'wdth' 75"
  titre-section:
    fontFamily: Bricolage Grotesque
    fontSize: 64px
    fontWeight: 800
    lineHeight: 1.0
    letterSpacing: -0.02em
    fontVariation: "'wdth' 80"
  titre-page:
    fontFamily: Bricolage Grotesque
    fontSize: 96px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.03em
    fontVariation: "'wdth' 78"
  plat-affiche:
    fontFamily: Bricolage Grotesque
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.05
    fontVariation: "'wdth' 85"
  prix-affiche:
    fontFamily: Bricolage Grotesque
    fontSize: 88px
    fontWeight: 800
    lineHeight: 1.0
    fontFeature: "'tnum' 1"
  titre-3:
    fontFamily: Figtree
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
  corps:
    fontFamily: Figtree
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  corps-petit:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  libelle:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.06em
rounded:
  none: 0px
  bouton: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 96px
  xxl: 144px
  gouttiere: 32px
motion:
  survol:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  appui:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  sirop:
    duration: 1600ms
    delay: 300ms
    timingFunction: cubic-bezier(0.32, 0.72, 0, 1)
components:
  bouton-appel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.blanc}"
    rounded: "{rounded.bouton}"
    padding: 16px
  bouton-appel-hover:
    backgroundColor: "{colors.framboise-hover}"
    textColor: "{colors.blanc}"
  bande-appel:
    backgroundColor: "{colors.framboise}"
    textColor: "{colors.blanc}"
  fond-clair:
    backgroundColor: "{colors.citron-pale}"
    textColor: "{colors.framboise-noire}"
  fond-rose:
    backgroundColor: "{colors.rose-pale}"
    textColor: "{colors.framboise-noire}"
  prix-sur-rose:
    backgroundColor: "{colors.rose-pale}"
    textColor: "{colors.framboise}"
  bandeau-citron:
    backgroundColor: "{colors.citron-vif}"
    textColor: "{colors.framboise-noire}"
  pied-restaurant:
    backgroundColor: "{colors.citron-vif}"
    textColor: "{colors.framboise-noire}"
  illus-sirop:
    backgroundColor: "{colors.erable}"
    textColor: "{colors.framboise-noire}"
  illus-gravlax:
    backgroundColor: "{colors.gravlax}"
    textColor: "{colors.framboise-noire}"
  illus-avocat:
    backgroundColor: "{colors.avocat}"
    textColor: "{colors.framboise-noire}"
  texte-secondaire:
    backgroundColor: "{colors.citron-pale}"
    textColor: "{colors.texte-doux}"
---

# Café Fleuri · DESIGN.md (D4)

## Overview

Direction : **le verre de limonade framboise maison** (objet réel cité par les clients, `donnees.json` → `extraits_avis[2]`, `specialites[2]`). Détails, audit et directions rejetées : `DIRECTION.md`.

Implementation principles :
- **Typographie** : Bricolage Grotesque grasse, axe de largeur resserré (wdth 75–85), pour le nom en affiche, les titres de page, les plats signatures et les prix. Figtree pour tout le texte courant. Aucun serif, aucun italique de mise en valeur, aucun mot recoloré dans un titre.
- **Couleur** : framboise pour l'action et les grandes surfaces ; citron pâle et rose pâle pour les fonds clairs ; framboise noire pour le texte et le seul fond sombre (barre des rubriques) ; citron vif pour le pied. Érable, gravlax, avocat seulement dans les illustrations.
- **Espacement** : bandes pleines bord à bord, 96 à 144 px de marge verticale à 1440, 64 à 80 px à 390 ; aucune carte arrondie ni ombre.
- **Imagerie** : illustrations de nourriture en aplats francs, une par page en héros, jamais deux fois la même.
- **Hiérarchie** : le nom crie une fois (accueil) ; un seul élément très gros par écran ; prix de formule en chiffres d'affiche.

## Colors

**S2, palette tirée du lieu.** Le dossier ne contient **aucune photo** (`photos/index.json` = `[]`, `site-actuel/` = page de blocage Cloudflare). Les deux couleurs dominantes viennent donc de l'aliment signature nommé par les clients, la limonade maison à la framboise : **framboise `#B5123D`** (le sirop) et **citron `#FFF2A6` / `#F4D232`** (la limonade). Fichier de référence : l'illustration `src/assets/illus/limonade.svg`, dessinée d'après cet aliment (substitut graphique, faute de photo).

- `framboise` `#B5123D` : bouton d'appel, bandes d'appel de fin de page, panneau des signatures de l'accueil, prix d'affiche sur fond rose. Contraste avec blanc 6,7:1.
- `framboise-noire` `#3A0A19` : texte, barre des rubriques de la carte. Seul fond sombre du site.
- `citron-pale` `#FFF2A6` : fond clair principal (L ≈ 94 %). Pas de crème neutre.
- `rose-pale` `#FCE3EA` : second fond clair (L ≈ 92 %).
- `citron-vif` `#F4D232` : pied du restaurant et un bandeau par page au plus, texte framboise noire (11:1).
- `erable`, `gravlax`, `avocat` : illustrations seulement.

## Typography

Choix (web-typography) : Bricolage Grotesque a une vraie personnalité de grotesque à l'encre grasse et un axe `wdth` qui permet le nom bord à bord sans changer de famille ; Figtree est une sans géométrique-humaniste à grand œil, lisible à 16–18 px. Deux familles, rôles distincts. Corps 18 px desktop, 17 px mobile, 1,6 d'interligne, mesure ≤ 66 caractères. Échelle des titres : corps 18 → h3 24 → h2 64 (≥ 3,5 ×) → h1 page 96 → affiche 232. Chiffres tabulaires pour prix et horaires, `white-space: nowrap`. `text-wrap: balance` sur les titres. Polices chargées par Google Fonts avec `display=swap` et `preconnect` ; repli `Arial Narrow`/`system-ui` ajusté.

## Layout

Grille 12 colonnes, gouttière 32 px, marge latérale `clamp(20px, 4vw, 64px)`, contenu jusqu'à 1312 px ; le nom en affiche et les bandes pleines vont bord à bord. Ratios d'illustration : **21:9** (héros accueil), **4:3** (héros intérieurs), **1:1** (illustrations de soutien).

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats de couleur qui se succèdent.

## Shapes

Angles droits partout, sauf les boutons en pilule (seule forme ronde, rappel du verre vu de dessus).

## Motion & Micro-interaction

Emil Kowalski : survols en 200 ms `cubic-bezier(0.23, 1, 0.32, 1)`, appui `scale(0.97)` en 140 ms, survols seulement sous `@media (hover: hover)`. Un seul mouvement d'ambiance : le sirop d'érable qui coule une fois sur la pile de pancakes du héros (1,6 s, état final visible d'emblée sans JS et en reduced-motion). `@view-transition { navigation: auto; }`. Tout est neutralisé sous `prefers-reduced-motion: reduce`.

## Voice & Content Strategy

Tutoiement exclu, vouvoiement simple, phrases courtes. Chaque fait vient de `donnees.json`. Ce qui manque est omis ou dit en formule client (« Prix affichés sur place », « Horaires du jour par téléphone »). Jamais de note de méthode.

## Components

- **En-tête** sticky, 64 px : nom « CAFÉ FLEURI » en texte HTML capitales 15 px, navigation, bouton « Appeler » framboise toujours visible (hors du menu replié à 390).
- **Bouton d'appel** : pilule framboise pleine, icône téléphone, texte blanc.
- **Bande d'appel** (fin de chaque page) : fond framboise, phrase propre à la page, numéro en chiffres d'affiche ≥ 64 px, lien `tel:`.
- **Grille horaires** : 7 jours, jour courant allumé (classe posée en JS), lisible sans JS.
- **Pied du restaurant** : fond citron vif (couleur de marque, jamais collé à un autre fond sombre), adresse + itinéraire, semaine, téléphone, bouton, pages ; puis pied KYW inchangé.

## Direction photo (design-imagery-photography)

- **Inventaire** : 0 photo exploitable (`photos/index.json` vide ; `site-actuel/` = 9 captures d'une page d'erreur Cloudflare 1440 × 900 et 780 × 1688, sans sujet). Largeur d'affichage maximale : sans objet.
- **DA de substitution** : illustrations vectorielles de **nourriture pleine, en couleur** (S4), en aplats francs façon sérigraphie 5 couleurs (framboise, citron, érable, gravlax, avocat + framboise noire). Température chaude, contraste fort, composition centrée sur un sujet unique, pas de présence humaine, pas de dégradé, pas de flou, pas de vignettage. Assiettes et verres toujours **remplis**.
- **Ratios** : 21:9 héros accueil, 4:3 héros des pages intérieures, 1:1 soutien.
- **Un héros par page** : accueil = pile de pancakes au sirop + limonade framboise + avocado toast (`brunch.svg`, 21:9) ; carte = brunch salé, œuf Benedict sur avocado toast et gravlax (`sale.svg`, 4:3) ; la maison = verre de limonade framboise (`limonade.svg`, 4:3) ; infos = bol de granola maison et pain perdu (`granola.svg`, 4:3). Aucune illustration répétée sur une même page ni sur deux héros.
- **Traitement commun** : mêmes 6 couleurs, même trait (aucun contour, reflets en aplat blanc à 60 %), même angle de vue de trois-quarts.
- **Pas de banque d'images**, pas d'image générée par IA présentée comme photo.

## Do's and Don'ts

Socle D4, obligatoire (contrôlé après build, section C de d4.md) :

- **S1 Titre du héros dominant** : h1 de l'accueil = « Café Fleuri », plus gros élément typographique du premier écran, ≥ 88 px à 1440 (cible 200+ px, bord à bord), à 390 ≥ 80 % de la largeur ou ≤ 3 lignes ; paragraphe suivant ≤ 2 lignes ; aucun décor plus haut que lui au-dessus de la ligne de flottaison.
- **S2 Palette tirée du lieu** : framboise + citron de la limonade maison (fichier `src/assets/illus/limonade.svg`, faute de photo), accent et fond d'au moins un bandeau plein.
- **S3 Fonds qui alternent** : l'accueil change de fond ≥ 3 fois ; framboise en grande surface sur chaque page (bande d'appel au minimum) ; ≥ 2 sections claires (L ≥ 90 %).
- **S4 Nourriture d'abord** : premier écran de l'accueil = pancakes au sirop + limonade framboise pleine, en couleur ; jamais d'assiette, de verre ou de salle vide ; pas de flou ni de désaturation.
- **S5 Bouton d'action plein** : « Appeler » framboise plein avec icône téléphone, élément le plus saturé du premier écran.
- **S6 En-tête** : sticky ; « CAFÉ FLEURI » en texte HTML capitales ≥ 13 px ; à 390 une ligne ≤ 64 px, bouton Appeler hors du menu replié.
- **S7 Premier écran mobile** : à 390 × 844, h1 + bouton Appeler + illustration bord à bord, rien de décoratif avant le h1.
- **S8 Tous les prix connus** : Brunch 21,95 € et Petit-déjeuner 11,95 € affichés sur la ligne de leur formule ; « Prix affichés sur place » pour les rubriques sans prix.
- **S9 Carte dense et régulière** : une seule grille ≥ 2 colonnes à ≥ 1024 px, description de chaque plat quand elle existe, noms en Figtree/Bricolage proportionnelles, même format pour toutes les rubriques.
- **S10 Navigation de carte** : 4 rubriques → navigation sticky visible à 1440 et 390, rubrique en cours marquée (IntersectionObserver, `aria-current`).
- **S11 Plats nommés sur l'accueil** : ≥ 3 plats ou formules réels (brunch salé, sucré, mixte, pancakes gravlax, formules avec prix).
- **S12 Horaires** : grille de 7 jours sur la page infos et dans le pied ; jour courant allumé en JS ; lisible sans JS ; jours fermés visibles s'il y en a (aucun connu).
- **S13 Fin de page d'appel** : chaque page finit par une bande framboise avec `tel:`.
- **S14 Pied du restaurant complet** : adresse + itinéraire, semaine, téléphone, bouton Appeler, liens des pages, sur citron vif, au-dessus du pied KYW inchangé.
- **S15 Pages intérieures sans détour** : h1 dans les 500 premiers px à 1440 × 900.
- **S16 Survols mesurables** : fond, transform ou `::after` qui changent en 150–300 ms ; `@view-transition { navigation: auto; }` ; neutralisés en reduced-motion.
- **S17 Titres qui parlent** : h2 en phrases courtes propres au lieu, verbe ou image concrète ; pas d'étiquette seule, pas de triade, pas de « pas X, mais Y », rien d'inventé.

Don'ts complémentaires : pas d'indigo, pas de cartes arrondies, pas de sur-titres numérotés « 01 », pas de « à confirmer » ni de source visible, pas de statut ouvert/fermé (horaires inconnus), pas de bandeau de chiffres.

## Outils D4

Retenus (5) :
- **O1 Nom en affiche** — retenu : « Café Fleuri » est court (11 signes) et, sans photo, le nom bord à bord est la première image forte possible.
- **O5 Note en clair** — retenu : `avis.google` = 4,2 sur 223 avis ; dit en petit (≥ 14 px, graisse 600, « Google » en étiquette) dans le premier écran, jamais en chiffre géant (pas assez d'avis réels citables : un seul verbatim).
- **O6 Grille complète des tarifs** — retenu : deux formules à prix fixe dans les données (Brunch 21,95 €, Petit-déjeuner 11,95 €) ; grille sur l'accueil, prix en chiffres d'affiche framboise.
- **O7 Plats signatures en affiche** — retenu, forme « bande à la carte » : brunch salé, sucré, mixte et pancakes au gravlax, nom en grand corps, composition en dessous (pas de prix par plat dans les données).
- **O13 Variantes de la bande d'appel** — retenu : une phrase d'appel par page, numéro en chiffres d'affiche ; le téléphone est la seule voie de contact (pas de réservation en ligne).

Écartés :
- **O2 Héros photo à fond perdu** — aucune photo du lieu ni de la façade.
- **O3 Photo pleine largeur à mi-accueil** — aucune photo.
- **O4 Bandeau de chiffres réels** — seulement 2 prix et une note ; un bandeau ferait doublon avec O5 et O6 et c'est un motif signalé par l'anti-slop.
- **O8 Horaires en image** — horaires inconnus (seul fait : brunch tous les jours, mardi étudiant) ; une frise inventerait des heures.
- **O9 Contraste d'échelle des titres** — la direction est une affiche gaie, pas éditoriale ; O1 porte déjà le contraste d'échelle.
- **O10 Pages intérieures en côte à côte** — prévu pour une bonne photo ; les héros intérieurs sont des illustrations 4:3 moyennes, posées à droite du titre sans aller au bord.
- **O11 Une section par espace** — aucun espace photographié ; terrasse et salle non attestées par `donnees.json`.
- **O12 Index de carte enrichi** — carte courte (4 rubriques, 9 lignes) : une navigation simple suffit (S10).
