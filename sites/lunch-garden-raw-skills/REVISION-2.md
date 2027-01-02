# Révision 2 · lunch-garden raw-skills (révision ciblée, 02/01/2027)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Rôti d'Orloff (valable au 03/01/2027) et civet de cerf (clos le 13/12/2026) retirés ; retirée aussi la salade chèvre et pommes, même cas, non citée par la revue (`validUntil` 2027-01-03) (`src/data.js`) | grep `dist/.../carte` : 0 « Civet », « Orloff », « chèvre » ; dates lues dans `menu-payload.json` |
| F2-1 | corrigé | IntersectionObserver remplacé par un calcul au défilement : première rubrique de la rangée, la rubrique cliquée (ou visée par l'ancre) reste marquée jusqu'à un défilement molette ou tactile (`src/scripts/mouvement.js`) | Playwright 390/768/861/1024/1440 : 6 clics sur 6 marquent la bonne rubrique (index et arc), 0 marquée en haut de page, défilement en colonnes = première de chaque rangée, 0 erreur JS |
| F2-2 | corrigé | Ligne « Moules, en saison · Avec frites à volonté », sans prix, dans Lunch & Dîner (`src/data.js`) ; frites et saison (au 30/09/2027) d'après `menu-payload.json` | grep `dist/` : 1 occurrence ; capture ciblée des rubriques à 1440 |

F3 non traités (hors périmètre). Build : `pnpm build:site` réussi.
Hypothèse : la salade chèvre et pommes est une suggestion datée ; à rétablir si le restaurant la sert en permanence.
