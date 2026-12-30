---
name: Côté Meuse · raw-skills
colors:
  creme: "#F5F1E8"
  sable: "#E7DFD2"
  meuse: "#1F2B29"
  brun: "#2E2118"
  taupe: "#6B5B4D"
  mat: "#9A4A1F"
  mat-clair: "#E0A57E"
typography:
  affiche:
    fontFamily: Zodiak
    fontWeight: 400
  lecture:
    fontFamily: Switzer
    fontWeight: 400
rounded:
  pont: 6px
---

# Côté Meuse · système de la coque du BelRive

## Implementation principles
- Concept : *Côté Meuse se visite comme le BelRive, de la terrasse jusqu'aux hublots au ras de l'eau.* Objet directeur : la coque et sa rangée de hublots (`17-bateau-belrive-quai.jpg`, `15-salle-reunion-pont-inferieur.jpg`).
- Les photos secondaires se voient par des hublots ; les sections se séparent par la ligne de flottaison ; les listes (carte, semaine, ponts) se rangent sous la rambarde.
- Faits : `donnees.json` uniquement, mis en forme dans `src/data.js` (importé directement).
- Statique, sans JS ; tout le contenu reste visible sans animation.

## Palette (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| creme | #F5F1E8 | fond du logo et coque (`19-logo-cote-meuse.png`, `17`) |
| sable | #E7DFD2 | toile tendue du pont supérieur (`02-pont-superieur-terrasse.jpg`) |
| meuse | #1F2B29 | eau au pied du bateau (`17`, `18-quai-meuse-bateaux.jpg`) |
| brun | #2E2118 | encre du logo (`19`) |
| taupe | #6B5B4D | capitales espacées du logo, texte secondaire (≥ 5,8:1 sur crème) |
| mat | #9A4A1F | mâts de parasol (`10-terrasse-parasols-clients.jpg`) : accent unique, boutons (texte blanc ≥ 6:1) |
Fonds : crème, sable, Meuse (3 au plus). Matière : rangée de hublots et rivets pointillés.

## Typographie (R8, web-typography)
- Voix d'affiche : **Zodiak 400**, serif à contraste, reprend le lettrage du logo.
- Voix de lecture : **Switzer 400/600**, grotesque ; les étiquettes en capitales espacées (0,22 em) reprennent « RESTAURANT » du logo.
- Échelle : 15 / 17 px, titre 3 (22–30 px), titre 2 (40–88 px), titre 1 (48–120 px). Seul le h1 de l'accueil dépasse 100 px.
- Polices auto-hébergées, 56,9 Ko au total, deux préchargées.

## Composants de l'objet (R1)
| Composant | Fichier | Pages |
|---|---|---|
| Hublot (photo ronde cerclée, rivets) | `src/components/Hublot.astro` | accueil, carte, le bateau, infos, 404 |
| Ligne de flottaison (vague + rangée de hublots) | `src/components/Flottaison.astro` | toutes (pied compris) |
| Bastingage (rambarde en tête de rangée) | `.bastingage` dans `site.css` | accueil (coupe), carte (rubriques), infos (semaine) |
| Repère de pont (coupe des 3 ponts, pont courant plein) | `src/components/RepereDePont.astro` | accueil, le bateau, infos |
| Plan au BelRive (coque à 4 hublots) | `infos.astro` | infos |

## Direction photo (R5, R6, R7)
Recadrage à l'import (tampons logo et adresse web retirés). Ratios : bande panoramique (coque ~3,8:1, terrasse 21:8), 16:10, cercle 1:1. Un héros par page. Affichage max = source / 1,5.
| Rang | Photo | Emplacement |
|---|---|---|
| 1 | 17 bateau (3005 px) | héros accueil, pleine largeur |
| 2 | 18 quai (2778 px) | héros le bateau |
| 3 | 11 salle (1920) | bateau pont intermédiaire, hublot accueil |
| 4 | 02 pont supérieur (1920) | bande panoramique bateau, hublot accueil |
| 5 | 15 salle basse (1920) | hublot bateau et accueil |
| 6 | 10 terrasse (1350) | hublot du héros accueil |
| 7 | 12 table (1080) | hublot héros carte (≤ 448 px) |
| 8 | 09 feux d'artifice (1300) | hublot menu de fête |
| 9 | 05 terrasse vue Meuse | hublot 404 |
Écartées : 07 et 08 (texte incrusté), 01 (doublon de 15), 03, 04, 13, 14, 16 (ambiances redondantes, tampons), 19 logo (en-tête), 20 et 21 (macarons à texte).

## Do's and Don'ts (R1 à R22)
- R1 Do : 4 composants de la coque sur chaque page. Don't : un site transposable à un autre restaurant.
- R2 Don't : charpente commune ; Do : scène coque pleine page, une forme exclusive par page, jamais deux photo/texte de suite.
- R3 Do : premier écran plein, h1 et hublot chevauchent la coque.
- R4 Do : h1 « Une table à bord du BelRive, à Namur », 120 px à 1440.
- R5 Do : table ci-dessus, srcset jusqu'à la source. Don't : filet autour d'une photo.
- R6 Do : le bateau en héros. R7 : sans objet (photos du lieu), aucune icône en formes primitives.
- R8 Do : Zodiak + Switzer, ≥ 15 px, AA ; prix jamais plus grand que le nom du plat.
- R9 Do : 3 fonds, 1 accent roux, alternance sur l'accueil, changements dessinés par la ligne de flottaison.
- R10 Do : `src/styles/mouvement.css` + `src/scripts/bord.js` : entrée (la coque remonte à quai, la flottaison s'allume hublot par hublot, le hublot de la terrasse se visse) ; révélation au défilement (chaque hublot se visse et se met au point, chaque rangée de flottaison s'allume) ; signature « regarder par le hublot » (la vue suit le pointeur, le cerclage tourne) ; transition inter-documents `@view-transition` avec h1 partagé (`titre-page`, 560 ms, ancien effacé avant le nouveau) et en-tête à quai ; survols à 2 propriétés au moins sur tous les liens (mesuré : 0 écart). Tout coupé en reduced motion (classe `calme`, VT `navigation: none`). Aucune boucle.
- R11 Do : 6 plats → une composition, sans sous-navigation, « prix » une fois (48 €).
- R12 Do : le seul prix connu par plat est celui du menu (48 €) ; réveillon 68 €.
- R13 Do : 6 plats nommés sur l'accueil.
- R14 Don't : heures (inconnues), statut ouvert/fermé, notes non vérifiées, menu 2024 ancien. Do : menu de fête montré comme exemple, sans date ni JSON-LD Event (révision 1 : dist/ n'est pas rebuildé après le 31/12) ; carte nommée « Carte de l'été 2026 (dernier menu publié) ».
- R15 Do : horaires en grille sur infos, une ligne au pied ; conditions du menu sur la carte seulement ; citation presse unique en grand.
- R16 Do : Réserver (module existant) plein roux ; numéro géant une seule fois (infos) ; en-tête avec logo réel, sticky au-dessus de 760 px seulement et opaque sur mobile (révision 1 : 106 px collés en permanence) ; pied complet.
- R17 Do : héros mobile recadré à part (2:1, object-position 40 % 72 %, srcset 190vw), adresse rétrécie pour laisser la place au hublot ; mesuré en phase 2 (marque, h1, CTA et coque dans 390×844).
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` (OK au build du 30/12).
- R20 (phase 3) : relecture composant par composant.
- R21 Do : une seule icône, `Fleche.astro` (SVG) ; aucun glyphe Unicode.
- R22 Do : object-position explicite sur chaque recadrage ; pas de largeur en JS ni de `overflow-x` sur html/body.

## Outils raw-skills
Retenus (5) :
- O2 Héros photo : la photo 17 (3005 px) tient la pleine largeur à 1440 (≥ 1,5 ×) ; le bateau est le lieu signature.
- O8 Horaires en image : services différents selon les jours (jeudi-samedi soir, dimanche midi) ; grille sans heures ni statut (R14).
- O9 Contraste d'échelle : titres de section à 88 px, voix serif du logo.
- O10 Pages intérieures côte à côte : carte (h1 + grand hublot).
- O11 Une section par espace : les trois ponts photographiés (02, 11, 15), chacun sous une forme différente.
Écartés :
- O1 Nom en affiche : le h1 dit « quoi + où » ; le nom est porté par le logo réel.
- O3 Photo pleine largeur à mi-accueil : aucune autre photo ≥ 2160 px.
- O4 Bandeau de chiffres : pas 3 chiffres réels distincts hors capacités, déjà dites sur la page bateau (R15).
- O5 Notes : aucune note vérifiée dans donnees.json.
- O6 Grille des tarifs : un seul menu à prix fixe.
- O7 Plats en affiche : aucun prix à l'unité ; les plats sont dans les trois hublots du menu.
- O12 Index de carte : 6 plats, carte courte (R11).
