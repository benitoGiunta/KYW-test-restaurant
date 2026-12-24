# Révision 2 · CITALEX legacy (révision ciblée F0, F1, F2)

Revue traitée : `REVUE-2.md` (1 F0, 0 F1, 0 F2). Les F3 sont hors périmètre.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| R15 (F0) | corrigé | `src/pages/matieres/[slug].astro` : précision par personne pour « Droit commercial, des sociétés et contrats », conforme à `donnees.json` / `dossier.md` | `dist/` : « Matière préférentielle de Me Dancot (droit des sociétés, droit commercial) et de Me Ledoux (sociétés et personnes morales). » ; les 4 autres lignes sont inchangées ; capture et mesure à 390 et 1440 px : débordement 0, 0 erreur de page, liens `#dancot` / `#ledoux` conservés |

Build : `scripts/q.sh citalex-leg-rev2-build pnpm build:site sites/citalex-avocat-legacy`, exit 0, 21 pages. Seul fichier modifié dans `dist/` : la page de cette matière. Pas de QA complète ni de sloplint à cette passe.

Site publiable au regard de la revue (aucun F0, F1 ou F2 ouvert). Restent les F3 R8 à R10, R12 à R14 et R16 à R19.
