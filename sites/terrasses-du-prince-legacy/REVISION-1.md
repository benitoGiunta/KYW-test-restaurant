# REVISION-1 — terrasses-du-prince / legacy

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `Rows.astro` : classe `row--multi` si le prix contient `|` ou `/` ; `page.css` : sous 40 rem, ligne en pile, prix sous le nom, aligné à gauche, `white-space: normal` | Playwright sur la carte à 360, 390, 412, 768, 1440 : 0 recouvrement nom/prix, scrollWidth = fenêtre ; nom des lignes multi à 312 px (360) au lieu d'environ 80 |
| F2-1 | corrige | même correctif (Rows partagé) | accueil aux 5 largeurs : 0 recouvrement ; nom Orval à 260 px à 360 |
| F2-2 | corrige | `Base.astro` : JSON-LD `Restaurant` (adresse, tél., e-mail, horaires lus dans `site.ts` au format 12:00-14:30) et `og:type/title/description/image` (photos/hero.webp) | grep dans `dist/` : 1 JSON-LD et 1 og:image sur chaque page ; horaires `12:00`/`14:30`/`18:30`/`22:00` ; pas de `servesCuisine` (absent du dossier) |
| F2-3 | corrige | `Footer.astro` : `<footer class="pied">` devient `<section class="pied" aria-label="Coordonnées du restaurant">` (leçon : `<div>` ferait apparaître la violation axe `region`) | un seul `<footer>` par page (compté en DOM et dans `dist/`) ; axe non relancé (ciblé) |
| F2-4 | corrige | `job.astro` : cadre `.fill` remplacé par « Les offres sont publiées sur la page Job du site actuel. » | grep « à compléter » dans `dist/job` : 0 |

Rebuild : `scripts/q.sh revision-build pnpm build:site` passe. Sloplint (genre atmospheric) : 1 FAIL `overflow-x: clip` faux positif (`base.css:2` pose déjà `html, body { overflow-x: clip }`), 1 NOTE préexistante sur menu-fete-a-emporter. DESIGN.md inchangé. Hypothèse : `og:image` en URL absolue construite sur `Astro.site` (KYW_SITE ou domaine Vercel par défaut).
