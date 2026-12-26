# Révision 1 · entreprise-generale-v3-d13 (26/12/2026)

Entrée : verdict calculé `JURY-1.md` (A_REVISER, 6,3). Sortie : `qa/controle-revision.json` : **20 pages, 0 FAIL, 18 WARN**
(page-pauvre 15, contraste 1 faux positif déjà documenté, cliché « devis gratuit » des données, phrases copiées /services/).

## Arbitrages
- **Photo au premier écran (F1) contre la consigne du cahier « 0 image » (DESIGN.md › R2)** : F1 l'emporte (ordre F0/F1 et
  règles v3 > cahier). Une seule image mesurée au premier écran (R2 : ≤ 3), à droite de la question ; ce n'est pas la
  composition interdite de l'étalon (titre à gauche, carte de formulaire à droite, photo assombrie en fond).
- **h1 court (F2 n° 12) contre la consigne du cahier « h1 exactement … »** : le cahier l'emporte sur un F2. Le texte du
  h1 est gardé ; son poids baisse (colonne de 7/12, 2,75 rem au plus, 188-194 px de haut à 1366/1440) et la question est
  au même rang de lecture, juste sous lui. Le h1 reste le plus grand texte au repos (règle v3).
- **Titre réduit dès la deuxième étape (F2 n° 11)** : une ligne discrète de 15 px dans l'état « question 2 à 6 » ; au
  repos (état mesuré par le contrôle), le h1 reste le plus grand texte.
- **Chaque photo une fois (cahier)** : la vue aboutie mise en tête des fiches est retirée de la progression et de la
  galerie ; les photos du héros d'accueil ne sont ni dans les services ni dans la rangée de l'accueil.

## Corrections
| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 7 | F1 | Photo de chantier au premier écran, qui suit la réponse | **fait** : `HEROS_ACCUEIL` (d13.ts) : exterieur-08 par défaut, neuf-08 (neuf), annexe-03 (extensions), terrasse-02 (extérieurs), via `<template>` (1 seule image dans le DOM visible). Rénovation, toiture, intérieur gardent la vue par défaut : leurs seules photos nettes ≥ 1200 px sont déjà à l'accueil. | sonde : photo 459×707 à 1440, 459×617 à 1366, 357×238 sous les réponses à 390 ; 1 image au premier écran ; survol → `src` change (1440, 1366, réduit) ; 0 erreur console |
| 8 | F1 | Fiche : photo terminée en grand dans le héros | **fait** : `HEROS_FICHE` (pierre → transformation-03, garage → garage-piscine-08, salle de bain → sanitaire-04, maison → neuf-01, annexe brique → annexe-03, combles → renovation-01), à droite dès 900 px, dessous en dessous, largeur ≤ largeur_max, ratio naturel. | `fiche-batiment-en-pierre.png` (scratchpad) ; largeurs effectives : 500 (max 500), 550 (700), 587 (1500) |
| 9 | F1 | Envoi : copier le message, adresse en clair, annonce dès la 1re question | **fait** (sans toucher au Formulaire du socle) : ligne « La demande se termine par un e-mail prêt à envoyer à <adresse> » à la question 1 ; après succès, bloc « Copier le message » (presse-papiers, repli dit) + adresse en clair + photos ou plans. L'envoi direct depuis le site n'existe pas (aucun service d'envoi au dossier). | grep dist : `data-copier`, `data-mode` ; 0 erreur console |
| 10 | F1 | Séquence : étapes resserrées, colonne moins vide | **fait** : étapes en blocs pleins (fond nuit, marge ambre 4 px), 40 svh au lieu de 55, cadre 60 svh ; séquence gardée seulement avec ≥ 3 vues nettes ≥ 1200 px (garage, annexe brique) ; ailleurs, galerie « Le chantier en images » avec titre d'étape + état. Les textes d'étape ne sont pas allongés (R11, aucune donnée de plus au dossier). | sonde : `seq` vrai sur garage et annexe brique, faux ailleurs |
| 1 | F2 | Photos au-delà de largeur_max, vues floues en grand | **fait** : galerie filtrée (nette, largeur_max ≥ 400, `figure` ≤ 500 px), plus de cadre collant pour les vues < 1200 px. | largeurs effectives à 1440 : transformation-01 358 (500), sanitaire-08 358 (700), renovation-02/05 retirées ; garage 1330 (1600), annexe 1008 (1500) |
| 2 | F2 | « Le chantier est montré jusqu'au volume fermé… » | **fait** : « Le volume est fermé ; les menuiseries restent à poser. » | grep dist |
| 11 | F2 | h1 réduit dès la deuxième étape | **fait** (voir Arbitrages) | sonde : h1 à 15 px après la 1re réponse (1440, 1366, 390, réduit) |
| 12 | F2 | h1 court, question dominante | **partiel** (cahier : h1 exact) | capture `accueil-1366.png` |
| 13 | F2 | Phrases mécaniques | **fait** : déroulé « Vous racontez le projet, on vous dit ce qui est faisable. » ; fin de fiche « Dites-nous où, et ce que vous imaginez. » ; service « Dites-nous où se trouve le chantier et ce que vous avez en tête. » | grep dist : 0 « reprend déjà », 0 « s'ouvre à la commune », 0 « un avis suit » |
| 14 | F2 | « Répondre à « Quels travaux ? » » / « Choisissez « Autre chose »… » | **fait** : « Décrire mon projet » (accueil) ; /services/ et /contact/ réécrits en phrases parlées | grep dist |
| 17 | F2 | « Combles aménagés » sur un plafond nu | **fait** : couverture renovation-01 (palier, salle de bain) en tête de la fiche, de la rangée et des listes | sonde combles : renovation-01 en tête |
| 18 | F2 | « Autre chose » paraît désactivé, décalé | **fait** : fond bloc, texte crème, cadre ambre, sur toute la rangée sous une grille 3 × 2 | capture 1366 |
| 25 | F2 | R2 hiérarchie | **partiel** : h1 allégé, question remontée, une image, titre réduit pendant le parcours | captures |
| 23 | F1 | R6 structure des pages intérieures | **partiel** : fiches ouvertes sur la photo, galerie/étapes en blocs ; services inchangés | captures fiches |
| 24 | F1 | R8 site cru | **partiel** : photo au premier écran, héros de fiche, étapes en blocs pleins ; pas de nouveau relief sur les pages service | — |
| 3 | F3 | « Oui. Pour …, il suit un premier échange… » | **fait** : « Oui, sans frais. Après un premier échange, chaque poste de … est chiffré à part. » | grep dist |
| 4 | F3 | « Capacités enregistrées à la BCE » | **fait** (pages service) : « Métiers enregistrés officiellement pour ces travaux » ; filtres et « Eric Depasse » non traités | grep dist |
| 15 | F2 | Dix pavés BCE sur /services/ | **non fait** : plafond de réponses atteint ; à reprendre en finition | — |
| 16 | F2 | « Échange, Devis, Chantier » en séquence reliée | **non fait** : idem | — |
| 5, 19, 20, 21, 22 | F3 | Nom sur deux lignes à 390, contraste « Garage et piscine » (faux positif), contact « Bureau », noms des filtres | **non faits** (F3, pas d'une ligne) | — |
| 6 | F3 | 15 page-pauvre | **non fait** : données maigres, rien n'est gonflé | `qa/controle-revision.json` |

## Reste pour la passe suivante
- h1 de l'accueil sur quatre lignes à 1440 (max-width 20ch) : passer à ~24ch pour trois lignes.
- F2 n° 15 et 16, F3 n° 5, 19-22. Mots des fiches à recompter (galerie filtrée : combles et salle de bain ont perdu des vues).
