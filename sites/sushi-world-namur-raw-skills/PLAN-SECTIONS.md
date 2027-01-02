# Plan de sections (section-layout-systems)

Forme du contenu → forme de la section. Aucun motif trois fois de suite ; une scène pleine page sur l'accueil ; une forme exclusive par page (marquée ★).

## Accueil (`/`)
| # | Contenu (forme) | Motif | Fond |
|---|---|---|---|
| 1 | Nom + lieu, 3 photos de plats, réserver, appeler | ★ **Scène « table rose »** : assiettes-galets éparpillées en pleine page autour du h1, ombres dures (R2, R3, R6) | rose |
| 2 | 4 menus à partager avec prix (liste courte, quantitative) | ★ **Plateaux en taille croissante** : 4 galets de taille croissante, nombre de pièces en grand, prix en coupelle (R13) | émail |
| 3 | 6 spécialités de donnees.json (liste de mots) | Liste typographique en affiche, une ligne par famille, lien vers son ancre de carte | soja |
| 4 | 2 valeurs de l'enseigne + photo bouchée | Photo galet / texte (1re et unique section photo/texte) | émail |
| 5 | Adresse, horaires résumés, réserver | Appel final : coupelle d'adresse + bouton (R16) | rose |

## Carte (`/carte/`) : 286 lignes → R11 « plus de 60 »
| # | Contenu | Motif | Fond |
|---|---|---|---|
| 1 | h1 + chapeau + nombre de familles | Ouverture courte, galet de 3 photos en grappe à droite (h1 < 500 px, R18) | émail |
| 2 | Sélection illustrée : les 8 Amazing Rolls (vedette) | ★ **Assiette de service** : une grande assiette-galet contenant la liste, photo en coupelle | rose |
| 3 | 9 familles | Index collant (puces-coupelles, défilement horizontal en mobile avec indice) + familles repliables `<details>` (les plateaux et la vedette ouverts, le reste fermé : < 6 000 px mobile) ; rubriques insécables, grille régulière 2 colonnes en bureau | émail |
| 4 | Réserver / appeler | Appel propre à la page : « Commander sur place ou réserver » | soja |

## Maison (`/maison/`)
| # | Contenu | Motif | Fond |
|---|---|---|---|
| 1 | h1 « Une affaire de famille depuis 2007 » + photo néon | Côte à côte O10 (texte ≤ 40 %, photo galet au bord droit) | émail |
| 2 | Histoire (Bruxelles 2007, Marck et Nathalie Beyret, 8 restaurants) | ★ **Grande phrase sur baguettes** : texte de lecture large posé entre deux traits-baguettes | rose |
| 3 | 3 valeurs | Trois coupelles de taille égale en rangée (une idée chacune) | soja |
| 4 | Presse (2 articles réels) | Liste de liens éditoriaux | émail |
| 5 | Appel de fin | Réserver | rose |

## Infos (`/infos/`)
| # | Contenu | Motif | Fond |
|---|---|---|---|
| 1 | h1 adresse + façade | Façade en galet (400 px max, source 600) + adresse | émail |
| 2 | Horaires (lun.–sam. identiques, dimanche différent → tableau) | Tableau à 7 lignes, jour courant non mis en évidence (build statique, R14) | émail |
| 3 | Téléphone géant (seule occurrence du site, R16) | ★ **Numéro en coupelle géante** | rose |
| 4 | Accès : plan stylisé | Plan-galet SVG : rue, point, coordonnées, lien plan externe | soja |
| 5 | Réserver, Instagram, note Google 4,1/5 (70 avis) | Liste d'actions | émail |

## 404
Galet vide (« l'assiette est vide ») + retour accueil et carte.

## Règles logées
- R11 : forme « plus de 60 lignes » (familles repliables, index collant, sélection en tête). Filtre par texte : phase 2 (amélioration JS, contenu complet sans JS).
- R13 : accueil section 2 (4 menus avec prix) + section 3 (spécialités).
- R15 : horaires complets sur infos seulement, une ligne dans le pied ; téléphone en grand une fois (infos).
- R16 : CTA principal « Réserver une table » (Zenchef), plein fuchsia profond ; barre collante en mobile (Réserver + Appeler).
