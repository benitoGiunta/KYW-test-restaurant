---
name: Les Potes au Feu — Les assiettes de couleur
colors:
  ardoise: "#171311"
  creme: "#f3ece1"
  lambris: "#c9cbc4"
  encre: "#1c1a1b"
  rouge-assiette: "#a82a34"
  on-rouge: "#fbf3e8"
  bleu-assiette: "#3f4470"
  noir-assiette: "#2a2624"
  trait-dore: "#e39a2d"
  texte-clair: "#efe6d8"
  texte-doux: "#b9ad9c"
typography:
  affiche-xl:
    fontFamily: Young Serif
    fontSize: 112px
    fontWeight: "400"
    lineHeight: 0.95
    letterSpacing: -0.02em
  affiche-l:
    fontFamily: Young Serif
    fontSize: 56px
    fontWeight: "400"
    lineHeight: 1.05
  affiche-m:
    fontFamily: Young Serif
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.15
  lecture:
    fontFamily: Jost
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 1.6
  etiquette:
    fontFamily: Jost
    fontSize: 15px
    fontWeight: "500"
    lineHeight: 1.3
    letterSpacing: 0.18em
rounded:
  assiette: 9999px
  bouton: 9999px
spacing:
  s: 12px
  m: 24px
  l: 48px
  xl: 96px
components:
  bouton-reserver:
    backgroundColor: "{colors.rouge-assiette}"
    textColor: "{colors.on-rouge}"
    rounded: "{rounded.bouton}"
  assiette-masque:
    backgroundColor: "{colors.rouge-assiette}"
    rounded: "{rounded.assiette}"
  bandeau-ardoise:
    backgroundColor: "{colors.ardoise}"
    textColor: "{colors.texte-clair}"
  bandeau-creme:
    backgroundColor: "{colors.creme}"
    textColor: "{colors.encre}"
  bandeau-lambris:
    backgroundColor: "{colors.lambris}"
    textColor: "{colors.encre}"
---

# Les Potes au Feu · DESIGN.md (raw-skills)

## Overview
Concept : *un seul menu, servi en assiettes ; le site se sert de la même façon, une assiette par service.* Objet directeur : l'assiette rouge au trait doré du bœuf confit (`photos/25-plat-boeuf-confit-michelin.jpg`), avec l'assiette bleue (07) et la noire (06). Ton : bistronomie décontractée, sombre et chaud comme la salle du soir, avec des respirations crème.

## Implementation principles
- Typographie : Young Serif (voix d'affiche, ronde et chaleureuse, écho du tracé manuscrit du logo) contre Jost (voix de lecture géométrique, écho des capitales espacées « BISTRONOMIE » du logo). Corps ≥ 15 px, échelle à 5 niveaux (112 / 56 / 32 / 18 / 15 px). Un seul effet > 100 px par page.
- Couleur : 3 fonds (ardoise, crème, lambris), 1 accent (rouge assiette). Trait doré et bleu assiette = couleurs de l'objet, jamais en fond de section.
- Espacement : rythme 12 / 24 / 48 / 96 px ; sections généreuses, assiettes qui débordent d'une section sur l'autre (changement de section dessiné).
- Image : photos dans des masques ronds (assiette) ou rectangles sans filet ; traitement commun : léger réchauffement + grain CSS pour les photos de reportage.
- Hiérarchie : h1 d'affiche, numéro de service en étiquette, un CTA rouge plein par écran.

## Colors (R9)
| Jeton | Valeur | Source photo |
|---|---|---|
| ardoise | #171311 | fond de table de `25-plat-boeuf-confit-michelin.jpg` (coin, #171311 mesuré) |
| rouge-assiette (accent) | #a82a34 | marli de l'assiette rouge, `25-…` (#bb3540 mesuré, assombri pour AA avec crème : 6,2:1) |
| crème | #f3ece1 | nappe / assiettes crème, lumière chaude de `12-salle-clients-bar.jpg` |
| lambris | #c9cbc4 | lambris vert-gris de `23-salle-banquette-michelin.jpg` (#a4a5a0 mesuré, éclairci pour l'encre) |
| bleu-assiette | #3f4470 | `07-plat-saint-jacques-assiette-bleue.jpg` (#444873) |
| trait-doré | #e39a2d | trait doré de l'assiette 25 et navet du logo `26-logo.png` (#f39924) |
Matière (R9) : grain photographique fin (SVG turbulence en fond des bandeaux ardoise), comme la table mouchetée des photos zénithales.

## Typography (R8)
Voix d'affiche : Young Serif 400. Voix de lecture : Jost variable 400–500. Justification : logo = tracé manuscrit (rondeur, contraste doux) + capitales géométriques espacées. Auto-hébergées (woff2 latin, 53 Ko au total), préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Assiette` (masque) | image ou texte dans un rond à marli coloré (anneau 4 % en rouge, bleu, noir ou crème) | accueil (héros, services), carte (menu, signatures), les Potes (duo de portraits), infos (salle, plan), 404 (assiette vide) |
| `Marli` (arc de fond) | grand arc d'anneau qui sort du bord derrière les titres d'ouverture | accueil (citation), carte, les Potes, infos, 404 |
| `Trait` (trait doré) | fine diagonale dorée qui traverse un titre ou une limite de section, comme le trait de l'assiette 25 | toutes les pages |
| `Service` (numéro) | étiquette « 1er service », « 2e service »… qui numérote sections et temps du menu | accueil, carte, les Potes |

## Photos (R5, R6, R7) — table photo → emplacement
Ratios : 1:1 (assiettes rondes), 3:2 (reportage), 3:4 (portraits). Un héros par page. Affichage max = largeur source / 1,5.
| Rang | Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 25 bœuf confit, assiette rouge, 1600² | 5 | héros accueil (plus grand emplacement, scène) | 1066 px |
| 2 | 01 / 02 portraits des chefs, 1500×1999 | 5 | héros « Les Potes » (duo d'assiettes) | 1000 px |
| 3 | 23 salle banquette, 1600² | 4 | héros infos | 1066 px |
| 4 | 17 chefs au dressage, 1140 | 5 | accueil section 3 | 760 px |
| 5 | 21 François à table, 1140 | 5 | les Potes, valeurs | 760 px |
| 6 | 24 mains et pâte, 1600² | 4 | les Potes, valeurs | 1066 px |
| 7 | 03 trio, 800 | 4 | les Potes, équipe | 533 px |
| 8 | 07 Saint-Jacques assiette bleue, 550 | 4 | accueil (service 2) et carte (signature) | 366 px |
| 9 | 06 tartare assiette noire, 550 | 4 | carte (signature) | 366 px |
| 10 | 04 dessert rosace de pommes, 800 | 4 | carte (signature) | 533 px |
| 11 | 12 clients au bar, 1140 | 5 | og:image (composée) | — |
Écartées : 05 (doublon basse définition de 25) ; 08, 09 (bannières 2000×520, qualité 3, recadrage trop serré) ; 10 (logo incrusté) ; 11 (ampoules, générique) ; 13, 15, 18 (personne non confirmée au premier plan) ; 14, 19 (redondantes avec 17) ; 16 (viande seule, redondante avec le menu) ; 20 (sauce à table, redondante avec 21) ; 22 (qualité 3, contre-jour) ; 28 (logo sans navet, doublon).

## Do's and Don'ts (R1 à R22)
- R1 Do : 4 composants (Assiette, Marli, Trait, Service) visibles sur chaque page. Don't : objet seulement en photo.
- R2 Do : scène pleine page sur l'accueil ; une forme exclusive par page (rangée d'assiettes, menu servi, duo de portraits, grille horaire). Don't : charpente héros/liste/photo-texte/numéro géant.
- R3 Do : premier écran plein, h1 en surimpression sur l'assiette. Don't : vide > 200 px.
- R4 Do : h1 « Bistronomie à quatre mains, à Namur » ≥ 88 px à 1440.
- R5 Do : photos classées (table ci-dessus), srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros accueil = plat signature en couleur (25).
- R7 Sans objet (photos nombreuses). Don't : pictos primitifs agrandis.
- R8 Do : Young Serif + Jost, corps ≥ 15 px, prix jamais plus grand que le nom du plat.
- R9 Do : 3 fonds alternés, accent rouge assiette, grain. Don't : filets systématiques entre sections.
- R10 Phase 2 : entrée, révélation liée à l'assiette, interaction signature, transition avec élément partagé ; survols 2 propriétés ; reduced-motion.
- R11 Do : carte < 15 lignes = une seule composition. Don't : sous-navigation, column-count.
- R12 Do : 67 €, 52 €, 40 €, +7 €, +15 €, 50/75/100/150 € sur leur ligne.
- R13 Do : accueil nomme 3 plats + 3 formules chiffrées.
- R14 Don't : note Google (source agrégateur), statut ouvert/fermé, rôles de Sara et Jordan inventés, « à confirmer ».
- R15 Do : tableau horaire sur infos seulement, une ligne dans le pied ; format 19 h, 67 €.
- R16 Do : CTA rouge « Réserver une table » (Zenchef), numéro géant une fois (infos), en-tête sticky avec le logo réel, pied restaurant complet + KywFooter inchangé.
- R17 Do : héros mobile composé à part (assiette en haut, h1, CTA dans 844 px).
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko (`verifier-livraison.mjs`).
- R20 Phase 3 : relecture composant par composant.
- R21 Don't : aucun glyphe Unicode d'icône ; flèches en SVG inline (composant `Fleche`).
- R22 Do : aspect-ratio + object-position explicites ; aucun overflow-x masqué sur html/body.

## Outils raw-skills
Retenus (4) :
- O2 Héros photo à fond perdu : la photo 25 (1600 px) est assez large pour la scène en assiette géante.
- O7 Plats signatures en affiche : le menu unique a 4 services nommés, lus comme des assiettes.
- O8 Horaires en image : horaires irréguliers (midi mercredi et vendredi seulement) → grille jours × services, sans statut calculé.
- O10 Pages intérieures en côte à côte : infos (salle 23) et les Potes (portraits) ont des photos fortes.
Écartés :
- O1 Nom en affiche : le nom est long (4 mots) et le logo manuscrit existe ; le h1 dit « quoi + où ».
- O3 Photo pleine largeur : aucune photo de salle au-delà de 1140 px en 3:2 (760 px max).
- O4 Bandeau de chiffres : pas 3 faits chiffrés sûrs (note Google non fiable).
- O5 Note et distinctions : Michelin seulement, en étiquette dans le héros (pas de note chiffrée).
- O6 Grille des tarifs : 4 formules seulement, traitées dans la carte.
- O9 Contraste d'échelle des titres : concurrence l'effet unique > 100 px de R8.
- O11 Une section par espace : un seul espace photographié en entier (salle).
- O12 Index de carte : carte courte (< 15 lignes).

## Révision 1 (01/01/2027, revue REVUE-1)
- Accueil : la rangée de quatre assiettes (dont trois à initiale) devient deux assiettes photo (bleu, rouge) face à la liste des quatre services, repérés par un filet de la couleur du marli. Plus aucun disque vide : carte (photo du bœuf en ouverture, filets dans le menu), fin d'accueil (dessert en assiette crème).
- Héros : le trait doré est ancré à l'assiette ; l'assiette et le h1 sont bornés par la hauteur (svh) ; disposition à deux colonnes en paysage court.
- Anneaux `Marli` retirés derrière les horaires et la frise, masqués sous la citation au mobile. Faux plan des infos supprimé. Surtitres de service réservés aux plats du menu.
- En-tête mobile compacté (plus encore au défilement, hauteur de flux conservée).
