# ETAT : sabai-sabai-awwwards, phase 2 sur 3 (construction-2)

## Fait (phase 2)
- Module pilote `src/motion/deuxtemps.ts` : paires `[data-paire]` (hero, en-têtes carte/maison/réservation, 404 en intro ; pied en scrub), `--ecart` enregistré par `@property`, repos `--souffle` sur `gsap.ticker` (horloge + pointeur, vitesse au toucher), pause hors écran.
- Transition `src/motion/transition.ts` : rideau orange en deux bandes (« sabai » 800 puis 200), 0,74 s / 0,72 s.
- Aperçu agrandi au pointeur sur la carte (`src/motion/apercu.ts`, vignettes passées à 160/320/640).
- Menu : Tab bouclé, focus rendu au bouton.
- Reveals déclaratifs : corps et photo du hero (intro), titres en `data-split="lines"`, photos en `clip`, index en `up` (stagger 60 ms), rubriques de la carte en `up`, chapeaux des en-têtes.
- Hovers (3 traitements) sous `(hover: hover)` + `:focus-visible`, `:active`, réduit ; `::selection` orange ; favicon PNG 32 et `apple-touch-icon` 180 ; lien du pied KYW souligné au survol.
- Build `scripts/q.sh build pnpm build:site sites/sabai-sabai-awwwards` : passe.
- Contrôles Playwright (script hors dépôt) : 0 erreur console ni requête échouée ; hero posé (opacité 1, écart 0) à 2,4 s ; repos 6,8 puis 17,6 px ; CTA bas à 740 px (1440x900) ; pied posé ; transition et aperçu OK ; menu mobile OK ; aucun débordement à 320 et 390 sur les 5 pages ; réduit : 0 élément caché, pas de Lenis.

## Reste (phase 3)
- Shoot complet (agent captures), audit, sloplint, jury ; points 35, 36, 45, 47 et 42 à 63 par `report.json`.
- Vérifier : `hover.colorOnly` (sommaire de la carte, liens utilitaires attendus), contraste du rideau (texte ground sur orange, 7:1), `idleMotion`.
- RAPPORT final.

## Décisions
- Le temps plein est visible dès le premier frame (LCP, meilleur frame) ; seul le temps doux arrive. Il sort de derrière le plein (écart -0,85 em vers 0) plutôt que d'arriver par la droite : aucun débordement horizontal au téléphone.
- Souffle toujours négatif (l'écart se resserre, jamais au-delà de la position de repos) pour la même raison.
- Pas de suiveur de curseur, pas de `data-magnetic` (le verbe « poser » n'attire pas).

## Pièges
- Une propriété personnalisée en `em` ne s'enregistre pas : `--ecart` est un `<number>` multiplié par `1em` dans `translate`.
- `planche.py` ignore `--colonnes 4` (prend les valeurs pour des fichiers) : sans effet sur la planche.
