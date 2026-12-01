# ETAT · Yang Guo Fu legacy · phase 3 (QA) terminée · 2026-12-01

## Fait (phase 1 + phase 2)
- Phase 1 : audit, deal/draw, comps, DESIGN.md, pages `/` et `/contact/`, photos WebP (voir DESIGN.md).
- Phase 2 :
  - Nav « banner over a bar » : bandeau (adresse, téléphone) qui défile par `sticky top: -44px`, barre épinglée (logo, Accueil, Les bouillons, Horaires, Contact, EN, Commande en ligne). Sous 60rem : bouton menu + feuille `popover` plein écran (fondu, liens décalés de 30 ms, fermeture au clic sur un lien, Escape et light-dismiss natifs). Bouton de barre masqué sous 22,5 rem.
  - Signature « la pesée » : `Pesee.astro`, curseur 400 à 1000 g (pas de 50) sous le bloc des gestes, prix = poids x 3,49 € / 100 g (`Intl`, fr-BE), jauge en `transform: scaleX`, masqué sans script. Le ticket du hero reçoit un libellé « Au poids », une perforation et un `z-index` (il était caché par la photo).
  - Un seul reveal (rangées, glyphes, bouillons) sous `.js`, état final sous mouvement réduit, mesuré JS coupé : tout visible.
  - Jour courant dans les horaires (`aria-current="date"`, heure de Bruxelles, mardi au test).
  - Hovers sous `(hover: hover)`, `:active` sur boutons et liens, `:disabled` du bouton, cibles 44 px, `(pointer: coarse)`.
  - Hero review en auto-notation (pas d'outil Agent) : ship, 1 finding résolu. Comp : réponses de reproduction dans `comp.md`.
- Mesures : 0 débordement horizontal à 375, 320 et 1280 (accueil), 320 (contact) ; barre à 375 : bouton et menu dans la gouttière ; focus clavier : lien d'évitement puis bandeau.
- Build `pnpm build:site sites/yang-guo-fu-legacy` OK ; noindex, `kyw-signature` et mention présents sur les 2 pages. sloplint hero : 0 FAIL réel (34 et 28a faux positifs, voir DESIGN.md 6a).

## Reste (phase 3)
- Captures complètes par l'agent « captures » puis lecture ; `--kept`, gates Floor/Finish judgées (DESIGN.md 6b), RAPPORT.md, `pnpm index`, entrée de journal (Sweep), commit de `dist/`.
- Photo 02 (crevettes) non placée ; vignettes d'étapes et photo 10 non reprises.
- Contraste : accent orange en grand corps (WARN 23, posture déclarée : le prix est le signal) ; accent à 5,6 % du premier écran à 1280 (seuil 5 %, confirmé comme surface de posture).

## Décisions et hypothèses
- Pas de formulaire ni de switcher : la réservation est le lien externe de commande en ligne (conservé), la carte tient en une grille de quatre bouillons et une table.
- Échelle de la pesée 400 à 1000 g : minimum donné par le client, maximum illustratif (dit au visiteur : « Estimation illustrative, hors boissons »).
- Barre de commande sticky du draw : fusionnée avec la barre épinglée (le bouton « Commande en ligne » reste toujours visible), pas de barre basse.
- Mouvement : thème Solstice dit « quiet » ; un reveal gardé car l'original animait au scroll (AOS/WOW), un seul pattern.
- Serveur de dev port 4361 (4321 possiblement pris), arrêté.

## Pièges
- `.ticket` en position absolue passe derrière `[data-slot] > img` (z-index 1) : toujours un z-index explicite.
- Astro dev affiche sa barre d'outils en bas des captures : bruit, pas un défaut du site.

## Phase 3 (QA)
- Meta canonical/og/twitter ajoutées, build et index OK, RAPPORT.md écrit. Reste : sloplint complet, finish review, entrée de journal, si promotion.
