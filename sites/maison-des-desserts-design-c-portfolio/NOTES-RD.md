# NOTES R&D — site C (trio Google DESIGN.md + web-typography + Modern Web Guidance)

- Début : 22/12/2026 18:57:49 UTC · Fin : 22/12/2026 19:08 UTC (horloge `date`).
- Pages : 4 (accueil, carte, maison, infos pratiques). Build `pnpm build:site sites/maison-des-desserts-design-c-portfolio` sans erreur ni avertissement → `dist/maison-des-desserts-design-c/portfolio/`.
- Direction visuelle en une phrase : la carte imprimée du comptoir et l'étiquette de boîte à gâteaux d'une vieille pâtisserie namuroise : papier crème, encre anthracite des murs rayés du salon, vert bouteille de l'enseigne, doré du ruban réservé à la seule bande sombre.

## Skills lues et appliquées (fichiers lus)

### 1. Google DESIGN.md (spec alpha, CLI @google/design.md 0.5.0)
Lus : `~/.claude/skills/design-md-spec/docs/spec.md` (schéma, sections, composants, noms recommandés, contenus inconnus), `PHILOSOPHY.md` (début : « la prose est le design », référence précise plutôt qu'adjectifs, contraintes négatives), `examples/paws-and-paths/DESIGN.md` (début).
- `DESIGN.md` écrit dans ce dossier : front matter YAML (12 couleurs, 9 styles typo en rem, 3 rayons, 11 espacements, 3 jetons de mouvement, 11 composants) + 10 sections dans l'ordre de la spec, prose en français.
- **Lint** (`npx -y @google/design.md@0.5.0 lint DESIGN.md`) : 1er passage 0 erreur, 2 avertissements `orphaned-tokens` (`colors.rule`, `colors.focus`) → ajout des composants `divider` et `focus-ring` → **0 erreur, 0 avertissement, 1 info** (token-summary). Aucun avertissement de contraste sur les paires composant (doré sur mur sombre accepté).
- **Export** : `npx -y @google/design.md@0.5.0 export DESIGN.md --format css-vars` → `src/styles/tokens.css` (importé par `src/layouts/Base.astro`). Couleurs, espacements, rayons du site viennent de là.
- Décisions provoquées : formuler la direction comme un objet précis (PHILOSOPHY) plutôt que « élégant, chaleureux » ; règles négatives écrites avant le code (doré interdit sur papier, une seule bande sombre par page, pas de faux avis/formulaire) et tenues dans les pages ; le linter m'a obligé à rattacher chaque jeton à un composant (anneau de focus défini comme composant).

### 2. web-typography (wondelai)
Lus : `SKILL.md` en entier, `references/pairing-strategies.md` (contrastes, paires éprouvées, piège « trop semblables »), grep ciblé de `references/css-implementation.md` (font-display, preload, tabular-nums, size-adjust).
- Deux métiers distincts : **Libre Caslon Display** (« type for a moment », titres ≥ 1,5 rem seulement : déliés trop fins en petit) + **Source Sans 3** (« type to live with », grand œil, chiffres tabulaires) : contraste de structure serif/sans.
- Corps 17 px, interlignage 1,6, mesure ≤ 65ch, échelle ~1,33–1,5 (1,0625 → 1,5 → 2 → 3 → 4,5 rem) en `clamp()`.
- Prix en `font-variant-numeric: tabular-nums lining-nums` (« 8,60 € » et « 18,20 € » alignés) — décision directement issue de la skill (« strong tabular figures »).
- Chargement : WOFF2 auto-hébergés, sous-ensemble latin (`unicode-range`), `font-display: swap`, 2 fichiers critiques préchargés, 69 Ko au total (< 200 Ko), repli Georgia/sans système. Score diagnostic rapide estimé 10/10 (zoom 200 % non testé à la main : seulement absence de hauteurs fixes et de débordement horizontal à 390 px).

### 3. Modern Web Guidance 1.0.5
Recherches (`search`) : « prioritize LCP hero image », « responsive navigation menu mobile », « cross-document view transitions », « reduced motion preference », « web font loading performance ».
Guides récupérés (`retrieve`) et appliqués :
- `optimize-image-priority` : `fetchpriority="high"` + `loading="eager"` sur la seule image héros, jamais `lazy` dessus, `lazy` seul pour le reste, pas de `fetchpriority="auto"`. LCP mesuré en local : IMG (héros).
- `navigation-drawer` : tiroir mobile en `<dialog>` modal + `scroll-snap` (balayage natif), voile lié au défilement sous `@supports (animation-timeline: scroll())` avec `@property`, `IntersectionObserver` comme source d'état, Échap interceptée pour l'animation de sortie, `autofocus` sur Fermer, replis JS pour `scroll-initial-target` et `animation-timeline`. Vérifié : ouverture, `aria-expanded`, focus sur Fermer, fermeture par Échap.
- `cross-document-transitions` : `@view-transition { navigation: auto }` uniquement sous `prefers-reduced-motion: no-preference`.
- `motion` : mouvement accordé par `no-preference` plutôt que coupé globalement ; pas de `animation-duration: 0.01ms` global.
- `typography` : `rem` pour les tailles, interlignages sans unité, `text-wrap: balance` sur les titres et `pretty` sur les paragraphes (pas sur `*`), pas de hauteur fixe sur les éléments à texte.
- `visually-stable-font-fallbacks` : `font-size-adjust: from-font` sur le corps.
- `accessibility` récupéré (588 lignes), parcouru seulement en surface : lien d'évitement, `:focus-visible`, `aria-current`, `caption` de tableau, `th scope="row"` appliqués de mémoire de pratique, pas ligne à ligne.

## Alertes
- L'export `css-vars` v0.5.0 n'émet **que** couleurs, espacements et rayons : ni typographie, ni mouvement, ni composants. Ces valeurs sont recopiées à la main de DESIGN.md dans `src/styles/base.css` (signalé en tête du fichier) : risque de dérive si DESIGN.md change.
- Les valeurs typographiques de DESIGN.md sont des maxima de bureau ; le site les rend fluides (`clamp`). La spec n'a pas d'expression native du fluide.
- Dates de l'histoire contradictoires (1946 / 1974 à confirmer / 1987 / 1993) : présentées source par source sur la page « La maison », sans trancher.
- Prix absents dans la source (pâtisseries du comptoir, chocolat chaud viennois, galette des rois, biétrumés) : affichés « prix à confirmer ». Stationnement/transports : « à confirmer ».
- Pas de réservation en ligne : téléphone, e-mail, boutique en ligne existante uniquement.
- Le serveur d'aperçu doit servir `dist/` (pas `dist/maison-des-desserts-design-c`) : la base du site est `/maison-des-desserts-design-c/portfolio/`. URL utilisée : `http://127.0.0.1:4403/maison-des-desserts-design-c/portfolio/`.
- Playwright du dépôt attend `chromium_headless_shell-1248` absent ; contourné par `executablePath` vers `/opt/pw-browsers/chromium_headless_shell-1243/…` (aucune installation).
- Photos 16–18 (probables banques d'images) non utilisées ; pas de vraie photo de chocolats : la vignette « Chocolaterie » montre un entremets au chocolat (légende honnête).
