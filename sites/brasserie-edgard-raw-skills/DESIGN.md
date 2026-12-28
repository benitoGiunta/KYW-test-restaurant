---
name: Mr Edgard · mur sculpté
colors:
  creme: "#f2ebdf"
  papier: "#faf6ef"
  bois: "#6b4330"
  cuivre: "#c08a68"
  encre: "#233d4d"
  framboise: "#a8123f"
typography:
  affiche: { fontFamily: Jost, fontWeight: 500-600, note: "capitales géométriques du logo" }
  lecture: { fontFamily: Newsreader, fontWeight: 400 }
---
# DESIGN.md · Brasserie Edgard · raw-skills

## Implementation principles
- Astro statique, CSS vanilla, aucun JS nécessaire au contenu (un script inline ouvre les rubriques de la carte en bureau).
- Jetons dans `src/styles/global.css` (`:root`), composants dans `src/components/`, données dans `src/data.ts` lues depuis `donnees.json`.
- Images par `astro:assets` (`<Picture>` AVIF/WebP, repli WebP), largeur affichée ≤ largeur source / 1,5.

## Palette du lieu (R9)
| Jeton | Valeur | Source |
|---|---|---|
| bois | #6b4330 | mur sculpté ombré, 08-mur-bois-passe-plat.jpg |
| cuivre | #c08a68 | arêtes claires des cernes, 05-comptoir-bois-sculpte.jpg (décor seulement) |
| creme / papier | #f2ebdf / #faf6ef | mur clair 13-table-mosaique.jpg, sets de table |
| encre | #233d4d | bleu du logo, 00-logo.svg |
| framboise (accent unique) | #a8123f | verres à vin, 06-salle-tables-dressees.jpg ; bouton du site actuel |
Fonds de section : creme, papier, bois (+ encre pour l'ardoise et le pied). Contrastes calculés : encre/creme 9,6:1 ; creme/bois 7,2:1 ; blanc/framboise 7,4:1.

## Typographie (R8)
- Voix d'affiche : **Jost** 500–600, capitales, approche large, reprend les capitales géométriques « EDGARD » du logo.
- Voix de lecture : **Newsreader** 400, serif de texte, noms de plats et paragraphes.
- Échelle à 5 niveaux : 18 px (corps) · 24 px (h3) · 34–56 px (h2) · 44–96 px (h1 intérieur) · 40–112 px (h1 d’accueil, seul effet > 100 px de l’accueil ; sur Infos, seul le numéro dépasse 100 px).
- Polices auto-hébergées woff2 : 41,3 Ko au total.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Cernes` | lignes de niveau concentriques du bois, SVG généré | accueil (scène, midi), carte (formules), infos (plan), 404 |
| `PassePlat` | photo vue à travers une ouverture taillée dans un panneau de cernes | accueil (salle), carte (ouverture), maison (espaces) |
| `Noeud` | nœud du bois (ellipses), puce et repère | accueil (affiche), carte (index), maison (spécialités), infos (plan), pied (toutes) |
| `Veine` | une ligne de cerne étirée, bord dessiné entre sections | accueil, maison |

## Direction photo (R5, R6, R7)
Ratios : 3:2 (passe-plat), 4:3 (planche, scène mobile), 4:5 (détails). Un héros par page. Traitement commun des petites photos : légère désaturation + sépia (`.details`).
| Photo | Qualité | Emplacement | Affichage max |
|---|---|---|---|
| 01-facade (2368) | 4 | héros accueil, plein écran | 1578 px |
| 08-mur-bois-passe-plat | 4 | héros maison (objet entier) | 667 px |
| 27-plat-viande-croquette | 4 | héros carte (passe-plat) | 667 px |
| 16-terrasse-parasols | 4 | héros infos | 667 px |
| 05-comptoir-bois-sculpte | 4 | accueil, salle | 667 px |
| 23, 26, 24 (plats) | 4 | carte, planche des signatures | 445 px |
| 06, 03, 17 | 4/4/3 | maison, espaces | 445 px |
| 19, 20, 14, 21 | 2–4 | maison, détails (petit format) | 320 px |
Écartées : 02 (doublon de 06, clients flous), 04/07/09/10/11 (vues de salle redondantes, qualité 3), 12/13/28 (qualité 2, verticales), 15/18 (redondantes), 22 (406 px, trop petite), 25 (salade, sans place sur la planche à 3), 29 (dessert, qualité 3), 30 (500 px).

## Do's and Don'ts (R1 à R20)
- R1 Do : cernes, passe-plat, nœud, veine sur chaque page. Don't : photo posée seule sans le bois.
- R2 Do : scène pleine page à l'accueil ; forme exclusive par page (affiche, planche + index, bande des espaces, plan en cernes). Don't : héros moitié/moitié + liste à filets + numéro géant.
- R3 Do : premier écran rempli par le bois et la façade. R4 : h1 d'accueil ≥ 88 px à 1440.
- R5 Do : meilleure photo au plus grand emplacement, srcset. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 : façade en couleur au premier écran. R7 : sans objet (photos disponibles).
- R8 : Jost + Newsreader, ≥ 15 px, 5 niveaux, prix jamais plus grand que le plat.
- R9 : fonds creme / papier / bois, accent framboise unique, bords dessinés par `Veine`.
- R10 (fait en phase 2, `src/styles/mouvement.css`) : entrée (volets du passe-plat, cernes tracés du cœur, texte qui monte), cernes et veines tracés au défilement (scroll-driven), passe-plat qui s’ouvre au survol, transition entre documents `view-transition-name: titre` 560 ms (sortie 200 ms puis entrée), en-tête stable (`entete`). Courbes emil-design-eng : ease-out (0.23, 1, 0.32, 1), ease-in-out (0.77, 0, 0.175, 1).
- R11 : 71 lignes → sélection illustrée, index collant (aussi en mobile), rubriques repliables, filtre sans JS.
- R12 : tous les prix sur la ligne du plat. R13 : 6 plats nommés sur l'accueil.
- R14 : aucune note, avis, année ni équipe affichés (null ou non sûrs) ; suggestions sans date.
- R15 : horaires en une phrase (jours identiques) ; lunch et groupes développés sur la carte seulement.
- R16 : bouton framboise « Réserver » (Barestho) ; numéro en très grand une seule fois (Infos) ; logo réel en en-tête ; plan stylisé.
- R17 : héros mobile composé à part (photo 4:3 + h1 + CTA). R18 : h1 intérieur dans les 500 premiers px.
- R19 : `verifier-livraison.mjs` après build. R20 : relecture capture par capture (phase 3).

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O2 Héros photo à fond perdu | retenu (adapté) | la façade 2368 px est la seule photo large ; vue dans le passe-plat de la scène |
| O7 Plats signatures en affiche | retenu | carte riche en plats emblématiques (carpaccios, Porketto, brochettes) |
| O9 Contraste d'échelle | retenu | voix d'affiche en capitales du logo |
| O11 Une section par espace | retenu (en une bande) | salle, bar, terrasse photographiés |
| O12 Index de carte enrichi | retenu | 7 rubriques, 71 plats ; nœud en marqueur |
| O1 Nom en affiche | écarté | le nom est porté par le logo ; le h1 dit « quoi + où » |
| O3 Photo pleine largeur | écarté | photos de salle à 1000 px, trop étroites pour 100 vw |
| O4 Bandeau de chiffres | écarté | aucune note ni distinction sûre dans donnees.json |
| O5 Note et distinctions | écarté | avis null |
| O6 Grille des tarifs | écarté | formules développées sur la carte (R15) |
| O8 Horaires en image | écarté | horaires identiques tous les jours |
| O10 Côte à côte | écarté comme outil, forme reprise par les ouvertures intérieures | |
