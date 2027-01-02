---
name: La Ferme Blanche d'Asie · raw-skills
colors:
  primary: "#9E2A22"
  chaux: "#F6F2EA"
  miel: "#EADBBE"
  wenge: "#2A1E17"
  laque: "#9E2A22"
  ardoise: "#4A4F57"
  encre: "#22170F"
typography:
  affiche: { fontFamily: Cinzel, fontWeight: 600 }
  lecture: { fontFamily: Karla, fontWeight: 400 }
  lecture-forte: { fontFamily: Karla, fontWeight: 700 }
rounded:
  plateau: "9999px"
  bouton: "999px"
  bouton-survol: "12px"
---
# DESIGN · La Ferme Blanche d'Asie

Concept (R1) : **« On mange autour d'un plateau qui tourne. »** Fait du lieu : les tables rondes à plateau tournant (09-salle-ronde.jpg, 10-table-ronde.jpg) et les menus « à partir de 2 personnes ».

## Implementation principles
1. Chaque image importante est servie dans un **Plateau** (disque + anneau de verre + pion), jamais dans un cadre à filet.
2. Chaque section s'ouvre sur un **Arc** (bord de table convexe) qui chevauche la précédente : pas de filet de séparation.
3. Les numéros réels de la carte vivent dans des **Pastilles** : ils relient carte, accueil, index et horaires.
4. Une seule couleur d'action (laque) ; fonds en alternance chaux / miel / wengé.
5. Tout le contenu est en HTML statique ; mouvement ajouté en phase 2, coupé sous reduced-motion.

## Palette du lieu (R9)
| Jeton | Valeur | Tirée de |
|---|---|---|
| chaux (fond clair) | #F6F2EA | façade blanche, 04-facade-jardin.jpg |
| miel (fond bandeau) | #EADBBE | murs et carrelage dorés, 01-salle-principale.jpg |
| wengé (fond sombre) | #2A1E17 | poutres, 08-salle-poutres.jpg |
| laque (accent unique) | #9E2A22 | médaillons rouges du sol, 09-salle-ronde.jpg |
| ardoise (texte secondaire) | #4A4F57 | toit, 05-facade-kiosque.jpg |
Matière : bord de table en arc, anneau pointillé du plateau (verre), pion rouge.

## Typographie (R8)
- Affiche : **Cinzel 600** (capitales gravées, écho des capitales de l'écusson couronné du logo 13-logo.png).
- Lecture : **Karla** variable 400–700 (sans humaniste, contraste net avec la serif).
- Échelle 5 niveaux : corps 16–18 / moyen 20–26 / titre 32–56 / grand 44–88 / affiche 48–120 px (h1 accueil seul). Auto-hébergées, 38,6 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| Plateau | photo en disque, anneau de verre décalé, pion rouge sur le bord | accueil (héros, salles), carte (vedette, signatures), domaine (4 espaces), infos (kiosque), 404 |
| Anneau | noms de plats réels sur le bord du disque (SVG textPath, décoratif) | accueil, carte |
| Arc | bord de table convexe ouvrant chaque section, pied compris | toutes |
| Pastille | numéro de la carte / rang / jour dans un petit disque | accueil (menu découverte, plats), carte (index, lignes), domaine (espaces), infos (jours) |
| Tour de table | items disposés en cercle (5 services) ou en rail de plateaux | accueil (menu découverte), domaine (espaces) |

## Direction photo (R5, R6, R7)
Inventaire : 15 fichiers, 10 photos de lieu 1400×935 (qualité 3–4), 2 photos cuisine 1916–1919 px très sombres, 1 parking, 1 logo, 2 affiches. Ratios : 1:1 (Plateau), 3:2 (héros domaine mobile), pleine hauteur (héros domaine bureau). Affichage max = 1400 / 1,5 ≈ 930 px : héros accueil 860 px max.
| Photo | Qualité | Emplacement |
|---|---|---|
| 09-salle-ronde | 4 (la meilleure, objet directeur) | héros accueil, plus grand emplacement |
| 04-facade-jardin | 4 | héros domaine |
| 10-table-ronde | 4 | accueil, salles privées ; carte, vedette |
| 01, 08, 03, 06 | 4 | domaine, tour des espaces (08 aussi en 404) |
| 05-facade-kiosque | 4 | infos, petit plateau |
| 11-plat-cocotte | 3, sombre | écartée en QA : cocotte noire illisible dans un disque |
| 12-wok-scampis | 3, sombre | carte, signatures (petit disque) |
| 02-coin-salon | 3 | écartée : canapés de cuir, hors concept |
| 07-parking | 2 | écartée : peu flatteuse, remplacée par le plan stylisé |
| 13-logo | 2 (200 px) | en-tête à 52 px (densités 1–3) |
| 14, 15 affiches | — | écartées : menus de fêtes 2026 passés au 01/01/2027 |
Traitement commun : recadrage rond serré, aucune retouche colorimétrique en phase 1.

## Do's and Don'ts (R1 à R22)
- R1 Do : Plateau, Anneau, Arc, Pastille sur chaque page. Don't : site transposable à un autre restaurant.
- R2 Do : ouverture propre par page, scène pleine page à l'accueil, forme exclusive par page (voir PLAN-SECTIONS.md). Don't : charpente héros/liste à filets/bande téléphone.
- R3 Do : premier écran plein, titre chevauchant le disque. Don't : colonne vide de plus de 200 px.
- R4 Do : h1 ≥ 88 px à 1440 (120 px). Don't : copie du logo.
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à 1400 px. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros = la salle ronde en couleur. Don't : photo sombre en grand.
- R7 Do : photos de lieu suffisantes ; plan stylisé pour l'accès. Don't : pictos primitifs agrandis.
- R8 Do : Cinzel + Karla, ≥ 15 px, 5 niveaux, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat (sauf prix de formule en vedette, accompagné du nom en h3).
- R9 Do : 3 fonds, 1 accent, au moins 2 changements sur l'accueil. Don't : filets systématiques.
- R10 Do : entrée (le plateau se pose en tournant, nom ligne à ligne), révélation au défilement (chaque Plateau fait un quart de tour, photo contre-rotée), signature (le pion du plateau central désigne le service survolé ; l'Anneau tourne avec la lecture), transition `plateau-tete` + `titre-page` (560 ms, sortie puis entrée, jamais deux textes superposés), survols à 2 propriétés dont une de forme. Don't : boucle infinie, mouvement sous reduced motion.
- R11 Do : 56 lignes → grille régulière + index collant, 3 niveaux (vedette, signatures avec photo, reste), rubriques insécables. Don't : column-count sur la carte.
- R12 Do : tous les prix de donnees.json sur leur ligne (contrôle script : 0 manquant).
- R13 Do : 9 plats nommés sur l'accueil (5 services + 4 plats avec prix).
- R14 Do : menus de fêtes passés omis ; notes agrégées « à confirmer » non affichées. Don't : statut ouvert/fermé.
- R15 Do : horaires en tableau sur infos seulement (jours différents), une ligne en pied ; capacités des salles développées sur domaine seulement (infos les résume dans « Bon à savoir »).
- R16 Do : bouton plein laque « Réserver » (téléphone), numéro en très grand une seule fois (infos), logo réel dans l'en-tête sticky, plan stylisé, Facebook.
- R17 Do : héros mobile composé (disque au-dessus, h1, CTA dans 844 px) ; rail d'espaces avec indice de défilement.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630 composées, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko : `verifier-livraison.mjs` OK.
- R20 Do (phase 3) : relecture visuelle composant par composant.
- R21 Do : une seule source d'icône, `Fleche.astro`. Don't : glyphes Unicode (contrôle script OK).
- R22 Do : `aspect-ratio` + `object-position` explicites ; débordements traités sur `.scene` (overflow: clip). Don't : overflow-x sur html/body.

## Outils raw-skills (4 retenus)
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | retenu (adapté) | nom en 3 lignes à 120 px qui chevauche le plateau ; pas bord à bord, le disque occupe l'autre moitié |
| O2 Héros photo à fond perdu | écarté | 1400 px de large : trop juste pour un fond perdu à 1440 ; remplacé par le Plateau |
| O3 Photo pleine largeur | écarté | même limite de largeur source |
| O4 Bandeau de chiffres | écarté | notes publiques non vérifiées ; seuls 26 / 300 sont sûrs, traités sur domaine |
| O5 Note et distinctions | écarté | notes agrégées « à confirmer » |
| O6 Grille des tarifs | écarté | une seule formule permanente |
| O7 Plats signatures en affiche | retenu | canard laqué, scampis, casserole en grand corps sur la carte |
| O8 Horaires en image | écarté | horaires réguliers, tableau simple suffit |
| O9 Contraste d'échelle | écarté | l'effet d'échelle est réservé au h1 et au numéro |
| O10 Intérieur côte à côte | retenu | héros du domaine : texte 40 %, photo du jardin jusqu'au bord |
| O11 Une section par espace | retenu (en rail) | 4 espaces photographiés, un plateau chacun |
| O12 Index enrichi | écarté | 4 rubriques : l'index collant à pastilles suffit |

Skills du socle D (Refero, DESIGN.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) : non téléchargées en phase 1, voir ETAT.md.

## Mouvement (phase 2, skills Emil Kowalski : emil-design-eng, choreograph)
- Jetons : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrer), `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (déplacer à l'écran), `ease` pour les couleurs ; survols 200–250 ms, appui `.bouton:active` scale .97 en 140 ms.
- Entrée (accueil, CSS seul, `animation-fill-mode: backwards`) : Plateau -90° → 0 en 900 ms (la photo contre-tourne, seuls verre et pion tournent), Anneau -140° → 0 en 1,6 s, h1 ligne à ligne (120 / 240 / 330 ms, écarts décroissants), chapo puis actions (420 / 500 ms). Rien ne bloque le clic.
- Révélation (`IntersectionObserver`, une fois) : chaque Plateau hors héros fait un quart de tour (le pion passe de midi à trois heures) ; les cinq services du menu découverte arrivent en tournant de 72° autour du centre pendant que le pion fait un tour complet ; les avis se posent (0 / 100 / 170 ms). Un plateau dans un rail horizontal est révélé par son rail.
- Signature : au survol d'un service, le plateau central tourne (600 ms, chemin le plus court) et son pion désigne le plat ; l'Anneau de noms de plats tourne avec le défilement (0,06° par pixel, rAF), jamais en boucle.
- Transition de page : `@view-transition { navigation: auto }`, `plateau-tete` (accueil ↔ carte) et `titre-page` (h1 de chaque page) en groupes de 560 ms ; ancien contenu sorti en 180 ms, nouveau entré après 160–220 ms ; en-tête `entete` fixe pendant la transition.
- Garde-fous : états cachés seulement sous `html.mv` (posé en tête si pas de reduced motion) ; en `prefers-reduced-motion: reduce`, aucune animation, aucune transition, pas de transition de page.

## Révision 1
- Tour de table en cercle à partir de 1101 px seulement (liste en dessous) ; le prix et « dès 2 personnes » occupent le centre du plateau.
- L'Anneau de noms repose sur une couronne pleine (`.anneau__fond`, chaux ou wengé) pour rester lisible sur les photos.
- Rubriques de la carte sans numéro : les pastilles chiffrées sont réservées aux plats et aux services.
- Photo du wok recadrée sur les scampis et éclaircie.
