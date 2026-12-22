# Notes skills — Café Fleuri, maquette B (skills d'Emil Kowalski)

Skills lues et appliquées : emil-design-eng, animate (+ RECIPES), choreograph (+ RECIPES), mobile-native,
apple-design, review-animations, fix-layout-shift (+ CATALOG). Les autres (interrupt-ui, break-ui…) n'avaient
pas d'objet ici : aucun menu, tiroir ni geste, données courtes et fixes.

## Ce qu'elles ont fait changer
- **choreograph** : une seule entrée animée, sur le héros de l'accueil seulement (vue rare). Titre = premier rôle
  (12 px, 600 ms), chapô puis actions en chevauchement (110 ms puis 190 ms, écarts non uniformes), fleur = décoration
  en fondu sur place, sans mouvement. Aucune entrée sur les pages internes, aucune révélation au défilement.
- **animate / emil-design-eng** : un seul jeu de jetons (`--ease-out: cubic-bezier(0.23,1,0.32,1)`), pas de
  `transition: all`, boutons `:active { scale(0.97) }` en 160 ms, survols en `ease` et filtrés par
  `@media (hover: hover) and (pointer: fine)`. Bouton « Copier l'adresse » : deux libellés empilés dans la même
  cellule de grille, fondu croisé masqué par un flou de 2 px.
- **apple-design** : interlettrage selon la taille (−0,035 em sur le titre d'affiche, +0,08 em sur les étiquettes),
  interlignage inverse à la taille, `font-optical-sizing: auto` sur Fraunces (axe opsz).
- **mobile-native** : `viewport-fit=cover` + `env(safe-area-inset-top)`, `-webkit-tap-highlight-color: transparent`,
  `touch-action: manipulation`, `user-select: none` sur les boutons seulement, `theme-color` = fond de l'en-tête.
  Pas de menu burger : la navigation tient en une ligne à 390 px (rien à animer).
- **review-animations** (passe finale) : soulignement de la navigation passé de `background-size` (repeint) à un
  pseudo-élément en `transform: scaleX` ; fondu des pétales raccourci (500 → 400 ms, délai 120 → 60 ms) pour finir
  sous ~800 ms ; survol du téléphone remis dans la requête hover. Écart assumé : « fondu seul » sur la fleur
  (signalé par review-animations) gardé, car choreograph le prescrit pour un rôle décoratif.
- **fix-layout-shift** : police Fraunces auto-hébergée, préchargée, `font-display: optional` (aucun échange de police),
  SVG avec width/height, libellé du bouton de copie à largeur fixe. Mesure Playwright (Slow 4G, cache coupé,
  CPU ×4 en mobile, 390 et 1440, 4 pages + clic sur « Copier ») : CLS 0 partout, largeur du bouton inchangée.
  Pas de vidéo avant/après (aucun décalage à corriger).
