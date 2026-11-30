# REVISION-1 · pizzeria-de-boninne · legacy

Révision ciblée de REVUE-1 (F1-1, F1-2, F2-1 à F2-5). Bilan : 7 corrigés, 0 refusé, 0 impossible. Rebuild OK (`scripts/q.sh revision-build`).

| Finding | Décision | Changement | Vérification |
|---|---|---|---|
| F1-1 hero trop haut | corrigé | `page.css` : h1 `max-width: 16ch`, `clamp(3.5rem, min(8vw, 11svh), 10.5rem)` ; index compact sous 820 px de haut | Playwright, bas des boutons : 615 px à 1280x720, 813 à 1440x900, 903 à 1920x1080 (au-dessus du pli) ; capture 1440 : titre sur 3 lignes |
| F1-2 « dès 0,00 € » | corrigé | `site.ts` : prix nuls exclus du minimum | dist : « dès 1,50 € » ; 9 rubriques lues, aucun 0,00 |
| F2-1 bouton débordant à 320 px | corrigé | `page.css` : `.btn max-width: 100%`, padding réduit sous 26 rem (nowrap gardé, exigé par sloplint 49a) | bord droit max des boutons 304 px à 320, 344 à 360 ; scrollWidth = largeur |
| F2-2 JSON-LD | corrigé | `Base.astro` : `Restaurant` (adresse, tél., mar-sam 12-14 / 18-22, sans note) | `grep -c ld+json` = 1 |
| F2-3 « Depuis 12 ans » | corrigé | `site.ts`, `Histoire.astro` : « À Boninne depuis plus de dix ans » | grep dist |
| F2-4 numéros 01/02/03 | corrigé | `Histoire.astro` : chiffres retirés | `valeurs__n` = 0 dans dist |
| F2-5 logo illisible | corrigé | `Nav.astro` : nom en texte à côté du logo ; masqué visuellement (accessible) sous 75 rem pour garder la nav sur une ligne | capture 1440 ; sloplint 0 FAIL |

Hypothèse : nom en texte plutôt que logo agrandi (barre de 72 px conservée). sloplint final : 0 FAIL, 1 REFLEX (88 px entre sections, hors revue). DESIGN.md inchangé.
