# avocats-d08 « Encre lente » : état (23/12/2026)

## Fait (phase 1)
- DESIGN.md, copie du socle, polices auto-hébergées (Spectral 300/300i/500, Manrope 500 ; @font-face dans Base.astro).
- Signature statique : `components/Seuil.astro` (--ligne en svh, question en deux calques coupés), lignes 50→15 (accueil), 50/36/22 (matière).
- Pages (16) : accueil (6 chapitres, sommaire, situations, équipe, honoraires), 9 matières, avocats (fiches ancrées, cabinet, services,
  publications), honoraires, rendez-vous (mailto + préremplissage ?matiere=), contact, mentions, 404.
- Chapitres choisis dans `site.ts` (`chapitresAccueil`, texte exact des FAQ). Portraits en WebP. Loader retiré.

## Fait (phase 2, opus)
- Mouvement « encrer » : `src/motion/setup.ts` + `styles/base.css` (bloc « Phase 2 · encrer »). Détail dans DESIGN.md § Motion.
  Ouverture CSS seule (@property `--delta`, keyframes `encre-monte`), réponse écrite ligne à ligne, pin + scrub par chapitre ≥ 900 px
  (seulement si le chapitre tient dans l'écran), écriture à l'entrée sans pin en dessous, focus clavier = tout écrit, reduced motion = paliers.
- Transition de page : rideau seiche qui monte puis redescend. Survols par rôle (nav, liens, sommaire, accordéon, bouton).
- 404 : `Seuil jamais` : la phrase reste au-dessus de l'encre, qui s'en approche (respiration 5 s) sans l'atteindre.
- Mise en page bureau : mention + lien en colonnes 10-12 ; ch. 1 (sommaire compris) tient en 1440 × 900 (910 px mesurés, sommaire visible).
- og.jpg (1200 × 630, capture de l'ouverture, deux lignes de réponse) et favicon.svg (papier/seiche, « ? » coupé) refaits.
- Captures ciblées (port 4514) : ouverture 0,4 / 2 / 5,5 s, ch. 2 entrée/milieu/fin, matière circulation, mobile 390, reduced, 404,
  honoraires, survol nav ; 0 erreur console ; scrollWidth 1440/390 sans débordement. Planche face à l'étalon schillingspartners : tient
  (serif ample, peu de mots, bandeau constant, masse noire).
- Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d08`.

## Fait (phase 3, QA)
- Titres dédoublés, rideau / curseur, bandeau 1280, tirets, titres de page, contraste pied KYW corrigés ; audit 0 FAIL.
- apercu.png, FICHE.md, RAPPORT.md écrits. Gabarit terminé (non commité).

## Fait (révision de collection, 23/12)
- Voir `REVISION-collection.md` : ligne d'encre à 60 % sous 900 px (`--l` dans Seuil, `--ligne` calculée en CSS), amorce de la réponse
  pendant l'entrée des chapitres épinglés, bandeau avec wordmark HEGER et bouton « Prendre rendez-vous », bloc « Le premier
  rendez-vous » (à préciser par le cabinet), débordement 390 de rendez-vous corrigé, mention « l'équipe en … ».
- Reste : apercu.png à régénérer par la clôture.

## Pièges
- `--ligne` n'est plus posée en ligne : Seuil pose `--l` (nombre) ; le JS lit `data-seuil` et multiplie le cran par 0,6 sous 900 px.
- `build-site.mjs` exige le chemin relatif depuis la racine.
- La copie `.q__bas` est aria-hidden ; la coupe suit `--delta` (ne pas animer `--ligne`, qui déplace la question).
- Les sections épinglées sont dans un pin-spacer : `main > .seuil` ne les trouve plus après init (mesurer avec `main .seuil`).
- La scratchpad est partagée entre agents : préfixer les noms de fichiers par d08.
