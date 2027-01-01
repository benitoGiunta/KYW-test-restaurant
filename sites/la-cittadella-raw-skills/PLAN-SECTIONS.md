# Plan de sections (section-layout-systems)

Motifs : SC = scène pleine page, ET = rangée d'étiquettes, TR = tranche (séparateur), CV = couvercle (panneau chanfreiné), PT = photo/texte, IX = index + rubriques repliables, GR = grille horaire, PL = plan stylisé, CI = grande citation, AP = appel de fin de page. Aucun motif trois fois de suite ; une forme exclusive par page (★).

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Le couvercle ouvert ★ | h1 « Pizzas italiennes à emporter, livrées dans Namur » en chevauchement sur la pizza 01 posée sur un grand couvercle kraft (charnière pointillée, logo manuscrit), CTA « Commander en ligne » + « Réserver une table » | SC | kraft |
| 2 | Trois étiquettes sur la boîte | R13 : Namuroise 12,00 €, Lasagne maison 12,00 €, Crée ta pizza dès 12,00 € (étiquettes inclinées, perforées) + lien carte | ET | crème |
| 3 | Tranche | « La Cittadella · Pizzeria · Namur » | TR | bois |
| 4 | Ce qui part de l'avenue des Combattants | bloc texte court (promesse du pizzaïolo, renvoi maison) + code ECO-10 traité en ticket ; aucun horaire complet | PT (sans photo, texte + ticket) | kraft |
| 5 | Appel de fin | commander / réserver, une ligne d'horaires renvoyant à infos | AP | bois |

## Carte (`/carte/`) — R11 : 87 lignes → plus de 60
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Une cinquantaine de pizzas, de 8 à 12 € » dans les 500 premiers px ; photo 07 dans un couvercle à droite | CV | kraft |
| 2 | Sélection illustrée | 3 niveaux : vedette (Namuroise), signatures (Crée ta pizza, Lasagne, Cannelloni) en étiquettes, puis le reste | ET | crème |
| 3 | Index collant + filtre ★ | index des 10 familles (collant aussi en mobile, défilement horizontal avec indice), filtre CSS (Toutes / Pizzas / Plats et pâtes / À côté), rubriques `<details>` repliables insécables, prix sur la ligne | IX | kraft |
| 4 | Tranche | séparateur | TR | bois |
| 5 | Appel de fin | commander en ligne + conditions de livraison résumées renvoyant à infos | AP | crème |

## Maison (`/maison/`)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Dix ans de pizza en Italie, puis Namur » ; photo 02 dans un couvercle, chevauchement | PT | kraft |
| 2 | La phrase du pizzaïolo ★ | grande citation unique (texte du site) sur couvercle crème, guillemets « » | CI | crème |
| 3 | Tranche | séparateur | TR | bois |
| 4 | Ce qu'on trouve dans la boîte | spécialités de donnees.json en étiquettes (pizzas dont Namuroise, pâtes, lasagne, cannelloni) | ET | kraft |
| 5 | Appel de fin | voir la carte / commander | AP | bois |

## Infos (`/infos/`)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture ★ | h1 « Avenue des Combattants 2, à Namur » + plan stylisé dans un couvercle (R16, R7 sans photo) | PL | kraft |
| 2 | Horaires | grille jours × services (O8), mercredi fermé en sombre, sans statut calculé | GR | crème |
| 3 | Tranche | séparateur | TR | bois |
| 4 | Livraison | 3 zones en étiquettes (minimum, frais) + code ECO-10 | ET | kraft |
| 5 | Appeler ou réserver | le téléphone en très grand (seule apparition du site), réserver une table, Facebook | AP | bois |

## 404
Couvercle vide (« Cette boîte est vide »), liens vers accueil et carte.

## Contrôles du plan
- Motifs consécutifs : aucun triplet identique sur aucune page.
- Sections photo/texte : ≤ 1 par page.
- R15 : horaires complets uniquement sur infos ; pied = une ligne ; ECO-10 développé sur infos, cité en ticket court sur l'accueil.
- R16 : téléphone en très grand une seule fois (infos §5).
