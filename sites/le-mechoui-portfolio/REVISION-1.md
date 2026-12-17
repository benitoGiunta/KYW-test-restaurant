# REVISION-1 — Le Méchoui (portfolio), passe 1, révision ciblée

| id | décision | changé (fichier) | vérification |
|---|---|---|---|
| F1-1 | corrigé | `styles/base.css` : sous 360 px, nav basse sans gap, padding 0,55 em, police 0,9 rem | dernier lien finit à 296 px sur 320 (5 pages), 0 débordement à 320/390/1440 |
| F2-1 | corrigé | `components/Footer.astro` : `<footer>` devenu `<section aria-label="Coordonnées">` (kyw-footer reste seul contentinfo) | axe : 0 `landmark-no-duplicate-contentinfo`, 0 `region` |
| F2-2 | corrigé | `components/Marquee.astro` : `role="region"` (aria-label existant) | axe `region` : 0 sur 5 pages x 3 largeurs |
| F2-3 | corrigé | `styles/base.css` : slogan mobile `clamp(1.5rem, 7vw, 2rem)` (24 px mini) | axe `color-contrast` : 0 à 320, 390, 1440 |
| F2-4 | corrigé | U+00A0 avant `% € : ; ! ?` et dans les « » (`site.ts`, pages, Marquee) ; code (ternaires) épargné | grep : seul du code TS garde des espaces |
| F2-5 | corrigé | `commander.astro` et `histoire.astro` (notes retirées), `index.astro` (« Horaires à confirmer ») | grep « Fermé » tous / « à fournir » : 0 dans dist |
| F2-6 | corrigé | bandeau : « Couscous, tajines, grillades » (`Marquee.astro`, `motion/setup.ts`) ; commander : « à confirmer » seul | 2 occurrences sur l'accueil (Pratique + pied) |
| F2-7 | corrigé | `carte.astro` : « Carte de Le Méchoui à Namur… » | grep dist |
| F2-8 | non traité | faits manquants, rien à inventer ; note d'histoire retirée (F2-5) ; fusion de page = choix de contenu pour la passe suivante | |
| F3-3 | corrigé en passant | `commander.astro` : « Commander en ligne » | |

Build OK (`scripts/q.sh revision-build pnpm build:site sites/le-mechoui-portfolio`). Axe (3 largeurs x 5 pages, règles contentinfo/region/color-contrast/main) : 0 violation. Hypothèse : serveur de contrôle `python3 -m http.server` (pas de scripts/serve.mjs), arrêté par kill du PID.
