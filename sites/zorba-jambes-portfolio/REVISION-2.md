# Révision 2 · Le Zorba (Jambes) · portfolio

Base : REVUE-2.md. Liste traitée : F0 (aucun), F1-2, F2 (aucun). Les F3 sont hors liste ciblée.

| id | décision | changé | preuve |
|---|---|---|---|
| F1-2 prix coupés | corrigé | `src/styles/base.css` : `.plat__prix { flex: 0 0 auto; white-space: nowrap }` ; nouvelle `.plat__prix--long` (retour à la ligne autorisé, `max-width: 48%`, aligné à droite) ; `carte.astro:36` et `index.astro:108` posent la classe si le prix contient des lettres | Playwright, 4 largeurs (1440, 390, 360, 320), accueil et carte : 0 pastille numérique de plus de 1,6 ligne (avant : 25 / 50 / 68) ; `scrollWidth` = fenêtre partout ; capture `zj-p2r-prix-390.png` : « 6,00 € enfant, 9,00 € adulte » entier, prix courts sur une ligne ; `zj-p2r-prix-1440.png` |
| F3-1, F3-2, F3-3, F3-4, F3-5, F3-8 | non traité | hors liste ciblée (F0 à F2) | à voir à la revue suivante |

Rebuild : `pnpm build:site sites/zorba-jambes-portfolio` passé, `pnpm index` relancé. DESIGN.md inchangé.
Hypothèse : le prix long s'affiche sur 4 lignes dans la pastille (2 plats) ; lisible, accepté.
