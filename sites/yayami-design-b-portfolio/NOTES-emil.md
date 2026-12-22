# Site B — trace skills Emil Kowalski

Début 18:57 UTC · fin ~19:10 UTC (22/12/2026).

## Skills lues
- `emil-design-eng` (via l'outil Skill) — philosophie, courbes, press, hover gating, clip-path, reduced motion.
- `animate` (+ RECIPES : button press, stagger, scroll reveal) — séquence porte → but → outil → propriétés → courbe → durée.
- `choreograph` — rôles lead / support / décor, une entrée par conteneur, décalages non uniformes.
- `review-animations` — auto-revue finale (10 standards, déclencheurs).
- `fix-layout-shift` (+ CATALOG : polices, viewport) — mesure Slow 4G, cache coupé, 390 et 1440.
- `mobile-native` (Baseline + Never Ship).

## Décisions imposées
- **Courbes** : `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` ; aucun `ease-in`, aucun `transition: all`, propriétés nommées.
- **Press** : tous les `.btn` en `scale(0.97)` sur `:active`, 160 ms ease-out. Hover (couleur 150 ms `ease`, zoom photo 1,03 en 250 ms) uniquement sous `@media (hover: hover) and (pointer: fine)`.
- **Héros (choreograph)** : titre = lead (16 px, 600 ms), lede et CTA = support (8 px, 500 ms) à 90 / 150 ms (non uniforme), photo = décor (opacité seule). Sous-pages : une seule entrée pour l'en-tête entier. Rien ne bloque le clic.
- **Onglets de la carte** : technique « tabs with perfect color transitions » — copie « active » de la liste découpée par `clip-path: inset(... round 999px)`, transition 220 ms ease-in-out (mouvement à l'écran), interruptible (transition, pas keyframes) ; position initiale posée sans transition ; scroll-spy verrouillé pendant un défilement lancé par clic pour ne pas faire repasser l'indicateur par chaque onglet. Même graisse dans les deux copies : aucun décalage.
- **Révélation au défilement** : `clip-path: inset(0 0 100% 0)` → `inset(0)`, 600 ms ease-in-out, une seule fois (IntersectionObserver), surfaces marketing seulement (photos accueil/maison), jamais sur la carte (UI fonctionnelle). Rien n'est masqué sans JS ni en mouvement réduit.
- **Mouvement réduit** : entrées en fondu seul 300 ms, plus de translation, ni clip-path, ni défilement doux, ni transition d'onglet.
- **Layout shift** : polices auto-hébergées + `preload` + replis `@font-face` aux métriques **générées depuis les fichiers** (fontkitten vs Liberation Sans/Serif : Inter `size-adjust 106.22%`, Mincho `120.87%`) ; toutes les images via `<Picture>` avec dimensions et `aspect-ratio` réservés ; étiquette « Aujourd'hui » des horaires toujours présente (`visibility`) ; `--hh` (hauteur d'en-tête) posé avant le premier rendu des onglets. Mesure Slow 4G / cache coupé / CPU ×4 mobile : CLS 0 sur 7 vues, 0,002 sur la carte desktop.
- **Mobile-native** : `viewport-fit=cover`, `theme-color`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `user-select: none` sur les boutons seulement, `svh` (pas `dvh`) pour la hauteur du héros, pas de tiroir de menu (3 liens visibles).

## Volontairement non animé
- Navigation principale et défilement de la carte (fréquent) : changement d'état instantané hormis l'indicateur d'onglet.
- Lignes de plats et prix : données lues, ne bougent pas pour le style.
