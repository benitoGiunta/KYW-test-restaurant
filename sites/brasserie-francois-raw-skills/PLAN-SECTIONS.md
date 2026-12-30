# Plan de sections · Brasserie François raw-skills

Skill : `section-layout-systems` (forme de section choisie selon la forme du contenu). Motifs codés : S = scène pleine page, A = anneau + texte, T = typographique, P = sous-main (panneau), L = liste, R = ruban d'appel, B = bande photo, G = grille, C = plan/carte.
Aucun motif trois fois de suite ; au plus 2 sections photo/texte par page, jamais deux de suite.

## Accueil (`/`)
| # | Section | Contenu (forme) | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène « La table » | h1 « Brasserie François, place Saint-Aubain » chevauchant l'Anneau (photo 06 moules), baseline, CTA Réserver | S (pleine page, exclusive) | noir |
| 2 | « Ce qui arrive sur la table » | 5 plats réels avec prix (moules marinières, huîtres Zélande, choucroute garnie en saison, filet pur flambé, soupe de poissons) en lignes d'affiche autour de petits anneaux | T (R13) | crème |
| 3 | « Une banquette, une nappe, l'âme parisienne » | photo 07 + baseline + 7 j/7 | A/B photo-texte | brun |
| 4 | « Fait ici, avec la province » | valeurs réelles (maison, fournisseurs province de Namur, carte tous les 6 mois, suggestions toutes les 3 semaines) dans un Sous-main + photo 08 | P | crème |
| 5 | Ruban d'appel « Une table ce soir ? » | CTA réserver + lien carte | R | noir |

## Carte (`/carte/`) — 64 lignes : R11 « plus de 60 lignes »
| # | Section | Contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 « La carte de la place Saint-Aubain » + chapeau (carte renouvelée tous les six mois), sans photo héros (photo 03 en anneau dans la sélection) | T | noir |
| 2 | Index collant | familles en ruban, défilement horizontal en mobile, collant sous l'en-tête | L (exclusive) | noir |
| 3 | Vedette | Les moules : 5 préparations dans un grand Sous-main | P | crème |
| 4 | Signatures illustrées | Poissons et crustacés (photo 03), Coin du boucher (photo 05) : anneau + liste | A | crème |
| 5 | Le reste | familles en `<details>` repliables (fermées), prix sur la ligne ; choucroutes seulement en décembre-janvier | L | crème |
| 6 | Appel | Ruban « Réserver » | R | noir |

## L'étage (`/etage/`) — esprit du lieu
| # | Section | Contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture côte à côte | h1 « Un décor de Paris au centre de Namur » à gauche, photo 09 salle (héros de page) | O10 | noir |
| 2 | La salle classée | texte court (salle de réceptions classée du 19e siècle, à l'étage) + Ruban « Réceptions et réunions » + appel téléphone | T | brun |
| 3 | Le brunch du dimanche | grille de tarifs dans un Sous-main (adulte, 12-16 ans, 6-11 ans), état selon la date de build, photo 01 en anneau | G (exclusive : tarif) | crème |
| 4 | Appel | Ruban « Réserver le brunch » (téléphone brunch) | R | noir |

## Infos (`/infos/`)
| # | Section | Contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Place Saint-Aubain, 3 » + bande photo 10 terrasse | B | noir |
| 2 | Horaires | tableau jours × service dans un Sous-main (jours différents ⇒ tableau) | P | crème |
| 3 | Venir | plan stylisé : Anneau centré sur la place Saint-Aubain, adresse, lien itinéraire | C (exclusive) | crème |
| 4 | Réserver | numéro en très grand (seule apparition du site), lien Zenchef, règle des 15 personnes | R | noir |

## Règles logées
- R11 : carte à familles repliables, index collant, sélection illustrée, 3 niveaux.
- R13 : accueil § 2.
- R15 : horaires complets sur infos seulement ; pied en une ligne ; valeurs développées sur l'accueil seulement ; brunch développé sur l'étage seulement.
- R16 : une action principale par écran (Réserver, plein or) ; numéro géant une fois (infos) ; chaque page finit par un appel propre.
