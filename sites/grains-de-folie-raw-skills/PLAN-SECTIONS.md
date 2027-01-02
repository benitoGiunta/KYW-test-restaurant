# PLAN-SECTIONS — Grains de Folie (raw-skills)

Skill `section-layout-systems` : la forme de chaque section suit la forme de son contenu. Motifs codés : SC scène, PO poches, PL photo pleine largeur, BA bande d'images, CI citation, PT photo/texte, LI liste typographique, ES espaces, PLAN plan stylisé, CTA appel de fin.

## Accueil `/`
| # | Contenu (forme) | Motif |
|---|---|---|
| 1 | Nom (écusson), h1 « Traiteur d'événements à Namur », baseline, CTA devis, photo 01 dans la bavette | SC — scène pleine page : le tablier découpe la photo, le h1 la chevauche (R3, R6) |
| 2 | 5 formules nommées (R13), une par poche, lien vers formules | PO — tablier à cinq poches surpiquées |
| 3 | Photo 17 buffet, légende d'une ligne (sujet de index.json) | PL (O3) |
| 4 | Valeurs (3 phrases courtes de donnees.json) + bande de 4 petites photos de plats | BA — bande horizontale défilante (scroll-snap, sans JS) |
| 5 | « Créateur d'émotions culinaires » | CI — grande citation brodée sur toile |
| 6 | Appel : devis | CTA propre à la page |
Aucun motif trois fois ; une seule section photo/texte (aucune ici).

## Formules `/formules/` (la carte — R11 : 5 lignes < 15, une composition)
| 1 | h1 « Cinq façons de recevoir » + photo 19 dans la bavette, à droite, chapeau | ouverture propre : bavette latérale |
| 2 | Les 5 formules : tableau-tablier, chaque formule = photo 4:5 ou 3:2 + nom + description ; « Sur devis » une seule fois en tête | PO-grille (forme exclusive : grille asymétrique de rubriques illustrées, O7) |
| 3 | Ce qui accompagne toute formule : valeurs (sur mesure, produits locaux, budget) | LI — liste typographique numérotée en capitales |
| 4 | Appel : devis pour une formule | CTA |

## Maison `/maison/` (histoire)
| 1 | h1 « Trois métiers, une même tablée » + photo 23 dans la bavette inversée (pointe en bas) | ouverture propre |
| 2 | Récit : Vincent et Pierre (événementiel), Bruno (restauration), rencontre aux Serres d'Hiver, Domaine de Béronsart | PT (texte + photo 26) |
| 3 | Restaurants éphémères d'hiver : Les Serres d'Hiver, Le Cocon d'Hiver | forme exclusive : deux « étiquettes brodées » côte à côte |
| 4 | Équipe : Frédérique Knapen, Pierre-Emmanuel Coppens, portraits 31/32 | poches-portraits (portrait dans une poche) |
| 5 | Appel : rencontrer l'équipe → contact | CTA |

## Lieux `/lieux/`
| 1 | h1 « Onze salles où nous servons » + photo 24 dans la bavette | ouverture propre |
| 2 | Liste des 11 salles partenaires (donnees.json), en colonnes de noms, commune en petit | forme exclusive : **cartons de table** (place cards) sur nappe |
| 3 | Réceptions : en salle (29), en plein air (10), au buffet (11) | ES — triptyque décalé (O11 adapté ; pas de photo/texte en série, R2) |
| 4 | Zone : Belgique, France, Luxembourg | bande texte courte |
| 5 | Appel : devis avec votre lieu | CTA |

## Contact `/contact/` (infos pratiques)
| 1 | h1 « Parlons de votre événement » + photo 06 (bar au logo) dans la bavette | ouverture propre |
| 2 | Devis (bouton principal), téléphone en très grand (unique sur le site, R16), e-mail | poches de contact |
| 3 | Adresse + plan stylisé (Ciney, Namur, axe) | PLAN — bloc d'accès visuel |
| 4 | Réseaux : Instagram, Facebook, LinkedIn | LI |
| 5 | Pas d'horaires : « Sur devis, pour vos événements en Belgique, en France et au Luxembourg » | phrase client (R14) |

## Pied (toutes pages)
Pied du traiteur : écusson, adresse en une ligne, téléphone, devis, réseaux, pages ; puis pied KYW inchangé.
