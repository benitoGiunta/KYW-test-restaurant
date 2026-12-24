# Révision 2 · Terra Law · portfolio

Périmètre : F0, F1, F2 de `REVUE-2.md` (aucun F0). 3 corrigés, 0 refusé, 0 impossible. F3 non traités.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 | corrigé | Circulation routière, droit social, droit des étrangers retirés de `src/data/cabinet.json` (matières), donc de la roue, de l'accueil, de `/matieres/`, de leurs pages, du formulaire et de la méta ; groupe renommé « Assurances » (`site.ts`) ; intro de `/matieres/` réécrite | 27 pages ; grep des trois intitulés dans `dist/terra-law/portfolio/` : seulement la fiche de Loïc Anciaux de Faveaux et `/avocats/` ; roue « 1 / 48 » |
| F2-1 | corrigé | noms courts sur les raccourcis de la scène ; marges réduites de 801 à 1279 px ; consigne sur sa ligne de 801 à 899 px (`base.css`) | une rangée à 834, 900, 1023, 1024, 1280, 1366, 1440, 1536, 1920 ; Précédent/Suivant à 713-764 (1280x720), 729-780 (1366x768), 836-888 (1440x900) ; 0 débordement |
| F2-2 | corrigé | `.scene .scene__consigne-etroit { display: inline }` dans le bloc de la liste à crans (`base.css`) | « Faites glisser jusqu'à votre sujet. » présent à 320, 360, 390 (masqué visuellement), 834, 900, 1023, 1366x1024 tactile |

Contrôle métier après build : aucune ligne ALERTE ; les extraits « §9 » sont l'intitulé publié « Construction : expertise ».
`og.jpg` inchangée : elle ne cite ni les raccourcis ni les matières retirées.

Restes : à 1280x720, 1024x700 et 1366x768, le bas de Précédent/Suivant reste sous le premier écran (position attendue
par la revue pour une seule rangée). Sous 801 px, les quatre raccourcis occupent deux rangées, comme avant.
