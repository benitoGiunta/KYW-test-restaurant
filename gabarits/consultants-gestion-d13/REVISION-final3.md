# Révision final 3 · consultants-gestion-d13 (Closing)

Entrée : verdict calculé `JURY-final3.md` (A_REVISER, note stricte 6,9 ; 1 F0, 3 F1, 10 F2, 10 F3), preuves et carte
`jury/final2/`. Mesures : `.logs/consultants-gestion-d13-f3-mes.log` (script Playwright, port 5504, 1440/1280/1024/390),
captures ciblées dans le scratchpad (`ligne29`, `demarche`, `reporting`, `cas`). Contrôle : `qa/controle-revision.json`.

## F0
- **Fait** · /cabinet, note « Deux comptes différents : 23… ; 28… » retirée (cabinet.astro). Le libellé du chiffre porte
  déjà sa légende courte (« transactions M&A réalisées, classement FUSACQ 2025 »). Preuve : `grep -c "Deux comptes"
  dist/…/cabinet/index.html` = 0. Couvre aussi le F2 contenu « note interne » du cabinet.

## F1
- **Fait** · fiches Reporting, Évaluation, Montage, Conseil stratégique, Transmission : le registre revient en colonne
  avec la ligne 29 pointillée. Montage : levées de fonds et rachat par la direction (opérations que son résumé cite) ;
  Conseil stratégique : les rapprochements (« partenariat » du résumé) ; les trois autres : « les 3 dernières opérations
  publiées, sur 28 ». Les titres disent ce que montre la liste, sans attribuer l'opération à l'expertise. Plus de
  `fiche--seule` : la grille 7/5 comble le vide. Preuve : 4 à 6 lignes de carnet par fiche (grep), capture `reporting-1440`.
  Les numéros 01-03 du périmètre sont retirés (ils se confondaient avec ceux du registre).
- **Fait** · accueil sous le héros : la démarche devient neuf écritures codées à grande échelle (P1-P3 préparation,
  A1-A6 action, codes en mono `--t-xl`, trois colonnes ≥ 768), sans les deux phrases qui redisaient la fiche ;
  « Une lecture » tient en une ligne sous un filet pointillé avec « La démarche complète ». Codes lettrés pour ne pas
  concurrencer les numéros du registre. Preuve : capture `demarche-1440`.
- **Fait** · « Cas racontés » → « Opérations racontées » : chaque cas donne Contexte, Intervention, Issue (données du
  dossier, `aSonFait` conservé), trois colonnes ≥ 1024, repliés sauf le premier sous 768 px, lien vers l'étude de cas.

## F2
- **Fait** · ligne 29 inscrite : l'aplat coïncide avec le cadre (`inset: -1px 0`, texte en retrait de 0,75 rem, bordure
  transparente une fois inscrite : plus de double contour) ; la ligne s'ouvre (padding animé 500 ms) et le statut passe
  à `--t-m` en blanc : geste plus ample sans quitter la ligne (signature « partielle » : la montée plein panneau a été
  retirée par la revue de collection, on ne la remet pas). Preuve : `ligne29-1440/390.png`, `::before` inset mesuré.
- **Fait** · études de cas au téléphone : récits repliés sous 768 px (0 ouvert mesuré à 390), sauts « Le registre : 28
  opérations » / « Les récits : 9 cas » sous le chapô.
- **Fait** · registre des 28 remonté juste après le filtre, numéros à `--t-l`, grille terminée par la ligne 29
  (`LigneSuivante balise="li"` dans `Carnet suivante`) ; filtrable avec les cas. Preuve : `#registre` à y = 488 contre
  `#recits` à 1907 (1440) ; dernier `li` = `suivante--grille`.
- **Fait** · Cession : une colonne large (titres sur une ligne à 1440 et 1280, deux à 1024) ; au téléphone 5 lignes puis
  « Voir les 10 autres » (le script pose le repli, sans script tout reste visible). Preuve : 15 / 5 lignes visibles.
- **Fait** · bande « Pas encore au carnet ? » (< 900 px) : bouton à 20 px du champ, même largeur (17-373 à 390).
- **Fait** · redites : la ligne 27 (JM Stassart) n'est plus dans le registre sous le pli (1 occurrence dans l'accueil) ;
  démarche résumée (phrases de déroulé retirées de l'accueil).
- **Fait en partie** · pages maigres : « etc. » retirés des chapôs (Montage, Conseil, Reporting) ; registre ajouté sur
  les cinq fiches. Livrables, durée et exemple : **non faits**, données `null` au dossier et durée interdite par le cahier ;
  déjà demandés au client (point 7 de `client/a-demander-au-client.md`).
- **Non fait** · signature « partielle » (preuve) : voir la ligne 29 ci-dessus ; la montée plein écran du cahier a été
  retirée à la demande de la revue de collection.

## F3
- **Fait** · « 29 » sous le h1 à 1024-1439 (41/44 px à 1024, 44/57 à 1280 ; 60/64 à 1440).
- **Fait** · « Inscription notée : adresse » ; statut au repos « Ligne libre : elle attend votre e-mail » (ne redit plus
  « 29 Votre opération »).
- **Fait** · promesse de la bande acquisition alignée sur la donnée (« les profils d'entreprises susceptibles de vous
  intéresser »).
- **Fait** · atouts du cabinet en majuscule initiale ; mention de données unique (accueil = fiche) ; « ! » retirés des
  titres du registre (metier.ts).
- **Fait** · numérotation 01… retirée de l'index Expertises.
- **Non faits** · vides sous le titre du Cabinet et sous « Vous reprenez » (recomposition de grille hors budget) ; h1 du
  cahier (choix tenu depuis la révision 2) ; second article à l'accueil (une ligne demandée par le jury) ; bande de pied
  du cabinet en encre (décision de la révision heros, cahier à jour) ; fiches au même gabarit (données absentes).

## Contrôle
- Build OK (`scripts/build-site.mjs gabarits/consultants-gestion-d13`) ; `controle-gabarit` : **0 FAIL, 9 WARN**
  (page-pauvre 6 au lieu de 8, phrases-copiees-accueil 2, lexique-interdit 1 faux positif « provisoire ») ;
  `qa/controle-revision.json`. Aucun débordement horizontal mesuré (scrollWidth = largeur à 1440, 1280, 1024, 390 sur
  l'accueil inscrit, les études de cas et la cession). `apercu.png` recopié (statut de la ligne 29 changé).
