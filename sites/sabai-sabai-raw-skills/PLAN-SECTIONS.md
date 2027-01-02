# PLAN DES SECTIONS · Thaï Café Forest · raw-skills

Skill : `section-layout-systems` (lu et appliqué). Motifs : SC scène, BD bandeau, LT liste typographique, GR grille, ET étages, TX texte, PL plan, CT appel.

## Accueil (`/`)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène du panier | h1 « Le Thaï Café de Forest » sur un couvercle en dôme qui chevauche le grand hublot (photo 11, panier entier) ; adresse, CTA Réserver | SC (scène pleine page, exclusive) | ardoise |
| 2 | Cerclage | « Tous les jours de 12 h à 22 h 30 » dans le tressage | BD | bambou |
| 3 | Les quatre étages du chef (O7, R13) | Pad Thai, Dim Sum Wong, Curry Découverte, Popia Koong : nom en affiche, description, prix, petit hublot ; empilés en étages décalés | LT | riz |
| 4 | Chiffres réels (O4) | 22 € lunch, 8 pièces Wong, 278 lignes, 7 jours | BD (unique sur le site) | ardoise-2 |
| 5 | Appel de page | « Voir toute la carte » + Réserver | CT | ardoise |
Pas de motif 3 fois de suite.

## Carte (`/carte/`)
R11 : 278 lignes → plus de 60.
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Couvercle | h1 « La carte, étage par étage » + hublot Pad Thai ; effet > 100 px : « 278 » | SC courte | ardoise |
| 2 | Sélection illustrée | Vedette Lunch 22 € (pince) + 6 signatures avec hublot et prix | GR | riz |
| 3 | Index collant | pastilles des familles (défilement horizontal mobile, indice de défilement) | index | ardoise |
| 4 | Étages repliables | 25 familles en `details`, groupées Entrées / Plats / Desserts / Boissons ; grille régulière de lignes nom · description · prix ; rubriques insécables | ET (forme exclusive de la carte) | ardoise-2 / riz alternés par groupe |
| 5 | Appel | Réserver ou commander (thai.cafe) | CT | bambou |

## Maison (`/maison/`)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Couvercle | h1 « Une maison thaïe née à Ixelles » + hublot Quatuor ; effet « 2003 » | SC courte | ardoise |
| 2 | Les trois paniers du groupe | Sabai Sabai SA → Thai Café → Forest : trois hublots empilés en tour (forme exclusive), texte de donnees.histoire | ET (tour) | riz |
| 3 | Signatures | Chef Wong (dim sum) et Yves Mattagne (3 plats) : grande citation de la carte « le Pad Thai préféré des Belges » | TX | ardoise-2 |
| 4 | Valeurs | circuit court De Croock, KioBox | LT | riz |
| 5 | Presse | La Libre, Forbes.be (liens externes) | LT courte | ardoise |
| 6 | Appel | Passer à table à Forest | CT | bambou |

## Infos (`/infos/`)
| # | Section | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | Couvercle | h1 « Rue Marguerite Bervoets, à Forest » ; effet « 59 » ; hublot Tom Yam | SC courte | ardoise |
| 2 | Plan stylisé (R16) | cercle-panier centré sur le point GPS, rue nommée, lien Google Maps/OSM | PL (exclusive) | riz |
| 3 | Horaires + services | une phrase (R15), sur place / emporter / livraison, langues | TX | ardoise-2 |
| 4 | Contact | numéro en très grand (seule occurrence du site), e-mail, Réserver, réseaux | CT | ardoise |

## 404
Couvercle « Ce panier est vide », hublot soufflé, pince, liens retour.

## Règles logées
- R11 : carte en étages repliables, sélection illustrée en tête, index collant.
- R13 : accueil § 3 (4 plats + prix) et § 4 (lunch).
- R15 : horaires en phrase sur infos seulement ; pied en une ligne.
- R16 : un CTA principal par écran (Réserver), numéro géant sur infos seulement.
