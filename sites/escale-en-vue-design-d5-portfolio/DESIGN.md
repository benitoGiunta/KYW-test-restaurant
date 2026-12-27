---
version: alpha
name: Escale en Vue ! · le trait de l'affiche
description: Terrasse saisonnière de Dave, dessinée comme son affiche ; on regarde la vallée par les fenêtres de la maison du logo.
colors:
  bache: "#F7F6F1"
  ciel: "#A8D7F9"
  ciel-clair: "#DDEFFC"
  olive-nuit: "#2C3A1C"
  trait: "#687C42"
  parasol: "#B23F26"
  parasol-fonce: "#8E2F1A"
  texte: "#2C3A1C"
  texte-doux: "#4A5638"
typography:
  affiche-xl:
    fontFamily: Amatic SC
    fontSize: 10rem
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: 0.01em
  affiche-l:
    fontFamily: Amatic SC
    fontSize: 4.5rem
    fontWeight: 700
    lineHeight: 0.95
  affiche-m:
    fontFamily: Amatic SC
    fontSize: 2.75rem
    fontWeight: 700
    lineHeight: 1
  lecture-l:
    fontFamily: Figtree
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.45
  lecture:
    fontFamily: Figtree
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  etiquette:
    fontFamily: Figtree
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  none: 0px
  bouton: 999px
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
    duration: 640ms
    timingFunction: cubic-bezier(0.23, 1, 0.32, 1)
  page:
    duration: 520ms
    timingFunction: cubic-bezier(0.77, 0, 0.175, 1)
components:
  bouton-principal:
    backgroundColor: "{colors.parasol}"
    textColor: "{colors.bache}"
    rounded: "{rounded.bouton}"
    typography: "{typography.etiquette}"
  toit:
    backgroundColor: "{colors.trait}"
    textColor: "{colors.bache}"
    typography: "{typography.affiche-m}"
  bandeau-ciel:
    backgroundColor: "{colors.ciel}"
    textColor: "{colors.texte}"
  bandeau-nuit:
    backgroundColor: "{colors.olive-nuit}"
    textColor: "{colors.bache}"
---

## Overview

Concept : *une terrasse avec vue sur la vallée, dessinée comme son affiche ; on regarde la vallée par les fenêtres de la maison du logo.* L'objet directeur est le dessin à main levée du logo et de la bâche suspendue au mur de pierre (`photos/12-logo.png`, `photos/05-terrasse-mur-pierre.jpg`). Direction complète, audit et directions rejetées : `DIRECTION.md`.

Implementation principles
- Typographie : Amatic SC 700 pour l'affiche (lettrage de la bâche), Figtree pour la lecture.
- Couleur : blanc de bâche, bleu ciel en grande surface, olive foncé pour le texte et l'unique fond sombre, trait olive du logo pour les dessins, rouge parasol pour l'action.
- Espacement : sections de 96 à 160 px ; les fenêtres débordent sur les titres.
- Imagerie : petites photos réelles, jamais agrandies, découpées en fenêtres tremblées.
- Hiérarchie : un seul cri typographique par page ; le toit annonce les titres ; l'horizon sépare.

## Colors

Palette tirée du lieu (R9) :
- `bache` #F7F6F1 : la bâche blanche de l'affiche (`05-terrasse-mur-pierre.jpg`). Fond principal.
- `ciel` #A8D7F9 : ciel de `01-terrasse-parasol-vue.jpg` (moyenne relevée sur la zone 300×80 au-dessus de la vallée). Fond des bandeaux « vue ». `ciel-clair` pour les fonds de cadre.
- `trait` #687C42 : couleur exacte du trait de `12-logo.png`. Réservé aux dessins (horizon, toit, double trait des fenêtres), jamais au texte courant (contraste 4,1:1 sur bâche, insuffisant).
- `olive-nuit` #2C3A1C : texte et unique fond sombre (pied du restaurant, scène de la vue en mobile non).
- `parasol` #B23F26 : le parasol rouge de `01` (médiane des pixels rouges #A34C33, saturée pour l'action). Seul accent : boutons d'action et état actif. Blanc sur parasol : 5,9:1.
Fonds de section : bâche, ciel, olive-nuit (3 au plus). Matière : grain de papier (bruit SVG 5 %) sur les fenêtres et le ciel, et le trait tremblé.

## Typography

- Voix d'affiche : **Amatic SC 700**, justifiée par le lettrage manuscrit en capitales de la bâche (`05`). Usage : h1, h2, toit, chiffres d'heures dans la grille. Jamais sous 28 px.
- Voix de lecture : **Figtree 400/600** (variable, auto-hébergée), sans humaniste ronde, contraste franc avec la manuscrite étroite. Corps 17 px, jamais de contenu sous 15 px.
- Échelle à 5 niveaux : affiche-xl (clamp 88–176 px, une fois par page), affiche-l (48–72 px), affiche-m (32–44 px), lecture-l (19–22 px), lecture (17 px) ; étiquette 15 px.
- Polices : woff2 sous-ensemble latin, 27 Ko + 20 Ko, préchargées, `font-display: swap`.

## Layout

Grille de 12 colonnes, largeur utile 1 320 px à 1440. Aucune charpente commune : chaque page a son ouverture (voir `PLAN-SECTIONS.md`). Les fenêtres chevauchent les titres (marges négatives) au lieu d'un 50/50. Mobile : une colonne, héros composé à part (object-position explicite).

## Elevation & Depth

Aucune ombre portée. La profondeur vient du chevauchement (titre sur fenêtre, toit sur bandeau) et du double trait décalé des fenêtres.

## Shapes

Aucun arrondi sauf le bouton (pilule). Les formes viennent du dessin : quadrilatères tremblés (fenêtres), parallélogramme penché (toit), ligne d'horizon (séparateur).

## Motion & Micro-interaction

- Entrée (accueil) : le toit glisse, le h1 monte par mots, la fenêtre s'ouvre (clip-path), 640 ms au total, ease-out.
- Révélation : la ligne d'horizon se trace au défilement (stroke-dashoffset, `animation-timeline: view()` sous `@supports`), état final visible par défaut.
- Interaction signature : au survol ou au focus, une fenêtre « s'ouvre » (son masque tremblé s'élargit et l'image avance de 3 %).
- Transition de page : `@view-transition { navigation: auto }`, `view-transition-name: titre` sur le h1 et `fenetre` sur la fenêtre de tête, 520 ms.
- Survols : tous les liens changent au moins 2 propriétés (soulignement dessiné qui s'allonge + couleur, ou translation + fond).
- `prefers-reduced-motion: reduce` : tout est coupé, états finaux affichés.

## Voice & Content Strategy

Tutoiement jamais, vouvoiement simple. Phrases courtes, concrètes, tirées de donnees.json. Saison terminée au build : l'état « hors saison » est affiché (calculé à la date de build), l'état « en saison » existe dans le code. Aucune mention de méthode ou de doute.

## Components

Composants du système de l'objet (R1), réutilisés sur chaque page :
1. **Fenêtre tremblée** (`.fenetre`) : masque `clip-path: polygon()` aux bords légèrement de travers, repris des fenêtres de la maison du logo, plus un second trait olive décalé sur deux côtés (le double trait du dessin), sans filet autour. Toutes les photos du site.
2. **Toit penché** (`.toit`) : planche olive en parallélogramme incliné de -3°, comme le toit de la maison du logo. Fond des titres de section courts, de l'état actif de la navigation et de l'étiquette de saison.
3. **Ligne d'horizon** (`Horizon.astro`) : profil réel de la crête relevé sur `04-table-panorama-biere.jpg` (60 points), tracé en double trait olive. Sépare les sections et dessine le bord des bandeaux ciel.
4. **Les regardeurs** (`.regardeurs`) : le logo réel (`12-logo.png`) en masque CSS, recadré sur les personnages ou entier, coloré trait ou bâche. Signature d'en-tête, scène de la vue, 404.
Autres : bouton principal (pilule parasol), grille saison (jours × services, infos), pied du restaurant (olive-nuit).

## Do's and Don'ts

Socle D5 (d5.md), à tenir sur chaque page :
- **R1** L'objet devient un système : fenêtre, toit, horizon, regardeurs sur chaque page ; un objet photographié est visible en entier.
- **R2** Pas de charpente commune ; une scène pleine page tirée de l'objet sur l'accueil (« la vue ») ; une forme exclusive par page ; au plus 2 sections photo/texte par page, jamais 2 de suite.
- **R3** Premier écran plein à 1440×900 : aucun vide de plus de 200 px dans une colonne ; titre et image composés ensemble (chevauchement).
- **R4** h1 du héros dominant, ≥ 88 px à 1440, nom ou « quoi + où » de 4 à 8 mots.
- **R5** Photos classées (table ci-dessous), la meilleure au plus grand emplacement ; affichage ≤ largeur native / 1,5 ; srcset jusqu'à la largeur native ; traitement commun ; jamais de filet ; aucune photo en héros sur deux pages.
- **R6** Héros d'accueil = le lieu signature : la terrasse au parasol devant la vallée (`01`).
- **R7** Photos présentes : la stratégie « sans photo » ne s'applique pas ; aucune icône SVG primitive agrandie ; au plus 6 pictos.
- **R8** Deux voix (Amatic SC / Figtree) ; contenu ≥ 15 px ; AA ; 5 niveaux ; un seul effet > 100 px par page, jamais identique d'une page à l'autre ; pas de prix (aucun connu).
- **R9** Palette du lieu ; 3 fonds au plus ; un accent ; au moins 2 changements de fond sur l'accueil ; matière (grain, trait) ; changements de section dessinés (horizon).
- **R10** Entrée, révélation de l'horizon, fenêtre qui s'ouvre, transition à élément partagé ; survols à 2 propriétés partout ; reduced-motion coupe tout.
- **R11** Carte < 15 lignes : une seule composition (ardoise sous le toit), sans sous-navigation ; 3 niveaux (vedette, signatures avec photo, reste) ; « Prix affichés sur place » une seule fois.
- **R12** Tous les prix connus : aucun prix dans donnees.json, donc aucun prix affiché.
- **R13** L'accueil nomme au moins 3 offres réelles (planchette, plat du jour maison, bières, softs).
- **R14** Saison terminée : aucun horaire actif, aucune pastille « aujourd'hui » ; deux états selon la date de build ; aucun appel « réservez » contredit par la saison.
- **R15** Chaque fait à un seul endroit ; grille horaire seulement sur infos, résumé d'une ligne au pied ; heures au format 17 h 30 ; titres propres au lieu.
- **R16** Une action principale par écran, pilule parasol ; téléphone en très grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; liens externes signalés ; plan stylisé sur infos ; Facebook et Instagram mis en avant ; pied complet au-dessus du pied KYW inchangé.
- **R17** Héros mobile composé à part : marque, image, CTA dans 390×844.
- **R18** h1 des pages intérieures dans les 500 premiers pixels.
- **R19** og:* + og:image 1200×630 composée, favicon + apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque ; polices auto-hébergées ≤ 60 Ko ; AVIF/WebP.
- **R20** Relecture visuelle composant par composant à 1440 et 390, deux tours au plus.
Don't : cartes arrondies, ombres, numérotation 01/02, sur-titres en capitales espacées, crème + serif italique, photo agrandie, filet autour d'une photo, chiffres décoratifs, avis tiers.

## Images

Classement par qualité (R5) et affectation (une photo, un héros au plus) :
| Rang | Fichier | Natif | Affichage max | Emplacement |
|---|---|---|---|---|
| 1 | 01-terrasse-parasol-vue | 1024 | 683 | Héros accueil (4:3) |
| 2 | 05-terrasse-mur-pierre | 1080 | 720 | Héros l'esprit (3:4), affiche visible entière |
| 3 | 02-planchette-table-vue | 1152 | 768 | Héros la carte (3:4), produit vedette |
| 4 | 04-table-panorama-biere | 1080 | 720 | Scène « la vue » de l'accueil (16:9) |
| 5 | 07-pres-transats | 1279 | 853 | Héros infos (16:9) |
| 6 | 06-bieres-trappistes | 1024 | 683 | Carte, rubrique bières (16:9) |
| 7 | 03-bol-coucher-soleil | 382 | 254 | Carte, signature (3:4, traitement amateur, petit) |
| 8 | 08-chaise-contre-jour | 720 | 480 | L'esprit, petit format (3:4, traitement amateur) |
Écartées : 09 (rendu douteux, champ qui n'est pas du lieu), 10 (détail d'osier sans lien avec un contenu), 11 (événement privé), 13 (400 px, trop petite), 12 (logo : composant, pas photo).
Ratios : 4:3, 3:4, 16:9. Traitement commun : `contrast(1.04) saturate(1.06)` + grain 5 % ; photos amateurs (03, 08) : grain 9 % et petit format. Stratégie sans photo (R7) : sans objet.

## Outils D5

Retenus (5) :
- **O1 Nom en affiche** : le lettrage manuscrit de la bâche est l'identité ; le nom s'écrit en Amatic SC sur toute la largeur du héros d'accueil (seul effet > 100 px de l'accueil).
- **O7 Plats signatures en affiche** : 4 offres réelles sans prix ; une liste de grand corps (Amatic 48–72 px) avec la précision de jours ou d'exemples, sur l'accueil.
- **O8 Horaires en image** : horaires irréguliers (fermé lundi à mercredi, midi et soir le week-end) ; grille jours × services de la saison 2026 sur infos, sans statut « ouvert » (saison terminée, R14).
- **O10 Pages intérieures en côte à côte** : l'esprit ouvre sur la photo du mur à l'affiche (`05`), h1 et chapeau à gauche.
- **O11 Une section par espace** : trois coins dehors photographiés (terrasse au parasol, prairie aux transats, chaise au soleil) sur l'esprit.
Écartés :
- O2 Héros photo à fond perdu : `01` fait 1 024 px, un fond perdu à 1440 l'agrandirait (R5).
- O3 Photo pleine largeur à mi-accueil : aucune photo assez large ; la scène de la vue passe par le ciel et l'horizon dessiné.
- O4 Bandeau de chiffres réels : aucun chiffre sûr (notes tierces non vérifiées).
- O5 Note et distinctions : aucune note vérifiée.
- O6 Grille des tarifs : aucun prix.
- O9 Contraste d'échelle des titres : ferait concurrence au nom en affiche, R8 limite l'effet > 100 px à une fois par page.
- O12 Index de carte enrichi : carte de 6 lignes, R11 interdit la sous-navigation.
