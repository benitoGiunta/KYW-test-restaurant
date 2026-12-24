# Plans de sections (skill section-layout-systems), écrits avant le code de chaque page

Arbre de décision de la skill : comparaison → tableau ou ledger ; processus → timeline ou étapes ; œuvre → plaque ou bande média ; liste de specs → ledger ou rangées groupées ; contenu émotionnel → média plein cadre + prose, pas de cartes.
Règles : aucun motif 3 fois de suite ; pas de rangée de cartes sauf éléments répétés qui la justifient (aucune ici). L'en-tête (logo + navigation) et le pied (ligne de contact ocre + pied KYW) sont communs à toutes les pages et ne comptent pas comme sections.

## Accueil (`/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Ouverture : nom, cuisine, réserver, plaque de braises | émotionnel + action | **Editorial spread** : colonne d'intro étroite à gauche (titre, baseline, 2 actions), plaque de braises 16:9 à droite (4:5 sur mobile) avec légende ocre |
| 2 | Au feu de bois (5 grillades et prix) | liste de specs avec prix | **Ledger** : grille de l'affiche nom / description / prix, mot vertical « Soir » |
| 3 | La formule du midi (sandwich + accompagnement + baklava, 17) | processus à composer | **Séquence** : trois étapes jointes par « + », choix séparés par « ou » ocre, prix total en bout |
| 4 | Tariki, « mon chemin » | émotionnel, une idée | **Phrase-affiche** : une phrase en grand sur toute la largeur, lien vers Chemin |
| 5 | Horaires et adresse | comparaison (7 jours × 2 services) | **Matrice** : tableau jours × midi / soir, adresse et téléphone en colonne d'intro |

Suite : spread → ledger → séquence → phrase-affiche → matrice. Aucune répétition.

## La carte (`/carte/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Tête de feuille : titre, mode d'emploi (prix en euros, mezzés à partager), réserver | introduction + héros graphique | **Plaque graphique** : flamme déchirée ocre en grand, coupée par le bord droit, titre et intro à gauche |
| 2 | Le soir (5 rubriques, 22 plats) | catalogue de specs avec prix | **Ledger** groupé par rubriques, filets noirs entre rubriques, mot vertical « Soir » collant |
| 3 | Le midi (3 sandwichs + formule) | catalogue court + processus | **Ledger + séquence côte à côte** (split) : sandwichs à gauche, formule en étapes à droite, mot vertical « Midi » |
| 4 | Allergie, réserver | action | **Ligne d'action** : une phrase et deux liens sur un filet |

Suite : plaque graphique → ledger → split ledger/séquence → ligne d'action. Le ledger apparaît 2 fois de suite au plus (2, puis moitié de 3) : rythme voulu, la carte étant un catalogue (exception de la skill : « intentional repeated rhythm … supports comparison »).

## Le chemin (`/chemin/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Tête : « Tariki, mon chemin », feu de camp | émotionnel | **Artifact plate** : plaque noire, photo 1:1 (≤ 560 px), titre et chapeau à côté |
| 2 | Syrie, Liban, Turquie, Grèce, Belgique | processus (itinéraire) | **Ligne de route** : les cinq étapes en une phrase typographique qui court sur la largeur, séparées par des flèches |
| 3 | Bayti, Bayti le Comptoir, Tariki | comparaison de trois chapitres | **Ledger** : trois rangées libellé / texte, pas de cartes |
| 4 | Le feu : charbon, flamme ouverte, partage, hospitalité | émotionnel | **Bande média plein cadre + prose** : braises 16:9 (4:5 mobile), voile, texte posé dans le voile |
| 5 | On en parle : Moustique | preuve unique | **Citation** : titre d'article en grand, source et lien |

Suite : plaque → ligne de route → ledger → bande média → citation. Aucune répétition.

## Infos (`/infos/`)

| # | Section | Forme du contenu | Motif |
|---|---|---|---|
| 1 | Tête : adresse et téléphone en très grand, flamme | action, données de contact | **Affiche d'adresse** : l'adresse composée comme un titre, flamme ocre en marge |
| 2 | Horaires | comparaison (7 × 2) | **Matrice** jours × midi / soir |
| 3 | Réserver | deux voies d'action | **Ledger d'actions** : rangées « Par téléphone », « En ligne », « Par e-mail » avec la valeur cliquable à droite |
| 4 | Venir | une adresse, un lien d'itinéraire | **Ligne d'action** sur filet |

Suite : affiche → matrice → ledger → ligne d'action. Aucune répétition.

## Contrôle prévu (QA de la skill)

Après build : lister le motif rendu de chaque section (attribut `data-motif` sur chaque `<section>`, relevé par script sur le HTML construit) et comparer à ce plan ; vérifier à 390 px que les motifs transformés restent composés.
