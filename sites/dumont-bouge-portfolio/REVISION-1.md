# Révision 1 · dumont-bouge · portfolio (ciblée F0-F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 404 débordement | corrige | `src/styles/base.css` : `--heure` borné par `clamp(7, var(--heure), 18)` pour le disque de la frise (3 formules) | Playwright tactile : scrollWidth 390/390 et 360/360 sur /404.html |
| F1-2 « dès 3,20 € » | corrige | `src/data/site.ts` : les plats « Portion… » sont exclus du prix d'appel | dist : « dès 18,00 € » x3, plus de 3,20 |
| F1-3 aria-label sur `<p>` | corrige | `src/engine/reveal.ts` : SplitText `aria: 'none'` sur les `<p>` | 0 `p[aria-label]` ; axe accueil 1440 : 0 violation |
| F2-1 phrase d'archivage | corrige | `src/pages/maison.astro` | 0 occurrence dans dist et dans le texte rendu |
| F2-2 double contentinfo | corrige | `src/components/Footer.astro` : `<footer>` du site devient `<section aria-label>` (évite la violation `region`) | 1 seul `<footer>` sur l'accueil ; axe 0 violation (accueil, maison) |
| F2-3 Formule Français | corrige | `src/data/site.ts` (2 occurrences) : « 2 sandwichs ou 2 pistolets », aligné sur la carte client | grep dist : présent, « 2 croissants » absent |
| F2-4 loader long | impossible à valider ici | non touché : mesure mobile bridée demandée par la méthode non faite (passe ciblée, budget) ; MIN 1,1 s / MAX 2,6 s déjà dans le moteur | à remesurer par la revue 2 |
| F2-5 contraste `.t-s.muted` | corrige | `--encre-doux` 0,72 → 0,88 (`tokens.css`, `journee.ts`, ciels clairs) | axe maison 1440 : 0 violation (dont color-contrast) |

F3 non traités (hors périmètre). Rebuild : `scripts/q.sh revision-build pnpm build:site` OK. DESIGN.md inchangé.
Hypothèse : le contraste se mesure par axe sans `runOnly` ; 390 px non remesuré pour F2-5.
