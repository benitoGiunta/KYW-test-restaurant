# ETAT · consultants-gestion-d12 « Roadshow »

## Phase 1 (structure et contenu) : TERMINÉE
- Toutes les pages (15), DESIGN.md, données et voix. Build OK ; controle-gabarit : 0 FAIL, 7 WARN.
- Composants propres : `Rangee.astro` (scroll-snap, glisser, boutons, flèches, index IO, trait), `Portrait.astro` (refait : borne + alt), `data/planches.ts` (textes, découpage des déroulés).
- Vérifié en capture 1440 et 390 : h1, rangée aux planches 01, 05, 08 R-Medic (index synchronisé), 0 erreur console.

## WARN justifiés
- page-pauvre (6) : fiches peu documentées (évaluation, montage, reporting, conseil stratégique, transmission familiale) et acquisition ; le cahier les veut courtes, sans remplissage (acquisition : revérifier le compte).
- contraste /contact/ (bureaux) : faux positif probable, planches claires vérifiées en capture et par style calculé.

## Phase 2 (signature, art direction, mouvement) : TERMINÉE (24/12/2026)
- Détail des choix : DESIGN.md § Phase 2. Fichiers : `components/Rangee.astro` (script réécrit : accroche centrée, planche active par position d'accroche, curseur d'index, focus, flèches), `components/Entrees.astro` (nouveau), `pages/index.astro` (planches d'étape + jauge, planche roadshow, `data-entree`, équipe en `ul`), `styles/base.css` (bloc « Phase 2 » en fin de fichier).
- Preuves (capture ciblée, port 5502) : 0 % actif 01 ; 50 % actif 05 centrée (écart 0 px) ; 100 % actif 08 R-Medic centrée, à 1440 et 390 ; h1 98 px à 1440 sans débord (408/408), 34 px à 390 ; 0 erreur console ; débord horizontal 0 ; 11/11 entrées posées après défilement et après la touche Fin ; clavier → → = planche 03 ; reduced motion : planches en grille.
- `controle-gabarit` sur /, /etudes-de-cas/, /expertises/levee-de-fonds/, /cabinet/ : 0 FAIL, 0 WARN.

## Phase 2b (pages intérieures) : TERMINÉE (24/12/2026)
- `components/TeteCollection.astro` (nouveau) : tête de toutes les pages intérieures = titre à gauche (7/12), planche « index » à droite (variante de la planche d'étape : numéro, route une colonne par élément de la collection, page courante en aplat foncé, écart entre familles, liens). /expertises (08, deux familles), /expertises/[id] (rang sur 08, liste des huit avec `aria-current`), /etudes-de-cas (09, planche foncée, liens vers les cas et le registre), /cabinet (2009 Fondation, route des 11 consultants, fiche signalétique déplacée dans la planche), /contact (07 bureaux, planche foncée, Appeler), /proposition (03 planches à remplir).
- /expertises/[id] : planches du déroulé en `planche--etape planche--fiche` (route du déroulé propre, plus basses qu'à l'accueil ; Roadshow en accent sur la fiche levée). /proposition : chaque planche du formulaire porte une route de trois colonnes (script). /cabinet : méthode en cinq planches d'étape côte à côte (fin du 3 + 2). 404 : planche « 00 » à route vide + une phrase. Numérotation globale 01-08 sur /expertises. `Entrees` (data-entree) posé sur fiches, cabinet, contact.
- Premier bloc (px, 1440 / 390) : accueil 824 / 884 ; /expertises 571 / 854 ; fiches 571-579 / 868-1035 ; /etudes-de-cas 571 / 697 ; /cabinet 564 / 1102 ; /contact 554 / 676 ; /proposition 488 / 582 ; 404 717 / 543. h1 plus grand texte vérifié à 1440, 1024, 390 sur 7 pages (planche__num des têtes et fiches ramené à 3,5 rem max). Débord 0, 0 erreur console.
- Mots visibles : / 453 ; /expertises 411 ; cession 537 ; levée 394 ; acquisition 333 ; transmission familiale 259 ; conseil financier stratégique 221 ; évaluation 213 ; montage 210 ; reporting 202 ; /etudes-de-cas 1527 ; /cabinet 1454 ; /contact 223 ; /proposition 244 ; 404 ~50.
- `controle-gabarit` complet : 0 FAIL, 5 WARN (page-pauvre des cinq fiches peu documentées, voulues courtes par le cahier ; aucune matière non employée dans exemples.json ni faq) ; le WARN contraste de /contact a disparu.

## Phase 3 (QA), essai 1/2, build : TERMINÉE (24/12/2026)
- Rebuild, capture-gabarit (qa/captures), controle-gabarit (qa/controle-build.json) : 0 FAIL, 5 WARN (page-pauvre, justifiés dans RAPPORT.md).
- Écrits : FICHE.md, RAPPORT.md, apercu.png. README.md hérité du socle supprimé, description de package.json remplacée.
- Rien de commité.

## Pièges
- `capture`/scripts : index par `[data-aller="n"]` (0 = planche 01).
- Les champs du formulaire V2 sont regroupés en trois planches par script (`/proposition`), sans toucher `Formulaire.astro`.
- Serveur utilisé : port 4612 (arrêté) ; phases 2 et 2b : port 5502 (arrêté).
- Phase 2b non commitée (avec la phase 2) : fichiers modifiés = pages/*.astro, styles/base.css (bloc « Phase 2b » en fin), components/TeteCollection.astro, DESIGN.md, ETAT.md.
- Une planche « active » ne dépend que de la classe `est-active` posée par Rangee.astro : sans JS, ni bandeau ni curseur (repli : soulignement de `aria-current`).
- Ne pas agrandir de numéro au-delà du h1 (consigne du cahier) ; la jauge reste à colonnes égales (pas de graphique).
