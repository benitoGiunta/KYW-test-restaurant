# Plan de sections · Champs Elysées raw-skills

Skill : `section-layout-systems` (forme choisie selon la forme du contenu). Motifs : S scène, M médaillon+texte, C chiffres, A affiche de plats, B bande photo, P panneaux, I index, T tableau, Q citation, E espaces, X appel de fin. Aucun motif trois fois de suite ; au plus 2 sections photo/texte par page, jamais de suite.

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Composants |
|---|---|---|---|---|
| 1 | Scène « mur de boiserie » (pleine page) | h1 « La brasserie de l'avenue Albert Ier, à Namur » + 1 phrase + bouton | S : panneau de boiserie plein écran, trois médaillons (08 au centre, grand ; 06 et 09 de part et d'autre), h1 en surimpression sur le médaillon central | panneau, médaillon, set |
| 2 | Chiffres réels | 1984 · ~120 couverts · 7 jours sur 7 · équipe de 9 | C : bandeau banquette, 4 chiffres légendés (O4, unique sur le site) | banquette, frise |
| 3 | « Ce qu'on vient manger ici » | 5 plats réels avec prix | A : affiche de plats en grand corps, prix en pastille cognac plus petite que le nom (O7, R13) | set, panneau |
| 4 | La salle en largeur | photo 05 + légende d'une ligne | B : bande pleine largeur (O3), frise de médaillons en surimpression haute | frise |
| 5 | Teresa et Maurice | 2 phrases + lien maison | M : mascotte (14) en petit médaillon + texte sur fond forêt | médaillon (mascotte), banquette |
| 6 | Appel de fin | réserver / venir | X : panneau mouluré centré, bouton cognac + lien infos | panneau, set |
Fonds : boiserie → petrole → boiserie → photo → foret → boiserie (≥ 2 changements, R9). Forme exclusive : la scène à trois médaillons.

## Carte (`/carte/`) — 94 lignes, R11 « plus de 60 »
| # | Section | Forme | Motif | Composants |
|---|---|---|---|---|
| 1 | Ouverture | h1 « La carte, de la croquette à la trappiste » + médaillon 07 en surimpression, h1 dans les 500 px (R18) | M | médaillon, panneau |
| 2 | Sélection illustrée | 3 signatures (croquette de crevettes, boulettes Sambre et Meuse, vol-au-vent) + médaillon 09 pour les bières | A (niveau vedette) | set, médaillon |
| 3 | Index collant + familles | 15 familles en `<details>` (les 3 premières ouvertes), index en rangée de médaillons collant sous l'en-tête, défilable en mobile avec indice de défilement | I + P (forme exclusive : rubriques en panneaux de boiserie) | frise, panneau |
| 4 | Appel de fin | « Une table ce soir ? » + bouton + médaillon 11 | X | set, médaillon |
« Prix du jour » une seule fois (sole). Hauteur mobile < 6 000 px à l'ouverture grâce aux familles repliées.

## Maison (`/maison/`)
| # | Section | Forme | Motif | Composants |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Depuis le 13 juillet 1984, avenue Albert Ier » ; médaillon 02 ; « 1984 » en très grand (effet > 100 px unique de la page) | M | médaillon, panneau |
| 2 | Le récit | histoire (ancien café Le Sportman, Momo, Teresa de Tropea) en 2 paragraphes | texte en colonne de lecture dans un panneau | panneau |
| 3 | La presse | titre de La DH (04/08/2024) en grande citation + lien externe | Q (unique) | banquette |
| 4 | Quatre coins de la maison | banquette (03), mur de briques (04), terrasse (10) | E : une rangée de médaillons alternés haut/bas, légende sous chacun (forme exclusive) | médaillon, frise |
| 5 | Appel de fin | « Venir goûter la maison » | X | set |

## Infos (`/infos/`)
| # | Section | Forme | Motif | Composants |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Venir avenue Albert Ier, 149 » + adresse lisible + médaillon façade 01 | M | médaillon |
| 2 | Horaires | 7 panneaux de boiserie (un par jour), dimanche distinct (O8, sans statut) | T (forme exclusive) | panneau |
| 3 | Réserver | bouton Zenchef ; « au-delà de 10 personnes, par téléphone » ; numéro en très grand (seule fois du site, R16) | X intermédiaire sur banquette | banquette, set |
| 4 | Accès | plan stylisé : avenue Albert Ier, repère 149, lien itinéraire (geo) ; e-mail ; Facebook | P | panneau, frise |

## 404
Logo, mascotte dans un médaillon, phrase, lien accueil et carte.

## Pied du restaurant (toutes pages, `<section aria-label>`)
Adresse · horaires en une ligne · téléphone (taille normale) · Réserver · Facebook · pages ; puis `KywFooter` (mention « Maquette KYW… » écrite par le paquet, une fois).
