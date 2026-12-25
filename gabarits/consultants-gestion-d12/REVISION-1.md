# REVISION-1 · consultants-gestion-d12 « Roadshow » (jury p1, A_REVISER, note stricte 6,3)

Preuves : `qa/controle-revision.json` ; captures et mesures ciblées par script Playwright (port 5502) dans
`<scratchpad>/consultants-gestion-r1/` (verif.mjs, verif2.mjs). Mesures avant : `jury/p1/` ; après : ci-dessous.
Fichiers touchés : `src/data/planches.ts`, `src/components/Rangee.astro`, `src/components/Portrait.astro` (prop `sizes`),
`src/pages/{index,cabinet,proposition,404}.astro`, `src/pages/expertises/{index,[id]}.astro`,
`src/pages/etudes-de-cas/index.astro`, `src/styles/base.css` (bloc « Révision 1 » en fin), `apercu.png`.

## Signature retravaillée (étalon « en dessous »)
La route de colonnes verticales devient une **frise d'étapes** : bande segmentée de 8 px (faite en aplat léger,
présente en aplat plein, à venir en filet, écart entre les actes) suivie d'une **légende écrite** (« Préparation,
étape 2 sur 3 ») ; le titre descend au bas de la planche et un bloc « Pour vous » donne ce que l'étape produit pour la
société (phrases d'`ETAPES_FICHE`, déjà au gabarit). Même système partout (accueil, fiches, méthode, têtes, formulaire),
mêmes tokens, même animation (la frise se déroule de gauche à droite au lieu de se redresser).

## Corrections

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F2 | Routes lues comme graphique / code-barres | fait | hauteur de `.planche__route` 8 px sur toutes les pages mesurées (avant : 4-15 rem, ~½ planche) ; légende écrite sous chaque frise (capture scene-1440) |
| 2 | F2 | Index 1024 sur deux lignes | fait | 768-1279 px, rangées de plus de 8 planches : « 01 / 12 » (`rangee__compte`, mis à jour au défilement) ; mesure 1024 : 0 bouton d'index visible, compteur affiché |
| 3 | F2 | /expertises : « Suivant » vide l'écran, index 01-04 faux | fait | rangées remplacées par une grille `.quatuor` (4 colonnes ≥ 1280, 2 ≥ 640, 1 en dessous) ; plus de commandes ni d'index sur la page (capture expertises-1440-pleine) |
| 4 | F2 | /cabinet : rangée de 11 biographies | fait | voir 12 |
| 5 | F3 | Intertitre « Conseil financier » collé | fait | `.conseil-bloc` margin-top 3,5 u |
| 6 | F3 | Planches foncées des levées vides | fait (partiel) | lien « Au registre des opérations » sous Carrières et Thelis (cahier : titre et secteur seulement, rien de plus à dire) ; intervention de R-Medic en extrait de 4 lignes, ce qui ramène la hauteur commune des planches de 600 à ~495 px (capture scene-1440) |
| 7 | F3 | Fiches sans déroulé : planche unique répétitive | fait | voir 8 |
| 8 | F1 | « Sur la planche » : carte « 01 », phrase générique | fait | section « Ce que couvre la mission » : 4 planches numérotées « Sujet n sur 4 », titres repris des sujets cités par le cabinet dans le résumé de chaque fiche (`COUVRE`, planches.ts) + « La même compétence, dans les autres missions » (étapes lues dans les déroulés de cession, acquisition, levée, transmission : `AILLEURS`) |
| 9 | F1 | Fiches page-pauvre (202-259 mots) | fait | mots visibles mesurés : évaluation 368, montage 362, conseil stratégique 391, reporting 345, transmission 371 ; plus aucun WARN page-pauvre. Durée et livrables : `null` au dossier, non inventés (déjà au point 7 de `client/a-demander-au-client.md`) ; une phrase renvoie à la demande de proposition |
| 10 | F1 | 23 transactions / 28 transactions / 28 opérations | fait | un seul terme pour le registre : « opérations publiées » (tête de collection, titre du registre) ; phrase de raccord : le registre reprend les opérations publiées par le cabinet et ne se confond pas avec le chiffre FUSACQ (deux sources distinctes). Le libellé FUSACQ reste complet (consigne). Période du registre : non affichée, les années d'`annee` sont la date de collecte (toutes 2026, cf. a-demander) ; l'année est retirée des listes et n'a pas été ajoutée aux cas |
| 11 | F1 | Jauges vides, aspect filaire | fait | voir 1 ; 404 : frise vide retirée, remplacée par trois planches de destination |
| 12 | F1 | /cabinet : biographies en colonnes, 11 en rangée | fait | grille de fiches (4 col. ≥ 1280, 3 ≥ 768, 2 en dessous) : portrait borné à 13 rem, nom, rôle, première phrase du parcours (4 lignes max), « Parcours de … » dépliable (`details`) avec la suite, certifications, label chèques-entreprises (Thierry seul) et contacts. 11/11 visibles ; hauteur de l'équipe 2219 px à 1440 (avant ~2000 px pour 4/11) |
| 13 | F1 | Contact / proposition : planche décorative avant le formulaire | fait | sous 768 px, la planche de tête se réduit à son numéro et sa frise (bande de ~70 px) ; haut du formulaire : /contact 515 px à 390×844, /proposition 481 px à 360×740 (dans le premier écran) |
| 14 | F2 | Études de cas en 390 : murs de texte, mots coupés | fait | sous 768 px, rangée empilée (`rangee--empile`), chaque dossier ouvre sur son résumé (titre, type, secteur en fiche) et « Contexte, intervention et suite » se déplie (`details`, ouverts en bureau) ; scrollWidth 390 = 390 |
| 15 | F2 | Cession : cartes du déroulé sans description | fait | une ligne par étape pour cession (9), acquisition (9), transmission familiale (6) (`LIGNES_DEROULE`, texte descriptif sans fait, indexé par rang) |
| 16 | F2 | Sommaire des 8 expertises avant le déroulé (390) | fait | voir 13 : la planche de tête se réduit à « 04 · Transactions » + frise (capture levee-390) |
| 17 | F2 | Pagination 1024 sur deux lignes | fait | voir 2 |
| 18 | F2 | H1 faible 768-360, fond uniforme | fait | h1 de l'accueil : 48 px à 390 (avant 34), ~77 px à 768 ; sections : ardoise (scène, voisines), **claire** (associés, variables de couleur redéfinies dans la section), **foncée** (entretien), puis pied foncé |
| 19 | F2 | Créativité : 12 cartes identiques, titre figé, jauge sans progression | fait | actes écrits dans la légende de chaque planche (« Action, étape 2 sur 4 »), frise qui se remplit planche après planche ; « Votre levée » devient une planche ouverte (filet clair sans aplat, plus large, bouton d'accent) ; en mouvement réduit le titre n'est plus collant (scène en une colonne) |
| 20 | F2 | Réduit 1440 : cartes étirées, bloc vide | fait | grille 4 colonnes `align-items: start`, `min-height: 0`, planche finale sur deux colonnes (capture accueil-reduit-1440-pleine) |
| 21 | F2 | Corps de texte trop petit | vérifié, sans changement | mesuré : paragraphes 20,8 px à 1440 (`--t-texte` 19 px au plancher du clamp), 18 px à 390 ; seules les légendes et phases restent à 14 px (`--t-petit`) |
| 22 | F2 | H1 « requête », atouts « reconnue » sans source | partiel | H1 non modifié : le cahier l'impose mot pour mot (PREUVES, « h1 exact »). `atouts_intro` est un texte du client, obligatoire devant les atouts (consigne) : précédé désormais de « Ce que le cabinet met en avant, dans ses propres mots : » (attribution) |
| 23 | F2 | Registre de 28 en liste indifférenciée | fait | registre groupé par type d'opération avec effectif (Cession : 15, Acquisition : 5, Levée de fonds : 4, Rapprochement : 3, Rachat par la direction : 1) |
| 24 | F3 | « Thierry est expert labellisé » sans nom ni rôle | fait | précédé de « Chèques-entreprises, Thierry Dehout (fondateur, expert externe) : » ; « Ce qui suit votre demande » : chaque titre de méthode suivi de sa phrase |
| 25 | F3 | 404 collée à gauche | fait | planche centrée (40 rem) + trois planches de destination (Expertises, Études de cas, Le cabinet) |
| 26 | F3 | Portraits pleine largeur en 390 | fait | rangée de trois (408 px pour la section) ; `sizes` adapté (30vw) |

## Contrôle
`controle-gabarit` (qa/controle-revision.json, après rebuild) : **0 FAIL, 1 WARN**. Écarts corrigés en route :
typo-elision (« de Olivier », « de Oscar » → `de()`), image-surdimensionnee des portraits (prop `sizes` de Portrait).
WARN restant : contraste /contact « Votre besoin » (2,18:1 calculé sur l'ardoise alors que le champ est sur la planche
claire) : faux positif déjà relevé en phase 1.

## Non fait / limites
- H1 (cahier) et texte d'`atouts_intro` (client) : non réécrits, voir 22.
- Durée, format, livrables des fiches : `null`, non inventés.
- Période du registre : années de collecte, non affichées.
