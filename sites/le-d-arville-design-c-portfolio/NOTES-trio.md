# Notes approche C (DESIGN.md + web-typography + Modern Web Guidance)

## 1. DESIGN.md (Google, spec alpha)
- Lu : README.md, PHILOSOPHY.md, spec.md (schéma, ordre des sections, motion, composants).
- Décision tirée de PHILOSOPHY : une référence précise plutôt que des adjectifs → « carton de table d'une auberge de campagne wallonne vers 1880, deux encres (noir brun + rouge brique) sur carton crème ». Les don'ts en découlent (pas d'ombre, pas d'arrondi, pas de décor « vieux papier », pas de texte sur photo).
- `scripts/q.sh dmd-lint npx -y @google/design.md lint sites/le-d-arville-design-c-portfolio/DESIGN.md`
  - 1er passage : 0 erreur, 3 avertissements (pas de `primary`, `rule` et `focus` non référencés).
  - Corrigé : `primary` = alias `{colors.brick}`, `focus` supprimé, composant `divider` sur `rule`. 2e passage : 0 erreur, 0 avertissement.
- Export : `scripts/q.sh dmd-export npx -y @google/design.md export --format css-tailwind sites/le-d-arville-design-c-portfolio/DESIGN.md`
  puis `@theme {` → `:root {` (pas de Tailwind dans le site) → `src/styles/tokens.css`, importé par `Base.astro`. Tout le CSS (`global.css`, styles de pages) consomme `--color-*`, `--text-*`, `--leading-*`, `--spacing-*`, `--radius-*`.
  - Limites constatées du CLI : pas de format CSS pur (seulement `@theme` Tailwind v4), les jetons `motion` et `components` ne sont pas exportés, les familles sont sans pile de secours (ajoutée dans `global.css`).

## 2. web-typography
- Méthode « same era » (pairing-strategies.md, ère victorienne) : Old Standard TT (romain fin XIXe) pour titres et noms de plats + Libre Franklin (reprise Franklin Gothic 1902) pour texte, prix et étiquettes. Contraste de structure, même siècle.
- Old Standard jamais sous 1,25 rem (déliés trop fins), pas de gras.
- Corps 17 px / 1,6, mesure 36 rem (~65 car.), chapeau 19 px graisse 300, échelle quarte, prix en chiffres tabulaires.
- Chargement : WOFF2 auto-hébergés, sous-ensemble latin + unicode-range, `font-display: swap`, 2 préchargements, ~120 Ko au total (< 200 Ko).
- Diagnostic final : voir compte rendu.

## 3. Modern Web Guidance (`npx -y modern-web-guidance@latest`, skill-version 2026_12_03-43a3eefc)
- search : « optimize LCP hero image », « responsive navigation menu », « cross-document view transitions », « reduced motion preference », « click to call phone link » (rien de pertinent), « web font loading performance ».
- retrieve : optimize-image-priority, navbar, cross-document-transitions, visually-stable-font-fallbacks, typography, motion, consistent-cross-document-transitions.
- Appliqué :
  - image LCP en `fetchpriority="high"` + `loading="eager"`, une seule par page ; autres en `loading="lazy"` sans `fetchpriority="low"`.
  - navbar : une seule liste `<ul popover="auto">` + bouton `popovertarget`, bascule en ligne mesurée par `ResizeObserver` (pas de point de rupture codé), `aria-current="page"` souligné (pas couleur seule), repli `anchor()` après une valeur fixe, `@starting-style` + `transition-behavior: allow-discrete` sous `prefers-reduced-motion: no-preference`.
  - `@view-transition { navigation: auto }` uniquement sous `no-preference` ; `<link rel="expect" href="#contenu" blocking="render">`.
  - `font-size-adjust: from-font` sur le texte courant ; `text-wrap: balance` sur titres, `pretty` sur paragraphes ; `clamp()` avec max < 2,5 × min.
  - mouvement : pas de `animation-duration: 0.01ms` global, opt-in au mouvement.
