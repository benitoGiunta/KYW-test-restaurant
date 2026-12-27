# Plan de sections (section-layout-systems)

Règle : forme de section choisie selon la forme du contenu ; aucun motif 3 fois de suite ; pas de charpente commune (R2). Fonds : C crème, S sauge, V vert parc.

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène « le carré » | nom + baseline + 1 action, 1 photo | **scène pleine page** : parcelle 13 sur ~60 % de la largeur, h1 en chevauchement sur son bord gauche, étiquette « Wépion · bord de Meuse » | C |
| 2 | Rangs de semis | 4 menus à prix fixe, nombre d'assiettes, plats nommés (R13) | **forme exclusive** : un rang de carrés par menu (2, 3, 4, 5 carrés), prix en brique ≥ 48 px (O6, O7), parcelle 14 en marge | V |
| 3 | La salle sur le parc | 1 photo paysage + 1 avis réel | **bande photo 3:2 + grande citation** (O3) | S |
| 4 | Appel | canal unique : téléphone | **bloc d'appel** avec tige, bouton plein brique | C |

## Carte (`/carte/`) — ~30 lignes → R11 « entre les deux » : grille régulière + navigation collante
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 + chapeau + parcelle 11 | titre sur parcelle décalée (h1 < 500 px, R18) | C |
| — | Navigation collante | 4 ancres : Lunch, Menus, Fromages, Fêtes | barre collante qui suit la lecture | C |
| 2 | Lunch | 1 formule, 2 prix, conditions | **phrase-prix** : une ligne d'affiche | S |
| 3 | Menus 3, 4, 5 assiettes | 3 prix × accords + plats | **forme exclusive : planche de dégustation** : tableau des 3 menus (prix, accord) puis carrés numérotés des plats, desserts au choix groupés | C |
| 4 | Signatures | 2 photos de plats sans nom de plat | **paire de parcelles** (12, 20) légendées sobrement (niveau 2 de R11) | C |
| 5 | Fromages | 1 ligne, 2 prix | ligne simple | C |
| 6 | Fêtes (selon la date de build, R14) | menu à emporter 6 plats à prix + 1 formule | **liste à prix en rubriques insécables** + parcelles 18 et 19 | V |
| 7 | Appel | réserver | bloc d'appel | S |

## Maison (`/maison/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 + chapeau + photo 02 | **côte à côte** h1 ≤ 40 %, photo jusqu'au bord droit (O10) | C |
| 2 | Le nom en trois carrés | 3 sens du nom | **forme exclusive : triptyque de carrés** tour (06) / potager (05, objet entier) / Herbay (lettre en affiche > 100 px) | S |
| 3 | Le parcours | 4 maisons d'apprentissage + la sienne, sans dates | **chemin le long de la tige** (pas de frise : aucune date) + parcelle 16 | C |
| 4 | Le duo | 2 personnes, 2 rôles | deux colonnes typographiques + parcelle 17 | V |
| 5 | On en parle | 2 liens presse | liste de liens externes signalés | C |
| 6 | Appel | réserver | bloc d'appel | S |

## Infos (`/infos/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 + parcelle 07 | titre et parcelle carrée côte à côte | C |
| 2 | Semainier | 7 jours × 2 services | **forme exclusive : semainier en carrés** (O8, sans statut calculé) + dernières commandes | C |
| 3 | Réserver | téléphone (seule fois en très grand, R16), conditions, lien page réservation | **numéro d'affiche** | V |
| 4 | Venir | adresse + plan stylisé | **plan en carrés** + itinéraire | S |
| 5 | Appel | bon cadeau (Facebook remonté dans « Venir ») | bloc d’appel avec tige | C |

## 404
Parcelle 15 + « Ce rang est vide » + liens vers les 4 pages.

## Pied (toutes pages)
`<section aria-label>` : logo réel, adresse, horaires en une ligne, téléphone, bouton, Facebook, pages ; puis `@kyw/footer` inchangé.
