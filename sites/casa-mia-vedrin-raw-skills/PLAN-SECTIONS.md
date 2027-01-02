# Plan de sections · Casa Mia raw-skills (skill section-layout-systems)

Motifs : A = scène coupole, B = liste d'affiche (O7), C = bouche de four + texte, D = galerie de coupoles, E = appel de fin propre à la page, F = ledger (lignes nom/prix), G = grille horaire (O8), H = plan stylisé, I = triptyque d'arcs, J = index collant. Aucun motif trois fois de suite ; au plus 2 sections photo/texte par page, jamais consécutives.

## Accueil `/` (fonds : anthracite → crème → brique → crème → anthracite)
| # | Section | Forme du contenu | Motif | Fond |
|---|---|---|---|---|
| 1 | Scène pleine page « coupole » | h1 « Casa Mia, pizzeria au feu de bois à Vedrin » logé sous une grande voûte de carreaux ; photo salle `01` dans la coupole, pizza `04` dans une petite bouche qui chevauche le titre ; CTA « Appeler pour réserver », adresse | A (forme exclusive de l'accueil) | anthracite |
| 2 | « Ce que la maison signe » | 4 recettes réelles avec prix (Pizza Casa Mia 12,80 €, Margharita 9 €, Escalope « La trouvaille de Loli » 25,50 €, Tiramisu maison 8 €), en liste d'affiche, carreau devant chaque ligne (R13, O7) | B | crème (voûte en haut) |
| 3 | « Une quarantaine de pizzas passent par la même bouche » | photo `05` dans la bouche du four, texte four à bois, lien carte | C (photo/texte n° 1) | brique |
| 4 | « Pâtes, escalopes et antipasti » | 3 familles (pâtes 12 à 15 €, viandes 22 à 25,50 €, entrées) en colonnes typographiques + photo `06` en coupole | F court | crème |
| 5 | Appel de fin « Une table ce soir ? » | phrase horaires courte (pas de tableau), bouton appel | E | anthracite |

## Carte `/carte/` (150 lignes → R11 « plus de 60 »)
| # | Section | Forme | Motif |
|---|---|---|---|
| 1 | Ouverture : h1 « La carte, des antipasti au tiramisu » dans la bouche du four | C (bouche en fond de titre) |
| 2 | Sélection illustrée en tête | 3 coupoles : Carpaccio de Bœuf `08` (héros de page), Tagliatelle Scampis `09`, salade `14` (légende neutre) avec nom + prix des plats réels | D |
| 3 | Index collant des 12 familles + filtre (filtre actif en phase 2, champ masqué sans JS) | J (forme exclusive de la carte), horizontal défilant en mobile avec indice de défilement |
| 4 | Familles repliables `<details>` : entrées chaudes, entrées froides, salades, viandes (note d'accompagnement), pizzas (ouverte), pâtes (note supplément tortellini 2 €), desserts, 5 familles de boissons | F en grille régulière 2 colonnes à 1440 (rubriques insécables), 1 colonne à 390 |
| 5 | Appel de fin « Envie d'emporter la carte dans la tête ? Appelez » → « Réserver par téléphone » | E |
« Prix affichés sur place » : aucun (tous les prix sont connus).

## Maison `/maison/` (esprit du lieu)
| # | Section | Forme | Motif |
|---|---|---|---|
| 1 | Ouverture : h1 « Au cœur du village de Vedrin depuis plus de 12 ans » ; la coupole réelle `11` en grande coupole (objet visible en entier) | A' (coupole photo + titre chevauchant) |
| 2 | Triptyque d'arcs « simplicité, convivialité, générosité » (mots de la maison) | I (forme exclusive de la maison) |
| 3 | Deux salles : salle sombre (voir accueil : pas répété) → ici étagères et table `12`… remplacé par la salle aux nappes + texte équipe familiale | C (photo/texte n° 1) |
| 4 | Circuit court et petits pains maison : ledger de 2 faits (Boucherie Originelle, « Mangeons local » ; petits pains maison) | F |
| 5 | Plateaux à partager / service traiteur signalé : photo `02` en grande coupole + texte | C (photo/texte n° 2, séparée de n° 1 par la section 4) |
| 6 | Appel de fin « Venir goûter la maison » → infos | E |

## Infos `/infos/`
| # | Section | Forme | Motif |
|---|---|---|---|
| 1 | Ouverture : h1 « Rue de la Sitrée, à Vedrin » dans la bouche ; photo `12` en coupole | C |
| 2 | Numéro en très grand (seule apparition du site) + bouton appel ; réservation par téléphone | E' (forme exclusive des infos) |
| 3 | Grille horaire jours × services (O8), repère de carreau, lundi et mardi en sombre | G |
| 4 | Plan stylisé : rue de la Sitrée, coupole comme repère, lien Google Maps (externe signalé), parking public | H |
| 5 | Sur place : terrasse, plats végétariens, plats enfants, service traiteur, wifi, paiements (Visa, MasterCard, Maestro, Bancontact), Facebook | F |

## 404
h1 « Cette pizza n'est pas sortie du four » dans la bouche, bande de carreaux, liens vers accueil et carte.

## Logement des règles
- R11 : carte section 2 à 4 ; hauteur mobile < 6 000 px grâce aux familles fermées sauf pizzas (43 lignes ≈ 3 200 px) — à mesurer en phase 3.
- R13 : accueil section 2 (4 plats avec prix).
- R15 : horaires détaillés seulement sur infos ; une ligne au pied ; phrase courte sur l'accueil (section 5) renvoyant aux infos.
- R16 : un bouton plein brique par écran ; numéro géant une seule fois (infos §2) ; fin de page propre à chaque page.
