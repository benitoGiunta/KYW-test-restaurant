---
name: Pépite, cave à manger · la voûte
colors:
  primary: "#874a22"
  pierre: "#efe7dc"
  mortier: "#e3d3bf"
  cave: "#241b16"
  encre: "#2a201a"
  encre-douce: "#5b4a3e"
  cuivre: "#874a22"
  cuivre-logo: "#bc7d4d"
  cuivre-clair: "#d6925f"
  lait: "#e9dfd1"
  lait-doux: "#c9b8a6"
typography:
  affiche:
    fontFamily: Fraunces
    fontWeight: 600
    fontSize: 7.5rem
  titre2:
    fontFamily: Fraunces
    fontWeight: 600
    fontSize: 4.5rem
  titre3:
    fontFamily: Fraunces
    fontWeight: 600
    fontSize: 2rem
  corps:
    fontFamily: Courier Prime
    fontWeight: 400
    fontSize: 1.0625rem
  meta:
    fontFamily: Courier Prime
    fontWeight: 700
    fontSize: 0.9375rem
rounded:
  voute: 14rem
  niche: 9rem
spacing:
  gouttiere: 4rem
  claveau: 6rem
components:
  bouton:
    backgroundColor: "{colors.cuivre}"
    textColor: "#fff8f0"
    rounded: 2.5rem
---

# Pépite · système « voûte »

## Overview
Concept en une phrase : **on mange sous la voûte de pierre de la rue Notre-Dame**. La voûte en berceau de la cave (photo `09-cave-voutee-longue-table.jpg`) devient le système : masque des images, arc de chaque changement de section, niches des casiers à bouteilles, lueur de bougie sur la pierre.

## Implementation principles
1. Toute image est vue à travers la voûte (composant Voûte), jamais dans un rectangle à filet.
2. Tout changement de fond est un arc (Claveau), jamais un filet droit.
3. Toute liste courte (plats, colis, presse) se range dans des niches cintrées (Casier).
4. Les fonds sombres portent la matière (grain de pierre + halo cuivre, Lueur) ; les fonds clairs restent nets.
5. Le cuivre est l'accent unique : bouton plein, métadonnées, prix.
6. Les faits viennent de `donnees.json` par `src/data.js` ; un champ douteux ne s'affiche pas (R14).

## Colors
Palette relevée sur les photos (R9) : pierre et mortier = calcaire et joints de la voûte (09, moyenne mesurée #c29a77 éclaircie) ; cave = ombre du fond de cave (09, 01) ; cuivre = logo officiel (14, moyenne #bc7d4d), assombri en #874a22 pour le texte sur pierre (5,2:1) et éclairci en #d6925f sur fond cave (6,5:1). Trois fonds de section (pierre, mortier, cave), un accent.

## Typography
Deux voix (R8), justifiées par le logo réel : **Fraunces 600** (serif douce et ronde, proche des lettres du mot « pépite ») pour l'affiche ; **Courier Prime** (machine à écrire, comme « cave à manger » sous le logo et le corps du site actuel) pour la lecture. Corps 17 px, minimum 15 px. Échelle à 5 niveaux : affiche, titre2, titre3, corps, meta. Polices auto-hébergées, 54,8 Ko au total, préchargées (Fraunces, Courier 400).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Voûte** (`Voute.astro`, `.voute`) | masque d'image aux coins hauts elliptiques, profil de la voûte en berceau | toutes (héros de chaque page, portes, triptyque) |
| **Claveau** (`.claveau`, `.pied__arc`) | bord supérieur de section en arc plein cintre | toutes (chaque changement de fond, pied) |
| **Casier** (`.casier`, `.niche`, `.rayon`) | grille de niches cintrées comme les casiers à bouteilles de la cave 09 | accueil (menu), cave (colis), maison (presse), carte (ardoises cintrées) |
| **Lueur** (`.lueur`, `--grain`) | grain de pierre + halo cuivré de bougie sur fond cave | accueil, carte, cave, maison, infos (porte d'entrée) |
| Bouton cintré (`.bouton`) | bouton plein cuivre, coiffé d'un arc | toutes |

## Direction photo (R5 à R7)
Inventaire : `photos/index.json` (dimensions, qualité) + planche de contact (scratchpad). Ratios : 4/3 (héros intérieurs), 4/5 et 2/3 (portraits), 5/4 (portes). Un héros par page. Traitement commun des photos amateurs (`.voute--traitee` : sépia léger + grain) en petit format. Affichage maximal = largeur source / 1,5.

| Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|
| 09 cave voûtée longue table | 5 | héros accueil (scène pleine page) | 1600 px |
| 11 assiette dressée | 5 | héros assiettes | 1600 px |
| 10 planche de charcuteries | 5 | accueil, partage | 1066 px |
| 12 table mur blanc | 4 | héros venir | 1600 px |
| 03 bouteilles | 4 | héros cave, porte accueil | 1066 px |
| 01 cave voûtée table | 4 | héros maison (portrait étroit) | 398 px |
| 04 couvert | 4 | assiettes, au verre | 682 px |
| 06 triptyque (recoupé en 3 panneaux) | 3 | maison (triptyque), porte accueil (bougie), traité | 420 px |
| 13 gin Djîn | 3 | cave | 455 px |
| 05 tabouret cuivre | 2 | cave, traité, petit | 455 px |
| 14 logo officiel | 3 | en-tête (détouré, webp) | 150 px |
| 02 vitrine logo | 3 | écartée : logo flou en doublon de l'en-tête | — |
| 07 atelier d'écriture | 2 | écartée : événement 2018, 662 px | — |
| 08 logo capture | 3 | écartée : doublon du 14 | — |

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo à fond perdu | retenu (adapté) | 09 fait 2400 px : plein écran, mais dans la voûte |
| O7 Plats signatures en affiche | retenu | menu de la semaine nommé sur l'accueil en niches |
| O8 Horaires en image | retenu (tableau simple) | jours différents boutique / cave ; pas de statut ouvert/fermé (horaires de fêtes incertains, R14) |
| O10 Pages intérieures en côte à côte | retenu | h1 + chapeau à gauche, photo en voûte à droite |
| O9 Contraste d'échelle des titres | retenu | titres Fraunces 72 px contre corps 17 px |
| O1 Nom en affiche | écarté | le logo cuivre porte déjà le nom ; h1 « quoi + où » |
| O3 Photo pleine largeur à mi-accueil | écarté | la scène 09 occupe déjà le plein écran |
| O4 Bandeau de chiffres | écarté | notes d'avis tierces seulement |
| O5 Note en clair | écarté | idem (notes non vérifiées) |
| O6 Grille des tarifs | écarté | deux prix de menus seulement |
| O11 Une section par espace | écarté | un seul espace photographié (la cave) |
| O12 Index de carte | écarté | moins de 15 lignes |

## Do's and Don'ts (socle R1 à R22)
- R1 Do : la voûte est système (Voûte, Claveau, Casier, Lueur) sur chaque page ; la voûte 09 entière dans la scène d'accueil.
- R2 Don't : pas de charpente commune ; formes exclusives : scène + portes (accueil), ardoises cintrées (assiettes), rayon de colis (cave), frise sur l'arc (maison), porte d'entrée au numéro (venir).
- R3 Do : scène d'accueil pleine hauteur, titre en surimpression sur la voûte.
- R4 Do : h1 accueil « Pépite, sous la voûte à Namur », 113 px à 1440.
- R5 Do : table photo ci-dessus ; meilleure photo au plus grand emplacement ; srcset borné à la largeur source.
- R6 Do : le héros montre le lieu signature (la cave voûtée).
- R7 Don't : aucune icône SVG primitive agrandie.
- R8 Do : Fraunces / Courier Prime ; corps ≥ 15 px ; effet > 100 px une fois par page (h1 accueil, numéro sur venir).
- R9 Do : 3 fonds, 1 accent, au moins 2 alternances ; matière = grain de pierre + lueur.
- R10 Do (phase 2, `src/styles/motion.css`) : entrée = la voûte s'ouvre (clip-path cintré 1,1 s) puis le titre et l'action montent ; révélation = les claveaux se cintrent au défilement, les images sortent de leur arc, les niches se posent (CSS scroll-driven, sans opacité nulle) ; signature = la lueur de bougie suit le pointeur sur la scène et les fonds cave ; transition de page = `view-transition-name: voute-tete` (560 ms, racine en séquence 200 ms / 380 ms) ; survols à 2 propriétés au moins dont le cintre. Tout coupé en reduced motion.
- R11 Do : moins de 15 lignes : une seule composition (deux ardoises), sans sous-navigation.
- R12 Do : le seul prix de plat connu (fromages, 12 €) sur sa ligne ; prix des menus en tête d'ardoise.
- R13 Do : trois plats nommés sur l'accueil + prix du menu.
- R14 Don't : menus datés présentés comme « derniers affichés », jamais « ce soir » ; pas de statut ouvert ; pas d'e-mail (adresse personnelle).
- R15 Do : tableau horaire sur venir seulement ; pied en une ligne ; soirées bougies développées sur maison seulement.
- R16 Do : bouton plein cuivre « Réserver » ; numéro en grand une seule fois (venir) ; logo réel dans l'en-tête sticky.
- R17 Do : héros mobile composé (3/4, titre en bas de la voûte), nav défilante avec indice.
- R18 Do : h1 intérieur dans les 500 premiers pixels.
- R19 Do : `verifier-livraison.mjs` (OK au premier build).
- R20 Phase 3 : relecture visuelle composant par composant.
- R21 Don't : aucune flèche Unicode ; flèches en SVG (`Fleche.astro`).
- R22 Do : chaque `object-fit: cover` avec `aspect-ratio` et `object-position` explicites.

## Révision 1 (REVUE-1)
- Colis : trois niches identiques, sans rang ni numéro (le dossier ne donne que les noms).
- Héros : hauteur dictée par la fenêtre (photo en position absolue, titre borné en svh, variante écran bas).
- En-tête : compact sous 52rem ; non collant sous 32rem de haut ; quatre liens sans masque à 320 px.
- Triptyque : ratio 1/2 (au lieu de 2/3) et cadrage par panneau, pour montrer bouteille, dessert et bougie.
- Vin au verre : un seul titre, photo à gauche. Eyebrows réduits, numéros supprimés.
