# PLAN-SECTIONS — forme du contenu → motif (skill `section-layout-systems`)

Principe : la forme suit le contenu (liste de prix, séquence de gestes, tableau d'horaires, citation unique), jamais de grille de cartes par défaut. Motifs codés : SCENE (scène pleine page), SOLE (objets posés sur un bandeau granit), CITE (grande citation), DUO (photo/texte), RANG (transition en briques), INDEX (index collant + familles), SEQ (séquence en voûtes), TABLE (tableau), PLAN (plan d'accès), APPEL (appel de fin de page). Aucun motif trois fois de suite ; au plus 2 DUO par page, jamais consécutifs.

## Accueil `/` (fonds : braise → farine → sole → farine → brique/braise)
| # | Section | Forme du contenu | Motif | Notes |
|---|---|---|---|---|
| 1 | La bouche du four | nom (logo en-tête), h1 « Pizzas au feu de bois à Flawinne », devise du logo, CTA | SCENE | fond braise en appareil de briques ; voûte 4:5 avec 15 ; h1 en surimpression sur le seuil ; CTA « Réserver une table » (tel:) + lien carte. R3, R4, R6, R17 |
| 2 | Sorties du four | 5 pizzas réelles avec prix (Margherita 11, Diavola 15, Ragù 15, Bologna 18, Treviglio 19) | SOLE | forme exclusive de l'accueil : pizzas « posées » sur la sole, nom + description courte + prix. R13, O7 |
| 3 | Ce qu'on en dit | 1 avis affiché sur le site actuel | CITE | fond farine, bord haut en RANG |
| 4 | La salle aux serviettes rouges | 1 photo (17) + sur place / à emporter / livraison | DUO | seul DUO de la page |
| 5 | Venir ce soir | horaire en une phrase + CTA | APPEL | fond brique ; renvoi infos ; pas de numéro géant |

## Carte `/carte/` (68 lignes → R11 « plus de 60 »)
| # | Section | Forme | Motif | Notes |
|---|---|---|---|---|
| 1 | Ouverture | h1 « La carte, du four à la table » + vedette Treviglio (19 €) dans une voûte (19) | SCENE réduite | h1 < 500 px (R18) |
| 2 | Spécialités de la maison | 4 spécialités de `specialites` avec vignettes 200 px | SOLE (liste) | niveau 2 de R11 |
| 3 | La carte complète | index collant (6 familles, pelle en marqueur) + `<details>` par famille ; pizzas ouverte, autres repliées ; rubriques insécables | INDEX | forme exclusive de la carte ; chaque prix sur sa ligne (R12) ; hauteur mobile < 6 000 px |
| 4 | Fin de carte | boissons et desserts : « Prix affichés sur place » (une fois) + CTA réserver | APPEL | |

## Le four `/four/` (histoire / esprit — pas d'histoire datée disponible)
| # | Section | Forme | Motif | Notes |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Tout passe par le four » + voûte de 14 à droite | O10 côte à côte | |
| 2 | Du pâton à la sole | 4 images de la vidéo (12 → 13 → 11 → 15… 15 est héros accueil, donc 19) en voûtes, légendes sur la sole | SEQ | forme exclusive de la page ; légendes = gestes visibles, sans nom de personne |
| 3 | La pâte et les produits | 2 valeurs de donnees.json | CITE (typographique) | |
| 4 | La salle et le bar | 18 (bar) + 16 (véranda) : une ligne chacun | DUO | O11 réduit |
| 5 | Deux avis | 2 autres avis | CITE en paire | |
| 6 | Appel | réserver + voir la carte | APPEL | |

## Infos `/infos/`
| # | Section | Forme | Motif | Notes |
|---|---|---|---|---|
| 1 | Ouverture | h1 « Venir chez Treviglio, à Flawinne » + adresse + **numéro en très grand (seule fois du site)** + voûte 16 | SCENE réduite | R16 |
| 2 | Horaires | tableau jours × midi / soir (lundi fermé) | TABLE sur SOLE | R15 : seul tableau complet du site |
| 3 | Accès | plan stylisé dans une voûte (SVG : rue Georges Emmanuel, coordonnées), lien itinéraire | PLAN | forme exclusive de la page |
| 4 | Contact et réservation | téléphone fixe, mobile, e-mail, formulaire du site (externe), réseaux | DUO léger avec vignette 05 | |
| 5 | Appel | réserver | APPEL | |

## Pied (toutes pages)
Pied restaurant en `<section>` (adresse, horaires en une ligne, téléphone, action, Instagram/Facebook, pages) au-dessus du pied KYW (`<footer>` du paquet, inchangé).
