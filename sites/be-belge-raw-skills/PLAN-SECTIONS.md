# Plan de sections (section-layout-systems)

Composants de l'objet : **Plaque** (cartouche acier à 4 vis), **Tôle** (champ de trous ronds en quinconce), **Suite** (points de conduite « … »), **Vis** (repère rond de liste/étape).

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène d'enseigne (pleine page) | h1 « quoi + où », photo du lieu, CTA Réserver | **Scène** : tôle perforée plein écran, photo `01` (≤ 1320 px) encastrée, Plaque du h1 vissée à cheval sur la photo | Tôle acier |
| 2 | Le menu du chef en vitrine (R13) | 2 menus (prix), 3 plats nommés | **Plaque-étiquette** : deux plaques tarif côte à côte + liste « Suite » de 3 plats | Crème |
| 3 | Le dehors | 2 photos jardin/terrasse + phrase | **Bande perforée** : photos en fenêtres découpées dans la tôle (`05`, `06`) | Acier sombre |
| 4 | Recevoir à plusieurs | 2 chiffres réels (15–34 assis, 20–40 walking dinner) | **Deux plaques chiffrées** (forme exclusive à l'accueil) | Pierre |
| 5 | Appel de fin de page | Réserver en ligne | Plaque CTA unique | Crème |

## Carte (`/carte/`) · R11 : 11 plats + 2 menus = moins de 15 lignes → **une seule composition, sans sous-navigation**
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 dans la Plaque, photo `03` (table dressée) | Côte à côte, h1 dans les 500 px (R18) | Crème |
| 2 | Ardoise d'acier (forme exclusive) | Niveau 1 vedette : 2 menus + vins ; niveau 2 signatures (4 spécialités, R7 : système typographique, pas de photo de plat) ; niveau 3 le reste, rubriques insécables | **Grande plaque unique** posée sur la tôle, lignes « Suite » plat → prix | Tôle + plaque |
| 3 | Fin de page | Réserver | Plaque CTA | Pierre |

## La maison (`/maison/`) · esprit du lieu
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1 + citation du site | Photo `07` enseigne **entière**, h1 en surimpression basse | Acier sombre |
| 2 | Grande citation (forme exclusive) | phrase d'accueil du site, unique | Citation géante entre points de suite | Crème |
| 3 | Les espaces | salle, banquette, buffet (3 photos) | **Galerie de trois plaques-étiquettes** en colonnes décalées (une seule section, repères vissés 1 à 3) ; une colonne sous 900 px | Pierre |
| 4 | Fin de page | Privatiser : appeler / écrire | Plaque CTA | Acier |

## Infos (`/infos/`)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Ouverture | h1, adresse, photo `02` jardin | Côte à côte inversé | Crème |
| 2 | Tableau des heures (forme exclusive) | 7 jours × midi / soir (jours différents → tableau) | Grille perforée : chaque service ouvert = trou allumé | Tôle |
| 3 | Accès | plan stylisé (Avenue de Marlagne, Wépion), lien itinéraire | Plan dessiné en SVG + texte | Pierre |
| 4 | Contact et réservation | **numéro en très grand, seule fois du site** (R16), e-mail, Zenchef | Plaque géante du téléphone | Crème |

Aucun motif n'apparaît 3 fois de suite ; au plus une section photo/texte par page.
R15 : horaires complets seulement sur Infos, résumés en une ligne dans le pied du restaurant. R16 : un CTA plein par écran (Réserver, violet du logo), pied du restaurant complet en `<section aria-label>` au-dessus du pied KYW.
