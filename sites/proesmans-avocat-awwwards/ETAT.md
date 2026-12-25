# ETAT : proesmans-avocat awwwards (phase 3 faite, 24/12/2026)

## Fait
- Phase 1 : DESIGN.md, 7 pages (accueil, matières, cabinet, honoraires, rendez-vous, mentions, 404), OG composée, favicon JP.
- Phase 2 :
  - Pilote `src/motion/seuil.ts` (`--marge` sur `.seuil` et `.talon`) : arrivée de la ligne, défilement, talon, pointeur, souffle de repos éteint à 4,8 s.
  - Téléphone : bande « après » qui entre par la droite (même variable) ; en-tête « Rendez-vous » + « Menu », menu plein écran accessible (`src/motion/menu.ts`).
  - Ancres de la page courante par Lenis (`src/motion/ancres.ts`) ; engine : `jumpTo` avec `scroll-margin-top`, retour arrière qui garde la position.
  - Reveals : h2 `data-split="lines"`, registres et paragraphes `.grand` `data-reveal="up"`, portrait de l'accueil et panorama `data-reveal="clip"` (cadre intérieur, légende et lien hors reveal) ; rien sur un bloc qui contient un lien.
  - Survols en 3 traitements (remplissage, filet, soulignement), `(hover: hover)` + `:focus-visible` + `:active` ; `.split-line` élargi pour les accents.
  - `favicon-32.png`, `apple-touch-icon.png`.
- Build vert ; contrôle métier sans ALERTE ; grep § 9 sans occurrence de texte (seules `201%`, `205020%` du CSS en ligne).
- Mesures (script `proesmans-avocat-awwwards-mesure.mjs` du scratchpad) : 0 erreur console ; 0 débordement à 1024, 1280, 1440, 1920 (mouvement) et 320, 360, 390, 900, 1100 (réduit, 7 pages) ; « après ! » dans sa marge à chaque largeur ; menu, ancres, lien d'évitement et retour arrière conformes (détail : DESIGN.md § phase 2).

## Phase 3 (QA, faite)
- Bande bordeaux des pages intérieures au téléphone réparée (blanc sur blanc) ; OG recomposée ; panorama sous 500 Ko.
- Audit 0 FAIL, contrôle métier sans ALERTE, formulaire vérifié (JS coupé, « Zoé & fils ») ; détail dans RAPPORT.md.

## Reste
- Score jury non évalué ; `pnpm index` non lancé ; `pnpm-lock.yaml` non commité ; aucun push.

## Décisions
- Un seul avocat ; Justin Ronvaux et la SRL BCE non présentés ; 081/72.16.30 non repris ; « depuis 1976 » ignoré.
- Pas de loader, pas de GL, pas de curseur suiveur, pas de parallaxe sur la citadelle (CC BY-ND : ni recadrage).
- Portrait de la page Cabinet sans reveal (première photo d'une page intérieure, LCP).
- Sous 26 rem, le nom du cabinet de l'en-tête passe en texte accessible seul (monogramme visible).

## A vérifier (hors site)
081/72.16.30 ; SRL comme responsable des Mentions ; licence de la photo de Luc Viatour ; dénomination « Namur-Dinant ».
