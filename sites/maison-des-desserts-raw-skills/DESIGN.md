---
version: alpha
name: La Maison des Desserts — l'étiquette piquée
description: Chaque gâteau sort de la maison avec sa carte signée piquée dedans ; le site pique la même carte sur chaque page.
colors:
  ardoise: "#1c1a19"
  ardoise-2: "#2a2726"
  papier: "#f3f3f1"
  encre: "#1c1a19"
  encre-douce: "#57504b"
  glacage: "#ad291e"
  glacage-fonce: "#8e2017"
  or: "#dfbc90"
  on-glacage: "#ffffff"
typography:
  affiche:
    fontFamily: Bodoni Moda
    fontSize: 9.5rem
    fontWeight: 500
    lineHeight: 0.9
    letterSpacing: -0.02em
  titre:
    fontFamily: Bodoni Moda
    fontSize: 3.5rem
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.01em
  sous-titre:
    fontFamily: Bodoni Moda
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.15
  corps:
    fontFamily: Hanken Grotesk
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  detail:
    fontFamily: Hanken Grotesk
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
rounded:
  none: 0px
  etiquette: 2px
  bouton: 2px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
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
  etiquette:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.etiquette}"
    padding: 12px
  bouton-principal:
    backgroundColor: "{colors.glacage}"
    textColor: "{colors.on-glacage}"
    rounded: "{rounded.bouton}"
    padding: 14px
  bouton-principal-survol:
    backgroundColor: "{colors.glacage-fonce}"
    textColor: "{colors.on-glacage}"
  section-ardoise:
    backgroundColor: "{colors.ardoise}"
    textColor: "{colors.papier}"
  section-papier:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
  bandeau-glacage:
    backgroundColor: "{colors.glacage}"
    textColor: "{colors.on-glacage}"
  semelle:
    backgroundColor: "{colors.or}"
    size: 28px
---

# DESIGN.md — La Maison des Desserts (D5)

## Overview

**Concept (R1)** : *chaque gâteau sort de la maison avec sa carte signée piquée dedans (photos 07, 08, 09, 10) ; le site pique la même carte sur chaque page.* L'objet directeur est **l'étiquette de la maison** ; son support, **la semelle festonnée** (le carton doré découpé en festons sous les entremets 07, 08, 09), fournit le second motif. Direction et directions rejetées : `DIRECTION.md`.

**Implementation principles**
- Typographie : Bodoni Moda (affiche, tirée du serif à fort contraste du logo) et Hanken Grotesk (lecture, tirée de la ligne « E. de HUCORNE » du logo).
- Couleur : ardoise (fond des photos 07 et 08), papier (carte de l'étiquette), glaçage (08, accent unique d'action), or (logo et semelle, décor sur ardoise).
- Espacement : sections de 112 à 160 px à 1440, 72 à 96 px à 390.
- Imagerie : le produit en grand, en couleur juste ; un héros par page ; ratios 1:1, 3:4, 4:3.
- Hiérarchie : une étiquette maîtresse par écran, un seul effet d'échelle extrême (> 100 px) par page.

## Colors

Palette relevée sur les photos (R9) :
- **ardoise #1c1a19** : moyenne du fond de `07-patisserie-entremets-chocolat.jpg` (#171819) et de `08-patisserie-entremets-rouge.jpg` (#2f2f2f).
- **glaçage #ad291e** : moyenne des pixels rouges du glaçage de `08-patisserie-entremets-rouge.jpg`. Accent unique : bouton principal, bandeau d'offre. Contraste blanc sur glaçage : 6,6:1.
- **or #dfbc90** : moyenne des pixels opaques de `19-logo.png`. Décor (semelle, filet d'étiquette) et texte sur ardoise uniquement (9,6:1 sur ardoise). Jamais sur papier.
- **papier #f3f3f1** : la carte de l'étiquette (08), un blanc neutre, sans crème (relevé gris neutre #64635f dans l'ombre de la carte). Encre sur papier : 16:1 ; encre douce #57504b sur papier : 7,4:1.

Trois fonds de section au plus : ardoise, papier, glaçage (bandeau). **Matière** : grain photographique de 4 % sur l'ardoise (le fond velouté de 07), jamais sur les photos.

## Typography

Échelle à 5 niveaux : affiche (h1, 88 à 152 px à 1440 selon la page), titre (h2, 56 px), sous-titre (h3 et noms en étiquette, 26 px), corps (17 px), détail (15 px, interface et prix). Aucun texte de contenu sous 15 px. Chiffres tabulaires pour prix et heures, en `white-space: nowrap`. Un prix n'est jamais plus grand que le nom du plat. Polices auto-hébergées, sous-ensemble latin, woff2 (Bodoni Moda 11 Ko + Hanken Grotesk 15,5 Ko = 26,5 Ko), préchargées.

Mesure : 62 à 72 caractères pour le corps. Titres en casse normale ; capitales réservées aux libellés de moins de 4 mots (2 au plus par page).

## Layout

Grille de 12 colonnes, gouttière 24 px, marge 5 vw ; pas de conteneur unique de 1 200 px : chaque section choisit sa largeur (pleine page, 10 colonnes, 7 colonnes). Le plan de chaque page est dans `PLAN-SECTIONS.md`. Premier écran plein à 1440 × 900 (R3) : le titre chevauche l'image.

## Elevation & Depth

Une seule ombre, celle de l'étiquette (0 6px 14px rgba(0,0,0,.28)) : elle « sort » du gâteau. Aucune ombre de carte ailleurs.

## Shapes

- Étiquette : rectangle à angles presque vifs (2 px), inclinée de −8° à −14°.
- Semelle festonnée : bord en festons de 28 px (masque radial).
- Plateau : disque photographique bordé d'une couronne festonnée dorée.
- Boutons : rectangle à 2 px, jamais de pilule.

## Motion & Micro-interaction

R10 (outils : emil-design-eng, choreograph, improve-animations, fix-layout-shift) :
1. **Séquence d'entrée** (accueil) : la photo du héros se pose (échelle 1,04 → 1, 700 ms), puis l'étiquette du héros se pique (rotation 0° → −10°, translation −24 px → 0, 600 ms, retard 180 ms). Transform seulement : le contenu reste visible sans animation.
2. **Révélation au défilement liée à l'objet** : chaque étiquette maîtresse se pique en entrant dans la vue (`animation-timeline: view()`, rotation 0° → angle final et translation), transform seulement.
3. **Interaction signature** : « piquer » — au survol ou au focus d'un plat, son étiquette de prix se redresse et s'enfonce (rotation → 0°, translation y +3 px), et le nom glisse de 6 px.
4. **Transition de page avec élément partagé** : `@view-transition { navigation: auto }`, `view-transition-name: titre-page` sur le h1 et `logo` sur le logo, 520 ms, courbe ease-in-out forte.
5. **Survols** : tous les liens du site changent au moins 2 propriétés (couleur + soulignement dessiné en `background-size`, ou fond + translation pour les boutons), 220 ms.
Tout est coupé sous `prefers-reduced-motion: reduce` (transitions de page comprises).

## Voice & Content Strategy

Faits uniquement depuis `donnees.json`. Titres de section = phrases propres au lieu (rue Haute Marcelle, quartier Saint-Loup, la carte piquée, les cougnous). Heures, dates et prix en fr-BE (9 h 30, 21,95 €). Aucun « à confirmer » ni note de méthode : une valeur douteuse est omise. Prix absents : une seule phrase sur la carte (« Prix affichés au comptoir quand ils ne figurent pas ici »). Offre du moment calculée à la date de build (fêtes de fin d'année, galette des rois, sinon macarons) ; l'ardoise d'automne n'apparaît qu'en automne.

## Components

Composants du système de l'objet (R1), chacun présent sur chaque page :
1. **Étiquette** (`.etiquette`) — carte papier inclinée, filet or fin, ombre portée courte. Usages : marqueur de la page courante dans la navigation (toutes pages), titre de rubrique de carte, prix des plats signatures, offre du moment, adresse sur la façade, 404.
2. **Semelle festonnée** (`.semelle-haut`, `.semelle-bas`) — bord festonné doré entre sections ardoise et papier : bas de la scène d'accueil, haut du pied de page (toutes pages), entêtes de rubriques de la carte.
3. **Plateau** (`.plateau`) — photo ronde posée sur une couronne festonnée dorée, comme l'entremets sur son carton : millefeuille (accueil), entremets chocolat et dôme (salon), pains (comptoir), mie (la maison), plan stylisé (infos).
4. **Pique** (`.pique`) — fine tige or qui relie une étiquette à son objet (héros, sélection du salon, plan des infos).

Autres : bouton principal (glaçage plein, 1 par écran), lien externe signalé (↗), en-tête sticky ardoise avec le logo réel `19-logo.png`.

## Do's and Don'ts

### Socle D5 (R1–R20), écrit avant le code
- **R1** Do : l'étiquette, la semelle et le plateau (composants ci-dessus) apparaissent sur chaque page. Don't : un écran qui pourrait servir à une autre pâtisserie en changeant les textes.
- **R2** Don't : la charpente « nom géant 50/50 → liste à filets → photo/texte → bande au numéro géant → pied en colonnes ». Do : une ouverture propre par page, une forme exclusive par page, une scène pleine page sur l'accueil, au plus 2 sections photo/texte par page et jamais 2 de suite.
- **R3** Do : premier écran plein à 1440 × 900, aucune zone vide de plus de 200 px dans une colonne, titre et image composés ensemble (chevauchement).
- **R4** Do : h1 de l'accueil = élément le plus gros du premier écran, ≥ 88 px à 1440, « La Maison des Desserts » en texte (jamais une copie du logo).
- **R5** Do : photos classées (table dans `DIRECTION.md`), la meilleure (08) au plus grand emplacement, largeur affichée ≤ largeur native / 1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages, photos 16–18.
- **R6** Do : le premier écran de l'accueil montre l'entremets rouge (08), en couleur.
- **R7** Sans objet : le lieu a des photos de produit et de lieu. Aucune icône SVG agrandie, 6 pictos au plus.
- **R8** Do : Bodoni Moda + Hanken Grotesk ; corps ≥ 15 px, AA ; 5 niveaux ; un effet > 100 px une fois par page, différent d'une page à l'autre ; prix < nom du plat.
- **R9** Do : 3 fonds au plus (ardoise, papier, glaçage), 1 accent (glaçage), au moins 2 changements de fond sur l'accueil et une section claire ; grain sur l'ardoise ; transitions de section dessinées (semelle festonnée), pas de filet systématique.
- **R10** Do : séquence d'entrée, révélation liée à l'étiquette, interaction « piquer », transition de page avec élément partagé (h1), survols à 2 propriétés sur tous les liens ; tout coupé en reduced-motion.
- **R11** Do : carte de plus de 60 lignes → familles repliables, filtre, sélection illustrée en tête, index collant (aussi en mobile), < 6 000 px en mobile à l'ouverture, 3 niveaux (vedette, signatures avec photo, reste), rubriques insécables, données normalisées.
- **R12** Do : chaque prix sûr de donnees.json sur la ligne de son plat.
- **R13** Do : l'accueil nomme au moins 3 plats réels avec leur prix, en étiquettes.
- **R14** Don't : afficher une valeur douteuse (« à confirmer » dans les données → omise), un statut ouvert/fermé sans données de fermetures, une saison hors saison. Do : offre du moment et ardoise d'automne calculées à la date de build.
- **R15** Do : chaque fait développé à un seul endroit ; horaires identiques du mardi au samedi → une phrase (page infos), une ligne dans le pied ; fr-BE ; titres de section propres au lieu ; relecture orthographique.
- **R16** Do : bouton principal plein glaçage « Commander en ligne » (boutique réelle, retrait en magasin) ou appel ; un seul par écran ; le numéro en très grand une seule fois sur le site (page infos) ; un appel propre en fin de chaque page ; en-tête sticky avec le logo réel ; liens externes signalés ; plan stylisé sur la page infos ; Instagram et Facebook mis en avant ; pied du restaurant complet au-dessus du pied KYW inchangé.
- **R17** Do : héros mobile composé à part (object-position explicite) ; à 390 × 844 marque, image et CTA dans le premier écran, aucun titre coupé ; index de carte avec indice de défilement ; commandes d'en-tête au même style.
- **R18** Do : h1 des pages intérieures dans les 500 premiers pixels à 1440 × 900.
- **R19** Do : le build échoue (intégration `livraison.mjs`) s'il manque og:* + og:image 1200 × 630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 propre, polices woff2 préchargées ≤ 60 Ko, ou s'il reste du CSS Google externe ou une image hors AVIF/WebP.
- **R20** Do : relecture visuelle composant par composant sur captures 1440 et 390 de chaque page ; deux tours de correction au plus.

### Garde-fous de direction
- Don't : mot en italique coloré dans un titre, sur-titres numérotés 01/02, rangées de 3 cartes, chiffres décoratifs.
- Don't : or sur papier, glaçage en décor.

## Outils D5

Retenus (5) :
- **O2 Héros photo à fond perdu** : l'entremets rouge (08) a un fond ardoise qui se fond dans le fond du site ; photo sur plus de 55 % de la largeur, panneau de la couleur de la photo.
- **O7 Plats signatures en affiche** : 5 plats et formules réels de la maison (grande assiette, trilogie chocolat, crêpes « Maison des Desserts », suprême chocolaté, Wake up !) en grand corps avec leur prix en étiquette.
- **O9 Contraste d'échelle** : page « La maison », un seul chiffre réel en numéral géant (1946, création de la chocolaterie rue de Fer).
- **O10 Pages intérieures en côte à côte** : seulement l'ouverture de « La maison » (h1 et chapeau à gauche, salle au mur rayé jusqu'au bord droit), la bonne photo de salle portant le propos de la bâtisse.
- **O12 Index de carte enrichi** : carte de 120 lignes en 11 familles ; index regroupé (salé, sucré, boissons) dont le marqueur de rubrique active est l'étiquette.

Écartés :
- O1 Nom en affiche bord à bord : le nom fait 4 mots ; en bord à bord il écraserait la photo du produit (R6 prime).
- O3 Photo pleine largeur à mi-accueil : aucune photo n'atteint 1,5 × 1440 px (max 2000 px) ; elle serait agrandie (R5).
- O4 Bandeau de chiffres : aucune note, aucun chiffre réel au-delà des dates.
- O5 Note et distinctions : aucune note publique ni distinction dans les données.
- O6 Grille des tarifs : pas de formules à prix fixe en dehors de deux petits déjeuners.
- O8 Horaires en image : horaires identiques du mardi au samedi ; une phrase suffit, et aucune donnée de fermetures exceptionnelles pour calculer un statut.
- O11 Une section par espace : un seul espace photographié (la salle) en trois vues.
- O13 : retiré par D5.
