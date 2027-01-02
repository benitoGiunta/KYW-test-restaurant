---
name: Bord'O Wépion · L'assiette au double filet
colors:
  porcelaine: "#F6F2EC"
  porcelaine-ombre: "#EAE3D8"
  bordeaux: "#8A2035"
  bordeaux-fonce: "#6A1727"
  berge: "#263323"
  encre: "#1E1A19"
  encre-douce: "#4A4340"
typography:
  affiche:
    fontFamily: Jost
    fontWeight: 300
    letterSpacing: 0.08em
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
    fontSize: 1.125rem
    lineHeight: 1.6
rounded:
  marli: 9999px
  doux: 4px
spacing:
  gouttiere: clamp(1.25rem, 4vw, 4rem)
  section: clamp(4rem, 10vw, 9rem)
components:
  bouton-plein:
    backgroundColor: "{colors.bordeaux}"
    textColor: "{colors.porcelaine}"
    rounded: "{rounded.marli}"
---

# Bord'O · DESIGN.md

## Implementation principles
- **Concept** : chez Bord'O, le nom est peint sur le bord de l'assiette ; le site se sert dans ce bord. L'objet : l'assiette de service à double filet bordeaux (`photos/13-plats-service-assiettes-bordo.jpg`, entière sur `14-riz-crevettes.jpg`).
- **Typographie** : voix d'affiche Jost légère en capitales espacées (le logo « BORD ' O » est une géométrique fine à grand interlettrage) ; voix de lecture Newsreader (sérif de texte, contraste net avec la géométrique). Échelle : 5 niveaux (`--t-1` 0,875 rem étiquettes, `--t-2` 1,125 rem corps, `--t-3` 1,6 rem, `--t-4` clamp 2,2–3,6 rem, `--t-5` clamp 3,2–7,5 rem h1 de l'accueil). Un seul effet > 100 px par page (le h1).
- **Couleur** : porcelaine (fond de l'assiette), bordeaux (filet du marli, accent unique), berge (vert sombre des berges boisées, `03-terrasse-vue-meuse.jpg`), encre. 3 fonds au plus : porcelaine, porcelaine-ombre, berge.
- **Matière** : grain de pierre léger (`23-menu-sur-table.jpg` montre la table en pierre) en SVG turbulence sur les fonds porcelaine ; les transitions de section sont des arcs d'assiette (bord courbe), jamais un filet droit systématique.
- **Espacement** : gouttière fluide, sections hautes ; le cercle du marli fixe les proportions (diamètres 1:0,86 entre filet épais et filet fin).
- **Image** : photos en cadres ronds (marli) pour les plats, rectangles 3:2 ou 2:3 pour le lieu ; traitement commun : léger réchauffement, contraste +4 %, aucun filet autour d'une photo rectangulaire.
- **Hiérarchie** : un h1 par page, un appel principal bordeaux plein par écran (« Réserver une table »).

## Palette du lieu (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| porcelaine | #F6F2EC | fond des assiettes, `14-riz-crevettes.jpg` |
| bordeaux | #8A2035 | double filet et lettrage du marli, `13-plats-service-assiettes-bordo.jpg` |
| berge | #263323 | berges boisées de la Meuse, `03-terrasse-vue-meuse.jpg` (échantillon 57,77,41 assombri pour AA) |
| encre | #1E1A19 | logo noir, `00-logo.png` |
Contrastes : encre/porcelaine 15,9:1 ; bordeaux/porcelaine 8,1:1 ; porcelaine/berge 12,4:1 ; porcelaine/bordeaux 8,1:1.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Marli** (`Marli.astro`) | cercle à double filet bordeaux (filet épais 0,9 % du diamètre + filet fin), masque rond d'une photo ou fond d'un contenu (plat, horaire, plan) | accueil (scène), carte (assiettes vedettes), maison (Semih / la Meuse), infos (plan d'accès), 404 |
| **Lettrage de bord** (`Lettrage.astro`) | texte en capitales Jost sur un cercle (SVG `textPath`), comme « BORD'O » sur la vaisselle | accueil, carte, maison, infos, 404 |
| **Arc de service** (`.arc`) | bord supérieur de section en arc d'assiette (clip-path ellipse), double filet bordeaux suivant la courbe | accueil, carte, maison, infos |
| **Pastille** (`.pastille`) | petit anneau à double filet portant un numéro de service ou un jour | carte (index des familles), infos (jours), accueil (plats nommés) |
| **Double filet** (`.filet2`) | séparateur de 2 traits bordeaux (2 px + 1 px) pour les lignes de prix et le pied | carte, pied du restaurant (toutes pages) |

## Direction photo (R5, R6, R7) · skill design-imagery-photography
Inventaire par script (PIL, scratchpad) : dimensions de `photos/index.json`, netteté vue sur planche. Ratios retenus : **rond** (plats, marli), **3:2** (lieu large), **2:3** (portraits de salle). Affichage maximal = largeur / 1,5.
| Rang | Photo | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 13-plats-service-assiettes-bordo | 2400×1600 | excellente, l'objet | héros accueil (scène pleine page) | 1600 px |
| 2 | 01-facade-terrasse | 2400×1350 | bonne, lumineuse | héros infos | 1600 px |
| 3 | 14-riz-crevettes | 2400×1600 | excellente, assiette entière | héros carte (marli) | 1600 px |
| 4 | 03-terrasse-vue-meuse | 1179×2058 | bonne | maison, héros (2:3) | 786 px |
| 5 | 05-salle-olivier | 1536×2304 | bonne | maison, espace salle | 1024 px |
| 6 | 15-tartine-assiette | 1536×2048 | bonne | carte, vedette (Tartare Signature n'est pas prouvé sur la photo : alt neutre) / accueil marli | 1024 px |
| 7 | 16-assiettes-service | 1536×2048 | bonne | accueil, marli | 1024 px |
| 8 | 02-terrasse-parasols | 1125×693 | correcte | maison, espace terrasse | 750 px |
| 9 | 12-verre-vin-blanc-meuse | 1365×2048 | bonne | carte, boissons | 910 px |
| 10 | 08-salle-table-ronde | 1179×2053 | bonne | accueil, la salle | 786 px |
| 11 | 17-plateau-apero | 1365×2048 | bonne | carte, apéro | 910 px |
| 12 | 10-entree-vitre-bordo | 1365×2048 | moyenne (reflets) | infos, l'entrée (petit) | 600 px |
| 13 | 21-cuisine-siphon | 1365×2048 | correcte | maison, cuisine | 910 px |
| 14 | 09-table-ambiance-soir | 1365×2048 | correcte, sombre | maison, soirée (petit) | 600 px |
| 15 | 04-terrasse-chateau | 1179×2009 | bonne | maison, la vue | 786 px |
| 16 | 19-plat-fourchette | 1365×2048 | correcte | carte, sélection « Terre » (rond) | 910 px |
| 17 | 07-salle-banquettes | — | correcte | réserve (non utilisée en phase 1) | — |
Écartées : `06` (doublon de `05`), `11` (doublon d'ambiance de `12`), `18` (doublon de `19`), `20` (assiette sans marli, hors système), `22` (720 px, trop petite), `23` (carte posée, petit intérêt), `24` (origine du paysage non établie), `25` (maquette graphique illustrative). Aucune stratégie R7 nécessaire : les photos de plats et du lieu existent.

## Do's and Don'ts (R1 à R22)
- R1 Do : marli, lettrage de bord, arc de service, pastille et double filet sur chaque page. Don't : un cercle vide décoratif.
- R2 Do : ouverture propre à chaque page (scène d'assiette, assiette vedette, portrait vertical de la Meuse, façade + plan rond) ; forme exclusive par page. Don't : la charpente « nom géant / moitié photo → liste à filets → bande numéro ».
- R3 Do : premier écran plein à 1440×900, titre posé dans la photo. Don't : vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, le plus gros du premier écran.
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native, affichage ≤ largeur/1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : l'accueil montre les assiettes Bord'O en couleur.
- R7 Sans objet (photos suffisantes) ; jamais d'icône en formes primitives agrandie.
- R8 Do : Jost (affiche) / Newsreader (lecture), corps ≥ 15 px, prix jamais plus grand que le nom du plat.
- R9 Do : 3 fonds, 1 accent bordeaux, grain de pierre, arcs dessinés.
- R10 (phase 2) : entrée, révélation du marli au défilement, interaction signature (le lettrage tourne au survol), transition de page avec élément partagé (`view-transition-name: marli`). Survols à 2 propriétés. Coupé sous reduced motion.
- R11 Do : carte de 64 plats (> 60 lignes) : familles repliables, filtre végétarien (CSS ; le script ouvre les familles avec résultats et recompte), sélection illustrée en tête, index collant en mobile, < 6 000 px mobile à l'ouverture ; rubriques insécables.
- R12 Do : chaque prix de donnees.json sur la ligne de son plat.
- R13 Do : l'accueil nomme au moins 3 plats réels avec prix.
- R14 Do : offres datées (Comptoir de l'Écailler, Saint-Valentin) affichées selon la date de build, sinon absentes. Don't : « à confirmer », « source ».
- R15 Do : horaires en tableau sur infos seulement (les jours diffèrent : dimanche en continu), une ligne au pied ; fr-BE (12 h, 14 h 30, 6,50 €).
- R16 Do : « Réserver une table » bordeaux plein, numéro en très grand une seule fois (page infos), en-tête sticky avec le logo réel, liens externes signalés, bloc d'accès visuel (plan rond).
- R17 Do : héros mobile composé à part (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon + apple-touch-icon, canonical, JSON-LD Restaurant sûr, 404 de marque, polices woff2 ≤ 60 Ko préchargées ; contrôle `verifier-livraison.mjs`.
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Do : flèches en SVG inline (`Fleche.astro`). Don't : glyphes ↗ → ✓ ☎.
- R22 Do : `aspect-ratio` + `object-position` explicites ; pas de largeur en JS ; pas d'`overflow-x: hidden` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | « Bord'O » est court mais le logo est fin et espacé : un nom bord à bord trahirait la marque ; le h1 dit « quoi + où » dans la scène. |
| O2 Héros photo à fond perdu | **retenu** | `13` (2400 px) porte l'objet : scène pleine page sous un marli. |
| O3 Photo pleine largeur | écarté | la vue Meuse n'existe qu'en vertical (1179 px) : trop petite en 100 vw. |
| O4 Bandeau de chiffres | écarté | aucun chiffre réel (pas d'avis, pas d'année, pas de couverts). |
| O5 Note et distinctions | écarté | aucune note ni guide. |
| O6 Grille de tarifs | écarté | pas de buffet ni de formule fixe permanente. |
| O7 Plats signatures en affiche | **retenu** | 6 spécialités réelles (tartare signature, os à moelle, ris de veau, côte à l'os, pithiviers, bouillabaisse) : « service » de l'accueil en pastilles. |
| O8 Horaires en image | **retenu** | horaires irréguliers (dimanche et fériés en continu, brasserie ouverte entre les services) : frise des services par jour. Pas de statut ouvert/fermé (jours fériés non datés). |
| O9 Contraste d'échelle | écarté | l'échelle extrême est réservée au h1 (R8). |
| O10 Côte à côte | écarté | remplacé par le portrait de Meuse en marli (forme exclusive de maison). |
| O11 Une section par espace | **retenu** | terrasse (`02`), salle (`05`), bord de l'eau et ponton (`04`) photographiés. |
| O12 Index de carte enrichi | **retenu** | 8 familles + 18 familles de boissons : index à pastilles numérotées. |

## Révision 1 (revue passe 1)

- Filtre « Poisson » retiré : les étiquettes du site client sont partielles (saumon, thon absents du résultat).
- En-tête : logo recadré sur le mot-symbole ; mobile en une rangée (« La » masqué à l'écran, lu par les lecteurs d'écran), deux rangées sous 360 px.
- Sous 900 px, l'assiette d'accueil sort de la photo : disque porcelaine entier et lettrage bordeaux.
- Anneau « Semih » de la page maison retiré (illisible, disque vide, contraire à R1).
