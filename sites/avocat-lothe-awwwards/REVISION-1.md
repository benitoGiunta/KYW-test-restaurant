# Révision 1 · Pierre Lothe, awwwards (23-24/12/2026)

Corrigés : 9 (F0 : 3, F1 : 2, F2 : 4). Refusés : 0. Impossibles : 0. F3 hors périmètre.

Preuves communes : build `pnpm build:site` (exit 0) ; grep du texte de `dist/avocat-lothe/awwwards/**/*.html` ; Playwright à 360, 390 et 1440 px sur accueil, matières, cabinet, honoraires (scrollWidth égal à la fenêtre, 0 erreur de page).

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 photo avec un tiers | corrigé | figure remplacée par le portrait 03 en petit (10 rem) ; `lothe-audience.png` supprimé (index.astro) | 0 occurrence de `lothe-audience` ; capture accueil |
| F0-2 crédit inventé | corrigé | « Photos reprises du site du cabinet » (Base.astro, mentions.astro) | 0 « Photos : Pierre » |
| F0-3 « sur rendez-vous » | corrigé | meta description réécrite (index.astro) | 0 occurrence |
| F1-1 rotation sans pause | corrigé | bouton « Mettre en pause / Reprendre le défilement » sous le filet, absent sans motion (index.astro, role.ts, DESIGN.md) | 44 px de haut ; Entrée au clavier : titre fixe pendant 7 s ; clic : reprise |
| F1-2 pièces du BAJ | corrigé | formulation de `aide.txt` (deux coquilles corrigées), introduite par « Pièces indiquées par le cabinet (à vérifier auprès du BAJ) » (site.ts, honoraires.astro) | « CPAS et de l’ONEM » et « personnes majeures » présents |
| F2-1 rôle SAJ / SPJ | corrigé | deux entrées distinctes ; chapeau « juridictions et services » (site.ts, index.astro) | 0 « le SAJ et SPJ » ; « SAJ et SPJ » ne reste que dans la liste des lieux sans article |
| F2-2 « lieux » | corrigé | « Six matières, avec leurs lieux et leurs étapes. » (matieres.astro) | capture matières |
| F2-3 voix de la page Cabinet | corrigé | première personne partout, phrase du stage refaite (cabinet.astro) | capture cabinet ; 0 « Il se définit » |
| F2-4 faux boutons | corrigé | liste à puces sans cadre (matieres.astro) | CSS : bordure retirée |

Hypothèse : le portrait 03 est conservé à 10 rem (l'index photo demande de ne pas l'agrandir).
