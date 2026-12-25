# Révision 1 · portfolio · Lydie Potelle

6 findings F1/F2 corrigés, 0 refusé, 0 impossible. F3 (R7 à R10) hors de la liste demandée, non traités.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| R1 (F1) | corrigé | `src/engine/index.ts` : le saut à l'ancre est rejoué après `document.fonts.ready` (50 ms puis 450 ms), sauf si la personne a défilé ou changé de page | Playwright à 360, 390, 768, 1440, depuis l'accueil, depuis À propos et en accès direct : 16 cas, titre sous l'en-tête à chaque fois, même position qu'en accès direct |
| R2 (F2) | corrigé | `src/data/site.ts` : « pour aider mes clients » | build, source unique du texte |
| R3 (F2) | corrigé | `src/data/site.ts` : assurance incendie sortie des « types de responsabilité civile » | idem |
| R4 (F2) | corrigé | `src/data/site.ts` : fin de phrase sur le consentement retirée ; `donnees.json` (`a_verifier`) complété | grep « consentement » dans `dist/` |
| R5 (F2) | corrigé | `src/pages/a-propos.astro` : « Inscrite au barreau depuis 2020 » ; la présentation de l'accueil (mots du cabinet) est gardée | grep dans `dist/` |
| R6 (F2) | corrigé | `Header.astro` : « Accueil » ; `404.astro` : « Revenir à l'accueil » | menu mobile « Accueil », `scrollWidth` 390 |

Build vert, contrôle métier sans ALERTE (les lignes « §9 » sont des intitulés de diplômes et des expertises médicales). Image OG inchangée (portrait recadré, sans texte modifié).
