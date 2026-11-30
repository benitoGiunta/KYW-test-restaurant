# REVISION-2 · oh-la-vache · portfolio

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1b bandeau faux le week-end | corrigé | `src/components/Marquee.astro` : « Ouvert 7j/7 dès 11:00 » (plus d'heure de fin) | texte du bandeau mesuré sur dist (1440 et 390) |
| F2-1 axe contraste « Grill » | corrigé | `src/styles/base.css` : couleur pleine #c4604a, opacité 1 | axe-core 1440 et 390 : 0 violation sur l'accueil |
| F2-2 typographie FR | corrigé | `src/data/site.ts` (valeurs JSON), pages `.astro`, `src/motion/setup.ts` : U+2019 et U+00A0 avant `! ? : ;` | texte visible de l'accueil : 0 espace simple avant ponctuation ; apostrophes droites 2 → 0 après le dernier rebuild (setup.ts) |

Hors liste, non traités (F3) : poids des 3 webp, finitions hero/pied, pictos, LCP/CLS. Build : OK (6 pages), scrollWidth = fenêtre à 1440 et 390.
Hypothèse : espaces insécables posés seulement dans les chaînes de contenu, pas dans le code.
