# ETAT : kolanta-awwwards, fin de la phase 3 (QA)

## Fait
- Phase 1 : concept « Dites un chiffre », pages `/`, `/carte/`, `/histoire/`, `/reservation/`, 404, contenu réel (voir DESIGN.md, RAPPORT.md).
- Phase 2 : `src/motion/` (setup, idle, chiffre = module pilote, rangs = signature, menu). Ticket de commande dans l'en-tête (numéro courant de la carte : défilement, pointeur, repos, rang survolé). Numéros qui comptent de 0 à leur valeur avant les noms à l'entrée de chaque liste, et roulent au survol ou au focus d'un rang-lien. Rideau bordeaux en clip-path qui annonce la destination. Reveals `data-split` sur les h2, `data-reveal` clip sur les photos, intro du hero. Menu mobile `<dialog>` accessible. États hover / focus-visible / active des trois rôles. Favicon PNG 32 et apple-touch-icon 180. Correctif : h1 mega à 4,7 em de colonne au téléphone (débordait de 17 à 39 px avec `isMobile`).
- Mesures Playwright (serveur 4417) : 0 erreur console desktop, mobile, réduit ; scrollWidth 1440 et 390 sur les 5 pages ; menu (aria-expanded, Tab piégé, Échap, focus rendu) ; navigation depuis le menu ferme le dialog ; réduit : 0 élément caché, chiffres réels.
- Build OK : `scripts/q.sh build pnpm build:site sites/kolanta-awwwards`.

## Reste (phase 3)
- Shoot complet (agent captures), jury, points 35, 36, 39, 44, 45 de DESIGN.md par `report.json`.
- Vérifier `idleMotion` et `settledMs` (le ticket change toutes les 1,5 s, petite surface).
- Hero : le bandeau des quatre coins passe sous la flottaison à 900 px (déjà noté en phase 1).
- Lien d'ancre `/carte/#p49` : repositionnement par `scrollToTarget` après 0,1 s (`setup.ts`), à vérifier visuellement.

## Décisions et hypothèses
- Immobilité de la phase 1 remplacée par le ticket qui feuillette la carte (concept, pas une forme décorative) ; WCAG 2.2.2 : objet ambiant de 60 px, `aria-hidden`.
- Pas de loader, pas de GL, pas de suiveur de curseur.
- Le nom du plat du ticket est masqué sous 1100 px (place dans l'en-tête).

## Phase 3 (QA)
Fait : audit 0 FAIL, captures 4 pages, corrections (description, LCP hero, cibles tactiles, en-tête), build OK, `pnpm index`. Voir RAPPORT.md.
Reste : critique jury indépendant (2 passes), relecture des `contrastNeedsReview`, recapture histoire et 404.
