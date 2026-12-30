# Bayti · plan de sections (section-layout-systems)

Forme choisie selon la forme du contenu. Motifs codés : M = Mur (scène), F = frise de carreaux, D = diptyque, P = carreaux photo, C = grande citation, L = photo pleine largeur, G = grille de carte + index, T = tableau en carreaux, R = plan de rue, X = coffret à compartiments, A = appel de fin.

## Accueil (`/`)
| # | Section | Contenu (forme réelle) | Motif |
|---|---|---|---|
| 1 | Mur (scène pleine page, exclusive) | h1 « Bayti, mezzés du Levant rue du Pont », devise « Deux mondes, une table. », bouton Réserver ; photo 01 vue à travers la grille de joints | M |
| 2 | « Le soir au 15, le jour au 6 » | deux adresses, deux offres : Menu 8 services 45 € (soir) / Menu Découverte 28 € et comptoir (jour) ; deux carreaux de taille différente | D |
| 3 | « Huit services, huit carreaux » | frise des 8 services numérotés (noms seuls), lien vers la carte | F |
| 4 | « Posés sur le carreau » | 3 plats du comptoir en carreaux photo + prix (O7) | P |
| 5 | Photo pleine largeur | photo 02 + avis réel en légende, note 4,9 Google (O3, O5) | L/C |
| 6 | Appel de fin | réserver le soir / passer au comptoir | A |
Fonds : carreau (1) → crème (2) → carreau (3) → crème (4) → photo (5) → kraft (6). Aucun motif trois fois de suite.

## Carte (`/carte/`)
| # | Section | Contenu | Motif |
|---|---|---|---|
| 1 | Ouverture | h1 « La carte de Bayti », chapeau, photo 12 en double carreau | ouverture propre |
| 2 | Vedette : le soir | Menu 8 services 45 €, les 8 services en carreaux numérotés avec description (exclusif : le calepinage 4×2) | F (version détaillée, seule occurrence complète) |
| 3 | Vedette : à emporter | Menu Découverte 28 €, son contenu en liste | D |
| 4 | Comptoir | 34 lignes, 5 familles ; index collant (O12) ; grille régulière ; signatures avec photo en tête de famille (photos 30, 13, 43, 45, 51) | G |
| 5 | Appel | réserver / horaires du comptoir → infos | A |
R11 : 34 lignes → entre 15 et 60 : grille régulière + navigation collante qui suit la lecture ; 3 niveaux : vedette (2 menus), signatures avec photo, reste. Régimes en étiquettes courtes.

## Maison (`/maison/`)
| # | Section | Contenu | Motif |
|---|---|---|---|
| 1 | Ouverture | h1 « Bayti veut dire foyer », photo 17 (héros, R7 ambiance) | ouverture propre |
| 2 | Le mot | « Bayti » en affiche géante (effet > 100 px de la page), histoire de donnees.json | typographique |
| 3 | Deux mondes | valeurs réelles (3) posées en carreaux crème | P sans photo |
| 4 | Bayti chez vous | coffret à compartiments (exclusif) : 3 cases issues de `services.traiteur_evenementiel` + photo 04 | X |
| 5 | Appel | contacter pour un événement (e-mail, téléphone en taille normale) | A |

## Infos (`/infos/`)
| # | Section | Contenu | Motif |
|---|---|---|---|
| 1 | Ouverture | h1 « Venir chez Bayti », photo 19 | ouverture propre |
| 2 | Horaires | tableau jours × services en carreaux (O8), fermé en sombre ; pas de statut | T |
| 3 | Plan de la rue du Pont (exclusif) | plan stylisé : la rue, n° 6 comptoir, n° 15 restaurant, coordonnées ; lien carte externe | R |
| 4 | Réserver | numéro en très grand (seule apparition du site), bouton Barestho, e-mail, réseaux | A |

## 404
Mur réduit : « Bayti » en affiche (O1 réservé ici), phrase de retour, lien accueil et carte.

## Règles logées
- **R11** : carte en grille + index collant (comptoir), calepinage 8 cases (soir).
- **R13** : accueil sections 2 et 4 (5 formules ou plats avec prix).
- **R15** : horaires complets seulement sur infos ; pied = une ligne ; Menu Découverte développé seulement sur la carte ; 8 services décrits seulement sur la carte (l'accueil n'en donne que les noms).
- **R16** : un bouton plein « Réserver » par écran ; numéro géant seulement sur infos ; chaque page finit par un appel propre.
