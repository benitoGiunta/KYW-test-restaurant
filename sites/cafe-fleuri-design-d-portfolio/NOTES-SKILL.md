# Notes par skill — site D (portfolio complet)

## 1. Refero (direction)
- Pas de MCP : méthode appliquée avec les références embarquées (anti-ai-slop, color, typography, visual-workflow).
- Le garde-fou « calm editorial » (crème + serif + italique + terracotta) m'a fait écarter la piste café-bistrot éditoriale par défaut : grotesque condensée très grasse, fond rosé froid (pas crème), une seule couleur d'action.
- Règle des rôles de jetons : framboise = action + un bandeau d'appel par page ; jaune et vert confinés aux fleurs.
- Règle « préserver le rôle de l'image » sans photo : motif code-natif assumé (fleur-œuf SVG : pétales cerclés, cœur jaune d'œuf) plutôt que faux visuel ou placeholder gris. Pas de cartes : filets et numéros.
- Reference lock : affiche de brunch / lockup géant / fleurs-œufs / framboise CTA-only ; rejeté : hero texte + image générique, cartes, serif décoratif.

## 2. DESIGN.md (Google) + web-typography
- DESIGN.md écrit (couleurs, 11 niveaux typo, rounded, spacing, motion, composants, voix), lint : 0 erreur, 0 avertissement (composants ajoutés pour référencer chaque couleur, sinon `orphaned-tokens`).
- Export `css-tailwind` converti en `:root` (src/styles/tokens.css) ; motion et fontVariation non exportés → ajoutés à la main sous le bloc généré.
- web-typography : une seule famille variable (Bricolage Grotesque, axes wght/wdth/opsz), WOFF2 latin auto-hébergé 131 Ko (< 200 Ko), préchargé, `font-display: swap`, corps 18 px / 1,6, mesure ~62 caractères, chiffres tabulaires pour prix et téléphone.

## 3. Modern Web Guidance
- `navbar` : une seule `<nav>`, liste en `popover="auto"` + `popovertarget`, bascule en ligne par mesure (ResizeObserver), `aria-current="page"` + soulignement (pas la couleur seule), repli `anchor()` après une valeur fixe.
- `equal-width-text-lines` : lockup « CAFÉ / FLEURI » à lignes forcées ; `text-fit` trop récent → tailles calibrées en cqi sur la chasse mesurée.
- `typography` : rem et non px, `clamp()` dont le max ≤ 2,5 × le min (zoom 200 %) — a plafonné le lockup desktop et imposé la mise en une ligne.
- `cross-document-transitions` : `@view-transition` sous `prefers-reduced-motion: no-preference`.
- `responsive-table` : tableau des horaires par source, région focusable nommée, empilement par container query.
- `visually-stable-font-fallbacks` : `font-size-adjust: from-font` essayé puis remplacé (voir étape 4) par des faces de secours à métriques ajustées.

## 4. Emil Kowalski (animate, choreograph, review-animations, fix-layout-shift, emil-design-eng)
- Gate : fleurs du héros (vue rare, délice) en keyframes compositor, 720 ms ease-out fort, décalages non uniformes 120/175/250 ms, grande fleur en dernier ; boutons `scale(0.97)` 160 ms ; menu mobile origine haut-droite, 200 ms / sortie 150 ms, `@starting-style` ; survols gated `(hover:hover) and (pointer:fine)`. Refusé : révélations au défilement, animation du lockup.
- Courbe à rebond « inventée » de DESIGN.md retirée (règle « pas de courbe faite main ») → `cubic-bezier(0.23,1,0.32,1)`.
- review-animations : approuvé après correction des délais uniformes ; reduced-motion = fondu d'opacité seul.
- fix-layout-shift (Slow 4G, cache coupé, CPU ×4 mobile, 390 et 1440) : CLS accueil desktop 0,34 → 0,03. Causes : lockup qui passait sur deux lignes en police de secours, largeurs en `ch` dépendantes de la police, script de nav exécuté tard. Corrections : face « Bricolage Fallback » (Arial, size-adjust 103,8 %, ascent/descent overrides), face condensée (70 %) pour les titres, largeurs du lockup figées en em, mesures en em au lieu de ch, script nav inline juste après l'en-tête. Restes : 0,0125 (histoire desktop), 0,0076 (accueil mobile), dus à un retour à la ligne de paragraphe différent. Pas de vidéo avant/après (pas d'installation de ffmpeg autorisée).
