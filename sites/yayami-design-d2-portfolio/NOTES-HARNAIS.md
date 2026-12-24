# Notes de harnais — Yayami D2 (harnais D + D2)

Pages : accueil, carte, menus & boxes, le comptoir (esprit), infos pratiques.
Direction : « Horizon laqué » — un comptoir noir verni, une ligne d'horizon au cheveu où les objets se posent, la règle des 24 heures comme signature, un seul trait vermillon repris du logo.
Objet directeur : `23-nigiri-saumon-noir.jpg`.

## Étapes suivies
- A. Refero (sans MCP : méthodologie + `references/anti-ai-slop.md`) → choix du sombre justifié par les photos sur fond noir miroir et le logo blanc/rouge. canvas-design (@719bc4d) : `da/philosophie.md` (mouvement « Horizon laqué », 5 §) + `da/affiche-concept.jpg` (PIL : nigiri sur l'horizon, règle des heures 12–14 / 18–22, logo, adresse → non interchangeable).
- B. color-expert (@5bf7c77) : k-means OKLab sur 7 photos + passe de saillance + rouge du logo ; 3 approches (laque+vermillon / laque+saumon / riz clair), choix A ; tokens oklch ref → sémantique → composant ; 60-30-10 ; APCA calculé (riz/laque Lc 95, riz-doux/laque 78, riz/vermillon 75). web-typography : Unbounded (titres) / Instrument Sans (texte) / DM Mono (libellés, prix), 123 Ko WOFF2. DESIGN.md : lint 0 erreur 0 avertissement ; export `css-vars` → `src/styles/tokens.css` (l'export ne sort que couleurs/espaces/arrondis : typo et mouvement recopiés à la main dans `global.css`).
- C. MWG : `cross-document-transitions`, `motion`.
- D. Emil + design-motion-principles (@4a9ca87, mode Create, Jakub > Jhey > Emil) : entrée unique sur l'accueil (horizon tracé, segments allumés, titre), survols signés (filet sous liens, tiret vermillon sous le nom des objets, image qui monte, bouton enfoncé), `@view-transition` avec `logo` et `hero` partagés, scroll-driven limité au comptoir, reduced-motion global. Audit motion (anti-checklist) : pas de pulsation, un seul flou, stagger limité à 2 segments, durées 140–420 ms (1100 ms pour l'horizon, rare), pas de propriété de mise en page animée, reduced-motion vérifié par design-critic (0 animation).
- E. Images : traitement fixé (photos sur fond noir fondues en `lighten` dans la laque ; barquettes posées sur un filet qui déborde, reflet court à 14 %) ; photos sur fond blanc (04–07) et sakura écartées ; OG 1200×630 par page via script PIL (`public/og/*.jpg`) + balises `og:*`.
- F. design-critic (@a0cb0c4), Python playwright 1.63.0 (chromium-1243 trouvé dans /opt/pw-browsers, sans adaptation) : v1 score 7, 8 constats (dont « fidélité à la DA ») → corrigés → recapture, compare = 0 régression (accueil + 4 pages), 0 survol sans changement, score 8.

## Ce que D2 a changé par rapport à D seul
1. L'affiche-concept a fixé la signature (horizon + règle des heures) avant le code ; le site en dérive directement.
2. La palette vient des pixels (k-means + APCA chiffré) et non du goût : vermillon du logo retenu, saumon laissé aux photos, wasabi réservé à « ouvert ».
3. La boucle critic a trouvé ce que l'œil n'avait pas vu : menu mobile tronqué, cibles tactiles < 24 px, survols trop timides, bouton de la carte à 3,66:1, logo et lien courant sans retour au survol.

## Alertes
- Le brief indique `import KywFooter from '@kyw/footer/KywFooter.astro'` : refusé par les `exports` du paquet ; utilisé `@kyw/footer`.
- Piège Astro : un `import type` placé après du code dans le frontmatter casse la compilation (« Unterminated string literal ») — le mettre en tête.
- Playwright Node du dépôt attend chromium-1248 : passer `executablePath` vers `chromium_headless_shell-1243`.
- `dist/yayami-design-d2/portfolio/` pèse ~20 Mo (repli JPG de `<Picture>` à 3 largeurs) : à surveiller pour le stockage Vercel.
- Le hook de sobriété refuse les heredocs `python3 script.py` hors `scripts/q.sh` ; écrire les scripts avec l'outil Write.
