# ETAT · Casa Mia legacy · construction-3 (phase 3 sur 3, QA faite)

## Fait (phase 2)
- Hero review en auto-notation `self` (pas d'outil Agent) : `ship`, photo trop sombre corrigée (filtre propre au hero, dégradé abaissé), contraste du titre 9,2:1 au 80e centile. Comp : trois questions de reproduction écrites dans `comp.md`, capture `c2-comp-vs-build.png`.
- Nav : sticky au-dessus, se retire à la descente (transform), revient à la remontée ou au focus ; menu `popover` sous 60rem ; skip link visible au focus ; logo lié à l'accueil.
- États : hover sous `(hover: hover)`, `:active`, `:focus-visible`, `.btn:disabled` défini, onglets sélectionné/actif ; cibles 44 à 52 px (mesuré) ; liens de texte 44 px sous `(pointer: coarse)`.
- Un reveal (les deux photos de la salle, sous `.js`, une fois), visible sans script, repli reduced-motion mesuré. Jour courant des horaires (`aria-current`, « Aujourd’hui »). Rail focusable au clavier (`tabindex="0"`).
- Responsive vérifié à 320, 375, 768, 1280, 1920 : aucun débordement, nav tient à 320, CTA du hero dans la première vue.
- Finitions : `::selection`, `caret-color`, `scrollbar-color`, safe-area, `viewport-fit=cover`. Build OK (`dist/casa-mia-vedrin/legacy/`), pied KYW, noindex et mention sur `index.html` et `404.html`.

## Reste (phase 3 et agent captures)
- Shoot complet, QA 375 sur les lignes de carte longues et le rail, axe et clavier réels.
- Photo de salle de 800 px étirée en plein cadre (hero) : flou visible à 1920, à remplacer par le fichier du client ; Picks `Sweep` et entrée finale de `$LOG`.
- `pnpm index` non lancé (dist/index.html partagé et touché par d'autres sessions) : à faire à la publication.

## Pièges et hypothèses
- sloplint : FAIL 34 reste (faux positif, `overflow-x: clip` sur html et body est dans `page.css`, prouvé par scrollWidth) ; WARN 49 « Réserver au … sans nowrap » : `.btn` porte `white-space: nowrap` en CSS, sloplint ne le voit pas ; NOTE 58 (151 mots dans « La maison », texte repris du site d'origine).
- La pastille en bas des captures de dev est la barre d'outils Astro, pas la page.
- Aucun formulaire : la réservation reste le lien `tel:` du site d'origine (waive 26b, points 23 et 29 sans objet). Aucune donnée ajoutée, aucun `.fill`.

## Phase 3 (QA)
- Corrigé : cibles tactiles (brand, .link 44 px), twitter:card. Rebuild OK. Détail et non-corrigés (CLS polices, ttf Google Fonts) dans RAPPORT.md.
- Reste : photo hero haute résolution, `pnpm index` à la publication, entrée `$LOG`/Picks non faites.
