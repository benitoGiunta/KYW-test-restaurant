---
version: alpha
name: Napoli Jambes — le nœud papillon
description: Pizzeria de livraison à Jambes ; système graphique tiré du nœud papillon tricolore du logo.
colors:
  primary: "#c8110e"
  on-primary: "#ffffff"
  secondary: "#0b5d2e"
  on-secondary: "#f5efe4"
  neutral: "#f5efe4"
  on-neutral: "#16130f"
  ink: "#16130f"
  on-ink: "#f5efe4"
  wing-green: "#009140"
  wing-red: "#e31412"
typography:
  display-xl:
    fontFamily: Bodoni Moda
    fontSize: 9rem
    fontWeight: 800
    lineHeight: 0.9
  headline:
    fontFamily: Bodoni Moda
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: Bodoni Moda
    fontSize: 1.75rem
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: Figtree
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontSize: 0.9375rem
    fontWeight: 600
    lineHeight: 1.3
rounded:
  none: 0px
  knot: 999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 4rem
  xl: 8rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.knot}"
    padding: 1rem
  band-green:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
  band-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-neutral}"
---

# DESIGN.md · Napoli Jambes, variante raw-skills

## Overview
Concept : *« À Jambes, Napoli noue chaque pizza en deux tailles, comme le nœud papillon de son logo. »* L'objet directeur est le nœud papillon tricolore de `data/restaurants/napoli-jambes/photos/05-logo.png`. Il devient le système : masque, ailes de prix, séparateur, plis de section.

## Implementation principles
1. Le nœud est dessiné en CSS (clip-path sur des bandes tricolores), jamais en icône agrandie : il porte une photo, des prix ou un titre.
2. Une pizza = une ligne : aile gauche 30 cm, nom au nœud, aile droite 50 cm. Les familles sans taille gardent une seule aile.
3. Une seule photo (générique, signalée « photo d'illustration ») : héros de l'accueil, dans le masque du nœud. Les autres pages ouvrent sur la typographie et l'objet.
4. Rien n'est inventé : chaque texte factuel vient de `donnees.json` (`src/data.ts`).
5. Sans JS, tout est lisible : la carte s'ouvre en `<details open>`, l'index est fait d'ancres.

## Colors (R9)
Source : `photos/05-logo.png` (vert #009140, rouge #e31412 mesurés par PIL) ; crème et encre tirées du lettrage noir sur fond clair du même logo.
- Fonds (3) : crème `#f5efe4`, encre `#16130f`, vert profond `#0b5d2e` (vert du nœud assombri pour porter du texte crème, 6,9:1).
- Accent (1) : rouge `#c8110e` (rouge du nœud assombri ; blanc dessus 6,0:1). Le rouge pur `#e31412` et le vert `#009140` ne servent qu'aux ailes du nœud (ornement, jamais derrière du texte).
- Matière : plis des ailes (bandes diagonales en dégradé répété) et grain léger sur le crème.

## Typography (R8)
- Affiche : **Bodoni Moda** (variable 400–900, woff2 latin 25 Ko) : le didone du mot « Napoli » du logo, ses empattements filiformes et ses pleins forts.
- Lecture : **Figtree** (variable 400–700, 20 Ko) : sans-serif géométrique douce, contraste net avec le didone.
- Échelle (5 niveaux) : 0,9375 / 1,0625 / 1,75 / 3,5 / clamp jusqu'à 9 rem (un seul effet > 100 px par page). Prix jamais plus grands que le nom.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Noeud` (masque) | Deux ailes trapézoïdales + nœud rond ; la photo ou les plis remplissent les ailes | accueil (scène pleine page), 404 |
| `Ailes` (prix jumeaux) | Ligne de carte : prix 30 cm à gauche, nom et composition au centre, prix 50 cm à droite | accueil (signatures), carte |
| `Pli` (séparateur) | Petit nœud tricolore centré entre deux filets qui s'évasent comme des ailes | toutes les pages |
| `Bord-aile` (bord de section) | Bord de section découpé en chevron, angle des ailes du nœud | accueil, maison, infos |
| `Logo` | Logo réel dans l'en-tête, fond multiplié sur le crème | toutes les pages |

## Direction photo (R5, R6, R7)
Inventaire (script PIL hors dépôt) :
| Rang | Fichier | Dimensions | Sujet | Point focal | Qualité | Emplacement |
|---|---|---|---|---|---|---|
| 1 | `01-hero-generique-takeaway.jpg` | 2130 × 1420 | pizzas vue du dessus (image générique Takeaway) | pizza centrale, ~50 % / 55 % | 4/5, nette | héros de l'accueil dans le masque `Noeud` (affichage ≤ 1420 px), OG |
| 2 | `05-logo.png` | 465 × 320 | logo réel | nœud et mot « Napoli » | 3/5 | en-tête de chaque page (≤ 160 px) |
- Ratios : 3:2 (héros), 1,45:1 (logo), 1200×630 (OG).
- Traitement commun : aucun filtre sur la photo (elle sert le produit, R6), légende « Photo d'illustration ».
- Stratégie R7 (pas de photo propre au lieu) : **système typographique fort** (didone + ailes de prix) ; la photo générique n'apparaît qu'une fois. Aucun picto.

## Do's and Don'ts (R1 à R22)
- R1 Do : le nœud est visible comme composant sur chaque page (Pli, Ailes, Noeud, logo). Don't : un nœud décoratif isolé.
- R2 Do : accueil = scène pleine page du nœud ; carte = ailes ; maison = grande citation + note ; infos = grille horaire et plan stylisé. Don't : charpente héros / liste / bande téléphone / pied.
- R3 Do : premier écran rempli par le nœud et le h1 qui le chevauche. Don't : vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, phrase « quoi + où ». Don't : copie du logo en h1.
- R5 Do : photo ≤ 1420 px affichés, srcset jusqu'à 2130. Don't : filet autour d'une photo, photo héros sur deux pages.
- R6 Do : pizzas en couleur dans le premier écran de l'accueil.
- R7 Do : stratégie typographique écrite ci-dessus. Don't : icône SVG primitive agrandie.
- R8 Do : deux voix, corps ≥ 15 px, 5 niveaux. Don't : prix plus grand que le nom.
- R9 Do : 3 fonds, 1 accent, au moins 2 changements de fond sur l'accueil, plis comme matière.
- R10 Do (fait en phase 2) : entrée « le nœud se noue » (clip-path des ailes d'un nœud lâche vers `--bow`, centre qui se serre de 1,4 à 1, photo qui se pose, titre puis chapeau en décalage non uniforme, 1,4 s au total) ; révélation au défilement des ailes de prix (les prix s'écartent du nœud), des plis et des barres horaires (IntersectionObserver, une fois) ; interaction signature : bascule 30 / 50 cm dans l'index collant de la carte (le nœud penche du côté choisi, les prix de cette taille passent en rouge) ; transition de page entre documents (`@view-transition`, h1 partagé `titre-page`, groupe 560 ms, ancien titre éteint avant l'arrivée du nouveau) ; courbes Emil Kowalski (`--ease-out`, `--ease-in-out`). Tout est sous `prefers-reduced-motion: no-preference` ou `html.motion`. Don't : survol qui ne change que la couleur (88 liens testés, 2 propriétés au moins).
- R11 Do : carte > 60 lignes : familles repliables (`details`), index collant en mobile, sélection en tête, pizzas fusionnées 30/50 (hauteur mobile < 6000 px à l'ouverture : seules les deux premières familles ouvertes). Don't : column-count.
- R12 Do : les 142 prix distincts de donnees.json (hors artefact « Votre commande » et doublon fior di latte des spéciales) sur la ligne de leur plat.
- R13 Do : l'accueil nomme 4 spéciales avec leurs deux prix.
- R14 Do : aucun statut « ouvert » calculé ; horaires du site client seulement. Don't : « à confirmer » visible.
- R15 Do : tableau horaire sur la page infos (les jours diffèrent), pied en une ligne ; formats « 11 h 30 », « 13,50 € ».
- R16 Do : action principale « Commander en ligne » (rouge plein, lien externe signalé) ; téléphone en très grand une seule fois (infos) ; CTA collant en mobile ; plan stylisé sur infos. Don't : second numéro géant.
- R17 Do : à 390 × 844, logo, nœud-photo et CTA dans le premier écran.
- R18 Do : h1 des pages intérieures dans les 500 premiers pixels.
- R19 Do : og complet + og.png 1200×630 composé, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices woff2 ≤ 60 Ko préchargées ; `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Do : flèches en SVG inline (`src/lib/fleche.ts`). Don't : glyphes ↗ → ✓ ☎.
- R22 Do : `aspect-ratio` + `object-position` explicites ; aucun `100vw` ; pas d'`overflow-x` sur html/body.

## Outils raw-skills
Retenus (5) :
- O2 Héros photo à fond perdu, adapté : la seule photo (2130 px, nette) remplit les ailes du nœud plein écran.
- O5 Note en clair : 4,5 / 5 sur 952 avis Takeaway.com, source en étiquette (seule note fiable de donnees.json).
- O7 Plats signatures en affiche : les spéciales citées par la carte (tartiflette, parma, carpaccio, hamburger cheese) en ailes de prix.
- O8 Horaires en image : grille jours × services (midi absent le samedi et le dimanche, soirée jusqu'à 23 h 30 le vendredi et le samedi). Pas de statut ouvert/fermé (R14 : fermetures et jours fériés inconnus).
- O12 Index de carte enrichi : index collant des 7 familles, marqueur en petit nœud.
Écartés :
- O1 Nom en affiche bord à bord : le h1 est une phrase « quoi + où », le nom est déjà porté par le logo.
- O3 Photo pleine largeur à mi-accueil : une seule photo, déjà en héros (R5 interdit la répétition).
- O4 Bandeau de chiffres : seulement deux chiffres sûrs (note, nombre de références) ; ils vont en clair (O5) et dans le texte.
- O6 Grille des tarifs : pas de formule ni de prix fixe.
- O9 Contraste d'échelle des titres : un seul effet > 100 px par page, réservé au h1.
- O10 Côte à côte : pas de photo pour la page maison.
- O11 Une section par espace : aucun espace photographié.

## Révision 1 (30/12/2026)
- Frise horaire : barres pleines (vert le midi, rouge le soir) et repères alignés, au lieu des plis rayés effilés, illisibles à cette taille.
- 404 : deux ailes en aplat écartées du nœud (les plis rayés faisaient image cassée).
- Héros : largeur du nœud ramenée au facteur 1 (au lieu de 1,15) pour garder le CTA dans le premier écran à 1440 × 900 ; légende posée sur l'angle de la photo.
