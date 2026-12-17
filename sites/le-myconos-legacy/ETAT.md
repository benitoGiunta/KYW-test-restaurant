# ETAT · le-myconos legacy · construction 3 (17/12/2026)

## Fait (phase 1, voir DESIGN.md) et phase 2
- Phase 1 : audit, deal/draw, comp, données, six pages, photos.
- Phase 2 : entrée unique du hero (façade qui se pose, plaque qui monte, CSS seul, reduced-motion : aucune animation) ; barre de nav qui se rétracte (transform) ; menu `<nav popover>` sous 60rem (Menu, Fermer, Échap) ; bouton d'appel de la barre passé en `btn--outline` (un seul primaire rempli par écran) ; huit états des boutons (`:active`, `:disabled`, focus instantané) ; hover sous `(hover: hover)`, un signal par conteneur ; jour courant dans les horaires (script `src/scripts/site.ts`, fuseau Europe/Brussels, fermetures exceptionnelles lues dans `data-fermetures`) ; safe-area, `viewport-fit=cover`, `text-size-adjust`, `accent-color`, styles d'impression ; titre du hero ramené à trois lignes (reproduction de la comp c1).
- Hero review : `sloplint --stage hero` lancé (0 FAIL réel), relecture en auto-notation `self` (pas d'outil Agent) : verdict `ship`, 2 findings, détail dans DESIGN.md § Phase 2. Comp : trois questions répondues dans `comp.md`.
- Contrôles navigateur (1280x800 et 375x740) : aucun débordement horizontal sur les 5 pages, CTA du hero dans le premier écran, menu popover ouvre et ferme, rétraction et retour vérifiés, focus clavier rappelle la barre, 0 erreur console, sans script et reduced-motion : contenu visible.
- Build : `scripts/q.sh build pnpm build:site sites/le-myconos-legacy` passe ; noindex, mention, un `kyw-signature`, 0 tiret sur les six HTML.

## Reste (phase 3 et agent captures)
- Shoot complet 1440 et 375 (agent captures) ; lire `QA-*.md`.
- Hypothèse à confirmer en capture : le menu popover sous 60rem (le fond de la barre est assombri par le backdrop pendant l'ouverture, voulu).
- `sloplint --render` sweep complet, revues, entrée finale du journal (`log.json` : nav `banner` déjà inscrite), RAPPORT.md, `pnpm index`, commit de `dist/index.html`.
- Case 8 de DESIGN.md § Sur-utilisation reste ouverte (phase 3).

## Décisions et hypothèses
- Solstice dit « aucun reveal » : un seul mouvement gardé, l'entrée du hero ; aucun reveal au défilement, pas de chorégraphie scroll (l'original est statique).
- La barre se rétracte aussi sur téléphone : le numéro reste dans le hero, le bouton Réserver de la barre revient dès qu'on remonte d'un geste.
- Formulaire, switcher, vidéo, rotation, tooltip : sans objet (réservation par téléphone, aucune carte en onglets).
- Jour courant : « Aujourd'hui » seulement, pas de « ouvert maintenant » (jours fériés non connus).
- Le texte de fermetures de fin d'année (DESIGN et ETAT phase 1) reste à retirer après le 1er janvier 2027.

## Pièges
- `sloplint src` : FAIL 34 (overflow-x: clip) est un faux positif (règle dans `base.css:2` et `page.css:92`, `scrollWidth` = 375 prouvé). NOTE 58 (156 mots à y = 2800 à 1440 px) : horaires et pied, à regarder en phase 3.
- Le serveur de dev doit tourner pour `--url` ; `capture.mjs` ne rend pas `index.html` sur disque.
- Photo de façade 800 px : reste le point faible (floue à 1920) ; demander une photo plus grande au client.

## Phase 3 (QA)
- QA-build lu ; faux positif 404 écarté ; cibles tactiles du téléphone corrigées ; build et pnpm index passent ; RAPPORT.md écrit. Non refaits : finish review, sloplint render complet (voir RAPPORT.md).
