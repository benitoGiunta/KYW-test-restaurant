# NOTES — trio (site C) · début 18:57, fin 19:09 (22/12/2026)

## 1. Google DESIGN.md (@google/design.md 0.5.0)
- `DESIGN.md` écrit d'après docs/spec.md (front matter YAML + 10 sections dans l'ordre) : « Ardoise et vermillon ».
- Lint 1 : 0 erreur, 3 avertissements `orphaned-tokens` (neutral, surface-sunken, focus) → ajout des composants `page`, `footer-band`, `focus-ring`.
- Lint 2 : **0 erreur, 0 avertissement** (16 couleurs, 9 niveaux typo, 4 arrondis, 10 espacements, 4 motion, 14 composants). Le contrôle de contraste des composants a validé « texte ardoise sur vermillon » (le blanc sur vermillon est proscrit dans Do's and Don'ts).
- `export --format css-vars` → `src/styles/tokens.css` (couleurs, espacements, arrondis), importé en premier dans le layout. L'export 0.5.0 n'émet ni typographie ni motion : ces jetons sont recopiés à la main dans `global.css` (`--fs-*`, `--dur-*`, `--ease-*`).

## 2. web-typography
- Deux contextes : « type for a moment » = **Shippori Mincho 600** (mincho japonais, attaque de pinceau dans le latin) ; « type to live with » = **IBM Plex Sans 400/500/600** (humaniste, grand œil, chiffres tabulaires `tnum lnum` pour la colonne des prix). Contraste de structure (serif/sans) et d'époque.
- Échelle ratio ≈ 1,5 (24 → 36 → 56 → 88 px), corps 17 px, chapô 20 px, interlignage 1,6 texte / 1,02–1,25 titres, mesure ≤ 64ch, `text-wrap: balance` titres / `pretty` paragraphes.
- Chargement : Google Fonts `display=swap`, 4 fichiers latins seulement (vérifié : Plex 400/500/600 + Mincho 600), preconnect, replis système déclarés.
- Diagnostic rapide : 10/10 (corps ≥ 16 px, mesure < 75ch, interlignage ≥ 1,4, hiérarchie nette, < 200 Ko de polices, replis, zoom : max clamp ≤ 2,5 × min, pas d'orphelins, liens soulignés).

## 3. Modern Web Guidance (search → retrieve)
Guides récupérés et appliqués :
- `optimize-image-priority` : photo héro (nigiri) en `fetchpriority="high"` + `loading="eager"`, toutes les autres en `loading="lazy"` sans `fetchpriority="low"`. LCP mesuré = cette image AVIF (196 ms en local).
- `navbar` : une seule `<nav>`, liste en `popover="auto"` repliée tant que la rangée ne tient pas (mesure `scrollWidth`/`clientWidth` + ResizeObserver, classe `is-wide`, `is-measuring`), `anchor()` avec repli `inset-block-start` fixe, polyfill popover chargé seulement si `HTMLElement.prototype.popover` absent, `aria-current="page"` + soulignement (pas la couleur seule).
- `cross-document-transitions` : `@view-transition { navigation: auto }` dans `prefers-reduced-motion: no-preference`, fondu sortant 180 ms / entrant 280 ms.
- `motion` + `scroll-entry-exit-effects` : révélation des photos par `animation-timeline: view()` sous `@supports` et `no-preference` ; état final visible sans animation ; seulement `opacity`/`translate`.
- `visually-stable-font-fallbacks` : `font-size-adjust: from-font` (texte) et `cap-height from-font` (titres).
- `typography` : `rem` partout, line-height sans unité, `clamp()` avec max ≤ 2,5 × min.
Recherches sans guide retenu : « telephone link call to action », « accessible skip link focus » (guide `accessibility` survolé, lien d'évitement classique).

## Vérifs
- Build OK (5 pages), captures 1440/390 de chaque page, aucun débordement horizontal, menu popover OK à 390, premier Tab = lien d'évitement, `noindex` + pied KYW présents.
