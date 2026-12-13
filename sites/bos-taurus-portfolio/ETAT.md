# ETAT, bos-taurus-portfolio, revue 3 faite (13/12/2026)
- REVUE-3.md : PUBLIABLE (0 F0, 0 F1, 0 F2, 3 F3 non traités : plat de la scène cuisson, fuseau de « Fermé aujourd'hui » braise.ts:187, lien d'en-tête 72x18 en mobile). REVISION-2 vérifiée : 0 nœud color-contrast sur 104 cas (4 pages x 2 largeurs x 13 positions).
- Reste (session mère) : pnpm index, publication.

# ETAT, bos-taurus-portfolio, phase 3 sur 3 faite (QA, 13/12/2026)

## Phase 3 (faite)
- QA lue (accueil, carte, 404, maison, reservation) : 0 erreur console, 0 débordement. Correction : note meta supprimée de /maison/. 404 axe = faux positif. Build final OK. RAPPORT.md écrit.
- Reste (session mère) : UTILISATION.md, pnpm index, publication.


## Phase 2 (faite, 13/12/2026)
- Motion du gabarit vérifié en navigateur (serveur dist, 1440 et 390, reduced-motion) : température (--thermo) qui descend de 900 à 20 °C puis footer à 80 °C (data-temp du footer, voulu par le gabarit) ; scène cuisson : 4 couches apparaissent au défilement, clic sur une étape défile jusqu'à elle (3 clics testés, `is-lit` = 4) ; filtre de carte Tout 24 / La carte 11 / Suggestions 13 plats ; vignette au survol OK ; pastille ouvert/fermé OK.
- Contrôles : 0 erreur console sur 5 pages x 2 largeurs ; aucun débordement horizontal (390 et 1440) ; clics réels sur chaque lien d'en-tête (elementFromPoint = <a>, URL change) ; bas de page 1440 : bandeau KYW + mention « Maquette KYW… » visibles ; reduced-motion : 0 texte caché, 0 animation infinie CSS, couches statiques ; Tab : anneau de focus partout (12 arrêts). `audit.mjs` home : 0 FAIL, 4 WARN (marquee dupliqué aria-hidden, robots/sitemap sous base : faux positifs connus).
- Corrections : vignettes photo au survol sur 2 plats (croquettes → photo 05, filet de Salers → photo 27 ; autres plats sans photo sûre) ; chapeau des heros à photo en encre claire + ombre (illisible en orange), dégradé du hero renforcé sous 48rem ; 404 : « Retour à l'accueil », phrase fausse « cuisine toujours ouverte » remplacée, apostrophes typographiques.
- Non fait : détourage de la scène cuisson (léger halo autour du bol de frites, limite connue de phase 1) ; pas de shoot complet (agent captures).

## Phase 1 (rappel)

## Fait
- Gabarit braise copié et adapté : `DESIGN.md` (matrice, décisions), `src/data/site.ts` + `src/data/carte.json` (carte complète depuis donnees.json), 5 pages statiques : `/`, `/carte/`, `/maison/`, `/reservation/`, `/404`.
- 28 photos en WebP (`public/photos/`), 4 couches détourées (`public/couches/`), favicon, OG.
- Build OK : `scripts/q.sh bt-build node scripts/build-site.mjs sites/bos-taurus-portfolio` → `dist/bos-taurus/portfolio/`. Contrôle statique : noindex, mention Maquette KYW et `kyw-signature` présents sur les 4 pages, un h1 par page, aucun reste du gabarit (Potes, chefs, Meuse).

## Reste (phase 3)
- Phase 3 : RAPPORT.md, audit, sloplint, `pnpm index`, commit de `dist/`.
- À faire par la session mère : ajouter `braise | bos-taurus` à `gabarits/UTILISATION.md` ; `pnpm index`.

## Décisions et hypothèses
- Baseline et chapeau du hero dérivés du positionnement du dossier (« restaurant de viande de boeuf ») ; manifeste rédigé à partir des origines de la carte.
- Pas d'avis cités : seule la note Google 4,7/160 (Rankeat, 22/08/2025) apparaît, sourcée ; l'autre fiche (4,65/213) est à confirmer.
- Scène cuisson : photo réelle (27), étapes et températures illustratives (`placeholder: true` dans site.ts).
- Pas de privatisation ni d'histoire : données absentes. URL des bons cadeaux = `/bons-d-achats/` du site actuel (page vide à la capture, à confirmer).
- Photos 12 et 17 (personnes) : alt neutres, aucune identité.
- Pièges : sharp s'importe par chemin absolu `.pnpm/sharp@0.33.5` ; la carte est typée par cast JSON (`service` = carte | suggestions).
