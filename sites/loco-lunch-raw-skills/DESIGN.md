---
name: Loco, le mur de carreaux
colors:
  creme: "#f3ead9"
  encre: "#1b1b18"
  vert: "#3b5b43"
  rose: "#f6b1ad"
  orange: "#e95a3b"
  brique: "#b25b53"
  joint: "#d9cdb8"
  on-creme: "#1b1b18"
  on-vert: "#f3ead9"
  on-rose: "#1b1b18"
  on-orange: "#1b1b18"
typography:
  affiche:
    fontFamily: Archivo Black
    fontSize: 7rem
    fontWeight: 400
    lineHeight: 0.92
  titre:
    fontFamily: Archivo Black
    fontSize: 2.75rem
    fontWeight: 400
    lineHeight: 1
  corps:
    fontFamily: Source Serif 4
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.55
  etiquette:
    fontFamily: Archivo Black
    fontSize: 0.9375rem
    fontWeight: 400
    letterSpacing: 0.04em
spacing:
  joint: 4px
  gouttiere: 24px
  carreau: 160px
rounded:
  none: 0px
components:
  bouton:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
  bandeau-vert:
    backgroundColor: "{colors.vert}"
    textColor: "{colors.on-vert}"
  bandeau-rose:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.on-rose}"
---

# DESIGN.md · Loco, le mur de carreaux

## Overview
Chez Loco, tout tient en carreaux : les quatre de l'enseigne (L vert sur rose, O fleur bleue sur jaune, C rayons sur brique, O orange sur vert) et ceux, blancs à joints, du mur de la cuisine. Le carré est le module unique du site : grille, masque photo, séparateur, prix.

## Implementation principles
- Module carré `--carreau` et joint de 4 px : toute composition se pose sur ce pas.
- Les carreaux de l'enseigne sont montrés entiers (jamais rognés), en images `astro:assets` WebP.
- Fond crème partout, deux bandeaux de couleur tirés des carreaux (vert, rose), un accent unique (orange du O) réservé à l'action principale.
- Contenu sans JS : tout est visible en HTML/CSS ; le mouvement (phase 2) ne fait qu'ajouter.
- Toutes les données viennent de `data/restaurants/loco-lunch/donnees.json` via `src/data.ts`.

## Colors (R9)
| Rôle | Valeur | Source |
|---|---|---|
| Fond | crème #f3ead9 | fond du site actuel (site-actuel/desktop-haut.png) |
| Encre | #1b1b18 | logo noir (photos/13-logo-loco.png) |
| Bandeau sombre | vert #3b5b43 | photos/15-lettre-o-vert-orange.png, 17-lettre-l-rose-vert.png |
| Bandeau clair | rose #f6b1ad | photos/17-lettre-l-rose-vert.png, 14-lettre-c-rose-brique.png |
| Accent | orange #e95a3b (encre dessus, 4,7:1) | photos/15-lettre-o-vert-orange.png |
| Joint | #d9cdb8 | joints du carrelage, photos/12-ardoise-suggestions.jpg |
Matière : le carrelage à joints (fond `--mur`, quadrillage CSS) tiré de la photo 12. Trois fonds de section au plus : crème, vert, rose.

## Typography (R8)
- Voix d'affiche : **Archivo Black** (blocs pleins, comme les lettres massives du logo 13). Titres, étiquettes, prix.
- Voix de lecture : **Source Serif 4** 400 (rappel de la serif des titres du site actuel). Corps, compositions des recettes.
- Échelle (5 niveaux) : affiche clamp(3.5rem, 9vw, 8.5rem) une fois par page ; titre 2.75rem ; sous-titre 1.5rem ; corps 1.125rem ; étiquette 0.9375rem. Aucun texte sous 15 px.
- Polices : 2 woff2 auto-hébergés, préchargés, 39,9 Ko au total (R19).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Carreau** | carré plein bicolore (un des 4 carreaux de l'enseigne) posé dans la grille, entier | accueil (scène), carte (en-tête de formule), Loco (lexique), infos (plan), 404 |
| **Mur** | fond crème quadrillé de joints (carrelage de la cuisine) | accueil (étapes), carte (ardoise), infos (plan), Loco (frise) |
| **Rangée** | séparateur en rangée de petits carrés aux couleurs des 4 carreaux | toutes les pages, entre sections et au-dessus du pied |
| **Masque carré** | photo recadrée en carré dans la grille, avec un coin de carreau de couleur | accueil, carte, Loco, infos |
| **Formule-carreau** | carreau de prix (wrap / sandwich / salade) en tête d'une rubrique | accueil (tarifs), carte (grille) |

## Photos (R5, R6, R7) — table photo → emplacement
Classement qualité (script PIL hors dépôt : dimensions, netteté visuelle sur planche) :
| Rang | Fichier | px | Sujet | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 03-comptoir.jpg | 2000x1333 | comptoir, lampes cuivre | héros accueil (2x2 carreaux) | 1333 |
| 2 | 06-facade-interieur.jpg | 2000x1333 | intérieur vu de la vitrine | accueil, photo pleine largeur | 1333 |
| 3 | 12-ardoise-suggestions.jpg | 2000x1333 | ardoise sur carrelage | héros carte | 1333 |
| 4 | 04-patates-douces-poires.jpg | 720x1080 | patates douces, poires | carte, signature Patati Patata | 480 |
| 5 | 05-equipe-cuisine.jpg | 720x1080 | équipe au travail | héros Loco | 480 |
| 6 | 02-trancheuse-pain.jpg | 1080x720 | trancheuse, garnitures | carte, vedette | 720 |
| 7 | 07-couteaux.jpg | 1080x720 | couteaux colorés | Loco, frise | 720 |
| 8 | 08-eplucher-poire.jpg | 1080x720 | poire épluchée | Loco, frise | 720 |
| 9 | 01-preparation-chou-rouge.jpg | 1080x720 | chou rouge | Loco, frise | 720 |
| 10 | 10-cuisinier-portrait.jpg | 1080x720 | cuisinier | Loco, frise | 720 |
| — | 09-cuisine-duo.jpg | 1080x720 | | écartée : doublon de 10/11, flou de mouvement | — |
| — | 11-cuisine-large.jpg | 1080x505 | | écartée : trop basse (505 px), vitre au premier plan | — |
Ratios : carré (1:1) et 3:2. Un héros par page, aucun héros répété. Traitement commun : `filter: saturate(1.05) contrast(1.04)`, recadrage serré, aucun filet. La carte reste typographique. Révision 1 (30/12/2026) : trois photos libres Pexels (1647163, 2955819, 1213710 ; licence Pexels) montrent les trois formes sur l’accueil, signalées « Photos illustratives » (le dossier les demande) ; la photo de poires glissée dans la liste est retirée.

## Do's and Don'ts (R1 à R22)
- R1 Do : carreau, mur, rangée, masque carré, formule-carreau sur chaque page. Don't : carreaux décoratifs détachés du contenu.
- R2 Do : une ouverture propre par page (scène carreaux, ardoise, côte à côte, adresse). Don't : la charpente héros/split/liste/bande numéro.
- R3 Do : premier écran rempli par le mur de carreaux. Don't : demi-largeur vide.
- R4 Do : h1 ≥ 88 px à 1440, phrase quoi + où. Don't : copier le logo en h1.
- R5 Do : meilleure photo au plus grand emplacement, max source/1,5. Don't : filet autour d'une photo, héros répété.
- R6 Do : le comptoir réel en héros. Don't : objet vide ou flou en grand.
- R7 Do : carte typographique. Don't : icône primitive agrandie.
- R8 Do : Archivo Black + Source Serif 4, ≥ 15 px. Don't : prix plus gros que le nom.
- R9 Do : crème, vert, rose, accent orange, matière carrelage. Don't : plus de 3 fonds.
- R10 Do (phase 2) : entrée, révélation des carreaux, interaction signature, transition à élément partagé, survols à 2 propriétés. Don't : mouvement sans reduced-motion.
- R11 Do : grille régulière à 3 rubriques, index collant. Don't : column-count sur la carte.
- R12 Do : les 45 prix sur leur ligne. Don't : prix omis.
- R13 Do : recettes et prix nommés sur l'accueil. Don't : accueil sans plat.
- R14 Do : l'ardoise présentée comme exemple. Don't : statut ouvert/fermé, « à confirmer ».
- R15 Do : horaires en phrase (jours identiques), une ligne au pied. Don't : tableau de 5 lignes identiques.
- R16 Do : bouton plein orange « Appeler », numéro géant une fois (infos), logo réel dans l'en-tête sticky. Don't : numéro géant répété.
- R17 Do : héros mobile composé à part. Don't : titre coupé au pli.
- R18 Do : h1 intérieur dans les 500 premiers px.
- R19 Do : og, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko (verifier-livraison.mjs).
- R20 Do : relecture visuelle composant par composant (phase 3).
- R21 Do : flèches en SVG inline (composant Fleche/Externe). Don't : glyphes Unicode d'icône.
- R22 Do : aspect-ratio + object-position explicites. Don't : overflow-x masqué sur html/body.

## Outils raw-skills
Retenus (5) :
- O1 Nom en affiche — retenu sous forme de mur : le h1 en surimpression de la scène de carreaux (lettres massives comme le logo).
- O6 Grille complète des tarifs — retenu : 3 formules à prix fixes réels, c'est le cœur de l'offre.
- O3 Photo pleine largeur — retenu : 06, intérieur vu de la vitrine, 2000 px.
- O10 Pages intérieures côte à côte — retenu pour Loco : photo 05 de l'équipe.
- O12 Index de carte enrichi — retenu en version courte : index collant des 3 formules avec marqueur carreau.
Écartés :
- O2 Héros photo à fond perdu — écarté : la scène est un mur de carreaux, la photo y tient 2x2.
- O4 Bandeau de chiffres réels — écarté : pas 3 chiffres sûrs (notes tierces à confirmer, pas d'année).
- O5 Note et distinctions — écarté : aucune note sûre dans donnees.json.
- O7 Plats signatures en affiche — écarté : la grille de tarifs nomme déjà les recettes.
- O8 Horaires en image — écarté : 5 jours identiques, une phrase suffit (R15).
- O9 Contraste d'échelle des titres — écarté : un seul effet d'échelle par page (R8).
- O11 Une section par espace — écarté : un seul espace photographié (comptoir).

## Mouvement (R10, phase 2) — Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift)
Courbes : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (morphs, carreau qui tourne). Jamais `scale(0)` ni `ease-in` ; `transition` toujours nommée.
| Moment | Élément | Délai | Durée | Mouvement |
|---|---|---|---|---|
| Entrée accueil | carreaux L, O, C, O (lead) | 0 / 120 / 210 / 280 ms (écarts décroissants) | 560 ms | se posent : −14 px, −5°, 0,94 → pose |
| | h1 | 100 ms | 600 ms | montée 16 px, sans opacité (LCP) |
| | étiquette / CTA | 100 / 300 ms | 400 / 500 ms | fondu / montée 6 px |
| | photo du comptoir | — | — | immobile, peinte au premier rendu (LCP) |
| Entrée pages intérieures | h1 | 0 | 600 ms | montée 16 px |
| Défilement | rangées de carreaux (8 cases), lexique, frise, mur des tarifs (un seul bloc : une entrée par conteneur) | 0 à 280 ms | 400 à 550 ms | la case se pose (IntersectionObserver, classe `.vu`, état caché seulement sous `html.motion`) |
| Signature (carte) | « Je le prends en Wrap / Sandwich / Salade » | — | 450 ms | le carreau du format choisi se retourne (rotateY) dans chaque tête de formule et le prix ressort sur chaque ligne ; les 3 prix restent écrits (R12) ; boutons `aria-pressed`, masqués sans JS |
| Interaction de la scène | carreaux du mur d'accueil (pointeur fin) | — | 500 ms | quart de tour au survol, comme à la pose |
| Transition de page | h1 `view-transition-name: titre` (vue entre documents, CSS seul) | — | 560 ms | ancien titre sort en 200 ms, nouveau entre de 260 à 560 ms, la page apparaît de 400 à 680 ms : jamais deux textes superposés ; l'en-tête reste (`entete`) |
| Survols | tous les liens | — | 160 à 350 ms | forme + couleur (décalage d'ombre, soulignement, translation, logo qui tourne) ; appui : carreau enfoncé |
Reduced motion : `html.motion` absent, `@view-transition` sous `no-preference`, règle globale qui coupe transitions et animations. Aucune boucle infinie.

## Révision 1 (30/12/2026)
Numéro écrit dans les appels à partir de 768 px ; héros en photo d'abord sur téléphone en paysage (hauteur < 520 px) ; valeurs en quatre carreaux (la folie est portée par le titre) ; faux plan et bloc réseaux de la page Infos retirés ; puces de l'index mobile au format « dès X € ».
