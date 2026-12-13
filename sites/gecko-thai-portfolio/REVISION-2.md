# Révision 2 · Gecko Thai Kitchen · portfolio

Revue traitée : REVUE-2.md (F0 : 0, F1 : 1, F2 : 0). Les F3 n'étaient pas demandés et restent ouverts.

| id | décision | changement | preuve |
|---|---|---|---|
| F1-1 grille `.bento` débordante 1000-1300 px | corrige | `src/styles/base.css` : colonnes `minmax(0, 1fr)` (3 puis 2 colonnes) ; `.bento__carte` en `container-type: inline-size`, `min-width: 0`, `overflow-wrap: anywhere` ; `.bento__prix` en `min(var(--t-xl), 16cqi)` | Playwright, accueil (6 cartes) et `/carte/` (45 cartes) à 1920/1440/1280/1024/768/390 : 0 carte hors fenêtre, 0 texte dépassant sa carte, `scrollWidth` = largeur de fenêtre. Capture 1024 de `/carte/` : cartes n° 24, 220, 222, 224, 225 entières, prix « 15,50 € » complet (police 41 px) |

Rebuild : `pnpm build:site sites/gecko-thai-portfolio` passe (6 pages, `dist/gecko-thai/portfolio/`). Serveur de mesure arrêté. DESIGN.md inchangé (même direction artistique).

Restent (F3, non demandés) : contraste transitoire de la boîte « cinq couches », soupes répétées, apostrophes droites / « boeuf », deux `<title>` SVG.

Publiable : oui (F0 et F1 à zéro).
