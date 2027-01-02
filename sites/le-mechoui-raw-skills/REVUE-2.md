# Revue raw-skills · Le Méchoui · passe 2

Verdict : **A_CORRIGER** (F0 : 0, F1 : 0, F2 : 2, F3 : 11, dont 7 de la passe 1 non traités)

Les conditions minimales de publication sont remplies (build, 0 erreur console, 0 lien mort, aucun fait faux ni invention trouvés, 0 débordement, 0 violation axe, mention, logo, noindex). Restent deux défauts de mise en page sur des largeurs courantes (768 px, 1366 px), corrigeables en CSS.

Lecture en une ligne de l'idée du site : l'enseigne du logo devient une broche où sont enfilées les pièces des plats composés, sur fond de braise, au service de la commande en ligne.

Preuves : `QA-revue2.md` et ses planches (accueil, carte, 404 brute) ; captures ciblées dans `/tmp/claude-0/s/375797528405/scratchpad/rev2m/` (`d-` 1440x900, `m-` 390x844, `t-` 320x640, `w<largeur>.png`, `plan*.png` ; dossier temporaire) ; mesures dans `.logs/relecteur-rev2*.log`.

## Scores /10
- Design : 7. Héros recalé sur la grille et broche à cheval sur la photo (`d-home-vp`), mais légende cassée à 1366 px.
- Usabilité : 7,5. 4 liens entiers à 320 et 390 px, en-tête mobile non collant ; menu sur deux lignes à 768 px.
- Créativité : 7,5. La broche reste propre à ce restaurant (héros, carte, 404).
- Contenu : 8. Horaires exacts et dits indicatifs, libellés inventés retirés, photo signalée.
- Technique : 9. axe complet 0 violation sur 5 pages x 3 largeurs, 16 liens et ancres 0 mort, CLS 0 (QA), LCP mobile 1,3 s (QA).

## Corrections de REVISION-1.md vérifiées

| id | résultat | preuve |
|---|---|---|
| F1-1 | tenu | « Fermé le mardi, et le mercredi midi », conforme au tableau et au dossier |
| F1-2 | tenu | « Horaires indicatifs » sur infos et dans le pied (`d-infos-vp`, `m-infos-full`) |
| F1-3 | tenu | « Couscous composés », « cinq plats » ; grep « chef/maîtresses » sur accueil, carte, infos : 0 |
| F1-4 | tenu | bord droit du 4e lien : 370/390 et 300/320, 1 rang ; voir F2-A à 768 px |
| F1-5 | tenu à 1440, régression de 1341 à 1421 | `d-home-vp` ; voir F2-B et F3-C |
| F2-1 | tenu | en-tête `relative` à 390 et 320 ; index de carte à top 0, 68 px + barre 68 px |
| F2-2 | tenu | `sizes` 200vw, source 1066 px servie à 390 |
| F2-3 | tenu | « Photo d'illustration » et `data-placeholder` ; droits de l'image toujours à vérifier avant publication réelle |
| F2-4 | tenu | 4 liens sur la 404, atteints au clavier |
| F2-5 | partiel, comme annoncé | 1440 : 6 sur 1 rang ; héros 4+2 (390), 3+3 (320) ; carte 320 : 4+1, 3+1 |
| F2-6 | tenu | 11 `OpeningHoursSpecification` avec la réserve en `description` |
| F2-7 | tenu | axe 0 violation, toutes règles |
| F2-8 | tenu | pointe raccordée à 1440 et 320 (`plan1440.png`, `plan320.png`) |

## Findings

### F2 mineurs
- **F2-A · menu sur deux lignes à 761-~775 px** · `styles/global.css:56-58` et le point de rupture à 760 px. À 768x1024 (tablette portrait) : « La / carte », « Les / avis », « Infos & / accès » (`w768.png`). Correction : `white-space: nowrap` sur `.entete__nav a` avec écart réduit, ou point de rupture mobile porté à 820 px.
- **F2-B · légende du héros cassée de 1341 à 1421 px** · `styles/global.css:116-117` (introduit par la correction F1-5). La colonne à droite de la photo est trop étroite : « Mixed / grill » sur deux lignes, dont à 1366x768 (`w1366.png`). Correction : seuil à 1440 px au lieu de 1340, ou `.broche__nom` plus petit sans retour à la ligne dans cette plage.

### F3 finitions
- **F3-A** · héros sur portable : à 1366x768 le bouton « Commander en ligne » va de y=759 à 810, à 1280x720 de 809 à 860 ; à 1280x720 le nom et le prix du plat sont aussi sous le pli. « Commander » reste dans l'en-tête. Correction : borner titre et écarts par la hauteur (`vh`).
- **F3-B** · tableau des horaires à 320 px : 11 cellules coupées, « h » seul à la ligne (`t-infos-full`) ; 0 à 360, 375, 390. Correction : U+00A0 avant « h » ou `white-space: nowrap`.
- **F3-C** · à 1920 px la photo (plafonnée à 1066 px) laisse environ 700 px à droite, occupés par la seule légende (`w1920.png`).
- **F3-D** · reste de F2-5 : « Kefta, Poulet » seuls sur un 2e rang en héros mobile, « 4+1 » et « 3+1 » sur la carte à 320 px.
- **Passe 1, non traités (7)** : F3-1 (« 4/5 » à côté de « 3,8/5 »), F3-2 (« » » seul à la ligne en citation mobile, « 100 / % » à 320 px), F3-3 (avis réécrits dans `site.ts`), F3-4 (« Kèfta » / « Kefta »), F3-5 (« du couscous aux douceurs »), F3-6 (« Cent pour cent » hors du titre), F3-7 (ligne d'horaires du pied confuse).

## Écarté après vérification
- Violation de contraste et cible 128x20 de la « 404 » du QA : page brute racine, pas la 404 du site (axe 0, aucune cible < 24 px).
- Broches vides au premier écran de la carte à 1440x900 : pièces révélées au défilement ; visibles sans JS et en mouvement réduit (15 sur 15).
- Barre d'action au milieu des captures pleine page : artefact de capture.
- « À emporter » : présent dans `donnees.json` (Takeaway.com).
- Avertissements `audit.mjs` (robots, sitemap) : faux positifs connus sous `base`.

## Ce qui est bien
1. La broche composée à partir des descriptions réelles des plats, y compris en navigation sur la 404.
2. Horaires honnêtes et cohérents (titre, tableau, pied, JSON-LD).
3. Mobile allégé : menu entier, en-tête qui défile, une seule barre d'action.
