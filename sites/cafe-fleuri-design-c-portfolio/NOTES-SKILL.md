# Notes skills — site C (trio DESIGN.md + web-typography + Modern Web Guidance)

## DESIGN.md (Google, CLI @google/design.md 0.5.0)
- Lint final : `npx -y @google/design.md@0.5.0 lint DESIGN.md` → **0 erreur, 0 avertissement**, 1 info (13 couleurs, 13 niveaux typo, 5 rayons, 12 espacements, 4 motion, 13 composants).
- Premier lint : 1 avertissement (clé `sm` en double dans `spacing`, scalaire + groupe) → renommé `margin-mobile` / `margin-desktop`.
- La règle `contrast-ratio` a validé toutes les paires fond/texte des composants (≥ 4,5:1), d'où le Miel réservé aux aplats avec encre Feuillage.
- Export : `export --format css-tailwind` → `@theme {…}` converti en `:root {…}` dans `src/styles/tokens.css` (généré). Les jetons `motion` ne sont pas émis par l'export : ajoutés à la main en fin de fichier.
- Les jetons typo `sm.*` (mobile) et de base (bureau) servent de bornes aux `clamp()` de `global.css`.

## web-typography
- Appariement issu de la table « Warm/Friendly » : **Fraunces** (titres, axe SOFT figé à 100) + **Commissioner** (texte).
- Budget < 200 Ko : la requête Fraunces complète (SOFT et opsz variables, italique variable) pesait ~270 Ko → ré-instanciée (SOFT=100, italique statique 400) : total 122 Ko pour 3 WOFF2 latins auto-hébergés.
- Corps 17 px, interlignage 1,65, mesure ≤ 40 rem, titres 1,05–1,2, échelle ~1,5, `text-wrap: balance` sur les titres, chiffres tabulaires pour les prix, piles de repli système.
- Diagnostic rapide : 10/10 visé (body ≥ 16 px, mesure, interlignage, hiérarchie, < 200 Ko, replis, liens distincts, titres équilibrés ; zoom 200 % non testé formellement).

## Modern Web Guidance (search puis retrieve)
Guides consultés : `visually-stable-font-fallbacks`, `navbar`, `motion`, `typography`, `accessibility`, `performance`, `color`.
- `navbar` : une seule liste `<ul popover>` + bouton `popovertarget`, bascule « en ligne » par mesure JS (ResizeObserver, classe `is-wide`, `is-measuring`), `aria-current="page"` non porté par la seule couleur, repli `inset-block-start` avant `anchor()`.
- `motion` : la fleur n'éclot qu'en `prefers-reduced-motion: no-preference` (état final par défaut), aucune durée globale à 0,01 ms, animation de `rotate`/`scale`/`opacity` seulement, menu animé via `@starting-style` + `transition-behavior: allow-discrete` séparé.
- `performance` : préchargement des 2 polices au-dessus de la ligne de flottaison seulement (pas l'italique), `crossorigin`, pas de `fetchpriority` sur les polices.
- `visually-stable-font-fallbacks` : `font-size-adjust: from-font` sur `html`.
- `accessibility` : lien d'évitement vers `<main tabindex="-1">`, focus `:focus-visible` 3 px Framboise + `Highlight` en `forced-colors`, unités `rem` pour les tailles.
