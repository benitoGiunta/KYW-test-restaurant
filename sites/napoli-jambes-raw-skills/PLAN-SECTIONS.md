# Plan de sections (section-layout-systems)

Forme du contenu → motif. Aucun motif trois fois de suite ; chaque page a une forme exclusive (marquée ★).

## Accueil
| # | Contenu | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | h1 « Pizzas à Jambes, en 30 et 50 cm », CTA Commander, photo | scène pleine page | ★ `Noeud` géant : la photo dans les deux ailes, h1 qui chevauche le nœud | crème |
| 2 | 4 spéciales avec prix 30/50 (R13, O7) | liste de grand corps | `Ailes` en affiche | encre, bord `Bord-aile` |
| 3 | Les familles de la carte (9, nombre de références) | rangée de rubriques | ruban de familles avec compteurs, lien vers la carte | crème |
| 4 | Note 4,5/5 (952 avis) + citation | bloc texte | note en clair (O5), une citation | vert |
| 5 | Appel de fin : commander / horaires en une ligne | appel | `Pli` + bouton | crème |

## Carte (R11 : 144 lignes > 60)
| # | Contenu | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | h1 + chapeau « 144 références », légende des ailes | ouverture typographique | en-tête à ailes (30 cm ← → 50 cm) | crème |
| 2 | index des 9 familles | ★ index collant (mobile : barre défilante avec indice) | O12, marqueur nœud | crème |
| 3 | Pizzas (30 + 50 fusionnées), spéciales | familles repliables ouvertes | ★ `Ailes` (trois colonnes) | crème |
| 4 | Pâtes, pains, salades, desserts, boissons | familles repliables fermées | lignes simples à une aile | crème |
| 5 | Appel propre à la page : commander en ligne | appel | `Pli` | encre |

## La maison (esprit du lieu)
| # | Contenu | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | h1 « Une pizzeria de quartier, avenue Jean Materne » + ce que fait la maison (livraison, emporter, commande en ligne, mention halal) | ouverture texte + nœud en filigrane | `Bord-aile` | crème |
| 2 | Grande citation client (une) | ★ grande citation | guillemets didone | encre |
| 3 | Note 4,5 et extraits datés courts (3) | rangée de trois | ★ trois avis datés | crème |
| 4 | Appel : voir la carte | appel | `Pli` | vert |

## Infos
| # | Contenu | Forme | Motif | Fond |
|---|---|---|---|---|
| 1 | h1 « Commander, venir, appeler » + adresse | ouverture | `Bord-aile` | crème |
| 2 | Horaires (jours différents → tableau, R15, O8) | ★ grille jours × services | barres midi / soir | crème |
| 3 | Téléphone en très grand (seule fois, R16) + commande en ligne | appel principal | numéro géant | encre |
| 4 | Accès : plan stylisé (avenue, numéro 55), lien itinéraire | ★ plan stylisé | carte CSS | vert |

## 404
Nœud dénoué (ailes écartées), lien vers l'accueil et la carte.

## Pied du restaurant (toutes les pages)
`<section aria-label>` : adresse, horaires en une ligne, téléphone, commander, pages ; puis le pied KYW (`@kyw/footer`) inchangé.
