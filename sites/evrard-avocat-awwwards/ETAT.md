# ETAT : Avocats Evrard, awwwards (phase 2 sur 3 terminée, 24/12/2026)

## Fait
- Phase 1 : DESIGN.md, scaffold Astro, engine sans GL, police Overpass, pages accueil, matières, cabinet, rendez-vous, honoraires, mentions, 404.
- Phase 2 :
  - Module pilote `src/motion/ligne.ts` (`--avance` sur `[data-avance]`, lecture + écoulement de repos 14 px/s, pause hors écran, pointeur qui place le visiteur dans sa voie).
  - `src/motion/menu.ts` : menu mobile plein écran sous 60 rem (aria-expanded, Tab bouclé, Échap, focus rendu, fermeture à la navigation et au passage en bureau).
  - `src/motion/setup.ts` : transition « changement de voie » (rideau asphalte + marquage, 0,8 s / 0,85 s), branché par `start(setupMotion)`.
  - Reveals : h1 et h2 display en `data-split="lines"` (h1 en `data-intro`), chapos et actions en intro, photos en `clip`, monogramme en `scale`, bornes en `up` (stagger 70 ms).
  - Survols par rôle (CTA, liens en tirets, matières), `:focus-visible` et `:active`, liens de texte soulignés au repos, réduit sans transition.
  - `favicon-32.png`, `apple-touch-icon.png`, `og.png` composé (1200 × 630) et balises `og:image`, `twitter:card summary_large_image`.
  - Contrôle Playwright (1440, 1024, 390, 320, réduit) : aucun débordement, aucune erreur console, aucun bloc caché dans l'écran, aucune ponctuation orpheline en tête de ligne, en-tête tenu à 320.
  - Build OK.

## Reste (phase 3)
- Shoot complet (agent captures) et lecture de report.json : `hover.*`, `idleMotion`/`settledMs`, `reduced.*`, contraste, cibles, LCP.
- Mesures h1 / CTA / display à 1440, 1280, 1024, 390 ; hero au bureau : grand vide à droite du titre à 1440 (la ligne médiane n'apparaît qu'à 700 px), à juger.
- RAPPORT.md, points 42 à 63.

## Décisions et hypothèses
- Repos révisé : écoulement lent du marquage au lieu de l'immobilité (DESIGN.md § Mouvement).
- Pas de loader, pas de GL, pas de suiveur de curseur, pas d'épinglage.
- Au téléphone, l'en-tête montre « Appeler » (numéro en texte accessible) pour tenir à 320 px ; le numéro complet reste dans le bouton du hero et dans le menu.
- Titres découpés par SplitText : la ponctuation précédée d'une insécable est enveloppée dans `<span class="nw">` (sinon « : » tombait en tête de ligne).
- « Spécialiste » repris : affirmé par les sites du cabinet (déontologie § 3), non recoupé à l'annuaire ; à confirmer avec le cabinet (RAPPORT.md).
- Barreau local et langues non prouvés : « avocat » seul, rien sur les langues.
- Écartés : « plus de 20 ans », réponse gratuite en roulage, « sans payer », logo, photo de véhicule accidenté, portrait de banque d'images, aide juridique.
- Deux numéros BCE (personne physique et SRL) cités tous deux ; divergence à signaler au cabinet.
- Les photos viennent des sites du cabinet mais sont des images de banque : jamais attribuées à une personne.
