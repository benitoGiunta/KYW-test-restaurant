# R&D design lot 2 — Tariki, site C (trio DESIGN.md + web-typography + Modern Web Guidance)

## Skills utilisées
1. **Google DESIGN.md** (google-labs-code/design.md, 326ec86) : lu `docs/spec.md` et `README.md`. Écrit `DESIGN.md` (front matter YAML : 15 couleurs, 11 niveaux typo, rayons, espacements, 4 tokens de mouvement, 15 composants ; 10 sections dans l'ordre canonique).
   - Lint : `scripts/q.sh dmd-lint npx -y @google/design.md lint sites/tariki-design-c-portfolio/DESIGN.md` → **0 erreur, 0 avertissement, 1 info** (token-summary) dès le premier passage (aucune paire de composant sous AA, aucun token orphelin).
   - Export : `npx @google/design.md export --format css-tailwind DESIGN.md`, enveloppé par `tokens.sh` (lint puis export, `@theme {` renommé en `:root {`) → `src/styles/tokens.css`, importé en tête de `global.css` : toutes les couleurs, tailles, interlignages, graisses, rayons et espacements du site viennent de ce fichier.
2. **web-typography** (wondelai/skills, a060189) : invoquée (outil Skill) + lu `references/pairing-strategies.md`, `css-implementation.md`, `responsive-typography.md`.
3. **Modern Web Guidance** (GoogleChrome, f86bda7) : SKILL.md lu ; `search` (via `scripts/q.sh mwg-c-*`) : « optimize LCP hero image », « cross-document view transitions », « scroll-driven reveal animation », « reduced motion preference », « web font loading performance », « accessible navigation menu mobile », « skip link focus visible », « reveal elements entering viewport », « responsive images srcset » ; `retrieve` : optimize-image-priority, cross-document-transitions, motion, visually-stable-font-fallbacks, navbar, accessibility, typography, color, scroll-entry-exit-effects.

## Direction visuelle
Un « carnet de route » : papier crème, encre charbon et ocre tirés du logo, une seule « nuit de braises » par page, et l'itinéraire Syrie → Namur comme fil graphique.

## 3 apports concrets
- **DESIGN.md** : un contrat de tokens unique, validé par le lint (contraste AA des paires composant vérifié), exporté en variables CSS ; règles de voix et « Do/Don't » (ocre jamais en texte sur papier → token `ochre-ink` 6,7:1, une seule bande nuit par page) appliquées telles quelles.
- **web-typography** : appariement à contraste structurel Fraunces (serif optique, axe `opsz` 24→144, cousin du lettrage du logo) + Commissioner (sans humaniste) + Aref Ruqaa sous-ensemblé aux 4 glyphes de طريقي (6 Ko) ; polices auto-hébergées WOFF2, 153 Ko au total (< 200 Ko, axes réduits au lieu des 313 Ko initiaux), 2 préchargements seulement, échelle quarte en `clamp()` rem, mesure 38rem, chiffres tabulaires pour prix et horaires.
- **Modern Web Guidance** : image LCP `<picture>` AVIF/WebP + `fetchpriority="high"` sans lazy (LCP mesuré : l'image, ~100 ms en local) ; navigation en popover natif ancré (`popovertarget`, `anchor()` avec repli) qui passe en ligne par mesure `ResizeObserver` (pas de point de rupture figé), `aria-current` + soulignement ; transitions inter-pages `@view-transition` et apparitions `animation-timeline: view()` sous `@supports` + `prefers-reduced-motion: no-preference` (amélioration progressive, sans repli JS) ; `font-size-adjust: from-font` ; lien d'évitement, `:focus-visible` 3 px, cibles ≥ 24 px, `text-wrap: balance/pretty`.

## Pages
Accueil, La carte, Notre chemin, Infos pratiques (+ réservation). Vérifiées en 1440 et 390 (pas de débordement horizontal, menu mobile testé, focus clavier visible).

## Alertes
- L'export `css-tailwind` ne sort **ni** les tokens `motion`, **ni** `fontFeature`/`fontVariation`, **ni** `components` : ces valeurs sont reprises à la main dans le CSS (durées, `opsz`, `tnum`). Il émet un bloc Tailwind `@theme` (renommé en `:root` par `tokens.sh`).
- Le lint n'a remonté aucun avertissement de contraste : il ne contrôle que les paires `backgroundColor`/`textColor` déclarées dans `components` (j'en ai déclaré une par usage réel).
- Logo fourni : PNG à fond **transparent** (lettrage noir), illisible sur fond sombre → posé uniquement sur papier ; version rognée `src/assets/04-logo-rogne.png` (403×373, résolution faible pour le 2x).
- `03-arcades.jpg` légendée « Illustration : ce n'est pas le restaurant » ; `02-feu-de-camp.jpg` (banque probable) utilisée sans légende de lieu.
- Prix du soir : version /la-carte, mention « à confirmer » ; « Le début du voyage » (18 €/pers.) marqué « à confirmer ». Accès/stationnement : « à confirmer ».
- Les données viennent directement de `data/restaurants/tariki/donnees.json` (import en lecture au build), apostrophes converties en ’ à l'affichage.
- L'état « ouvert en ce moment » est calculé côté client (heure de Bruxelles) à partir des horaires rendus.
- Chromium : la version de Playwright du dépôt attend `chromium_headless_shell-1248`, absent ; captures faites avec `executablePath` pointant sur `/opt/pw-browsers/chromium_headless_shell-1243`.

## Durée
≈ 12 minutes (horloge murale de l'agent).
