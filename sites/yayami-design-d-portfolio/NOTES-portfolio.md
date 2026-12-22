# Yayami D — trace du portfolio de skills

Début 18:57 UTC, fin ~19:08 UTC (horloge `date -u` du conteneur).

## 1. Refero (sans MCP : références embarquées color, anti-ai-slop)
- Pas d'outil Refero live : direction ancrée sur les sources réelles (logo blanc/rouge, site actuel sombre, 7 photos shootées sur noir #000 exact, mesuré au pixel) et les règles embarquées.
- **Reference lock** — primaire : « photo produit sur noir absolu » ; préserver : toile #000000 identique au fond des photos (les plats flottent sans cadre), un seul rouge (#F1222A, relevé dans le logo) réservé aux actions et aux numéros de carte, capitales larges en écho au logo, zéro carte arrondie / ombre. Rejeté : crème + serif italique, indigo, grille de cartes.
- Sombre justifié (règle « dark by default » de l'anti-slop) par l'identité existante et les photos.
- Ledger : toile #000 → photos (source : assets) ; rouge CTA+numéros → logo ; Archivo large → lettrage du logo ; carte numérotée → donnees.json ; libellés japonais → ponctuation graphique.

## 2. DESIGN.md (Google) + web-typography
- `DESIGN.md` écrit au format alpha ; lint : 0 erreur, 0 avertissement (5 tokens orphelins corrigés en ajoutant les composants qui les portent). Export `css-vars` → `src/styles/tokens.css`, importé par `global.css` ; la typo et le mouvement (non exportés par le CLI) sont transcrits à la main depuis les tokens.
- Contrastes vérifiés : rouge sur noir 5,0:1, d'où le **texte noir sur bouton rouge** (blanc sur rouge échouait à 4,2:1).
- web-typography : une seule famille variable (Archivo, appariement par largeur `wdth` 125/100/75 plutôt que deux familles), corps 17px, mesure 62ch, interlignage 1,6, `clamp()` fluide, `tnum` sur les prix, `font-display: swap`, fallbacks système ; glyphes japonais via `text=` (quelques Ko).

## 3. Modern Web Guidance (guides récupérés : optimize-image-priority, cross-document-transitions, scrollspy, state-aware-sticky-headers)
- Héro en `<Picture>` AVIF/WebP, `fetchpriority="high"` + `loading="eager"` sur la seule image LCP ; le reste en lazy sans `fetchpriority="low"`.
- `@view-transition { navigation: auto }` dans `prefers-reduced-motion: no-preference`, en-tête nommé pour rester en place.
- Carte : scrollspy natif `scroll-target-group` + `:target-current`, `aria-current` synchronisé à `scrollend`, repli IntersectionObserver ; sélecteur `:is(:target-current, .target-current)` ; sections `tabindex="-1"`.

## 4. Emil Kowalski (emil-design-eng)
- Pression `scale(0.97)` 140ms ease-out fort sur les boutons, 0,98/0,99 sur les grandes tuiles ; survols derrière `(hover: hover) and (pointer: fine)`.
- Entrée héro : 360ms, délais non uniformes (0/50/110/150ms), transform+opacity seulement ; image LCP jamais animée.
- Zoom de survol des tuiles réduit (600 → 300ms, 1,04 → 1,03) ; transition de page asymétrique (sortie 160ms, entrée 220ms).
- Réduit : fondu 200ms sans déplacement, pas de scale.
- Mesure (réseau ralenti) : CLS ≤ 0,04 sur 8 combinaisons page × largeur, LCP 0,4–0,8 s.
